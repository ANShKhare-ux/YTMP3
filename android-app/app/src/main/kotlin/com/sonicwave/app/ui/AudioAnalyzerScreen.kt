package com.sonicwave.app.ui

import android.net.Uri
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.AudioFile
import androidx.compose.material.icons.filled.CheckCircle
import androidx.compose.material.icons.filled.GraphicEq
import androidx.compose.material.icons.filled.Warning
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.Icon
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.sonicwave.app.engine.AudioAnalysisReport
import com.sonicwave.app.engine.AudioAnalyzerEngine
import kotlinx.coroutines.launch

@Composable
fun AudioAnalyzerScreen() {
    val context = LocalContext.current
    val scope = rememberCoroutineScope()

    var isAnalyzing by remember { mutableStateOf(false) }
    var errorMsg by remember { mutableStateOf<String?>(null) }
    var report by remember { mutableStateOf<AudioAnalysisReport?>(null) }

    val filePickerLauncher = rememberLauncherForActivityResult(
        contract = ActivityResultContracts.OpenDocument()
    ) { uri: Uri? ->
        if (uri == null) return@rememberLauncherForActivityResult
        isAnalyzing = true
        errorMsg = null
        scope.launch {
            try {
                report = AudioAnalyzerEngine.analyzeUri(context, uri)
            } catch (e: Exception) {
                errorMsg = e.message ?: "Could not analyze selected audio file."
            } finally {
                isAnalyzing = false
            }
        }
    }

    Column(modifier = Modifier.fillMaxWidth()) {
        Card(
            modifier = Modifier.fillMaxWidth(),
            colors = CardDefaults.cardColors(containerColor = SurfaceDark),
            shape = RoundedCornerShape(16.dp),
            border = BorderStroke(1.dp, HairlineBorder)
        ) {
            Column(modifier = Modifier.padding(16.dp)) {
                Row(verticalAlignment = Alignment.CenterVertically) {
                    Icon(
                        imageVector = Icons.Default.GraphicEq,
                        contentDescription = null,
                        tint = SpotifyGreen,
                        modifier = Modifier.size(22.dp)
                    )
                    Spacer(modifier = Modifier.width(8.dp))
                    Text(
                        text = "Audio Analyser & Forensics",
                        color = TextPrimary,
                        fontSize = 16.sp,
                        fontWeight = FontWeight.Bold
                    )
                }
                Spacer(modifier = Modifier.height(6.dp))
                Text(
                    text = "Inspect MP3, WAV, FLAC, M4A, or OGG files on-device. Checks true frequency cutoff, upscaled 320k transcodes, peak/RMS dBFS, and ID3v2 tags.",
                    color = TextSecondary,
                    fontSize = 12.sp,
                    lineHeight = 17.sp
                )
                Spacer(modifier = Modifier.height(14.dp))

                Button(
                    onClick = { filePickerLauncher.launch(arrayOf("audio/*")) },
                    enabled = !isAnalyzing,
                    modifier = Modifier
                        .fillMaxWidth()
                        .height(48.dp),
                    shape = RoundedCornerShape(24.dp),
                    colors = ButtonDefaults.buttonColors(
                        containerColor = SpotifyGreen,
                        contentColor = Color.Black
                    )
                ) {
                    if (isAnalyzing) {
                        CircularProgressIndicator(
                            modifier = Modifier.size(18.dp),
                            color = Color.Black,
                            strokeWidth = 2.dp
                        )
                        Spacer(modifier = Modifier.width(8.dp))
                        Text("Analysing Audio...", fontWeight = FontWeight.Bold)
                    } else {
                        Icon(
                            imageVector = Icons.Default.AudioFile,
                            contentDescription = null,
                            modifier = Modifier.size(18.dp)
                        )
                        Spacer(modifier = Modifier.width(8.dp))
                        Text("Select Audio File", fontWeight = FontWeight.Bold)
                    }
                }

                if (errorMsg != null) {
                    Spacer(modifier = Modifier.height(10.dp))
                    Text(
                        text = errorMsg!!,
                        color = Color(0xFFF3727F),
                        fontSize = 12.sp
                    )
                }
            }
        }

        if (report != null) {
            val r = report!!
            Spacer(modifier = Modifier.height(14.dp))

            // Verdict Banner
            val bannerColor = if (r.isWarning) Color(0x1AEAB308) else Color(0x1A1ED760)
            val borderColor = if (r.isWarning) Color(0x55EAB308) else Color(0x551ED760)
            val accent = if (r.isWarning) WarningYellow else SpotifyGreen

            Box(
                modifier = Modifier
                    .fillMaxWidth()
                    .clip(RoundedCornerShape(12.dp))
                    .background(bannerColor)
                    .border(1.dp, borderColor, RoundedCornerShape(12.dp))
                    .padding(14.dp)
            ) {
                Row(verticalAlignment = Alignment.CenterVertically) {
                    Icon(
                        imageVector = if (r.isWarning) Icons.Default.Warning else Icons.Default.CheckCircle,
                        contentDescription = null,
                        tint = accent,
                        modifier = Modifier.size(20.dp)
                    )
                    Spacer(modifier = Modifier.width(10.dp))
                    Column {
                        Text(
                            text = r.fileName,
                            color = TextPrimary,
                            fontSize = 13.sp,
                            fontWeight = FontWeight.Bold,
                            maxLines = 1,
                            overflow = TextOverflow.Ellipsis
                        )
                        Text(
                            text = r.verdict,
                            color = accent,
                            fontSize = 12.sp,
                            fontWeight = FontWeight.SemiBold
                        )
                    }
                }
            }

            Spacer(modifier = Modifier.height(12.dp))

            // Stream & Container Specs
            AnalyzerSectionCard(title = "Stream & Container") {
                MetricRow("Format / Codec", "${r.container} • ${r.codec}")
                MetricRow("Bitrate", if (r.bitrateKbps > 0) "${r.bitrateKbps} kbps" else "Variable / Lossless")
                MetricRow("Sample Rate", "${r.sampleRateHz} Hz")
                MetricRow("Channels", if (r.channels == 1) "Mono (1 ch)" else "Stereo (${r.channels} ch)")
                MetricRow("Duration", formatSeconds(r.durationSec))
                MetricRow("File Size", formatFileSize(r.fileSizeBytes))
            }

            Spacer(modifier = Modifier.height(12.dp))

            // Dynamics & Forensics
            AnalyzerSectionCard(title = "Dynamics & Spectral Forensics") {
                MetricRow("Spectral Ceiling", "${String.format("%.1f", r.highFreqCutoffKhz)} kHz")
                MetricRow("Peak Level", "${String.format("%.2f", r.peakDbfs)} dBFS")
                MetricRow("RMS Loudness", "${String.format("%.2f", r.rmsDbfs)} dBFS")
                MetricRow("Crest Factor", "${String.format("%.2f", r.crestFactorDb)} dB")
                MetricRow("Clipped Samples", r.clippedSamples.toString())
            }

            if (r.titleTag != null || r.artistTag != null || r.hasCoverArt) {
                Spacer(modifier = Modifier.height(12.dp))
                AnalyzerSectionCard(title = "Embedded Metadata") {
                    if (r.titleTag != null) MetricRow("Title", r.titleTag)
                    if (r.artistTag != null) MetricRow("Artist", r.artistTag)
                    MetricRow("Embedded Cover Art", if (r.hasCoverArt) "Present (APIC)" else "None")
                }
            }
        }
    }
}

@Composable
private fun AnalyzerSectionCard(
    title: String,
    content: @Composable () -> Unit
) {
    Card(
        modifier = Modifier.fillMaxWidth(),
        colors = CardDefaults.cardColors(containerColor = SurfaceDark),
        shape = RoundedCornerShape(14.dp),
        border = BorderStroke(1.dp, HairlineBorder)
    ) {
        Column(modifier = Modifier.padding(14.dp)) {
            Text(
                text = title,
                color = SpotifyGreen,
                fontSize = 12.sp,
                fontWeight = FontWeight.Bold
            )
            Spacer(modifier = Modifier.height(8.dp))
            Column(verticalArrangement = Arrangement.spacedBy(6.dp)) {
                content()
            }
        }
    }
}

@Composable
private fun MetricRow(label: String, value: String) {
    Row(
        modifier = Modifier.fillMaxWidth(),
        horizontalArrangement = Arrangement.SpaceBetween
    ) {
        Text(text = label, color = TextSecondary, fontSize = 12.sp)
        Text(text = value, color = TextPrimary, fontSize = 12.sp, fontWeight = FontWeight.SemiBold)
    }
}

private fun formatSeconds(sec: Double): String {
    if (sec <= 0.0) return "0:00"
    val total = sec.toInt()
    val m = total / 60
    val s = total % 60
    return "$m:${s.toString().padStart(2, '0')}"
}

private fun formatFileSize(bytes: Long): String {
    if (bytes <= 0) return "0 B"
    val mb = bytes / (1024.0 * 1024.0)
    return if (mb >= 1.0) String.format("%.2f MB", mb)
    else String.format("%.1f KB", bytes / 1024.0)
}
