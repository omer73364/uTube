package com.utubemobile

import java.io.IOException
import java.net.SocketTimeoutException

/** Decides which download failures are worth waiting out, and for how long. */
object Recovery {
  const val LOST = "CONNECTION_LOST"
  /** How long a download may receive nothing before it is reported as failed. */
  const val WINDOW_MS = 120_000L
  /** Times a download is started with new links before it is reported as failed. */
  const val ATTEMPTS = 5
  private val refused = Regex("HTTP_(403|404|410)")

  private fun causes(error: Throwable) = generateSequence(error) { it.cause }.take(6)

  fun refused(error: Throwable) = causes(error).any { refused.containsMatchIn(it.message ?: "") }

  fun lost(error: Throwable) = causes(error).any { it.message?.contains(LOST) == true }

  /** The connection failed, rather than the server answering with an error. */
  fun dropped(error: Throwable) =
    causes(error).none { it.message?.contains("ENOSPC") == true } &&
      causes(error).any { it is IOException } || error.message in listOf("INCOMPLETE_RANGE", "INCOMPLETE_STREAM")

  /** A silent server may be broken on its own, so timeouts do not wait for the whole window. */
  fun timedOut(error: Throwable) = causes(error).any { it is SocketTimeoutException }

  /** Services often refuse one request and accept the next, so most failures deserve new links. */
  fun restartable(error: Throwable): Boolean {
    val text = causes(error).joinToString(" ") { it.message ?: "" }
    return !lost(error) && !Regex(
      "ENOSPC|MEDIA_PROCESSING_FAILED|INVALID_PLAN|CANCELLED|private|sign-in|limiting|no downloadable|not available in this|removed|copyright",
      RegexOption.IGNORE_CASE,
    ).containsMatchIn(text)
  }

  /** The wait before the given attempt, counted from the second one: 1, 2, 4, then 8 seconds. */
  fun restartDelay(attempt: Int) = 1000L shl (attempt - 2).coerceIn(0, 3)

  fun delay(attempt: Int) = minOf(5000L, 500L shl attempt.coerceIn(0, 4))

  /** Sleeps in short steps so that Cancel still takes effect at once. */
  fun pause(milliseconds: Long, cancelled: () -> Boolean) {
    val end = System.nanoTime() + milliseconds * 1_000_000
    while (true) {
      if (cancelled()) throw InterruptedException("CANCELLED")
      val left = (end - System.nanoTime()) / 1_000_000
      if (left <= 0) return
      Thread.sleep(minOf(left, 200L))
    }
  }
}
