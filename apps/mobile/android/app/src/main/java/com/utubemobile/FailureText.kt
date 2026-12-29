package com.utubemobile

/** Says what happened to an unfinished download, without implying that a file was saved. */
object FailureText {
  fun heading(
    status: String,
    error: String,
    playlist: Boolean,
    anySaved: Boolean,
    arabic: Boolean,
  ): String {
    if (playlist)
      return if (anySaved) {
        if (arabic) "انتهى التنزيل مع وجود ملفات لم تُنزّل" else "Some downloads did not finish"
      } else if (arabic) "تعذّر تنزيل ملفات القائمة" else "Playlist download failed"
    if (status == "interrupted") return if (arabic) "توقف التنزيل" else "Download interrupted"
    val reason =
      when {
        error == Recovery.LOST ->
          if (arabic) "انقطع الاتصال بالإنترنت" else "the internet connection was lost"
        error.startsWith("HTTP_") ->
          if (arabic) "رفضت الخدمة روابط التنزيل" else "the service refused the download links"
        error == "REQUEST_TIMEOUT" ->
          if (arabic) "استغرق رد الخدمة وقتًا طويلًا" else "the service took too long to respond"
        error == "ENOSPC" ->
          if (arabic) "لا توجد مساحة كافية" else "there is not enough storage space"
        error == "NO_FORMATS" ->
          if (arabic) "الفيديو غير متاح للتنزيل حاليًا" else "the video is not available right now"
        else -> null
      }
    val base = if (arabic) "تعذّر تنزيل الملف" else "Download failed"
    return if (reason == null) base else "$base: $reason"
  }
}
