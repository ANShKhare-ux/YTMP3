/**
 * Client-side binary container & header parser plus spectral cutoff forensics.
 * Runs completely locally in the browser (and in Node.js tests) with zero uploads.
 */

const MPEG1_L3_BITRATES = [0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320, 0];
const MPEG2_L3_BITRATES = [0, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144, 160, 0];
const MPEG_SAMPLE_RATES = {
  3: [44100, 48000, 32000], // MPEG 1
  2: [22050, 24000, 16000], // MPEG 2
  0: [11025, 12000, 8000]   // MPEG 2.5
};
const CHANNEL_MODES = ['Stereo', 'Joint Stereo', 'Dual Channel', 'Mono'];

function readAscii(bytes, offset, length) {
  if (offset < 0 || offset + length > bytes.length) return '';
  let out = '';
  for (let i = 0; i < length; i++) {
    out += String.fromCharCode(bytes[offset + i]);
  }
  return out;
}

function readUInt32BE(bytes, offset) {
  if (offset < 0 || offset + 4 > bytes.length) return 0;
  return (
    ((bytes[offset] << 24) >>> 0) +
    (bytes[offset + 1] << 16) +
    (bytes[offset + 2] << 8) +
    bytes[offset + 3]
  );
}

function readUInt32LE(bytes, offset) {
  if (offset < 0 || offset + 4 > bytes.length) return 0;
  return (
    bytes[offset] +
    (bytes[offset + 1] << 8) +
    (bytes[offset + 2] << 16) +
    ((bytes[offset + 3] << 24) >>> 0)
  );
}

function readUInt16LE(bytes, offset) {
  if (offset < 0 || offset + 2 > bytes.length) return 0;
  return bytes[offset] + (bytes[offset + 1] << 8);
}

function decodeId3Text(bytes, start, length) {
  if (length <= 1 || start + length > bytes.length) return '';
  const encoding = bytes[start];
  const payload = bytes.subarray(start + 1, start + length);
  try {
    if (encoding === 1 || encoding === 2) {
      const decoder = new TextDecoder(encoding === 2 ? 'utf-16be' : 'utf-16le');
      return decoder.decode(payload).replace(/\0+$/g, '').trim();
    }
    const decoder = new TextDecoder(encoding === 3 ? 'utf-8' : 'iso-8859-1');
    return decoder.decode(payload).replace(/\0+$/g, '').trim();
  } catch {
    return readAscii(bytes, start + 1, length - 1).replace(/\0+$/g, '').trim();
  }
}

function parseId3v2(bytes) {
  if (bytes.length < 10 || readAscii(bytes, 0, 3) !== 'ID3') return null;
  const major = bytes[3];
  const flags = bytes[5];
  const tagSize =
    ((bytes[6] & 0x7f) << 21) |
    ((bytes[7] & 0x7f) << 14) |
    ((bytes[8] & 0x7f) << 7) |
    (bytes[9] & 0x7f);

  const tagEnd = Math.min(bytes.length, 10 + tagSize);
  let pos = 10;
  if ((flags & 0x40) && pos + 4 <= tagEnd) {
    const extSize = major === 4
      ? ((bytes[pos] & 0x7f) << 21) | ((bytes[pos + 1] & 0x7f) << 14) | ((bytes[pos + 2] & 0x7f) << 7) | (bytes[pos + 3] & 0x7f)
      : readUInt32BE(bytes, pos);
    pos += Math.max(4, extSize);
  }

  const tags = {};
  let hasCoverArt = false;
  if (major >= 3) {
    while (pos + 10 <= tagEnd) {
      const frameId = readAscii(bytes, pos, 4);
      if (!/^[A-Z0-9]{4}$/.test(frameId)) break;
      const frameSize = major === 4
        ? ((bytes[pos + 4] & 0x7f) << 21) | ((bytes[pos + 5] & 0x7f) << 14) | ((bytes[pos + 6] & 0x7f) << 7) | (bytes[pos + 7] & 0x7f)
        : readUInt32BE(bytes, pos + 4);
      if (frameSize <= 0 || pos + 10 + frameSize > tagEnd) break;
      const bodyStart = pos + 10;
      if (frameId === 'TIT2') tags.title = decodeId3Text(bytes, bodyStart, frameSize);
      else if (frameId === 'TPE1') tags.artist = decodeId3Text(bytes, bodyStart, frameSize);
      else if (frameId === 'TALB') tags.album = decodeId3Text(bytes, bodyStart, frameSize);
      else if (frameId === 'TDRC' || frameId === 'TYER') tags.year = decodeId3Text(bytes, bodyStart, frameSize);
      else if (frameId === 'APIC') hasCoverArt = true;
      pos += 10 + frameSize;
    }
  }

  return {
    version: `ID3v2.${major}`,
    sizeBytes: tagSize,
    audioOffset: Math.min(bytes.length, 10 + tagSize),
    hasCoverArt,
    tags
  };
}

function findMp3Frame(bytes, startOffset) {
  const limit = Math.min(bytes.length - 4, startOffset + 65536);
  for (let i = Math.max(0, startOffset); i <= limit; i++) {
    if (bytes[i] !== 0xff || (bytes[i + 1] & 0xe0) !== 0xe0) continue;
    const versionBits = (bytes[i + 1] >> 3) & 0x03;
    const layerBits = (bytes[i + 1] >> 1) & 0x03;
    const bitrateIdx = (bytes[i + 2] >> 4) & 0x0f;
    const sampleRateIdx = (bytes[i + 2] >> 2) & 0x03;
    const channelIdx = (bytes[i + 3] >> 6) & 0x03;
    if (versionBits === 1 || layerBits !== 1 || bitrateIdx === 0 || bitrateIdx === 15 || sampleRateIdx === 3) {
      continue;
    }
    const sampleRate = MPEG_SAMPLE_RATES[versionBits][sampleRateIdx];
    const bitrateKbps = versionBits === 3 ? MPEG1_L3_BITRATES[bitrateIdx] : MPEG2_L3_BITRATES[bitrateIdx];
    const slice = readAscii(bytes, i + 4, Math.min(48, bytes.length - (i + 4)));
    const isVbr = slice.includes('Xing') || slice.includes('VBRI');
    const isLameInfo = slice.includes('Info');
    return {
      offset: i,
      mpegVersion: versionBits === 3 ? 'MPEG-1 Layer III' : versionBits === 2 ? 'MPEG-2 Layer III' : 'MPEG-2.5 Layer III',
      bitrateKbps,
      bitrateMode: isVbr ? 'VBR (Xing/VBRI)' : isLameInfo ? 'CBR (LAME Info)' : 'CBR / Frame Header',
      sampleRate,
      channelMode: CHANNEL_MODES[channelIdx]
    };
  }
  return null;
}

/**
 * Parses binary container headers (MP3, WAV, FLAC, MP4/M4A, OGG/Opus, WebM).
 */
export function parseAudioHeaders(input, fileName = '', fileSize = null) {
  const bytes = input instanceof Uint8Array ? input : new Uint8Array(input || 0);
  const totalBytes = fileSize ?? bytes.length;
  const result = {
    fileName,
    fileSize: totalBytes,
    container: 'Unknown',
    codec: 'Unknown',
    lossless: false,
    sampleRate: null,
    channels: null,
    bitDepth: null,
    bitrateKbps: null,
    bitrateMode: null,
    hasCoverArt: false,
    tags: {}
  };

  if (bytes.length < 4) return result;

  // 1. RIFF / WAV
  if (readAscii(bytes, 0, 4) === 'RIFF' && readAscii(bytes, 8, 4) === 'WAVE') {
    result.container = 'RIFF WAVE (.wav)';
    result.codec = 'Linear PCM';
    result.lossless = true;
    result.bitrateMode = 'Uncompressed CBR';
    let pos = 12;
    while (pos + 8 <= bytes.length) {
      const chunkId = readAscii(bytes, pos, 4);
      const chunkSize = readUInt32LE(bytes, pos + 4);
      if (chunkId === 'fmt ' && pos + 24 <= bytes.length) {
        const audioFmt = readUInt16LE(bytes, pos + 8);
        const channels = readUInt16LE(bytes, pos + 10);
        const sampleRate = readUInt32LE(bytes, pos + 12);
        const byteRate = readUInt32LE(bytes, pos + 16);
        const bitDepth = readUInt16LE(bytes, pos + 22);
        result.codec = audioFmt === 3 ? 'IEEE Float PCM' : audioFmt === 1 ? 'Linear PCM' : `WAVE Format 0x${audioFmt.toString(16)}`;
        result.channels = channels || null;
        result.sampleRate = sampleRate || null;
        result.bitDepth = bitDepth || null;
        result.bitrateKbps = byteRate ? Math.round((byteRate * 8) / 1000) : null;
        break;
      }
      if (chunkSize === 0 && pos + 8 >= bytes.length) break;
      pos += 8 + chunkSize + (chunkSize % 2);
    }
    return result;
  }

  // 2. FLAC
  if (readAscii(bytes, 0, 4) === 'fLaC') {
    result.container = 'FLAC (.flac)';
    result.codec = 'Free Lossless Audio Codec';
    result.lossless = true;
    result.bitrateMode = 'Lossless VBR';
    let pos = 4;
    while (pos + 4 <= bytes.length) {
      const headerByte = bytes[pos];
      const isLast = (headerByte & 0x80) !== 0;
      const blockType = headerByte & 0x7f;
      const blockLen = (bytes[pos + 1] << 16) | (bytes[pos + 2] << 8) | bytes[pos + 3];
      const dataStart = pos + 4;
      if (blockType === 0 && dataStart + 18 <= bytes.length) {
        const sr = (bytes[dataStart + 10] << 12) | (bytes[dataStart + 11] << 4) | (bytes[dataStart + 12] >> 4);
        const ch = ((bytes[dataStart + 12] >> 1) & 0x07) + 1;
        const bps = (((bytes[dataStart + 12] & 0x01) << 4) | (bytes[dataStart + 13] >> 4)) + 1;
        result.sampleRate = sr || null;
        result.channels = ch || null;
        result.bitDepth = bps || null;
      } else if (blockType === 6) {
        result.hasCoverArt = true;
      }
      if (isLast || blockLen <= 0 || dataStart + blockLen > bytes.length) break;
      pos = dataStart + blockLen;
    }
    return result;
  }

  // 3. OGG / Opus / Vorbis
  if (readAscii(bytes, 0, 4) === 'OggS') {
    const headStr = readAscii(bytes, 0, Math.min(bytes.length, 128));
    result.container = 'Ogg Container';
    if (headStr.includes('OpusHead')) {
      result.codec = 'Opus (RFC 6716)';
      result.sampleRate = 48000;
      const idx = headStr.indexOf('OpusHead');
      if (idx >= 0 && idx + 9 < bytes.length) result.channels = bytes[idx + 9] || 2;
    } else if (headStr.includes('vorbis')) {
      result.codec = 'Vorbis';
    }
    result.bitrateMode = 'VBR';
    return result;
  }

  // 4. MP4 / M4A (ISO BMFF)
  if (bytes.length >= 12 && readAscii(bytes, 4, 4) === 'ftyp') {
    const brand = readAscii(bytes, 8, 4).trim();
    result.container = brand === 'M4A' ? 'Apple M4A (.m4a)' : `ISO BMFF (${brand})`;
    result.codec = brand === 'M4A' ? 'AAC / ALAC Audio Stream' : 'MP4 Media Container';
    return result;
  }

  // 5. WebM / Matroska
  if (bytes[0] === 0x1a && bytes[1] === 0x45 && bytes[2] === 0xdf && bytes[3] === 0xa3) {
    result.container = 'Matroska / WebM';
    result.codec = 'Opus / Vorbis / VP9';
    return result;
  }

  // 6. MP3 (with optional ID3v2 header)
  const id3 = parseId3v2(bytes);
  const frame = findMp3Frame(bytes, id3 ? id3.audioOffset : 0);
  if (id3 || frame) {
    result.container = id3 ? `MP3 (${id3.version})` : 'MP3 Raw Stream';
    result.codec = frame ? frame.mpegVersion : 'MPEG Layer III';
    result.bitrateKbps = frame ? frame.bitrateKbps : null;
    result.bitrateMode = frame ? frame.bitrateMode : null;
    result.sampleRate = frame ? frame.sampleRate : null;
    result.channels = frame ? (frame.channelMode === 'Mono' ? 1 : 2) : null;
    result.channelMode = frame ? frame.channelMode : null;
    result.hasCoverArt = Boolean(id3?.hasCoverArt);
    result.tags = id3?.tags || {};
  }

  return result;
}

/**
 * Pure-JS Radix-2 Cooley-Tukey FFT magnitudes (first N/2 bins) using a Hann window.
 */
export function computeSpectrumMagnitudes(samples, fftSize = 2048) {
  const n = fftSize;
  const re = new Float64Array(n);
  const im = new Float64Array(n);
  const len = Math.min(n, samples.length);

  for (let i = 0; i < len; i++) {
    const hann = 0.5 * (1 - Math.cos((2 * Math.PI * i) / (n - 1)));
    re[i] = samples[i] * hann;
  }

  // Bit-reversal permutation
  for (let i = 1, j = 0; i < n; i++) {
    let bit = n >> 1;
    for (; j & bit; bit >>= 1) j ^= bit;
    j ^= bit;
    if (i < j) {
      const tr = re[i];
      re[i] = re[j];
      re[j] = tr;
    }
  }

  for (let size = 2; size <= n; size <<= 1) {
    const half = size >> 1;
    const step = (-2 * Math.PI) / size;
    for (let i = 0; i < n; i += size) {
      for (let k = 0; k < half; k++) {
        const angle = step * k;
        const wr = Math.cos(angle);
        const wi = Math.sin(angle);
        const idx1 = i + k;
        const idx2 = idx1 + half;
        const tr = wr * re[idx2] - wi * im[idx2];
        const ti = wr * im[idx2] + wi * re[idx2];
        re[idx2] = re[idx1] - tr;
        im[idx2] = im[idx1] - ti;
        re[idx1] += tr;
        im[idx1] += ti;
      }
    }
  }

  const bins = new Float64Array(n / 2);
  for (let i = 0; i < bins.length; i++) {
    bins[i] = Math.hypot(re[i], im[i]) / (n * 0.25);
  }
  return bins;
}

/**
 * Estimates the upper spectral frequency ceiling (in Hz) where energy remains above -62 dB
 * relative to peak spectral energy.
 */
export function estimateFrequencyCeiling(magnitudes, sampleRate) {
  if (!magnitudes?.length || !sampleRate) return 0;
  let maxMag = 0;
  for (let i = 1; i < magnitudes.length; i++) {
    if (magnitudes[i] > maxMag) maxMag = magnitudes[i];
  }
  if (maxMag <= 1e-9) return 0;

  const nyquist = sampleRate / 2;
  const binHz = nyquist / magnitudes.length;
  const threshold = maxMag * 0.0008; // ~ -62 dB relative shelf

  let highestActiveBin = 1;
  for (let i = magnitudes.length - 1; i >= 1; i--) {
    const neighborMax = Math.max(
      magnitudes[i],
      magnitudes[Math.max(1, i - 1)],
      magnitudes[Math.min(magnitudes.length - 1, i + 1)]
    );
    if (neighborMax >= threshold) {
      highestActiveBin = i;
      break;
    }
  }
  return Math.round(highestActiveBin * binHz);
}

/**
 * Computes Peak/RMS dBFS, Crest Factor, clipping count, averaged FFT spectrum,
 * and spectral bandwidth classification from PCM mono/stereo samples.
 */
export function analyzePcmSamples(samples, sampleRate, headerInfo = {}) {
  const fftSize = 2048;
  const total = samples.length;
  if (total === 0) {
    return {
      peakDbfs: -Infinity,
      rmsDbfs: -Infinity,
      crestFactorDb: 0,
      clippedSamples: 0,
      frequencyCeilingHz: 0,
      spectrumDb: [],
      waveformPeaks: [],
      verdict: 'Silence or empty stream'
    };
  }

  let peak = 0;
  let sumSq = 0;
  let clippedSamples = 0;

  for (let i = 0; i < total; i++) {
    const abs = Math.abs(samples[i]);
    if (abs > peak) peak = abs;
    if (abs >= 0.999) clippedSamples++;
    sumSq += samples[i] * samples[i];
  }

  const rms = Math.sqrt(sumSq / total);
  const peakDbfs = peak > 1e-9 ? +(20 * Math.log10(peak)).toFixed(2) : -96;
  const rmsDbfs = rms > 1e-9 ? +(20 * Math.log10(rms)).toFixed(2) : -96;
  const crestFactorDb = +(peakDbfs - rmsDbfs).toFixed(2);

  // Build 96-bucket waveform envelope for canvas rendering
  const waveBuckets = 96;
  const step = Math.max(1, Math.floor(total / waveBuckets));
  const waveformPeaks = [];
  for (let b = 0; b < waveBuckets; b++) {
    const start = b * step;
    const end = Math.min(total, start + step);
    let maxVal = 0;
    for (let j = start; j < end; j++) {
      const v = Math.abs(samples[j]);
      if (v > maxVal) maxVal = v;
    }
    waveformPeaks.push(+maxVal.toFixed(4));
  }

  // Average up to 6 active slices across the file for FFT spectral shelf detection
  const avgBins = new Float64Array(fftSize / 2);
  let sliceCount = 0;
  if (total >= fftSize) {
    const candidates = [0.1, 0.25, 0.42, 0.58, 0.75, 0.88];
    for (const frac of candidates) {
      const start = Math.min(total - fftSize, Math.max(0, Math.floor(total * frac)));
      const mags = computeSpectrumMagnitudes(samples.subarray(start, start + fftSize), fftSize);
      for (let i = 0; i < avgBins.length; i++) avgBins[i] += mags[i];
      sliceCount++;
    }
  } else {
    const mags = computeSpectrumMagnitudes(samples, fftSize);
    for (let i = 0; i < avgBins.length; i++) avgBins[i] = mags[i];
    sliceCount = 1;
  }
  for (let i = 0; i < avgBins.length; i++) avgBins[i] /= Math.max(1, sliceCount);

  const frequencyCeilingHz = estimateFrequencyCeiling(avgBins, sampleRate);

  // Downsample spectrum into 64 display bars in dB (-90 to 0)
  const displayBars = 64;
  const binGroup = Math.max(1, Math.floor(avgBins.length / displayBars));
  const spectrumDb = [];
  for (let b = 0; b < displayBars; b++) {
    let maxBin = 0;
    for (let j = 0; j < binGroup; j++) {
      const idx = b * binGroup + j;
      if (idx < avgBins.length && avgBins[idx] > maxBin) maxBin = avgBins[idx];
    }
    const db = maxBin > 1e-6 ? Math.max(-90, 20 * Math.log10(maxBin)) : -90;
    spectrumDb.push(+db.toFixed(1));
  }

  let verdict = 'Normal dynamic profile';
  const ceilingKhz = frequencyCeilingHz / 1000;
  if (headerInfo.lossless && ceilingKhz >= 20.5) {
    verdict = `True full-spectrum lossless stream (~${ceilingKhz.toFixed(1)} kHz ceiling)`;
  } else if (headerInfo.bitrateKbps >= 320 && ceilingKhz > 0 && ceilingKhz < 16.8) {
    verdict = `Suspected upscaled 320k file: hard bandwidth shelf at ${ceilingKhz.toFixed(1)} kHz (~128k source)`;
  } else if (ceilingKhz >= 19.2) {
    verdict = `High-fidelity wide bandwidth (~${ceilingKhz.toFixed(1)} kHz ceiling)`;
  } else if (ceilingKhz >= 15.0) {
    verdict = `Standard perceptual encoding (~${ceilingKhz.toFixed(1)} kHz shelf, typical 128–192 kbps)`;
  } else if (ceilingKhz > 0) {
    verdict = `Narrow-band or speech-filtered audio (${ceilingKhz.toFixed(1)} kHz ceiling)`;
  }

  return {
    peakDbfs,
    rmsDbfs,
    crestFactorDb,
    clippedSamples,
    frequencyCeilingHz,
    spectrumDb,
    waveformPeaks,
    verdict
  };
}

/**
 * Generates an in-memory 16-bit PCM WAV ArrayBuffer for zero-upload browser demos.
 * mode = 'full' synthesizes harmonic content up to ~20.4 kHz; mode = 'lowpass' caps at ~15.4 kHz.
 */
export function buildSyntheticDemoWav(mode = 'full', sampleRate = 44100, durationSec = 2.5) {
  const numSamples = Math.floor(sampleRate * durationSec);
  const dataBytes = numSamples * 2;
  const buf = new ArrayBuffer(44 + dataBytes);
  const view = new DataView(buf);

  const writeStr = (off, str) => {
    for (let i = 0; i < str.length; i++) view.setUint8(off + i, str.charCodeAt(i));
  };
  writeStr(0, 'RIFF');
  view.setUint32(4, 36 + dataBytes, true);
  writeStr(8, 'WAVE');
  writeStr(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true); // PCM
  view.setUint16(22, 1, true); // Mono
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeStr(36, 'data');
  view.setUint32(40, dataBytes, true);

  const freqs = mode === 'full'
    ? [220, 440, 880, 2640, 6500, 12400, 17800, 20200, 21100]
    : [220, 440, 880, 2640, 6500, 12400, 15200];

  for (let i = 0; i < numSamples; i++) {
    const t = i / sampleRate;
    const env = Math.min(1, t / 0.05) * Math.min(1, (durationSec - t) / 0.08);
    let s = 0;
    for (let f = 0; f < freqs.length; f++) {
      const amp = f < 3 ? 0.22 : f < 5 ? 0.08 : 0.035;
      s += Math.sin(2 * Math.PI * freqs[f] * t) * amp;
    }
    const clamped = Math.max(-0.98, Math.min(0.98, s * env));
    view.setInt16(44 + i * 2, Math.round(clamped * 32767), true);
  }
  return buf;
}

export function formatBytes(bytes) {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 B';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function formatDuration(seconds) {
  if (!Number.isFinite(seconds) || seconds <= 0) return '0:00';
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s < 10 ? '0' : ''}${s}`;
}
