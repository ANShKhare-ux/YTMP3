package com.sonicwave.app.engine

import android.content.Context
import android.media.MediaCodec
import android.media.MediaExtractor
import android.media.MediaFormat
import android.net.Uri
import android.provider.OpenableColumns
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
import java.io.ByteArrayOutputStream
import java.nio.ByteBuffer
import java.nio.ByteOrder
import kotlin.math.abs
import kotlin.math.cos
import kotlin.math.ln
import kotlin.math.log10
import kotlin.math.max
import kotlin.math.min
import kotlin.math.sin
import kotlin.math.sqrt

data class AudioAnalysisReport(
    val fileName: String,
    val fileSizeBytes: Long,
    val container: String,
    val codec: String,
    val sampleRateHz: Int,
    val channels: Int,
    val bitrateKbps: Int,
    val durationSec: Double,
    val peakDbfs: Double,
    val rmsDbfs: Double,
    val crestFactorDb: Double,
    val clippedSamples: Int,
    val highFreqCutoffKhz: Double,
    val verdict: String,
    val isWarning: Boolean,
    val titleTag: String? = null,
    val artistTag: String? = null,
    val hasCoverArt: Boolean = false
)

object AudioAnalyzerEngine {

    suspend fun analyzeUri(context: Context, uri: Uri): AudioAnalysisReport = withContext(Dispatchers.IO) {
        val (fileName, fileSize) = queryFileMeta(context, uri)
        val headerBytes = readHeaderBytes(context, uri, 65536)
        val headerInfo = parseHeaderTags(headerBytes, fileName)

        val extractor = MediaExtractor()
        var mime = ""
        var sampleRate = headerInfo.sampleRateHz
        var channels = headerInfo.channels
        var bitrateKbps = headerInfo.bitrateKbps
        var durationSec = 0.0

        val pcmSamples = FloatArray(16384)
        var pcmCollected = 0
        var peakAbs = 0f
        var sumSq = 0.0
        var totalSamples = 0L
        var clipped = 0

        try {
            extractor.setDataSource(context, uri, null)
            var audioTrackIndex = -1
            var trackFormat: MediaFormat? = null
            for (i in 0 until extractor.trackCount) {
                val fmt = extractor.getTrackFormat(i)
                val trackMime = fmt.getString(MediaFormat.KEY_MIME) ?: ""
                if (trackMime.startsWith("audio/")) {
                    audioTrackIndex = i
                    trackFormat = fmt
                    mime = trackMime
                    break
                }
            }

            if (audioTrackIndex >= 0 && trackFormat != null) {
                extractor.selectTrack(audioTrackIndex)
                if (trackFormat.containsKey(MediaFormat.KEY_SAMPLE_RATE)) {
                    sampleRate = trackFormat.getInteger(MediaFormat.KEY_SAMPLE_RATE)
                }
                if (trackFormat.containsKey(MediaFormat.KEY_CHANNEL_COUNT)) {
                    channels = trackFormat.getInteger(MediaFormat.KEY_CHANNEL_COUNT)
                }
                if (trackFormat.containsKey(MediaFormat.KEY_BIT_RATE)) {
                    bitrateKbps = trackFormat.getInteger(MediaFormat.KEY_BIT_RATE) / 1000
                }
                if (trackFormat.containsKey(MediaFormat.KEY_DURATION)) {
                    durationSec = trackFormat.getLong(MediaFormat.KEY_DURATION) / 1_000_000.0
                }

                // Decode a representative window (~4 seconds) for dynamics and FFT cutoff forensics
                val codec = MediaCodec.createDecoderByType(mime)
                try {
                    codec.configure(trackFormat, null, null, 0)
                    codec.start()

                    val info = MediaCodec.BufferInfo()
                    var inputDone = false
                    var outputDone = false
                    val maxUsToDecode = 4_000_000L

                    while (!outputDone && totalSamples < 250_000L) {
                        if (!inputDone) {
                            val inIndex = codec.dequeueInputBuffer(10_000)
                            if (inIndex >= 0) {
                                val inBuf = codec.getInputBuffer(inIndex)
                                if (inBuf != null) {
                                    val sampleSize = extractor.readSampleData(inBuf, 0)
                                    val sampleTime = extractor.sampleTime
                                    if (sampleSize < 0 || sampleTime > maxUsToDecode) {
                                        codec.queueInputBuffer(inIndex, 0, 0, 0, MediaCodec.BUFFER_FLAG_END_OF_STREAM)
                                        inputDone = true
                                    } else {
                                        codec.queueInputBuffer(inIndex, 0, sampleSize, sampleTime, 0)
                                        extractor.advance()
                                    }
                                }
                            }
                        }

                        val outIndex = codec.dequeueOutputBuffer(info, 10_000)
                        if (outIndex >= 0) {
                            val outBuf = codec.getOutputBuffer(outIndex)
                            if (outBuf != null && info.size > 0) {
                                outBuf.position(info.offset)
                                outBuf.limit(info.offset + info.size)
                                val shortBuf = outBuf.order(ByteOrder.LITTLE_ENDIAN).asShortBuffer()
                                val chCount = max(1, channels)
                                var idx = 0
                                while (shortBuf.hasRemaining()) {
                                    val sample = shortBuf.get() / 32768f
                                    val absVal = abs(sample)
                                    if (absVal > peakAbs) peakAbs = absVal
                                    if (absVal >= 0.999f) clipped++
                                    sumSq += sample * sample
                                    totalSamples++

                                    // Downmix first channel into FFT buffer
                                    if (idx % chCount == 0 && pcmCollected < pcmSamples.size) {
                                        pcmSamples[pcmCollected++] = sample
                                    }
                                    idx++
                                }
                            }
                            codec.releaseOutputBuffer(outIndex, false)
                            if ((info.flags and MediaCodec.BUFFER_FLAG_END_OF_STREAM) != 0) {
                                outputDone = true
                            }
                        } else if (outIndex == MediaCodec.INFO_TRY_AGAIN_LATER && inputDone) {
                            break
                        }
                    }
                } finally {
                    runCatching { codec.stop() }
                    runCatching { codec.release() }
                }
            }
        } finally {
            runCatching { extractor.release() }
        }

        if (bitrateKbps <= 0 && durationSec > 0 && fileSize > 0) {
            bitrateKbps = ((fileSize * 8.0) / durationSec / 1000.0).toInt()
        }

        val peakDbfs = if (peakAbs > 1e-6f) 20.0 * log10(peakAbs.toDouble()) else -96.0
        val rms = if (totalSamples > 0) sqrt(sumSq / totalSamples.toDouble()) else 0.0
        val rmsDbfs = if (rms > 1e-6) 20.0 * log10(rms) else -96.0
        val crestDb = max(0.0, peakDbfs - rmsDbfs)

        val cutoffKhz = estimateSpectralCutoffKhz(pcmSamples, pcmCollected, max(8000, sampleRate))
        val containerLabel = headerInfo.container.ifBlank { mimeToContainer(mime, fileName) }
        val codecLabel = mimeToCodec(mime, containerLabel)

        val isLossless = containerLabel in listOf("WAV", "FLAC") || codecLabel.contains("PCM", ignoreCase = true) || codecLabel.contains("FLAC", ignoreCase = true)
        val (verdict, isWarning) = when {
            isLossless && cutoffKhz < 16.5 && totalSamples > 2048 ->
                "Lossless container, but low spectral ceiling (${String.format("%.1f", cutoffKhz)} kHz)" to true
            isLossless ->
                "Authentic lossless audio (${String.format("%.1f", cutoffKhz)} kHz bandwidth)" to false
            bitrateKbps >= 280 && cutoffKhz in 1.0..16.5 ->
                "Suspected upscaled ${bitrateKbps}k file (brick-wall shelf near ${String.format("%.1f", cutoffKhz)} kHz)" to true
            bitrateKbps >= 256 ->
                "High-bitrate stream (${bitrateKbps} kbps, ${String.format("%.1f", cutoffKhz)} kHz)" to false
            else ->
                "Standard lossy stream (${bitrateKbps} kbps, ${String.format("%.1f", cutoffKhz)} kHz)" to false
        }

        AudioAnalysisReport(
            fileName = fileName,
            fileSizeBytes = fileSize,
            container = containerLabel,
            codec = codecLabel,
            sampleRateHz = sampleRate,
            channels = channels,
            bitrateKbps = bitrateKbps,
            durationSec = durationSec,
            peakDbfs = peakDbfs,
            rmsDbfs = rmsDbfs,
            crestFactorDb = crestDb,
            clippedSamples = clipped,
            highFreqCutoffKhz = cutoffKhz,
            verdict = verdict,
            isWarning = isWarning,
            titleTag = headerInfo.title,
            artistTag = headerInfo.artist,
            hasCoverArt = headerInfo.hasCoverArt
        )
    }

    private data class HeaderTagInfo(
        val container: String = "",
        val sampleRateHz: Int = 44100,
        val channels: Int = 2,
        val bitrateKbps: Int = 0,
        val title: String? = null,
        val artist: String? = null,
        val hasCoverArt: Boolean = false
    )

    private fun parseHeaderTags(bytes: ByteArray, fileName: String): HeaderTagInfo {
        if (bytes.size < 12) return HeaderTagInfo()
        val magic4 = String(bytes, 0, 4, Charsets.ISO_8859_1)

        if (magic4 == "RIFF" && bytes.size >= 36 && String(bytes, 8, 4, Charsets.ISO_8859_1) == "WAVE") {
            val buf = ByteBuffer.wrap(bytes).order(ByteOrder.LITTLE_ENDIAN)
            val ch = buf.getShort(22).toInt() and 0xFFFF
            val sr = buf.getInt(24)
            return HeaderTagInfo(container = "WAV", sampleRateHz = sr, channels = ch)
        }
        if (magic4 == "fLaC" && bytes.size >= 26) {
            val sr = ((bytes[18].toInt() and 0xFF) shl 12) or
                ((bytes[19].toInt() and 0xFF) shl 4) or
                ((bytes[20].toInt() and 0xF0) ushr 4)
            val ch = ((bytes[20].toInt() and 0x0E) ushr 1) + 1
            return HeaderTagInfo(container = "FLAC", sampleRateHz = sr, channels = ch)
        }
        if (bytes.size >= 10 && String(bytes, 0, 3, Charsets.ISO_8859_1) == "ID3") {
            val tagSize = ((bytes[6].toInt() and 0x7F) shl 21) or
                ((bytes[7].toInt() and 0x7F) shl 14) or
                ((bytes[8].toInt() and 0x7F) shl 7) or
                (bytes[9].toInt() and 0x7F)
            val limit = min(bytes.size, 10 + tagSize)
            var pos = 10
            var title: String? = null
            var artist: String? = null
            var hasCover = false
            while (pos + 10 <= limit) {
                val frameId = String(bytes, pos, 4, Charsets.ISO_8859_1)
                if (frameId[0] == '\u0000') break
                val frameSize = ((bytes[pos + 4].toInt() and 0xFF) shl 24) or
                    ((bytes[pos + 5].toInt() and 0xFF) shl 16) or
                    ((bytes[pos + 6].toInt() and 0xFF) shl 8) or
                    (bytes[pos + 7].toInt() and 0xFF)
                if (frameSize <= 0 || pos + 10 + frameSize > bytes.size) break
                when (frameId) {
                    "TIT2" -> title = decodeId3Text(bytes, pos + 10, frameSize)
                    "TPE1" -> artist = decodeId3Text(bytes, pos + 10, frameSize)
                    "APIC" -> hasCover = true
                }
                pos += 10 + frameSize
            }
            return HeaderTagInfo(container = "MP3", title = title, artist = artist, hasCoverArt = hasCover)
        }
        if (bytes.size >= 8 && String(bytes, 4, 4, Charsets.ISO_8859_1) == "ftyp") {
            return HeaderTagInfo(container = "M4A / MP4")
        }
        if (magic4 == "OggS") {
            return HeaderTagInfo(container = "OGG")
        }
        val ext = fileName.substringAfterLast('.', "").uppercase()
        return HeaderTagInfo(container = ext)
    }

    private fun decodeId3Text(bytes: ByteArray, offset: Int, length: Int): String? {
        if (length <= 1) return null
        val encoding = bytes[offset].toInt() and 0xFF
        val charset = when (encoding) {
            1, 2 -> Charsets.UTF_16
            3 -> Charsets.UTF_8
            else -> Charsets.ISO_8859_1
        }
        return runCatching {
            String(bytes, offset + 1, length - 1, charset).trim('\u0000', ' ')
        }.getOrNull()?.ifBlank { null }
    }

    private fun estimateSpectralCutoffKhz(samples: FloatArray, count: Int, sampleRate: Int): Double {
        if (count < 1024) return (sampleRate / 2.0) / 1000.0
        val n = 1024
        val re = DoubleArray(n)
        val im = DoubleArray(n)
        val offset = max(0, (count - n) / 2)
        for (i in 0 until n) {
            val window = 0.5 * (1.0 - cos(2.0 * Math.PI * i / (n - 1)))
            re[i] = samples[offset + i] * window
        }
        fft(re, im)

        val nyquist = sampleRate / 2.0
        val binHz = sampleRate.toDouble() / n
        val mags = DoubleArray(n / 2)
        var maxMag = 1e-9
        for (k in 1 until n / 2) {
            val mag = sqrt(re[k] * re[k] + im[k] * im[k])
            mags[k] = mag
            if (mag > maxMag) maxMag = mag
        }

        // Find highest bin with energy > -54 dB relative to peak
        val threshold = maxMag * 0.002
        var highestBin = 1
        for (k in (n / 2 - 1) downTo 1) {
            if (mags[k] >= threshold) {
                highestBin = k
                break
            }
        }
        return min(nyquist, highestBin * binHz) / 1000.0
    }

    private fun fft(re: DoubleArray, im: DoubleArray) {
        val n = re.size
        var j = 0
        for (i in 1 until n) {
            var bit = n shr 1
            while (j and bit != 0) {
                j = j xor bit
                bit = bit shr 1
            }
            j = j xor bit
            if (i < j) {
                val tr = re[i]; re[i] = re[j]; re[j] = tr
                val ti = im[i]; im[i] = im[j]; im[j] = ti
            }
        }
        var len = 2
        while (len <= n) {
            val ang = -2.0 * Math.PI / len
            val wLenRe = cos(ang)
            val wLenIm = sin(ang)
            var i = 0
            while (i < n) {
                var wRe = 1.0
                var wIm = 0.0
                for (k in 0 until len / 2) {
                    val uRe = re[i + k]
                    val uIm = im[i + k]
                    val vRe = re[i + k + len / 2] * wRe - im[i + k + len / 2] * wIm
                    val vIm = re[i + k + len / 2] * wIm + im[i + k + len / 2] * wRe
                    re[i + k] = uRe + vRe
                    im[i + k] = uIm + vIm
                    re[i + k + len / 2] = uRe - vRe
                    im[i + k + len / 2] = uIm - vIm
                    val nextWRe = wRe * wLenRe - wIm * wLenIm
                    wIm = wRe * wLenIm + wIm * wLenRe
                    wRe = nextWRe
                }
                i += len
            }
            len = len shl 1
        }
    }

    private fun queryFileMeta(context: Context, uri: Uri): Pair<String, Long> {
        var name = "audio-file"
        var size = 0L
        context.contentResolver.query(uri, null, null, null, null)?.use { cursor ->
            if (cursor.moveToFirst()) {
                val nameIdx = cursor.getColumnIndex(OpenableColumns.DISPLAY_NAME)
                val sizeIdx = cursor.getColumnIndex(OpenableColumns.SIZE)
                if (nameIdx >= 0) name = cursor.getString(nameIdx) ?: name
                if (sizeIdx >= 0) size = cursor.getLong(sizeIdx)
            }
        }
        return name to size
    }

    private fun readHeaderBytes(context: Context, uri: Uri, maxBytes: Int): ByteArray {
        val out = ByteArrayOutputStream()
        context.contentResolver.openInputStream(uri)?.use { input ->
            val buf = ByteArray(4096)
            var total = 0
            while (total < maxBytes) {
                val read = input.read(buf, 0, min(buf.size, maxBytes - total))
                if (read <= 0) break
                out.write(buf, 0, read)
                total += read
            }
        }
        return out.toByteArray()
    }

    private fun mimeToContainer(mime: String, fileName: String): String {
        return when {
            mime.contains("mpeg") -> "MP3"
            mime.contains("flac") -> "FLAC"
            mime.contains("mp4") || mime.contains("aac") -> "M4A / AAC"
            mime.contains("opus") || mime.contains("ogg") || mime.contains("vorbis") -> "OGG / Opus"
            mime.contains("raw") -> "WAV"
            else -> fileName.substringAfterLast('.', "AUDIO").uppercase()
        }
    }

    private fun mimeToCodec(mime: String, container: String): String {
        return when {
            mime.contains("mpeg") -> "MPEG Audio (MP3)"
            mime.contains("flac") -> "FLAC Lossless"
            mime.contains("mp4a") -> "AAC-LC"
            mime.contains("opus") -> "Opus"
            mime.contains("vorbis") -> "Vorbis"
            mime.contains("raw") -> "Linear PCM"
            else -> container
        }
    }
}
