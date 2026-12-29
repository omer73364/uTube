package com.utubemobile

import androidx.test.platform.app.InstrumentationRegistry
import java.io.ByteArrayInputStream
import java.io.File
import java.net.HttpURLConnection
import java.net.URI
import java.net.UnknownHostException
import org.json.JSONObject
import org.junit.Assert.*
import org.junit.Test

class RecoveryTest {
  private val bytes = ByteArray(600000) { (it % 113).toByte() }
  private val output = File(InstrumentationRegistry.getInstrumentation().targetContext.cacheDir, "recovery-test")

  private fun reply(uri: URI, status: Int = 200): HttpURLConnection {
    val range = Regex("range=(\\d+)-(\\d+)").find(uri.rawQuery)!!
    val start = range.groupValues[1].toInt()
    val end = range.groupValues[2].toInt()
    return object : HttpURLConnection(uri.toURL()) {
      override fun connect() {}
      override fun disconnect() {}
      override fun usingProxy() = false
      override fun getResponseCode() = status
      override fun getContentLengthLong() = (end - start + 1).toLong()
      override fun getInputStream() = ByteArrayInputStream(bytes.copyOfRange(start, end + 1))
    }
  }

  private fun offline(uri: URI) = object : HttpURLConnection(uri.toURL()) {
    override fun connect() {}
    override fun disconnect() {}
    override fun usingProxy() = false
    override fun getResponseCode(): Int = throw UnknownHostException("Unable to resolve host")
  }

  private fun download(window: Long = 60000, waits: MutableList<Long> = mutableListOf(), open: (URI) -> HttpURLConnection) =
    RangedTransfer.download(
      JSONObject().put("url", "https://rr1.googlevideo.com/test?a=b").put("size", bytes.size),
      output, { false }, {}, { _, _ -> }, open, window = window, pause = { waits.add(it) },
    )

  @Test
  fun aDropContinuesFromTheSamePoint() {
    var calls = 0
    val waits = mutableListOf<Long>()
    try {
      download(waits = waits) { uri -> if (++calls in 2..9) offline(uri) else reply(uri) }
      assertEquals("Ranges must keep their size after a drop", 11, calls)
      assertArrayEquals(bytes, output.readBytes())
      assertEquals(listOf(500L, 1000L, 2000L, 4000L, 5000L, 5000L, 5000L, 5000L), waits)
    } finally { output.delete() }
  }

  @Test
  fun aLongOutageIsReportedAsALostConnection() {
    try {
      val error = runCatching { download(window = 0) { offline(it) } }.exceptionOrNull()!!
      assertTrue(Recovery.lost(error))
    } finally { output.delete() }
  }

  @Test
  fun refusedLinksFailWithoutWaiting() {
    val waits = mutableListOf<Long>()
    try {
      val error = runCatching { download(waits = waits) { reply(it, 403) } }.exceptionOrNull()!!
      assertTrue(Recovery.refused(error))
      assertFalse(Recovery.dropped(error))
      assertTrue(waits.isEmpty())
    } finally { output.delete() }
  }

  @Test
  fun startsOverUnlessTheFailureIsFinal() {
    for (message in listOf("HTTP_403", "NO_FORMATS (IOS LOGIN_REQUIRED)", "PLAYER_TIMEOUT"))
      assertTrue(message, Recovery.restartable(IllegalStateException(message)))
    for (message in listOf(Recovery.LOST, "MEDIA_PROCESSING_FAILED", "Instagram is limiting requests.", "This post requires sign-in."))
      assertFalse(message, Recovery.restartable(IllegalStateException(message)))
    assertEquals(listOf(1000L, 2000L, 4000L, 8000L), (2..5).map(Recovery::restartDelay))
  }

  @Test
  fun oneFailedFileIsNeverDescribedAsPartlyDownloaded() {
    assertEquals("تعذّر تنزيل الملف: انقطع الاتصال بالإنترنت", FailureText.heading("failed", Recovery.LOST, false, false, true))
    assertEquals("تعذّر تنزيل الملف", FailureText.heading("failed", "DOWNLOAD_FAILED", false, false, true))
    assertEquals("انتهى التنزيل مع وجود ملفات لم تُنزّل", FailureText.heading("failed", "", true, true, true))
    assertEquals("Playlist download failed", FailureText.heading("failed", "", true, false, false))
  }
}
