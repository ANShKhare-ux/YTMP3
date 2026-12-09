const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const moduleUrl = pathToFileURL(
  path.resolve(__dirname, '..', 'client', 'src', 'utils', 'audioAnalyzer.js')
).href;

async function loadAnalyzer() {
  return import(moduleUrl);
}

function encodeId3TextFrame(id, text) {
  const payload = Buffer.concat([Buffer.from([0x03]), Buffer.from(text, 'utf8')]);
  const header = Buffer.alloc(10);
  header.write(id, 0, 4, 'ascii');
  header.writeUInt32BE(payload.length, 4);
  return Buffer.concat([header, payload]);
}

function buildSyntheticMp3WithId3() {
  const tit2 = encodeId3TextFrame('TIT2', 'Test Track');
  const tpe1 = encodeId3TextFrame('TPE1', 'Test Artist');
  const apicPayload = Buffer.from('00696d6167652f6a706567000300ffd8ffe0', 'hex');
  const apicHdr = Buffer.alloc(10);
  apicHdr.write('APIC', 0, 4, 'ascii');
  apicHdr.writeUInt32BE(apicPayload.length, 4);
  const frames = Buffer.concat([tit2, tpe1, apicHdr, apicPayload]);

  const size = frames.length;
  const id3Header = Buffer.from([
    0x49, 0x44, 0x33, 0x03, 0x00, 0x00,
    (size >> 21) & 0x7f,
    (size >> 14) & 0x7f,
    (size >> 7) & 0x7f,
    size & 0x7f
  ]);

  // MPEG-1 Layer III (version=3, layer=1), 320 kbps (idx 14), 44100 Hz (idx 0), Stereo (idx 0)
  // Byte 0: 0xFF, Byte 1: 0xFB (1111 1011), Byte 2: 0xE0 (1110 0000), Byte 3: 0x00
  const mpegFrame = Buffer.alloc(64, 0);
  mpegFrame[0] = 0xff;
  mpegFrame[1] = 0xfb;
  mpegFrame[2] = 0xe0;
  mpegFrame[3] = 0x00;

  return Buffer.concat([id3Header, frames, mpegFrame]);
}

test('audioAnalyzer - parses RIFF WAV headers accurately', async () => {
  const { parseAudioHeaders, buildSyntheticDemoWav } = await loadAnalyzer();
  const wav = new Uint8Array(buildSyntheticDemoWav('full', 44100, 0.25));
  const parsed = parseAudioHeaders(wav, 'demo.wav', wav.byteLength);

  assert.strictEqual(parsed.container, 'RIFF WAVE (.wav)');
  assert.strictEqual(parsed.lossless, true);
  assert.strictEqual(parsed.sampleRate, 44100);
  assert.strictEqual(parsed.channels, 1);
  assert.strictEqual(parsed.bitDepth, 16);
  assert.strictEqual(parsed.bitrateKbps, 706);
});

test('audioAnalyzer - parses ID3v2.3 tags, cover art, and MPEG-1 L3 320k frame', async () => {
  const { parseAudioHeaders } = await loadAnalyzer();
  const mp3 = new Uint8Array(buildSyntheticMp3WithId3());
  const parsed = parseAudioHeaders(mp3, 'sample.mp3', mp3.byteLength);

  assert.strictEqual(parsed.container, 'MP3 (ID3v2.3)');
  assert.strictEqual(parsed.codec, 'MPEG-1 Layer III');
  assert.strictEqual(parsed.bitrateKbps, 320);
  assert.strictEqual(parsed.sampleRate, 44100);
  assert.strictEqual(parsed.hasCoverArt, true);
  assert.strictEqual(parsed.tags.title, 'Test Track');
  assert.strictEqual(parsed.tags.artist, 'Test Artist');
});

test('audioAnalyzer - handles empty or truncated buffers safely', async () => {
  const { parseAudioHeaders } = await loadAnalyzer();
  const empty = parseAudioHeaders(new Uint8Array(0), 'empty.bin', 0);
  assert.strictEqual(empty.container, 'Unknown');

  const truncated = parseAudioHeaders(new Uint8Array([0x49, 0x44, 0x33, 0x03]), 'trunc.mp3', 4);
  assert.strictEqual(truncated.fileName, 'trunc.mp3');
});

test('audioAnalyzer - detects frequency ceiling difference and flags upscaled 320k transcode', async () => {
  const { buildSyntheticDemoWav, analyzePcmSamples } = await loadAnalyzer();

  function wavBufferToFloat32(arrayBuffer) {
    const view = new DataView(arrayBuffer);
    const numSamples = (arrayBuffer.byteLength - 44) / 2;
    const out = new Float32Array(numSamples);
    for (let i = 0; i < numSamples; i++) {
      out[i] = view.getInt16(44 + i * 2, true) / 32768;
    }
    return out;
  }

  const fullSamples = wavBufferToFloat32(buildSyntheticDemoWav('full', 44100, 0.5));
  const fullAnalysis = analyzePcmSamples(fullSamples, 44100, { lossless: true });
  assert.ok(fullAnalysis.frequencyCeilingHz >= 19500, `Expected >= 19500 Hz, got ${fullAnalysis.frequencyCeilingHz}`);
  assert.ok(fullAnalysis.verdict.includes('True full-spectrum lossless stream'));

  const lowSamples = wavBufferToFloat32(buildSyntheticDemoWav('lowpass', 44100, 0.5));
  const fake320Analysis = analyzePcmSamples(lowSamples, 44100, { bitrateKbps: 320, lossless: false });
  assert.ok(fake320Analysis.frequencyCeilingHz <= 16000, `Expected <= 16000 Hz, got ${fake320Analysis.frequencyCeilingHz}`);
  assert.ok(fake320Analysis.verdict.startsWith('Suspected upscaled 320k file'), `Unexpected verdict: ${fake320Analysis.verdict}`);
});

test('audioEditor - trims, applies fades, normalizes peak to -1 dBFS, and encodes valid WAV', async () => {
  const editorUrl = pathToFileURL(
    path.resolve(__dirname, '..', 'client', 'src', 'utils', 'audioEditor.js')
  ).href;
  const { processPcmEdit, encodeWavFromChannels } = await import(editorUrl);
  const { parseAudioHeaders } = await loadAnalyzer();

  const sr = 44100;
  const src = new Float32Array(sr * 2);
  for (let i = 0; i < src.length; i++) {
    src[i] = 0.25 * Math.sin((2 * Math.PI * 440 * i) / sr);
  }

  const res = processPcmEdit([src], sr, {
    startSec: 0.5,
    endSec: 1.5,
    fadeInSec: 0.1,
    fadeOutSec: 0.1,
    targetPeakDbfs: -1.0
  });

  assert.strictEqual(res.durationSec, 1);
  assert.ok(Math.abs(res.peakDbfs - (-1.0)) < 0.05, `Expected ~ -1.0 dBFS, got ${res.peakDbfs}`);
  assert.strictEqual(res.editedChannels[0][0], 0, 'Fade-in start sample should be 0');
  assert.strictEqual(res.editedChannels[0][res.editedChannels[0].length - 1], 0, 'Fade-out end sample should be 0');

  const wav = encodeWavFromChannels(res.editedChannels, sr);
  const parsed = parseAudioHeaders(new Uint8Array(wav), 'edited.wav', wav.byteLength);
  assert.strictEqual(parsed.container, 'RIFF WAVE (.wav)');
  assert.strictEqual(parsed.sampleRate, sr);
  assert.strictEqual(parsed.channels, 1);
});
