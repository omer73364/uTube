import test from "node:test";
import assert from "node:assert/strict";
import { bounded, nativeFetch, recovering } from "../src/requests.ts";

test("metadata deadlines reject even when a transport ignores cancellation", async () => {
  let cancelled = 0;
  await assert.rejects(
    bounded(new Promise(() => {}), 15, () => cancelled++),
    /REQUEST_TIMEOUT/,
  );
  assert.equal(cancelled, 1);
});
test("successful metadata calls clear their deadline and preserve request bodies", async () => {
  let cancelled = 0;
  const request = nativeFetch(
    async (id, url, method, headers, body) => {
      assert.equal(url, "https://www.youtube.com/youtubei/v1/player");
      assert.equal(method, "POST");
      assert.equal(body, '{"videoId":"test"}');
      assert.equal(headers["content-type"], "application/json");
      return {
        url,
        status: 200,
        body: '{"ok":true}',
        headers: { "content-type": "application/json" },
      };
    },
    () => cancelled++,
  );
  const response = await request(
    new Request("https://www.youtube.com/youtubei/v1/player", {
      method: "POST",
    }),
    {
      body: '{"videoId":"test"}',
      headers: { "content-type": "application/json" },
    },
  );
  assert.deepEqual(await response.json(), { ok: true });
  assert.equal(response.url, "https://www.youtube.com/youtubei/v1/player");
  assert.equal(cancelled, 0);
});

test("aborting lookup rejects promptly and cancels its native request", async () => {
  const controller = new AbortController();
  let started;
  const ready = new Promise((resolve) => {
    started = resolve;
  });
  const cancelled = [];
  const request = nativeFetch(
    async () => {
      started();
      return new Promise(() => {});
    },
    (id) => cancelled.push(id),
  );
  const result = request("https://www.youtube.com/iframe_api", {
    signal: controller.signal,
  });
  await ready;
  controller.abort();
  await assert.rejects(result, /CANCELLED/);
  assert.equal(cancelled.length, 1);
});

test('provider transports use unique IDs for concurrent lookup and background preparation', async () => {
  const ids = [];
  const request = async id => { ids.push(id); return { url: 'https://www.youtube.com/test', status: 200, body: '{}', headers: {} }; };
  const youtube = nativeFetch(request, () => {});
  const x = nativeFetch(request, () => {});
  await Promise.all([youtube('https://www.youtube.com/test'), x('https://cdn.syndication.twimg.com/tweet-result')]);
  assert.equal(new Set(ids).size, 2);
});

test("preparation waits out a dropped connection, even when a provider rewords it", async () => {
  const log = { failed: false };
  let calls = 0;
  const request = nativeFetch(
    async (id, url) => {
      if (++calls < 3) throw Object.assign(new Error("Unable to resolve host"), { code: "METADATA_CONNECTION" });
      return { url, status: 200, body: "ok", headers: {} };
    },
    () => {},
    log,
  );
  const result = await recovering(async () => {
    try { return await (await request("https://www.youtube.com/a")).text(); }
    catch { throw new Error("This video is unavailable."); }
  }, log, undefined, { delay: 5 });
  assert.equal(result, "ok");
  assert.equal(calls, 3);
});

test("preparation reports a lost connection, but never repeats other failures", async () => {
  const log = { failed: false };
  await assert.rejects(recovering(async () => { log.failed = true; throw new Error("x"); }, log, undefined, { window: 40, delay: 5 }), /CONNECTION_LOST/);
  let calls = 0;
  await assert.rejects(recovering(async () => { calls++; throw new Error("private video"); }, log, undefined, { delay: 5 }), /private video/);
  assert.equal(calls, 1);
});

test("cancelling stops waiting for the connection", async () => {
  const log = { failed: false };
  const controller = new AbortController();
  const waiting = recovering(async () => { log.failed = true; throw new Error("x"); }, log, controller.signal, { delay: 5000 });
  setTimeout(() => controller.abort(), 10);
  await assert.rejects(waiting, /CANCELLED/);
});
