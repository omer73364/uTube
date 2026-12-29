import { buildSizeEstimates } from './file-size.js';
import { checkAbort, withAbort, abortError } from "./cancellation.js";
import fs from "node:fs";
import path from "node:path";
import { setTimeout as delay } from "node:timers/promises";
import { spawn } from "node:child_process";
import { qualityValue, videoFormats, selectFormat, selectAudioFormat, matchingVideoFormats, lowerVideoFormats } from "./formats.js";
import { saveStream, downloadFormat, streamStatus, retryableStreamError, connectionRetry, CONNECTION_WAIT } from "./streams.js";
import { specialRemover, availavleQualities } from "./urls.js";
import { getPlaylist } from "./playlist.js";
import { parseMediaURL, isXVideoID, isInstagramVideoID, isFacebookVideoID, isProgressiveVideoID } from './media-source.js';
import { createFacebookClient } from './facebook.js';
import { createInstagramClient } from './instagram.js';
import { createXClient } from './x.js';

const ffmpeg = (args, executable = "ffmpeg", signal) => new Promise((resolve, reject) => {
  try { checkAbort(signal); } catch (error) { reject(error); return; }
  const child = spawn(executable, args, { stdio: ["ignore", "ignore", "pipe"], windowsHide: true });
  let killTimer;
  const cancel = () => {
    child.kill('SIGTERM');
    killTimer = setTimeout(() => child.kill('SIGKILL'), 2000);
    killTimer.unref();
  };
  signal?.addEventListener('abort', cancel, { once: true });
  if (signal?.aborted) cancel();
  let detail = "";
  child.stderr.on("data", (data) => { detail = (detail + data).slice(-2000); });
  child.on("error", (err) => reject(new Error(err.code === "ENOENT" ? "This download requires FFmpeg. Install ffmpeg and try again." : err.message)));
  child.on("close", (code) => {
    signal?.removeEventListener('abort', cancel);
    clearTimeout(killTimer);
    if (signal?.aborted) reject(abortError());
    else if (code === 0) resolve();
    else reject(new Error(`FFmpeg failed: ${detail}`));
  });
});

const downloadAttempt = async ({ item, playlistTitle: listTitle, quality, selectedFormat, info: suppliedInfo, audio: audioOnly = false, folder: destination, ffmpegPath, onEvent: emit, signal, connectionWait }, getVideoData) => {
  checkAbort(signal);
  const info = suppliedInfo || await getVideoData(item.id);
  const format = selectedFormat || (audioOnly ? selectAudioFormat(info) : selectFormat(info, quality));
  const folder = path.resolve(destination, ...(listTitle ? [specialRemover(listTitle)] : []));
  await fs.promises.mkdir(folder, { recursive: true });
  const title = specialRemover(String(item.title || info.basic_info?.title || item.id));
  const target = path.join(folder, `${title} [${item.id}].${audioOnly ? "mp3" : "mp4"}`);
  if (fs.existsSync(target)) { emit({ type: "skipped", path: target }); return { status: "skipped", path: target }; }
  const temp = await fs.promises.mkdtemp(path.join(folder, ".utube-"));
  try {
    if (audioOnly || !format.has_audio) await ffmpeg(["-version"], ffmpegPath, signal);
    emit({ type: "start", title, folder, format: audioOnly ? "mp3" : "mp4", quality: format.quality_label });
    const transfer = async (stage, media, filename) => {
      const stream = await downloadFormat(info, media, signal, connectionWait);
      emit({ type: "stage", stage, total: Number(media.content_length) || undefined });
      await saveStream(stream, filename, (loaded) => emit({ type: "progress", stage, loaded, total: Number(media.content_length) || undefined }), signal);
    };
    const source = path.join(temp, audioOnly ? "source.media" : "video.mp4");
    await transfer(audioOnly ? "audio" : "video", format, source);
    let result = source;
    if (audioOnly) {
      result = path.join(temp, "audio.mp3");
      emit({ type: "stage", stage: "converting" });
      await ffmpeg([
        "-nostdin", "-y", "-i", source, "-map", "0:a:0", "-vn",
        "-c:a", "libmp3lame", "-b:a", "192k", "-metadata", `title=${String(item.title || info.basic_info?.title || item.id)}`, result,
      ], ffmpegPath, signal);
    } else if (!format.has_audio) {
      const audio = info.chooseFormat({ type: "audio", format: "mp4", quality: "best" });
      await transfer("audio", audio, path.join(temp, "audio.m4a"));
      result = path.join(temp, "merged.mp4");
      emit({ type: "stage", stage: "merging" });
      await ffmpeg(["-nostdin", "-y", "-i", path.join(temp, "video.mp4"), "-i", path.join(temp, "audio.m4a"), "-map", "0:v:0", "-map", "1:a:0", "-c", "copy", "-movflags", "+faststart", result], ffmpegPath, signal);
    }
    checkAbort(signal);
    // Exclusive creation avoids overwriting a download created by another process.
    await fs.promises.copyFile(result, target, fs.constants.COPYFILE_EXCL);
    if (!audioOnly && quality && qualityValue(format.quality_label) < qualityValue(quality)) {
      emit({ type: 'warning', message: `Could not download ${quality}; saved the best working alternative at ${format.quality_label}.` });
    }
    emit({ type: "saved", path: target });
    return { status: "saved", path: target };
  } finally {
    await fs.promises.rm(temp, { recursive: true, force: true });
  }
};

export function createDownloadEngine({ client, xClient = createXClient(), instagramClient = createInstagramClient(), facebookClient = createFacebookClient(), ffmpegPath = "ffmpeg", connectionWait = CONNECTION_WAIT }) {
  const getVideoData = (id, name = "IOS", { signal } = {}) => isXVideoID(id)
    ? xClient.getInfo(id, { signal })
    : isInstagramVideoID(id) ? instagramClient.getInfo(id, { signal }) : isFacebookVideoID(id) ? facebookClient.getInfo(id, { signal }) : client.getInfo(id, { client: name });
  // Links are requested again after a drop, so an outage before the transfer is survivable too.
  const freshInfo = async (id, name, signal) => {
    const reconnect = connectionRetry({ signal, window: connectionWait });
    for (;;) {
      try { return await withAbort(getVideoData(id, name, { signal }), signal); }
      catch (error) { checkAbort(signal); if (!await reconnect(error)) throw error; }
    }
  };
  return {
    getVideoData,
    getPlaylist: (id) => getPlaylist(client, id),
    async inspect(url, { signal } = {}) {
      checkAbort(signal);
      const { provider, type, id, postId, selectedVideo } = parseMediaURL(url);
      if (provider !== 'youtube') {
        const providerClient = provider === 'x' ? xClient : provider === 'instagram' ? instagramClient : facebookClient;
        const prefix = provider === 'x' ? 'x' : provider === 'instagram' ? 'ig' : 'fb';
        const label = provider === 'x' ? 'X' : provider === 'instagram' ? 'Instagram' : 'Facebook';
        const post = await providerClient.getPost(postId, { signal });
        const videos = post.media.map((_, index) => ({ id: `${prefix}-${post.id || postId}-${index + 1}`, info: providerClient.videoInfo(postId, index + 1, post, { signal }) }));
        const chosen = videos[(selectedVideo || 1) - 1];
        if (!chosen) throw new Error(`The selected video is not available in this ${label} post.`);
        const info = chosen.info;
        const preview = {
          type: 'video', provider, id: chosen.id, title: info.basic_info.title,
          author: info.basic_info.author, duration: info.basic_info.duration,
          sizeEstimates: buildSizeEstimates(info),
          thumbnail: info.basic_info.thumbnail[0]?.url,
          qualities: availavleQualities(videoFormats(info).map(format => format.quality_label)),
        };
        if (videos.length === 1 || selectedVideo) return preview;
        return { ...preview, type: 'playlist', title: `${info.basic_info.author} — ${label} post ${postId}`,
          qualities: availavleQualities(videos.flatMap(video => videoFormats(video.info).map(format => format.quality_label))),
          items: videos.map(video => ({ id: video.id, title: video.info.basic_info.title, thumbnail: video.info.basic_info.thumbnail[0]?.url, sizeEstimates: buildSizeEstimates(video.info) })),
        };
      }
      if (type === "list") {
        const data = await getPlaylist(client, id, { signal });
        return { type: "playlist", id, title: String(data.info?.title || id), items: data.items };
      }
      const info = await withAbort(getVideoData(id), signal);
      return {
        type: "video", id, title: String(info.basic_info?.title || id),
        author: String(info.basic_info?.author || ""),
        duration: info.basic_info?.duration || 0,
        sizeEstimates: buildSizeEstimates(info),
        thumbnail: info.basic_info?.thumbnail?.at(-1)?.url || null,
        qualities: availavleQualities(videoFormats(info).map((format) => format.quality_label)),
      };
    },
    async download(options) {
      if (!options.folder || !path.isAbsolute(options.folder)) throw new Error("An absolute download folder is required.");
      checkAbort(options.signal);
      const emit = options.onEvent || (() => {});
      const clients = isProgressiveVideoID(options.item.id) ? ['WEB', 'WEB'] : options.audio ? ["IOS", "IOS", "ANDROID"] : ["IOS", "VISIONOS", "ANDROID_VR", "ANDROID", "IOS", "IOS"];
      let lastError;
      let transferError;
      let refused = false;
      const sources = [];
      for (const [attempt, name] of clients.entries()) {
        // YouTube sometimes refuses one set of links; the last entries ask for new ones.
        if (attempt >= 4 && !refused) break;
        if (attempt >= 4) await delay(1000 * (attempt - 3), undefined, { signal: options.signal });
        try {
          const info = attempt === 0 && options.info && !isProgressiveVideoID(options.item.id) ? options.info : await freshInfo(options.item.id, name, options.signal);
          sources.push(info);
          const formats = options.audio ? [selectAudioFormat(info)] : matchingVideoFormats(info, options.quality);
          for (const selectedFormat of formats) {
            try {
              return await downloadAttempt({ ...options, info, selectedFormat, ffmpegPath, onEvent: emit, connectionWait }, getVideoData);
            } catch (error) {
              checkAbort(options.signal);
              if (!retryableStreamError(error)) throw error;
              if ([403, 410].includes(streamStatus(error))) refused = true;
              lastError = transferError = error;
              emit({ type: 'retry', message: 'Trying another stream at the requested quality.' });
            }
          }
        } catch (error) {
          checkAbort(options.signal);
          if (!retryableStreamError(error) && !['QUALITY_UNAVAILABLE', 'FORMATS_UNAVAILABLE'].includes(error.code)) throw error;
          // An empty answer is often a passing refusal, so it also earns new requests.
          if (error.code === 'FORMATS_UNAVAILABLE') refused = true;
          lastError = error;
        }
      }
      // Exhaust the requested resolution on every client before considering
      // lower qualities. Rank across clients so 720p beats another client's 360p.
      if (!options.audio && options.quality) {
        const alternatives = sources.flatMap((info) => lowerVideoFormats(info, options.quality).map((selectedFormat) => ({ info, selectedFormat })))
          .sort((a, b) => qualityValue(b.selectedFormat.quality_label) - qualityValue(a.selectedFormat.quality_label));
        for (const { info, selectedFormat } of alternatives) {
          checkAbort(options.signal);
          try {
            return await downloadAttempt({ ...options, info, selectedFormat, ffmpegPath, onEvent: emit, connectionWait }, getVideoData);
          } catch (error) {
            checkAbort(options.signal);
            if (!retryableStreamError(error)) throw error;
            lastError = transferError = error;
            emit({ type: 'retry', message: 'Trying the next available quality.' });
          }
        }
      }
      const error = transferError || lastError;
      const status = streamStatus(error);
      if (status) throw new Error(`Download rejected (HTTP ${status})${options.quality ? ` at ${options.quality}` : ''}. Try again later or choose another quality.`, { cause: error });
      throw error;
    },
  };
}
