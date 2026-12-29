# Changelog

## 2.6.1 — 2026-12-29

- Restore public X/Twitter downloads in every app. When X refuses the post lookup, uTube now asks FxTwitter (`api.fxtwitter.com`) for the video links; the media still comes from X.
- Say when the X lookup itself is unavailable instead of reporting that the post requires sign-in.
- Survive short connection drops in every app: wait up to two minutes for the connection, then continue instead of failing. Android, desktop, and CLI continue YouTube downloads from the same point; iPhone restarts the current stream.
- Ask YouTube, X, Instagram, or Facebook for new links when the current ones are refused, before settling for a lower quality.
- Say on Android that a single file could not be downloaded, and why, instead of implying that part of it was saved.

## 2.6.0 — 2026-10-29

- Add signed in-app update checks, verified installer downloads, progress, cancellation, and installer handoff on desktop and Android, with English/Arabic notices and release information.
- Add signed provider-status notices so unavailable services can pause new work while other providers continue.
- Notify CLI users about newer npm releases at startup, through the menu, and with `utube --check-updates`.
- Show download sizes in quality choices across all apps, including header-based size checks for Facebook and Instagram when metadata does not include them.
- Simplify mobile update settings, match desktop/mobile themes, and offer stopping the current download only while a transfer is active.
- Configure the production update trust root and signed feed; existing users need one manual installation to receive future in-app updates.

## 2.5.0 — 2026-10-28

- Add public Facebook videos and Reels across desktop, Android, and CLI, including share/fb.watch links, MP3 conversion, SD/HD choices and fallback, thumbnails, and Android sharing.

- Add public Instagram Reel and video-post downloads to desktop, Android, and CLI, including video carousels, MP3 conversion, safe thumbnails, fresh media links, and Android sharing.

- Add public X/Twitter video downloads across Android, CLI, and the Windows/macOS/Linux desktop app, with a shared metadata parser, native MP4 quality selection, MP3 extraction, and multi-video post selection.
- Extend Android share/browser intents, fresh-link background preparation, native byte-range transfers, persistent thumbnails, retry, and English/Arabic messages to X posts.
- Keep metadata/media hosts restricted and cancellation IDs unique across foreground and background provider requests.
- Support collecting Intel macOS artifacts from Apple Silicon builds without mixing architectures.

## 2.4.0 — 2026-10-26

- Offer optional, verified FFmpeg downloads for desktop and CLI without bundling it in installers or changing system settings.
- Add startup setup prompts, cancellation/retry, clearer progress, and direct links to desktop FFmpeg settings; return Home after successful setup.
- Add English/Arabic About screens, app version information, GitHub links, and open-source licenses.
- Use uTube as the installed app name and align Android, desktop, and CLI versions.
- Publish signed Android APKs for ARM64, x86-64, and a universal download, with matching source archives and verification information.
- Improve English and Arabic wording, website typography, app screenshots, and the combined desktop/mobile/CLI header preview.
- Keep Windows/macOS signing checks enabled. Publish explicitly approved Windows/macOS unsigned previews with security-prompt and notarization notices; future publication still requires approval.

## 2.3.0 — 2026-10-24

- Bring the red uTube identity to the CLI, desktop, website, and Android app.
- Refresh the desktop with Home, Library, Downloads, thumbnail cards, playlist groups, a floating navigation bar, and per-video action menus.
- Improve desktop layout widths, folder controls, quality labels, Arabic alignment, and warm dark colors.
- Show richer video details in the CLI and keep download, audio, and merge stages in one steady progress display. CLI thumbnails are intentionally removed.
- Update the English/Arabic website with matching light/dark themes, real app screenshots, full-size image previews, and signed Android download links.
- Publish Linux x64 DEB, AppImage, and ZIP packages. Windows/macOS remain at 2.2.0 until trusted signing is configured; public release checks remain enforced.
- Android 1.0.0 is available as a separate signed APK release with checksums, a verification report, and media-library sources.

- Block future public Windows/macOS releases unless the packaged app and Windows installer pass native signature checks; macOS must also pass Gatekeeper and have a stapled notarization ticket. Signing accounts and provider integration are still required.

- Bundle YouTube.js and its dependencies with the desktop worker so installed apps can inspect and download videos without the source checkout.
- Test an isolated copy of the packaged app against the real YouTube client with network access blocked; run this check before Linux release artifacts can be published.

## 2.2.0 — 2026-10-21

- Introduce the first public desktop preview with Debian, AppImage, Windows Setup, macOS DMG, and portable ZIP packaging.
- Build native platform artifacts through GitHub Actions and include versioned filenames and SHA-256 checksums.
- Install FFmpeg automatically with the Debian package; other platforms require a separate FFmpeg installation.

- Keep desktop videos and playlist downloads across restarts with saved metadata, file actions, playlist search, and retryable interrupted downloads.
- Write history atomically, flush it before closing, and preserve damaged history in a backup.

- Simplify the desktop with a compact layout, neutral colors, saved light/dark/system appearance, and English/Arabic language choices with RTL support.
- Open completed downloads in the default media application, with a separate action to reveal their containing folder.
- Add queue search and status filters, a link-input keyboard shortcut, and quick access to the download folder.

- Keep requested video quality across retries, try alternate encodings and HD-capable clients, and reduce rejected byte ranges before abandoning a stream.
- After exhausting the requested resolution across clients, try lower qualities from highest to lowest and report the quality successfully saved.

- Add an Electron desktop preview with video and playlist previews, item selection, MP4/MP3 downloads, folder settings, and a visible download queue.
- Support cancelling and retrying desktop jobs, safe shutdown, and missing-FFmpeg guidance.
- Share the download engine between CLI and desktop with explicit inputs, progress events, and cancellation cleanup.
- Add desktop integration checks and local Linux packaging.

## 2.1.0 — 2026-10-20

- Add MP3 downloads for single videos and selected playlist items through `--audio` / `-a` and the interactive menu.
- Convert audio to 192 kbps MP3 with title metadata using FFmpeg.
- Reuse stream retries, client fallback, safe filenames, and cleanup in audio mode.
- Match resolution requests such as 720p to available high-frame-rate variants such as 720p60.
- Add real FFmpeg/FFprobe coverage for MP3 output and 480p, 720p, and 1080p merging.

## 2.0.0 — 2026-10-19

uTube returns with a new terminal interface and repaired YouTube downloads.

### Added

- An interactive home menu, editable download folder, and repeat-download sessions.
- Rounded panels, color accents, status badges, transfer progress, and playlist summaries.
- Download-all and individual playlist selection.
- FFmpeg merging for MP4 qualities with separate video and audio.
- Ranged transfers, safe chunk retries, refreshed links, and alternate-client fallback.
- Regression tests for CLI commands, settings, playlist renderers, cleanup, and transfers.

### Fixed

- Playlists incorrectly reported as empty when YouTube returns newer lockup renderers.
- Stream rejections reported only as a generic non-2xx error.
- Unsafe output filenames, incorrect quality fallback, and incomplete download cleanup.
- Local commands depending on an internet connection.

### Changed

- Requires Node.js 20 or newer. FFmpeg is needed for separate-stream merging.
- Updated YouTube.js to 18.2.x and removed the Babel build step.
- Settings are saved in the user's config directory.
- Updates are manual; automatic global npm updates have been removed.
- Output filenames include the video ID. Existing 1.x filenames may be downloaded again.
- An alternate client may provide a different quality; uTube reports the actual resolution.

Live video and playlist-item downloads were verified on Linux, including the three previously failing playlist videos. All 13 regression tests pass. Windows and macOS need broader verification.
