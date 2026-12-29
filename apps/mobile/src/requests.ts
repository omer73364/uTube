export async function bounded<T>(
  operation: Promise<T>,
  milliseconds = 30000,
  cancel = () => {},
): Promise<T> {
  let timer: ReturnType<typeof setTimeout>;
  try {
    return await Promise.race([
      operation,
      new Promise<never>((_, reject) => {
        timer = setTimeout(() => {
          cancel();
          reject(new Error("REQUEST_TIMEOUT"));
        }, milliseconds);
      }),
    ]);
  } finally {
    clearTimeout(timer!);
  }
}

type NativeResponse = {
  status: number;
  body: string;
  url: string;
  headers: Record<string, string>;
};
// Foreground X lookups and headless YouTube preparation share the native bridge.
// Separate transports must never reuse an in-flight cancellation ID.
let sequence = 0;
const connectionCodes = ["METADATA_CONNECTION", "REQUEST_TIMEOUT"];
/** Providers reword or swallow transport errors, so note them where they happen. */
export type ConnectionLog = { failed: boolean };
const pause = (milliseconds: number, signal?: AbortSignal) =>
  new Promise<void>((resolve, reject) => {
    if (signal?.aborted) return reject(new Error("CANCELLED"));
    const stop = () => {
      clearTimeout(timer);
      reject(new Error("CANCELLED"));
    };
    const timer = setTimeout(() => {
      signal?.removeEventListener("abort", stop);
      resolve();
    }, milliseconds);
    signal?.addEventListener("abort", stop, { once: true });
  });
/** Retries preparation while the connection is down. Other failures are reported at once. */
export async function recovering<T>(
  operation: () => Promise<T>,
  log: ConnectionLog,
  signal?: AbortSignal,
  { window = 45000, delay = 1000 } = {},
): Promise<T> {
  const deadline = Date.now() + window;
  for (let attempt = 0; ; attempt++) {
    log.failed = false;
    try {
      return await operation();
    } catch (error) {
      if (signal?.aborted || !log.failed) throw error;
      const wait = Math.min(5000, delay * 2 ** attempt);
      if (Date.now() + wait >= deadline) throw new Error("CONNECTION_LOST");
      await pause(wait, signal);
    }
  }
}
export function nativeFetch(
  http: (
    id: string,
    url: string,
    method: string,
    headers: Record<string, string>,
    body: string | null,
  ) => Promise<NativeResponse>,
  cancel: (id: string) => void,
  log?: ConnectionLog,
): typeof fetch {
  return (async (input, init) => {
    const id = `metadata-${++sequence}`;
    const signal =
      init?.signal || (input instanceof Request ? input.signal : undefined);
    if (signal?.aborted) throw new Error("CANCELLED");
    let rejectAbort: (error: Error) => void;
    const aborted = new Promise<never>((_, reject) => {
      rejectAbort = reject;
    });
    const abort = () => {
      cancel(id);
      rejectAbort(new Error("CANCELLED"));
    };
    signal?.addEventListener("abort", abort, { once: true });
    const operation = (async () => {
      const request = new Request(input, init);
      const headers: Record<string, string> = {};
      request.headers.forEach((value, key) => {
        headers[key] = value;
      });
      const body = ["GET", "HEAD"].includes(request.method)
        ? null
        : await request.text();
      if (signal?.aborted) throw new Error("CANCELLED");
      const result = await http(id, request.url, request.method, headers, body);
      const response = new Response(result.body, {
        status: result.status,
        headers: result.headers,
      });
      Object.defineProperty(response, "url", { value: result.url });
      return response;
    })();
    try {
      return await bounded(Promise.race([operation, aborted]), 30000, () =>
        cancel(id),
      );
    } catch (error) {
      const { code, message } = error as { code?: string; message?: string };
      if (log && !signal?.aborted && connectionCodes.some((name) => name === code || name === message))
        log.failed = true;
      throw error;
    } finally {
      signal?.removeEventListener("abort", abort);
    }
  }) as typeof fetch;
}
