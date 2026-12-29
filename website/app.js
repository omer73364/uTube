const desktopVersions = { linux: "2.6.1", windows: "2.6.1", macos: "2.6.1" };
const arabic = {
  skip: "انتقل إلى المحتوى",
  home: "uTube — الصفحة الرئيسية",
  navigation: "التنقل الرئيسي",
  navDesktop: "سطح المكتب",
  navAndroid: "أندرويد",
  enlargeDesktop: "تكبير صورة سطح المكتب",
  enlargeMobile: "تكبير صورة أندرويد",
  enlargeCli: "تكبير صورة سطر الأوامر",
  screenshotDialog: "صورة التطبيق",
  closeScreenshot: "إغلاق الصورة",
  navCli: "سطر الأوامر",
  release: "متاح الآن لأندرويد · 2.6.1",
  heroFirst: "uTube",
  heroSecond: "لتنزيل الفيديو والصوت",
  heroDescription:
    "نزّل فيديوهات عامة من يوتيوب وX وإنستغرام وفيسبوك، أو احفظ الصوت بصيغة MP3. من هاتفك أو حاسوبك أو سطر الأوامر. تبقى الملفات على جهازك.",
  heroDownload: "تنزيل التطبيق",
  heroCli: "نسخة سطر الأوامر",
  heroNote: "مجاني ومفتوح المصدر · أندرويد وWindows وmacOS وLinux",
  previewLabel: "مكتبتك على سطح المكتب",
  desktopCaption: "واجهة التطوير لسطح المكتب · مكتبة توضيحية",
  featuresTitle: "ميزات التطبيق",
  featureOneTitle: "تنزيل الفيديوهات وقوائم التشغيل",
  featureOneText:
    "نزّل فيديو عامًا، أو قائمة تشغيل يوتيوب كاملة، أو مقاطع تختارها منها. تُحفظ ملفات كل قائمة في مجلد خاص بها.",
  featureTwoTitle: "فيديو MP4 أو صوت MP3",
  featureTwoText:
    "احفظ الفيديو بالدقة التي تختارها، أو نزّل الصوت فقط للاستماع إليه لاحقًا.",
  featureThreeTitle: "سجل تنزيلات محفوظ",
  featureThreeText:
    "ابحث في تنزيلاتك السابقة، وافتح الملفات المحفوظة، وأعد محاولة التنزيلات المتوقفة. يبقى السجل محفوظًا على جهازك.",
  downloadTitle: "تنزيل uTube لسطح المكتب",
  downloadIntro: "اختر نظام جهازك، ثم نزّل ملف التثبيت المناسب.",
  versionLine: "الإصدار 2.6.1 · سطح المكتب",
  releaseNotes: "ملاحظات الإصدار",
  osLabel: "نظام التشغيل",
  unsigned:
    "ملفات التطبيق غير موقّعة رقميًا، ونسخة macOS لم تحصل على توثيق Apple. قد يعرض النظام تنبيهًا عند فتحها.",
  installGuide: "دليل التثبيت والتحقق من سلامة الملفات ↗",
  cliTitle: "من سطر الأوامر أيضًا",
  cliIntro:
    "ثبّت النسخة باستخدام npm، ثم شغّل utube لفتح القائمة التفاعلية. يمكنك أيضًا إدخال رابط الفيديو والدقة المطلوبة مباشرة في الأمر.",
  cliRequirements:
    "تحتاج إلى Node.js 20 أو أحدث. يعرض uTube تنزيل FFmpeg لحفظ MP3 والفيديو بدقة عالية عند الحاجة.",
  cliDocs: "دليل الأوامر",
  copyLabel: "نسخ أمر التثبيت",
  copy: "نسخ",
  terminalNote:
    "واجهة التطوير الحالية · تنزيل حقيقي. قوائم سطر الأوامر بالإنجليزية.",
  faqTitle: "المساعدة ومتطلبات التشغيل",
  faqOneTitle: "ماذا لو تعذّر تنزيل الفيديو بالدقة المطلوبة؟",
  faqOneText:
    "يحاول uTube التنزيل بالدقة التي اخترتها أولًا. إذا تعذّر ذلك، ينتقل إلى أفضل دقة متاحة أقل من المطلوبة، ويعرض دقة الملف المحفوظ.",
  faqTwoTitle: "هل أحتاج إلى تثبيت برامج إضافية؟",
  faqTwoText:
    "يعمل تطبيق أندرويد دون برامج إضافية. على سطح المكتب، نزّل FFmpeg من الإعدادات لحفظ MP3 والفيديوهات التي تحتاج إلى دمج الصوت. يثبّته ملف Debian تلقائيًا.",
  faqThreeTitle: "هل تبقى الملفات والسجل بعد إغلاق التطبيق؟",
  faqThreeText:
    "تبقى الملفات في المجلد الذي اخترته، ويحتفظ تطبيقا سطح المكتب وأندرويد بسجل التنزيلات على جهازك. إذا انقطع الاتصال لفترة قصيرة، ينتظر uTube ثم يكمل التنزيل تلقائيًا. يمكنك إعادة محاولة التنزيلات المتوقفة يدويًا؛ وتبدأ كل محاولة من البداية.",
  faqFourTitle: "كيف أحدّث التطبيق؟",
  faqFourText:
    "على سطح المكتب وأندرويد، افتح الإعدادات واختر «التحقّق من التحديثات». ينزّل uTube الإصدار الجديد، ثم يطلب منك النظام تأكيد التثبيت. تُستبدل نسخ AppImage وZIP يدويًا. لتحديث نسخة سطر الأوامر، نفّذ أمر التثبيت مجددًا.",
  footerText: "مجاني ومفتوح المصدر · بترخيص MIT",
  reportIssue: "الإبلاغ عن مشكلة",
  windowsDescription: "Windows · معالجات x64",
  linuxDescription: "Linux · معالجات x64",
  macosDescription: "macOS · اختر نوع المعالج",
  setup: "ملف التثبيت",
  portable: "ملف ZIP مضغوط",
  deb: "حزمة Debian / Ubuntu",
  appimage: "ملف AppImage",
  apple: "معالجات Apple Silicon",
  intel: "معالجات Intel",
  windowsDependency:
    "لحفظ الصوت بصيغة MP3 والفيديو بدقة عالية، اختر تنزيل FFmpeg من إعدادات التطبيق.",
  linuxDependency:
    "يثبّت ملف Debian / Ubuntu برنامج FFmpeg تلقائيًا. عند استخدام AppImage أو ZIP، اختر تنزيل FFmpeg من الإعدادات لحفظ MP3 والفيديو بدقة عالية.",
  macosDependency:
    "اختر Apple Silicon لأجهزة Mac بمعالج من سلسلة M، أو Intel للأجهزة بمعالج Intel. لحفظ MP3 والفيديو بدقة عالية، اختر تنزيل FFmpeg من إعدادات التطبيق.",
  copied: "تم النسخ",
  copyFailed: "تعذّر النسخ. حدّد الأمر وانسخه يدويًا.",
  copySuccess: "تم نسخ أمر التثبيت.",
  themeDark: "التبديل إلى الوضع الداكن",
  themeLight: "التبديل إلى الوضع الفاتح",
  downloadFor: "تنزيل لنظام",
  screenshot:
    "مكتبة uTube لسطح المكتب بالعربية بالوضع الفاتح مع بطاقات الفيديو والثيم الأحمر",
  cliScreenshot:
    "جلسة حقيقية في سطر الأوامر تعرض معلومات الفيديو وإطارات حمراء وتنزيلًا مكتملًا",
  androidEyebrow: "uTube لأندرويد",
  androidTitle: "uTube الذي تعرفه.<br />على هاتفك أيضًا.",
  androidIntro:
    "شارك رابط فيديو من أحد التطبيقات المدعومة، واختر الفيديو أو الصوت، ودع uTube يتولى التنزيل. افتح ملفاتك المحفوظة متى شئت.",
  androidFeatureOne: "تنزيل في الخلفية ومكتبة تحتفظ بما نزّلته.",
  androidFeatureTwo: "دقّات متعددة وقوائم تشغيل وصوت بصيغة MP3.",
  androidFeatureThree:
    "بالعربية والإنجليزية، مع الوضع الفاتح والداكن مثل تطبيق سطح المكتب.",
  androidShareFeature: "نزّل من التطبيقات المدعومة: شارك، اختر، وابدأ.",
  androidDownload: "تنزيل لأندرويد",
  androidUniversal: "نسخة لجميع الأجهزة المدعومة. تريد ملفًا أصغر؟",
  androidOtherVersions: "عرض النسخ الأخرى ←",
  androidRequirements: "الإصدار 2.6.1 · أندرويد 10 أو أحدث · ARM64 وx86-64",
  androidNotes: "التثبيت والتحقق من الملفات وملاحظات الإصدار ↗",
  mobileCaption: "لقطة من هاتف أندرويد",
  mobileScreenshot:
    "واجهة تطبيق uTube لأندرويد مع معاينة الفيديو واختيار الصيغة والدقة",
};
const english = {
  windowsDescription: "Windows · x64 computers",
  linuxDescription: "Linux · x64 computers",
  macosDescription: "macOS · processor type",
  setup: "Windows installer",
  portable: "ZIP archive",
  deb: "Debian / Ubuntu package",
  appimage: "AppImage",
  apple: "Apple Silicon",
  intel: "Intel",
  windowsDependency:
    "For MP3 audio and higher-quality videos, choose Download FFmpeg in the app’s Settings.",
  linuxDependency:
    "The Debian / Ubuntu installer also installs FFmpeg. In AppImage or ZIP, use Download FFmpeg in Settings for MP3 audio and HD video.",
  macosDependency:
    "Choose Apple Silicon for Macs with an M-series chip, or Intel for Intel-based Macs. For MP3 audio and higher-quality videos, choose Download FFmpeg in the app’s Settings.",
  copied: "Copied!",
  copyFailed: "Could not copy. Select the command and copy it manually.",
  copySuccess: "Installation command copied.",
  themeDark: "Switch to dark mode",
  themeLight: "Switch to light mode",
  downloadFor: "Download for",
  screenshot:
    "uTube Desktop library with video cards, playlist groups, and the red app theme",
  mobileScreenshot:
    "The signed uTube Android app previewing a real video, with format and quality controls",
};
// Preserve the HTML's readable English copy as the default catalog.
for (const node of document.querySelectorAll("[data-i18n]"))
  english[node.dataset.i18n] = node.innerHTML;
for (const node of document.querySelectorAll("[data-i18n-aria]"))
  english[node.dataset.i18nAria] = node.getAttribute("aria-label");
for (const node of document.querySelectorAll("[data-i18n-alt]"))
  english[node.dataset.i18nAlt] = node.alt;
const catalog = { en: english, ar: arabic };
const readPreference = (key) => {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
};
const savePreference = (key, value) => {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* Browsing without storage remains supported. */
  }
};
let language = readPreference("utube-site-language") === "ar" ? "ar" : "en";
const systemDark = matchMedia("(prefers-color-scheme: dark)");
let selectedTheme = readPreference("utube-site-theme");
if (!["light", "dark"].includes(selectedTheme)) selectedTheme = null;
let theme = selectedTheme || (systemDark.matches ? "dark" : "light");
const androidDevice = /Android/i.test(navigator.userAgent);
const agent = `${navigator.userAgentData?.platform || navigator.platform || ""} ${navigator.userAgent}`;
let platform = /Windows/i.test(agent)
  ? "windows"
  : /Mac/i.test(agent)
    ? "macos"
    : /Linux/i.test(agent) && !/Android/i.test(agent)
      ? "linux"
      : "unknown";
const knownPlatform = platform !== "unknown";
if (!knownPlatform) platform = "linux";
const t = (key) => catalog[language][key] || english[key] || key;
const filename = (system, architecture, extension) =>
  `uTube-Desktop-${desktopVersions[system]}-${system}-${architecture}${extension}`;
const formats = {
  linux: [
    ["deb", "x64", ".deb", "DEB"],
    ["appimage", "x64", ".AppImage", "AppImage"],
    ["portable", "x64", ".zip", "ZIP"],
  ],
  windows: [
    ["setup", "x64", "-Setup.exe", "EXE"],
    ["portable", "x64", ".zip", "ZIP"],
  ],
  macos: [
    ["apple", "arm64", ".dmg", "DMG · arm64"],
    ["intel", "x64", ".dmg", "DMG · x64"],
    ["apple", "arm64", ".zip", "ZIP · arm64"],
    ["intel", "x64", ".zip", "ZIP · x64"],
  ],
};
function renderDownloads() {
  document.querySelector('[data-i18n="versionLine"]').textContent = t(
    "versionLine",
  ).replace("2.6.1", desktopVersions[platform]);
  document.querySelector("#desktop-release-notes").href =
    `https://github.com/omer73364/uTube/releases/tag/v${desktopVersions[platform]}`;
  const links = document.querySelector("#download-links");
  links.replaceChildren();
  for (const [label, architecture, extension, type] of formats[platform]) {
    const link = document.createElement("a");
    link.className = "download-link";
    link.href =
      `https://github.com/omer73364/uTube/releases/download/v${desktopVersions[platform]}/` +
      filename(platform, architecture, extension);
    const title = document.createElement("strong");
    title.textContent = t(label);
    const format = document.createElement("small");
    format.textContent = type;
    format.dir = "ltr";
    const arrow = document.createElement("span");
    arrow.textContent = "↓";
    arrow.setAttribute("aria-hidden", "true");
    link.append(title, format, arrow);
    links.append(link);
  }
  document.querySelector("#platform-description").textContent = t(
    `${platform}Description`,
  );
  document.querySelector("#dependency-note").textContent = t(
    `${platform}Dependency`,
  );
  document
    .querySelector("#platform-panel")
    .setAttribute("aria-labelledby", `tab-${platform}`);
  for (const tab of document.querySelectorAll("[data-platform]")) {
    const selected = tab.dataset.platform === platform;
    tab.setAttribute("aria-selected", String(selected));
    tab.tabIndex = selected ? 0 : -1;
  }
}
function renderTheme() {
  document.documentElement.dataset.theme = theme;
  document
    .querySelector("#theme")
    .setAttribute(
      "aria-label",
      t(theme === "dark" ? "themeLight" : "themeDark"),
    );
  document.querySelector("#theme svg").innerHTML =
    theme === "dark"
      ? '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/>'
      : '<path d="M20.7 13A8.5 8.5 0 0 1 11 3.3 8.5 8.5 0 1 0 20.7 13Z"/>';
  document.querySelector('meta[name="theme-color"]').content =
    theme === "dark" ? "#211a1b" : "#faf8f7";
}
function renderLanguage() {
  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  for (const node of document.querySelectorAll("[data-i18n]"))
    node.innerHTML = t(node.dataset.i18n);
  for (const node of document.querySelectorAll("[data-i18n-aria]"))
    node.setAttribute("aria-label", t(node.dataset.i18nAria));
  for (const node of document.querySelectorAll("[data-i18n-alt]"))
    node.alt = t(node.dataset.i18nAlt);
  const mobileImage = document.querySelector("#mobile-image");
  mobileImage.src =
    language === "ar"
      ? "./assets/mobile-device-ar.jpg"
      : "./assets/mobile-device.jpg";
  mobileImage.alt = t("mobileScreenshot");
  const heroMobile = document.querySelector("#hero-mobile-image");
  heroMobile.src = mobileImage.src;
  heroMobile.alt = mobileImage.alt;
  const button = document.querySelector("#language");
  button.textContent = language === "en" ? "العربية" : "English";
  button.lang = language === "en" ? "ar" : "en";
  button.setAttribute(
    "aria-label",
    language === "en" ? "Switch to Arabic" : "التبديل إلى الإنجليزية",
  );
  const image = document.querySelector("#desktop-image");
  image.src =
    language === "ar"
      ? "./assets/desktop-ar-light.png"
      : "./assets/desktop-light.png";
  image.alt = t("screenshot");
  document.title =
    language === "en"
      ? "uTube — Video & audio downloader"
      : "uTube — تنزيل الفيديو والصوت";
  document.querySelector('meta[name="description"]').content =
    language === "en"
      ? "Download public videos and MP3 audio from YouTube, X, Instagram, and Facebook with uTube for Android, desktop, and your terminal."
      : "نزّل فيديوهات يوتيوب وقوائم التشغيل وملفات MP3 باستخدام تطبيق uTube لأندرويد وWindows وmacOS وLinux وسطر الأوامر.";
  if (androidDevice) {
    document.querySelector("#hero-download").href = "#android";
    document.querySelector("#hero-download [data-i18n]").textContent =
      t("androidDownload");
  } else if (knownPlatform)
    document.querySelector("#hero-download [data-i18n]").textContent =
      `${t("downloadFor")} ${platform === "windows" ? "Windows" : platform === "macos" ? "macOS" : "Linux"}`;
  document.querySelector("#copy-status").textContent = "";
  renderTheme();
  renderDownloads();
}
document.querySelector("#language").addEventListener("click", () => {
  language = language === "en" ? "ar" : "en";
  savePreference("utube-site-language", language);
  renderLanguage();
});
document.querySelector("#theme").addEventListener("click", () => {
  theme = theme === "dark" ? "light" : "dark";
  selectedTheme = theme;
  savePreference("utube-site-theme", theme);
  renderTheme();
});
systemDark.addEventListener("change", (event) => {
  if (!selectedTheme) {
    theme = event.matches ? "dark" : "light";
    renderTheme();
  }
});
const tabs = [...document.querySelectorAll("[data-platform]")];
for (const tab of tabs) {
  tab.addEventListener("click", () => {
    platform = tab.dataset.platform;
    renderDownloads();
  });
  tab.addEventListener("keydown", (event) => {
    const direction = document.documentElement.dir === "rtl" ? -1 : 1;
    const index = tabs.indexOf(tab);
    let next;
    if (event.key === "ArrowRight")
      next = (index + direction + tabs.length) % tabs.length;
    if (event.key === "ArrowLeft")
      next = (index - direction + tabs.length) % tabs.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = tabs.length - 1;
    if (next !== undefined) {
      event.preventDefault();
      tabs[next].click();
      tabs[next].focus();
    }
  });
}
let copyTimer;
document.querySelector("#copy-command").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(
      document.querySelector("#install-command").textContent,
    );
    document.querySelector("#copy-command span").textContent = t("copied");
    document.querySelector("#copy-status").textContent = t("copySuccess");
    clearTimeout(copyTimer);
    copyTimer = setTimeout(() => {
      document.querySelector("#copy-command span").textContent = t("copy");
    }, 2000);
  } catch {
    document.querySelector("#copy-status").textContent = t("copyFailed");
  }
});
renderLanguage();

const screenshotDialog = document.querySelector("#screenshot-dialog");
for (const button of document.querySelectorAll("[data-image]")) {
  button.addEventListener("click", () => {
    const source = document.getElementById(button.dataset.image);
    const enlarged = document.querySelector("#enlarged-image");
    enlarged.src = source.src;
    enlarged.alt = source.alt;
    screenshotDialog.showModal();
  });
}
screenshotDialog.addEventListener("click", (event) => {
  if (event.target === screenshotDialog) screenshotDialog.close();
});
