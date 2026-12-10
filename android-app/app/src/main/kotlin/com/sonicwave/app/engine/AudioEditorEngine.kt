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
import java.io.File
import java.io.FileOutputStream
import java.nio.ByteOrder
import kotlin.math.abs
import kotlin.math.log10
import kotlin.math.max
import kotlin.math.min
import kotlin.math.pow

data class AudioEditResult(
    val exported: ExportedMedia,
    val sampleRateHz: Int,
    val channels: Int,
    val durationSec: Double,
    val peakDbfs: Double,
    val appliedGainDb: Double
)

object AudioEditorEngine {

    suspend fun inspectDurationAndName(context: Context, uri: Uri): Triple<String, Double, Int> = withContext(Dispatchers.IO) {
        var name = "audio-file"
        context.contentResolver.query(uri, null, null, null, null)?.use { cursor ->
            if (cursor.moveToFirst()) {
                val nameIdx = cursor.getColumnIndex(OpenableColumns.DISPLAY_NAME)
                if (nameIdx >= 0) name = cursor.getString(nameIdx) ?: name
            }
        }

        val extractor = MediaExtractor()
        var durationSec = 0.0
        var sampleRate = 44100
        try {
            extractor.setDataSource(context, uri, null)
            for (i in 0 until extractor.trackCount) {
                val fmt = extractor.getTrackFormat(i)
                val mime = fmt.getString(MediaFormat.KEY_MIME) ?: ""
                if (mime.startsWith("audio/")) {
                    if (fmt.containsKey(MediaFormat.KEY_DURATION)) {
                        durationSec = fmt.getLong(MediaFormat.KEY_DURATION) / 1_000_000.0
                    }
                    if (fmt.containsKey(MediaFormat.KEY_SAMPLE_RATE)) {
                        sampleRate = fmt.getInteger(MediaFormat.KEY_SAMPLE_RATE)
                    }
                    break
                }
            }
        } finally {
            runCatching { extractor.release() }
        }
        Triple(name, durationSec, sampleRate)
    }

    suspend fun processAndExportWav(
        context: Context,
        uri: Uri,
        sourceName: String,
        startSec: Double,
        endSec: Double,
        fadeInSec: Double,
        fadeOutSec: Double,
        normalizePeakDbfs: Double?
    ): AudioEditResult = withContext(Dispatchers.IO) {
        val extractor = MediaExtractor()
        var sampleRate = 44100
        var channels = 2
        val pcmBytes = ByteArrayOutputStream()

        try {
            extractor.setDataSource(context, uri, null)
            var trackIndex = -1
            var trackFormat: MediaFormat? = null
            var mime = ""
            for (i in 0 until extractor.trackCount) {
                val fmt = extractor.getTrackFormat(i)
                val m = fmt.getString(MediaFormat.KEY_MIME) ?: ""
                if (m.startsWith("audio/")) {
                    trackIndex = i
                    trackFormat = fmt
                    mime = m
                    break
                }
            }
            require(trackIndex >= 0 && trackFormat != null) { "No audio track found in selected file." }

            extractor.selectTrack(trackIndex)
            if (trackFormat.containsKey(MediaFormat.KEY_SAMPLE_RATE)) {
                sampleRate = trackFormat.getInteger(MediaFormat.KEY_SAMPLE_RATE)
            }
            if (trackFormat.containsKey(MediaFormat.KEY_CHANNEL_COUNT)) {
                channels = max(1, trackFormat.getInteger(MediaFormat.KEY_CHANNEL_COUNT))
            }

            val startUs = max(0L, (startSec * 1_000_000.0).toLong())
            val endUs = if (endSec > startSec) (endSec * 1_000_000.0).toLong() else Long.MAX_VALUE
            if (startUs > 0L) {
                extractor.seekTo(startUs, MediaExtractor.SEEK_TO_PREVIOUS_SYNC)
            }

            val codec = MediaCodec.createDecoderByType(mime)
            try {
                codec.configure(trackFormat, null, null, 0)
                codec.start()

                val info = MediaCodec.BufferInfo()
                var inputDone = false
                var outputDone = false

                while (!outputDone) {
                    if (!inputDone) {
                        val inIdx = codec.dequeueInputBuffer(10_000)
                        if (inIdx >= 0) {
                            val inBuf = codec.getInputBuffer(inIdx)
                            if (inBuf != null) {
                                val size = extractor.readSampleData(inBuf, 0)
                                val pts = extractor.sampleTime
                                if (size < 0 || pts > endUs) {
                                    codec.queueInputBuffer(inIdx, 0, 0, 0, MediaCodec.BUFFER_FLAG_END_OF_STREAM)
                                    inputDone = true
                                } else {
                                    codec.queueInputBuffer(inIdx, 0, size, pts, 0)
                                    extractor.advance()
                                }
                            }
                        }
                    }

                    val outIdx = codec.dequeueOutputBuffer(info, 10_000)
                    if (outIdx >= 0) {
                        val outBuf = codec.getOutputBuffer(outIdx)
                        if (outBuf != null && info.size > 0 && info.presentationTimeUs >= startUs) {
                            val chunk = ByteArray(info.size)
                            outBuf.position(info.offset)
                            outBuf.get(chunk)
                            pcmBytes.write(chunk)
                        }
                        codec.releaseOutputBuffer(outIdx, false)
                        if ((info.flags and MediaCodec.BUFFER_FLAG_END_OF_STREAM) != 0) {
                            outputDone = true
                        }
                    } else if (outIdx == MediaCodec.INFO_TRY_AGAIN_LATER && inputDone) {
                        break
                    }
                }
            } finally {
                runCatching { codec.stop() }
                runCatching { codec.release() }
            }
        } finally {
            runCatching { extractor.release() }
        }

        val raw = pcmBytes.toByteArray()
        require(raw.size >= channels * 2) { "Decoded audio range is empty. Adjust start/end timestamps." }

        val shortCount = raw.size / 2
        val samples = FloatArray(shortCount)
        val bb = java.nio.ByteBuffer.wrap(raw).order(ByteOrder.LITTLE_ENDIAN)
        for (i in 0 until shortCount) {
            samples[i] = bb.getShort(i * 2) / 32768f
        }

        val totalFrames = shortCount / channels
        val fadeInFrames = min(totalFrames, max(0, (fadeInSec * sampleRate).toInt()))
        val fadeOutFrames = min(totalFrames, max(0, (fadeOutSec * sampleRate).toInt()))

        var peakBefore = 0f
        for (f in 0 until totalFrames) {
            var env = 1f
            if (fadeInFrames > 0 && f < fadeInFrames) {
                env *= f.toFloat() / fadeInFrames.toFloat()
            }
            if (fadeOutFrames > 0 && f >= totalFrames - fadeOutFrames) {
                val rem = (totalFrames - 1 - f).coerceAtLeast(0)
                env *= rem.toFloat() / fadeOutFrames.toFloat()
            }
            for (c in 0 until channels) {
                val idx = f * channels + c
                val v = samples[idx] * env
                samples[idx] = v
                val av = abs(v)
                if (av > peakBefore) peakBefore = av
            }
        }

        var gain = 1.0
        var appliedGainDb = 0.0
        if (normalizePeakDbfs != null && peakBefore > 1e-6f) {
            val targetLinear = 10.0.pow(normalizePeakDbfs / 20.0)
            gain = targetLinear / peakBefore.toDouble()
            appliedGainDb = 20.0 * log10(gain)
        }

        var peakAfter = 0f
        val outBytes = ByteArray(shortCount * 2)
        val outBb = java.nio.ByteBuffer.wrap(outBytes).order(ByteOrder.LITTLE_ENDIAN)
        for (i in 0 until shortCount) {
            val scaled = (samples[i] * gain).coerceIn(-1.0, 1.0)
            val av = abs(scaled).toFloat()
            if (av > peakAfter) peakAfter = av
            outBb.putShort(i * 2, (scaled * 32767.0).toInt().toShort())
        }

        val baseName = sourceName.substringBeforeLast('.').ifBlank { "sonicwave-edit" }
            .replace(Regex("[^a-zA-Z0-9._-]"), "_")
        val outFile = File(context.cacheDir, "${baseName}_edited_${System.currentTimeMillis()}.wav")
        try {
            writeWavFile(outFile, outBytes, sampleRate, channels)
            val exported = MediaStoreHelper.exportToDownloads(context, outFile)
            val finalDuration = totalFrames.toDouble() / sampleRate.toDouble()
            val finalPeakDbfs = if (peakAfter > 1e-6f) 20.0 * log10(peakAfter.toDouble()) else -96.0
            AudioEditResult(
                exported = exported,
                sampleRateHz = sampleRate,
                channels = channels,
                durationSec = finalDuration,
                peakDbfs = finalPeakDbfs,
                appliedGainDb = appliedGainDb
            )
        } finally {
            runCatching { outFile.delete() }
        }
    }

    private fun writeWavFile(file: File, pcmData: ByteArray, sampleRate: Int, channels: Int) {
        val byteRate = sampleRate * channels * 2
        val blockAlign = (channels * 2).toShort()
        val header = java.nio.ByteBuffer.allocate(44).order(ByteOrder.LITTLE_ENDIAN)
        header.put("RIFF".toByteArray(Charsets.US_ASCII))
        header.putInt(36 + pcmData.size)
        header.put("WAVE".toByteArray(Charsets.US_ASCII))
        header.put("fmt ".toByteArray(Charsets.US_ASCII))
        header.putInt(16)
        header.putShort(1) // PCM
        header.putShort(channels.toShort())
        header.putInt(sampleRate)
        header.putInt(byteRate)
        header.putShort(blockAlign)
        header.putShort(16) // 16-bit
        header.put("data".toByteArray(Charsets.US_ASCII))
        header.putInt(pcmData.size)

        FileOutputStream(file).use { fos ->
            fos.write(header.array())
            fos.write(pcmData)
        }
    }
}
