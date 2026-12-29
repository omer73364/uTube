import { updateCopy } from '../../../packages/core/update-copy.js';
export const languages = [
  { code: "en", name: "English", dir: "ltr" },
  { code: "ar", name: "العربية", dir: "rtl" },
] as const;
export type Language = (typeof languages)[number]["code"];

export const en = {
  videoOptions: "Options for {title}",
  home: "Home",
  library: "Library",
  downloads: "Downloads",
  libraryDescription: "Your saved videos and audio, ready to open.",
  libraryEmpty: "Nothing saved yet",
  libraryEmptyDescription: "Completed downloads will appear here.",
  files: "Files",
  playlists: "Playlists",
  allPlaylists: "All playlists",
  noPlaylists: "No saved playlists yet",
  linkPlaceholder: "Paste a YouTube, X, Instagram, or Facebook link",
  clearLink: "Clear link",
  closePreview: "Close preview",

  download: "New download",
  queue: "Queue",
  settings: "Settings",
  navigation: "Main navigation",
  downloadTitle: "Download a video",
  downloadDescription:
    "Paste a video link from YouTube, X, Instagram, or Facebook.",
  queueTitle: "Download queue",
  queueDescription:
    "Follow current downloads and find the ones you saved earlier.",
  settingsTitle: "Settings",
  settingsDescription: "Choose your appearance, language, and download folder.",
  link: "YouTube, X, Instagram, or Facebook URL",
  linkHeading: "YouTube, X, Instagram, or Facebook link",
  find: "Preview link",
  loading: "Loading…",
  shortcut: "Focus link: Ctrl / ⌘ L",
  options: "Download options",
  video: "Video",
  audio: "Audio only",
  videoDescription: "MP4 with audio",
  audioDescription: "MP3 · 192 kbps",
  quality: "Video quality",
  loadQualities: "Add a link to see available video quality.",
  saveTo: "Save to",
  loadingFolder: "Loading download folder…",
  change: "Change",
  folder: "Download folder",
  chooseFolder: "Choose folder",
  openFolder: "Open folder",
  folderDescription:
    "Each playlist is saved in a separate folder inside your download folder.",
  start: "Add a link to get started",
  downloadVideo: "Download video",
  downloadAudio: "Download MP3",
  downloadVideos: "Download {count} videos",
  downloadTracks: "Download {count} tracks",
  adding: "Adding to queue…",
  added: "Added to your queue ({count}).",
  selected: "{count} selected",
  selectAll: "Select all",
  deselectAll: "Deselect all",
  videoPreview: "Video preview",
  facebookVideoPreview: "Facebook video",
  facebookPostPreview: "Facebook video",
  instagramVideoPreview: "Instagram video",
  instagramPostPreview: "Instagram post · {count} videos",
  xVideoPreview: "X video",
  xPostPreview: "X post · {count} videos",
  xUnavailable:
    "This X post is unavailable or requires sign-in. Only public video posts are supported.",
  xNoVideo:
    "This X post has no downloadable public video. Photos, live broadcasts, and external links are not supported.",
  xNoStreams:
    "This X video has no downloadable MP4 streams. Try another public video post.",
  xMissingVideo: "The selected video is not available in this X post.",
  xLookupFailed:
    "The X post lookup is not available right now. Please try again later.",
  xRateLimited: "X is limiting requests. Please try again later.",
  playlistPreview: "Playlist · {count} videos",
  noPlaylist: "This playlist has no accessible videos.",
  noQualities:
    "This video cannot be downloaded as a video right now. Try downloading just the audio.",
  conversionNote: "The audio is saved as an MP3 on your computer.",
  qualityNote:
    "If your chosen quality cannot be downloaded, uTube saves the best available lower quality.",
  encoderNeeded:
    "FFmpeg is needed to save MP3 audio and higher-quality videos.",
  recent: "Recent downloads",
  viewAll: "View all",
  all: "All",
  active: "Active",
  completed: "Completed",
  attention: "Needs attention",
  filters: "Filter downloads",
  search: "Search downloads",
  noMatches: "No matching downloads",
  clearFilters: "Clear filters",
  trySearch: "Try another search or filter.",
  empty: "No downloads yet",
  emptyDescription:
    "Add a YouTube, X, Instagram, or Facebook link to download a video.",
  sequential: "Downloads run one at a time",
  completedCount: "{count} completed",
  activeCount: "{count} active",
  ready: "Ready to download",
  encoderMissing: "FFmpeg not found",
  preparing: "Getting ready…",
  preview: "Local preview",
  appearance: "Appearance",
  theme: "Theme",
  light: "Light",
  dark: "Dark",
  system: "System",
  language: "Language",
  preferencesHint: "Changes are saved automatically.",
  processing: "Audio & video processing",
  encoderAvailable: "FFmpeg is available",
  encoderPathMissing: "uTube cannot find FFmpeg on this computer.",
  encoderHelp:
    "FFmpeg is a free tool uTube needs to save MP3 audio and higher-quality videos. Use Download FFmpeg below, or install it yourself and restart uTube.",
  ffmpegInSettings: "Download in Settings",
  ffmpegStartupTitle: "Enable MP3 and HD downloads?",
  ffmpegStartupDescription:
    "Download FFmpeg to save MP3 audio and HD videos. You can also do this later in Settings.",
  ffmpegLater: "Not now",
  ffmpegReadyHelp:
    "MP3 audio and higher-quality video downloads are ready to use.",
  ffmpegDownload: "Download FFmpeg",
  ffmpegDownloading: "Downloading FFmpeg…",
  ffmpegInstalling: "Setting up FFmpeg…",
  ffmpegCancel: "Cancel setup",
  ffmpegDownloadNote:
    "About 20–30 MB. Downloaded once and saved for uTube only.",
  ffmpegSource: "Download source & licenses ↗",
  ffmpegSetupFailed:
    "FFmpeg setup did not finish. Check your connection and free space, then try again. You can also install FFmpeg yourself.",
  ffmpegUnsupported:
    "Automatic setup is not available for this device. Install FFmpeg yourself, then restart uTube.",
  about: "About",
  aboutApp: "About uTube",
  versionLabel: "Version",
  appSummary:
    "Keep your favorite YouTube, X, Instagram, and Facebook videos and music close. Save a video or a whole playlist, then watch or listen whenever you want—even offline.",
  appCredit: "Free and open source",
  freeOpenSource: "Free and open source",
  repository: "uTube on GitHub",
  openSourceLicenses: "Open-source licenses",
  desktopLicenseNote:
    "uTube uses the MIT license below. Electron and Chromium notices are distributed in the installation folder as LICENSE and LICENSES.chromium.html. Dependency information is available in the GitHub repository. FFmpeg is installed separately and has its own license.",
  aboutDescription:
    "Videos and playlist downloads stay in your history after closing. Interrupted downloads can be retried from the beginning.",
  interrupted: "Interrupted",
  retryInterrupted:
    "Stopped when the app closed. Retry to download from the beginning.",
  addedAt: "Added {date}",
  historyTitle: "Download history",
  close: "Close",
  historySaveError:
    "Download history could not be saved. Check available disk space and permissions.",
  historyReadError:
    "Download history could not be read. Changes cannot be saved.",
  historyBackup: "Download history could not be restored. A backup was kept.",
  dismissError: "Dismiss error",
  dismissNotice: "Dismiss notification",
  genericError: "Something went wrong. Please try again.",
  desktopOnly: "Open this interface in uTube to use downloads.",
  downloaded: "Downloaded",
  skipped: "Already downloaded",
  waiting: "Waiting in queue",
  cancelled: "Cancelled",
  cancelling: "Cancelling…",
  failed: "Download failed",
  preparingDownload: "Preparing download",
  downloadingVideo: "Downloading video",
  downloadingAudio: "Downloading audio",
  converting: "Converting to MP3",
  merging: "Merging audio & video",
  progress: "Progress for {title}",
  of: "{loaded} of {total}",
  secondsLeft: "{count}s left",
  perSecond: "{size}/s",
  cancelJob: "Cancel {title}",
  retryJob: "Retry {title}",
  showJob: "Show {title} in folder",
  openJob: "Open {title}",
  cancel: "Cancel download",
  retry: "Retry download",
  showFile: "Show in folder",
  openFile: "Open file",
  fileNotReady: "This download is not ready to open.",
  fileMissing: "This file was moved or deleted. Download it again.",
  validURL: "Enter a valid YouTube, X, Instagram, or Facebook URL.",
  timeout: "Loading details took too long. Please try again.",
  connectionLost:
    "The internet connection was lost and did not return in time. Check it, then try again.",
  rejected:
    "The service rejected this download (HTTP {status}). Please try again later.",
  fallback:
    "Could not download {requested}; saved the best working alternative at {actual}.",
  quitTitle: "Downloads are still in progress",
  quitQuestion: "Cancel downloads and quit?",
  quitDetail:
    "You can retry unfinished downloads the next time you open uTube. Each retry starts from the beginning.",
  keepDownloading: "Keep downloading",
  cancelQuit: "Cancel and quit",
};

const ar: Record<keyof typeof en, string> = {
  videoOptions: "خيارات {title}",
  home: "الرئيسية",
  library: "المكتبة",
  downloads: "التنزيلات",
  libraryDescription: "فيديوهاتك وملفاتك الصوتية المحفوظة، جاهزة للتشغيل.",
  libraryEmpty: "لا توجد ملفات محفوظة",
  libraryEmptyDescription: "ستظهر التنزيلات المكتملة هنا.",
  files: "الملفات",
  playlists: "قوائم التشغيل",
  allPlaylists: "كل قوائم التشغيل",
  noPlaylists: "لا توجد قوائم تشغيل محفوظة",
  linkPlaceholder: "ألصق رابط يوتيوب أو X أو إنستغرام أو فيسبوك هنا",
  clearLink: "مسح الرابط",
  closePreview: "إغلاق المعاينة",

  download: "تنزيل جديد",
  queue: "قائمة التنزيلات",
  settings: "الإعدادات",
  navigation: "التنقل الرئيسي",
  downloadTitle: "تنزيل فيديو",
  downloadDescription: "ألصق رابط فيديو من يوتيوب أو X أو إنستغرام أو فيسبوك.",
  queueTitle: "قائمة التنزيلات",
  queueDescription: "الفيديوهات وقوائم التشغيل وسجل التنزيلات المحفوظة.",
  settingsTitle: "الإعدادات",
  settingsDescription: "اختر المظهر واللغة ومجلد التنزيل.",
  link: "رابط يوتيوب أو X أو إنستغرام أو فيسبوك",
  linkHeading: "رابط يوتيوب أو X أو إنستغرام أو فيسبوك",
  find: "عرض الرابط",
  loading: "جارٍ التحميل…",
  shortcut: "الانتقال للرابط: Ctrl / ⌘ L",
  options: "خيارات التنزيل",
  video: "فيديو",
  audio: "صوت فقط",
  videoDescription: "MP4 مع الصوت",
  audioDescription: "MP3 · 192 كيلوبت/ث",
  quality: "دقة الفيديو",
  loadQualities: "أضف رابطًا لعرض دقّات الفيديو المتاحة.",
  saveTo: "الحفظ في",
  loadingFolder: "جارٍ تحميل المجلد…",
  change: "تغيير",
  folder: "مجلد التنزيل",
  chooseFolder: "اختيار مجلد",
  openFolder: "فتح المجلد",
  folderDescription: "تُحفظ كل قائمة تشغيل في مجلد مستقل داخل مجلد التنزيل.",
  start: "أضف رابطًا للبدء",
  downloadVideo: "تنزيل الفيديو",
  downloadAudio: "تنزيل MP3",
  downloadVideos: "تنزيل الفيديوهات ({count})",
  downloadTracks: "تنزيل المقاطع الصوتية ({count})",
  adding: "جارٍ الإضافة…",
  added: "تمت الإضافة إلى قائمة التنزيلات ({count}).",
  selected: "تم تحديد {count}",
  selectAll: "تحديد الكل",
  deselectAll: "إلغاء تحديد الكل",
  videoPreview: "معاينة الفيديو",
  facebookVideoPreview: "فيديو من فيسبوك",
  facebookPostPreview: "فيديو من فيسبوك",
  instagramVideoPreview: "فيديو من إنستغرام",
  instagramPostPreview: "منشور إنستغرام · {count} فيديو",
  xVideoPreview: "فيديو من X",
  xPostPreview: "منشور X · {count} فيديو",
  xUnavailable:
    "هذا المنشور غير متاح أو يتطلب تسجيل الدخول. تُدعم منشورات الفيديو العامة فقط.",
  xNoVideo:
    "لا يحتوي هذا المنشور على فيديو عام قابل للتنزيل. الصور والبث المباشر والروابط الخارجية غير مدعومة.",
  xNoStreams:
    "لا تتوفر لهذا الفيديو ملفات MP4 قابلة للتنزيل. جرّب منشور فيديو عام آخر.",
  xMissingVideo: "الفيديو المحدد غير متاح في هذا المنشور.",
  xLookupFailed: "تعذّر البحث عن منشور X الآن. حاول مجددًا لاحقًا.",
  xRateLimited: "يفرض X حدًا على الطلبات. حاول مجددًا لاحقًا.",
  playlistPreview: "قائمة تشغيل · {count} فيديو",
  noPlaylist: "لا تحتوي قائمة التشغيل على فيديوهات متاحة.",
  noQualities: "يتعذّر تنزيل هذا الفيديو حاليًا. جرّب تنزيل الصوت فقط.",
  conversionNote: "يُحفظ الصوت بصيغة MP3 على جهازك.",
  qualityNote:
    "إذا تعذّر تنزيل الدقة التي اخترتها، يُحفظ الفيديو بأفضل دقة أقل منها.",
  encoderNeeded: "يلزم FFmpeg لحفظ MP3 والفيديو بدقة عالية.",
  recent: "التنزيلات الأخيرة",
  viewAll: "عرض الكل",
  all: "الكل",
  active: "قيد التنزيل",
  completed: "مكتملة",
  attention: "تحتاج إلى مراجعة",
  filters: "تصفية التنزيلات",
  search: "البحث في التنزيلات",
  noMatches: "لا توجد تنزيلات مطابقة",
  clearFilters: "مسح التصفية",
  trySearch: "جرّب بحثًا أو تصفية أخرى.",
  empty: "لا توجد تنزيلات بعد",
  emptyDescription:
    "أضف رابط فيديو عام من يوتيوب أو X أو إنستغرام أو فيسبوك لتنزيله.",
  sequential: "تُنزَّل الملفات واحدًا تلو الآخر",
  completedCount: "المكتمل: {count}",
  activeCount: "قيد التنزيل: {count}",
  ready: "جاهز للتنزيل",
  encoderMissing: "لم يُعثر على FFmpeg",
  preparing: "جارٍ التجهيز…",
  preview: "نسخة تجريبية محلية",
  appearance: "المظهر",
  theme: "السمة",
  light: "فاتح",
  dark: "داكن",
  system: "حسب النظام",
  language: "اللغة",
  preferencesHint: "تُحفظ التغييرات تلقائيًا.",
  processing: "معالجة الصوت والفيديو",
  encoderAvailable: "FFmpeg متوفر",
  encoderPathMissing: "لم يتمكّن uTube من العثور على FFmpeg على جهازك.",
  encoderHelp:
    "FFmpeg برنامج مجاني يحتاجه uTube لحفظ الصوت بصيغة MP3 وتنزيل الفيديو بدقة عالية. استخدم زر تنزيل FFmpeg أدناه، أو ثبّته بنفسك ثم أعد تشغيل uTube.",
  ffmpegInSettings: "التنزيل من الإعدادات",
  ffmpegStartupTitle: "تفعيل تنزيل MP3 والفيديو بدقة عالية؟",
  ffmpegStartupDescription:
    "نزّل FFmpeg لحفظ الصوت بصيغة MP3 والفيديو بدقة عالية. يمكنك تنزيله لاحقًا من الإعدادات.",
  ffmpegLater: "ليس الآن",
  ffmpegReadyHelp: "يمكنك الآن تنزيل الصوت بصيغة MP3 والفيديو بدقة عالية.",
  ffmpegDownload: "تنزيل FFmpeg",
  ffmpegDownloading: "جارٍ تنزيل FFmpeg…",
  ffmpegInstalling: "جارٍ إعداد FFmpeg…",
  ffmpegCancel: "إلغاء الإعداد",
  ffmpegDownloadNote:
    "حجمه نحو ٢٠–٣٠ ميغابايت. يُنزّل مرة واحدة ويُحفظ لاستخدام uTube فقط.",
  ffmpegSource: "مصدر التنزيل والتراخيص ↗",
  ffmpegSetupFailed:
    "لم يكتمل إعداد FFmpeg. تحقّق من الاتصال والمساحة المتاحة ثم حاول مجددًا. يمكنك أيضًا تثبيته بنفسك.",
  ffmpegUnsupported:
    "الإعداد التلقائي غير متاح لهذا الجهاز. ثبّت FFmpeg بنفسك ثم أعد تشغيل uTube.",
  about: "حول التطبيق",
  aboutApp: "عن uTube",
  versionLabel: "الإصدار",
  appSummary:
    "احتفظ بفيديوهاتك وموسيقاك المفضلة من يوتيوب وX وإنستغرام وفيسبوك. نزّل فيديو أو قائمة تشغيل كاملة، وشاهد أو استمع وقتما تحب، حتى بدون إنترنت.",
  appCredit: "مجاني ومفتوح المصدر",
  freeOpenSource: "مجاني ومفتوح المصدر",
  repository: "uTube على GitHub",
  openSourceLicenses: "تراخيص المصادر المفتوحة",
  desktopLicenseNote:
    "يستخدم uTube ترخيص MIT الموضح أدناه. توجد إشعارات Electron وChromium في مجلد التثبيت باسم LICENSE وLICENSES.chromium.html. تتوفر معلومات الاعتماديات في مستودع GitHub. يُثبّت FFmpeg بشكل منفصل وله ترخيصه الخاص.",
  aboutDescription:
    "تبقى الفيديوهات وتنزيلات قوائم التشغيل في السجل بعد إغلاق التطبيق. يمكن إعادة محاولة التنزيلات المتوقفة من البداية.",
  interrupted: "توقّف التنزيل",
  retryInterrupted: "توقّف عند إغلاق التطبيق. أعد المحاولة للتنزيل من البداية.",
  addedAt: "أُضيف في {date}",
  historyTitle: "سجل التنزيلات",
  close: "إغلاق",
  historySaveError:
    "تعذّر حفظ سجل التنزيلات. تحقّق من مساحة القرص وصلاحيات الكتابة.",
  historyReadError: "تعذّرت قراءة سجل التنزيلات. لا يمكن حفظ التغييرات.",
  historyBackup: "تعذّرت استعادة سجل التنزيلات. احتُفظ بنسخة احتياطية.",
  dismissError: "إغلاق رسالة الخطأ",
  dismissNotice: "إغلاق الإشعار",
  genericError: "حدث خطأ. يرجى المحاولة مجددًا.",
  desktopOnly: "افتح هذه الواجهة في تطبيق uTube لبدء التنزيل.",
  downloaded: "تم التنزيل",
  skipped: "تم تنزيله مسبقًا",
  waiting: "في انتظار التنزيل",
  cancelled: "أُلغي التنزيل",
  cancelling: "جارٍ الإلغاء…",
  failed: "فشل التنزيل",
  preparingDownload: "جارٍ تجهيز التنزيل",
  downloadingVideo: "جارٍ تنزيل الفيديو",
  downloadingAudio: "جارٍ تنزيل الصوت",
  converting: "جارٍ التحويل إلى MP3",
  merging: "جارٍ دمج الصوت والفيديو",
  progress: "تقدّم تنزيل {title}",
  of: "{loaded} من {total}",
  secondsLeft: "متبقٍ {count} ث",
  perSecond: "{size}/ث",
  cancelJob: "إلغاء {title}",
  retryJob: "إعادة محاولة {title}",
  showJob: "إظهار {title} في المجلد",
  openJob: "فتح {title}",
  cancel: "إلغاء التنزيل",
  retry: "إعادة المحاولة",
  showFile: "إظهار في المجلد",
  openFile: "فتح الملف",
  fileNotReady: "هذا التنزيل غير جاهز للفتح.",
  fileMissing: "نُقل الملف أو حُذف. نزّله مجددًا.",
  validURL: "أدخل رابط يوتيوب أو X أو إنستغرام أو فيسبوك صالحًا.",
  timeout: "استغرق تحميل التفاصيل وقتًا طويلًا. حاول مجددًا.",
  connectionLost: "انقطع الاتصال بالإنترنت ولم يعد في الوقت المناسب. تحقّق منه ثم حاول مجددًا.",
  rejected: "رفضت الخدمة هذا التنزيل (HTTP {status}). حاول لاحقًا.",
  fallback: "تعذّر تنزيل {requested}؛ حُفظت أفضل جودة بديلة متاحة: {actual}.",
  quitTitle: "لا تزال هناك تنزيلات جارية",
  quitQuestion: "هل تريد إلغاء التنزيلات والخروج؟",
  quitDetail:
    "يمكنك إعادة محاولة التنزيلات غير المكتملة عند فتح uTube مجددًا. تبدأ كل محاولة من البداية.",
  keepDownloading: "متابعة التنزيل",
  cancelQuit: "إلغاء التنزيلات والخروج",
};

export type TextKey = keyof typeof en;
const dictionaries: Record<Language, Record<TextKey, string>> = { en, ar };
export function translator(language: Language) {
  const messages = dictionaries[language] || en;
  return (key: TextKey, values: Record<string, string | number> = {}) =>
    messages[key].replace(/\{(\w+)\}/g, (_, name) =>
      typeof values[name] === "number"
        ? new Intl.NumberFormat(language).format(values[name])
        : String(values[name] ?? `{${name}}`),
    );
}

export function localizeError(value: unknown, language: Language) {
  const t = translator(language);
  const text =
    value instanceof Error
      ? value.message
      : typeof value === "string"
        ? value
        : t("genericError");
  if (text.includes('SERVICE_UNAVAILABLE')) return updateCopy[language].serviceBlocked;
  if (text.includes('UPDATE_INSTALLING')) return updateCopy[language].updateBusy;
  if (language === "en") return text;
  const direct = (Object.keys(en) as TextKey[]).find((key) => en[key] === text);
  if (direct) return t(direct);
  if (
    /valid YouTube (?:or X (?:post )?)?URL|No valid video or playlist/.test(
      text,
    )
  )
    return t("validURL");
  if (/connection was lost/.test(text)) return t("connectionLost");
  if (/Loading details took too long|timed out|timeout/i.test(text))
    return t("timeout");
  if (/requires FFmpeg|Install ffmpeg/.test(text)) return t("encoderNeeded");
  if (/not ready to open/.test(text)) return t("fileNotReady");
  if (/moved or deleted/.test(text)) return t("fileMissing");
  const status = text.match(/HTTP (\d+)/);
  if (status) return t("rejected", { status: status[1] });
  const fallback = text.match(
    /Could not download (.+?); saved the best working alternative at (.+)\./,
  );
  if (fallback)
    return t("fallback", { requested: fallback[1], actual: fallback[2] });
  return text;
}
