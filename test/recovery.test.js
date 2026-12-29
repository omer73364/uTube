import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { createDownloadEngine } from '../packages/core/engine.js';

const bytes = Buffer.alloc(700000, 7);
const format = { itag: 18, url: 'https://example.test', has_video: true, has_audio: true, quality_label: '720p', mime_type: 'video/mp4', content_length: bytes.length };
const failure = code => Object.assign(new TypeError('fetch failed'), { cause: { code } });
const refusal = () => Object.assign(new Error('rejected'), { info: { response: { status: 403 } } });
const video = (download, formats = [format]) => ({ basic_info: { title: 'Clip' }, streaming_data: { formats }, download });
const body = range => new ReadableStream({ start(c) { c.enqueue(bytes.subarray(range.start, range.end + 1)); c.close(); } });
async function run(getInfo, options = {}) {
  const folder = await fs.mkdtemp(path.join(os.tmpdir(), 'utube-recovery-'));
  try {
    const result = await createDownloadEngine({ client: { getInfo }, ...options }).download({ folder, item: { id: 'dQw4w9WgXcQ' }, quality: '720p' });
    return { ...result, content: await fs.readFile(result.path) };
  } finally { await fs.rm(folder, { recursive: true, force: true }); }
}

test('a dropped connection resumes the same range and keeps the quality', async () => {
  let down, calls = 0;
  const starts = [];
  const result = await run(async () => video(async ({ range }) => {
    if (++calls === 2) down = Date.now();
    if (down && Date.now() - down < 900) throw failure('ENOTFOUND');
    starts.push(range.start);
    return body(range);
  }));
  assert.deepEqual(result.content, bytes);
  assert.deepEqual(starts, [0, 262144, 524288]);
});

test('an outage before the links are found is waited out', async () => {
  let calls = 0;
  const result = await run(async () => {
    if (++calls < 3) throw failure('ENETUNREACH');
    return video(async ({ range }) => body(range));
  });
  assert.equal(result.status, 'saved');
});

test('a long outage is reported once instead of failing every format', async () => {
  let calls = 0;
  const formats = [1, 2, 3, 4].map(itag => ({ ...format, itag }));
  await assert.rejects(run(async () => video(async () => { calls++; throw failure('ENOTFOUND'); }, formats), { connectionWait: 700 }), /connection was lost/);
  assert.equal(calls, 2);
});

test('refused links are replaced with new ones at the same quality', async () => {
  let requests = 0;
  const low = { ...format, itag: 17, quality_label: '360p' };
  const saved = [];
  const result = await run(async (id, { client }) => {
    if (client !== 'IOS') return video(async () => { throw new Error('unused'); }, []);
    const links = ++requests;
    return video(async ({ itag, range }) => { if (links === 1) throw refusal(); saved.push(itag); return body(range); }, [format, low]);
  });
  assert.equal(result.status, 'saved');
  assert.equal(requests, 2);
  assert.ok(saved.every(itag => itag === 18));
});
