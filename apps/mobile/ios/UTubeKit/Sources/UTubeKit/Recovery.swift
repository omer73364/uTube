import Foundation

/// Decides which download failures are worth waiting out, and for how long.
public enum Recovery {
  public static let lost = "CONNECTION_LOST"
  public static let window: TimeInterval = 120
  /// Times a download is started with new links before it is reported as failed.
  public static let attempts = 5
  /// Services often refuse one request and accept the next, so most failures deserve new links.
  public static func isRestartable(_ error: Error) -> Bool {
    let text = (error as? Failure)?.message ?? error.localizedDescription
    return !isLost(error) && text.range(
      of: "MEDIA_|CANCELLED|INTERRUPTED|INVALID_|private|sign-in|limiting|no downloadable|not available in this|removed|copyright",
      options: [.regularExpression, .caseInsensitive]) == nil
  }
  /// The wait before the given attempt, counted from the second one: 1, 2, 4, then 8 seconds.
  public static func restartDelay(_ attempt: Int) -> TimeInterval { pow(2, Double(min(max(attempt - 2, 0), 3))) }
  private static let dropped: Set<URLError.Code> = [
    .notConnectedToInternet, .networkConnectionLost, .cannotFindHost, .cannotConnectToHost,
    .dnsLookupFailed, .timedOut, .internationalRoamingOff, .dataNotAllowed, .secureConnectionFailed,
  ]
  /// The connection failed, rather than the server answering with an error.
  public static func isDropped(_ error: Error) -> Bool {
    if let failure = error as? Failure { return failure.message == "INCOMPLETE_TRANSFER" }
    return (error as? URLError).map { dropped.contains($0.code) } ?? false
  }
  public static func isLost(_ error: Error) -> Bool { (error as? Failure)?.message == lost }
  public static func isRefused(_ error: Error) -> Bool {
    ["HTTP_403", "HTTP_404", "HTTP_410"].contains((error as? Failure)?.message ?? "")
  }
  public static func delay(_ attempt: Int) -> TimeInterval { min(5, 0.5 * pow(2, Double(min(max(attempt, 0), 4)))) }

  /// Repeats `operation` while the connection is down. `lastProgress` keeps a long
  /// download from being charged for the time it was working.
  public static func retrying<T: Sendable>(
    token: Cancellation, window: TimeInterval = Recovery.window,
    sleep: @Sendable (TimeInterval) async throws -> Void = { try await Task.sleep(nanoseconds: UInt64($0 * 1_000_000_000)) },
    lastProgress: @Sendable () -> Date, operation: @Sendable () async throws -> T
  ) async throws -> T {
    var attempt = 0
    while true {
      do { return try await operation() } catch {
        try token.check()
        guard isDropped(error) else { throw error }
        guard Date().timeIntervalSince(lastProgress()) < window else { throw Failure(lost) }
        try await sleep(delay(attempt)); attempt += 1
        try token.check()
      }
    }
  }
}

/// The last time bytes arrived, shared between a transfer's callbacks and its retries.
public final class ProgressClock: @unchecked Sendable {
  private let lock = NSLock()
  private var value = Date()
  public init() {}
  public var date: Date { lock.lock(); defer { lock.unlock() }; return value }
  public func touch() { lock.lock(); defer { lock.unlock() }; value = Date() }
}
