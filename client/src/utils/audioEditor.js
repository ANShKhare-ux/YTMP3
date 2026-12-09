/**
 * Pure client-side PCM audio editing utilities: trim, fade-in/out, peak normalization,
 * and 16-bit RIFF WAVE encoding. Runs 100% locally in the browser and Node tests.
 */

export function processPcmEdit(channels, sampleRate, options = {}) {
  if (!Array.isArray(channels) || channels.length === 0 || !sampleRate) {
    return {
      editedChannels: [],
      peakDbfs: -96,
      rmsDbfs: -96,
      durationSec: 0,
      appliedGainDb: 0
    };
  }

  const totalSamples = channels[0].length;
  const totalSec = totalSamples / sampleRate;
  const rawStart = Math.max(0, Number(options.startSec) || 0);
  const rawEnd = options.endSec != null ? Number(options.endSec) : totalSec;
  const startSec = Math.min(rawStart, Math.max(0, totalSec - 0.05));
  const endSec = Math.max(startSec + 0.05, Math.min(totalSec, rawEnd));

  const startIdx = Math.max(0, Math.floor(startSec * sampleRate));
  const endIdx = Math.min(totalSamples, Math.max(startIdx + 1, Math.floor(endSec * sampleRate)));
  const outLen = endIdx - startIdx;

  const fadeInSamples = Math.min(Math.floor(outLen / 2), Math.max(0, Math.floor((Number(options.fadeInSec) || 0) * sampleRate)));
  const fadeOutSamples = Math.min(Math.floor(outLen / 2), Math.max(0, Math.floor((Number(options.fadeOutSec) || 0) * sampleRate)));

  const sliced = channels.map((ch) => {
    const out = new Float32Array(outLen);
    for (let i = 0; i < outLen; i++) {
      let s = ch[startIdx + i] || 0;
      if (fadeInSamples > 0 && i < fadeInSamples) {
        s *= i / fadeInSamples;
      }
      if (fadeOutSamples > 0 && i >= outLen - fadeOutSamples) {
        s *= (outLen - 1 - i) / fadeOutSamples;
      }
      out[i] = s;
    }
    return out;
  });

  // Measure pre-gain peak across all channels
  let rawPeak = 0;
  for (const ch of sliced) {
    for (let i = 0; i < ch.length; i++) {
      const a = Math.abs(ch[i]);
      if (a > rawPeak) rawPeak = a;
    }
  }

  let gainLinear = 1;
  if (options.targetPeakDbfs !== null && options.targetPeakDbfs !== undefined && rawPeak > 1e-7) {
    const targetLinear = Math.pow(10, Number(options.targetPeakDbfs) / 20);
    gainLinear = targetLinear / rawPeak;
  } else if (options.gainDb) {
    gainLinear = Math.pow(10, Number(options.gainDb) / 20);
  }

  let finalPeak = 0;
  let sumSq = 0;
  let sampleCount = 0;

  for (const ch of sliced) {
    for (let i = 0; i < ch.length; i++) {
      const v = Math.max(-1, Math.min(1, ch[i] * gainLinear)) || 0;
      ch[i] = v;
      const a = Math.abs(v);
      if (a > finalPeak) finalPeak = a;
      sumSq += v * v;
      sampleCount++;
    }
  }

  const rms = sampleCount > 0 ? Math.sqrt(sumSq / sampleCount) : 0;
  return {
    editedChannels: sliced,
    peakDbfs: finalPeak > 1e-9 ? +(20 * Math.log10(finalPeak)).toFixed(2) : -96,
    rmsDbfs: rms > 1e-9 ? +(20 * Math.log10(rms)).toFixed(2) : -96,
    durationSec: +(outLen / sampleRate).toFixed(2),
    appliedGainDb: gainLinear > 1e-9 ? +(20 * Math.log10(gainLinear)).toFixed(2) : 0
  };
}

export function encodeWavFromChannels(channels, sampleRate) {
  const numChannels = Math.max(1, channels.length);
  const numSamples = channels[0]?.length || 0;
  const bytesPerSample = 2;
  const blockAlign = numChannels * bytesPerSample;
  const dataSize = numSamples * blockAlign;
  const buffer = new ArrayBuffer(44 + dataSize);
  const view = new DataView(buffer);

  const writeStr = (offset, str) => {
    for (let i = 0; i < str.length; i++) view.setUint8(offset + i, str.charCodeAt(i));
  };

  writeStr(0, 'RIFF');
  view.setUint32(4, 36 + dataSize, true);
  writeStr(8, 'WAVE');
  writeStr(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, numChannels, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * blockAlign, true);
  view.setUint16(32, blockAlign, true);
  view.setUint16(34, 16, true);
  writeStr(36, 'data');
  view.setUint32(40, dataSize, true);

  let offset = 44;
  for (let i = 0; i < numSamples; i++) {
    for (let c = 0; c < numChannels; c++) {
      const sample = Math.max(-1, Math.min(1, channels[c][i] || 0));
      view.setInt16(offset, sample < 0 ? Math.round(sample * 32768) : Math.round(sample * 32767), true);
      offset += 2;
    }
  }
  return buffer;
}
