package com.sonicwave.app.ui

import androidx.compose.animation.AnimatedVisibility
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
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
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.OpenInNew
import androidx.compose.material.icons.filled.Folder
import androidx.compose.material.icons.filled.Pause
import androidx.compose.material.icons.filled.PlayArrow
import androidx.compose.material.icons.filled.Share
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.Icon
import androidx.compose.material3.LinearProgressIndicator
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.sonicwave.app.engine.ConversionJob
import com.sonicwave.app.engine.JobStatus

@Composable
fun ConversionProgressCard(
    currentJob: ConversionJob?,
    animatedProgress: Float,
    isConverting: Boolean,
    playbackState: AudioPlaybackState,
    onCancel: () -> Unit,
    onPlayJob: (ConversionJob) -> Unit
) {
    val context = LocalContext.current

    AnimatedVisibility(visible = currentJob != null && currentJob.status != JobStatus.IDLE) {
        Card(
            modifier = Modifier
                .fillMaxWidth()
                .padding(top = 18.dp),
            colors = CardDefaults.cardColors(containerColor = SurfaceDark),
            shape = RoundedCornerShape(16.dp),
            border = androidx.compose.foundation.BorderStroke(1.dp, HairlineBorder)
        ) {
            Column(modifier = Modifier.padding(16.dp)) {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Text(
                        text = when (currentJob?.status) {
                            JobStatus.RESOLVING -> "Resolving streams & media..."
                            JobStatus.DOWNLOADING -> "Downloading (16-stream acceleration)"
                            JobStatus.PROCESSING -> "Encoding & writing metadata..."
                            JobStatus.COMPLETED -> "Downloaded & Saved!"
                            JobStatus.CANCELLED -> "Conversion Cancelled"
                            JobStatus.FAILED -> "Download Failed"
                            else -> "Processing..."
                        },
                        color = when (currentJob?.status) {
                            JobStatus.COMPLETED -> SpotifyGreen
                            JobStatus.CANCELLED -> WarningYellow
                            JobStatus.FAILED -> Color(0xFFEF4444)
                            else -> AccentLavender
                        },
                        fontSize = 13.sp,
                        fontWeight = FontWeight.Bold
                    )

                    Row(verticalAlignment = Alignment.CenterVertically) {
                        Text(
                            text = "${(currentJob?.progress ?: 0f).toInt()}%",
                            color = TextPrimary,
                            fontSize = 14.sp,
                            fontWeight = FontWeight.Bold
                        )
                        if (isConverting) {
                            Spacer(modifier = Modifier.width(8.dp))
                            Box(
                                modifier = Modifier
                                    .clip(RoundedCornerShape(6.dp))
                                    .background(Color(0x26EF4444))
                                    .border(1.dp, Color(0x4DEF4444), RoundedCornerShape(6.dp))
                                    .clickable(onClick = onCancel)
                                    .padding(horizontal = 8.dp, vertical = 4.dp)
                            ) {
                                Text(
                                    text = "Cancel",
                                    color = Color(0xFFEF4444),
                                    fontSize = 11.sp,
                                    fontWeight = FontWeight.Bold
                                )
                            }
                        }
                    }
                }

                Spacer(modifier = Modifier.height(10.dp))

                LinearProgressIndicator(
                    progress = { animatedProgress },
                    modifier = Modifier
                        .fillMaxWidth()
                        .height(6.dp)
                        .clip(CircleShape),
                    color = if (currentJob?.status == JobStatus.CANCELLED) WarningYellow else SpotifyGreen,
                    trackColor = Color(0xFF333333)
                )

                Spacer(modifier = Modifier.height(12.dp))

                if (currentJob?.status == JobStatus.COMPLETED) {
                    Column(
                        modifier = Modifier
                            .fillMaxWidth()
                            .clip(RoundedCornerShape(8.dp))
                            .background(Color(0x1A1ED760))
                            .padding(12.dp)
                    ) {
                        val outPath = currentJob.outputPath
                        val outUri = currentJob.outputUri
                        val resolvedUri = resolveMediaUri(context, outUri, outPath)
                        val savedLabel = if (outPath.isNotBlank()) outPath else "Download/SonicWave"

                        Row(verticalAlignment = Alignment.CenterVertically) {
                            Icon(
                                imageVector = Icons.Default.Folder,
                                contentDescription = null,
                                tint = SpotifyGreen,
                                modifier = Modifier.size(20.dp)
                            )
                            Spacer(modifier = Modifier.width(10.dp))
                            Column {
                                Text(
                                    text = "Saved in Downloads/SonicWave",
                                    color = TextPrimary,
                                    fontSize = 13.sp,
                                    fontWeight = FontWeight.SemiBold
                                )
                                Text(
                                    text = savedLabel,
                                    color = TextSecondary,
                                    fontSize = 11.sp,
                                    maxLines = 1,
                                    overflow = TextOverflow.Ellipsis
                                )
                            }
                        }

                        val isPlayable = currentJob.format.lowercase() in setOf("mp3", "m4a", "wav", "flac", "mp4")

                        if (resolvedUri != null || isPlayable) {
                            Spacer(modifier = Modifier.height(10.dp))
                            Row(
                                modifier = Modifier.fillMaxWidth(),
                                horizontalArrangement = Arrangement.spacedBy(8.dp)
                            ) {
                                if (isPlayable) {
                                    val isActiveTrack = playbackState.entryId == currentJob.id && playbackState.isPlaying
                                    Button(
                                        onClick = { onPlayJob(currentJob) },
                                        modifier = Modifier.weight(1f),
                                        colors = ButtonDefaults.buttonColors(
                                            containerColor = SpotifyGreen,
                                            contentColor = Color.Black
                                        ),
                                        shape = RoundedCornerShape(8.dp)
                                    ) {
                                        Icon(
                                            imageVector = if (isActiveTrack) Icons.Default.Pause else Icons.Default.PlayArrow,
                                            contentDescription = null,
                                            modifier = Modifier.size(14.dp)
                                        )
                                        Spacer(modifier = Modifier.width(4.dp))
                                        Text(if (isActiveTrack) "Pause" else "Play", fontSize = 12.sp, fontWeight = FontWeight.Bold)
                                    }
                                }

                                if (resolvedUri != null) {
                                    Button(
                                        onClick = { openMediaUri(context, resolvedUri, savedLabel) },
                                        modifier = Modifier.weight(1f),
                                        colors = ButtonDefaults.buttonColors(containerColor = SurfaceLight),
                                        shape = RoundedCornerShape(8.dp)
                                    ) {
                                        Icon(Icons.AutoMirrored.Filled.OpenInNew, contentDescription = null, modifier = Modifier.size(13.dp), tint = SpotifyGreen)
                                        Spacer(modifier = Modifier.width(6.dp))
                                        Text("Open", fontSize = 12.sp)
                                    }

                                    Button(
                                        onClick = { shareMediaUri(context, resolvedUri) },
                                        modifier = Modifier.weight(1f),
                                        colors = ButtonDefaults.buttonColors(containerColor = SurfaceLight),
                                        shape = RoundedCornerShape(8.dp)
                                    ) {
                                        Icon(Icons.Default.Share, contentDescription = null, modifier = Modifier.size(13.dp), tint = AccentLavender)
                                        Spacer(modifier = Modifier.width(6.dp))
                                        Text("Share", fontSize = 12.sp)
                                    }
                                }
                            }
                        }
                    }
                } else if (currentJob?.status == JobStatus.CANCELLED) {
                    Text(
                        text = currentJob.errorMessage ?: "Conversion cancelled by user",
                        color = WarningYellow,
                        fontSize = 12.sp,
                        fontFamily = FontFamily.Monospace
                    )
                } else if (currentJob?.status == JobStatus.FAILED) {
                    Text(
                        text = currentJob.errorMessage ?: "An error occurred during extraction",
                        color = Color(0xFFEF4444),
                        fontSize = 12.sp,
                        fontFamily = FontFamily.Monospace
                    )
                }
            }
        }
    }
}
