package com.sonicwave.app.ui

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
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Image
import androidx.compose.material.icons.filled.PhotoLibrary
import androidx.compose.material.icons.filled.Videocam
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.Icon
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.sonicwave.app.engine.ResolvedMedia

@Composable
fun FormatSelectorCard(
    resolvedMedia: ResolvedMedia?,
    activeSlideIndex: Int,
    selectedFormat: String,
    selectedQuality: String,
    onSelectFormat: (String, String) -> Unit
) {
    Card(
        modifier = Modifier.fillMaxWidth(),
        colors = CardDefaults.cardColors(containerColor = SurfaceDark),
        shape = RoundedCornerShape(16.dp),
        border = androidx.compose.foundation.BorderStroke(1.dp, HairlineBorder)
    ) {
        Column(modifier = Modifier.padding(14.dp)) {
            if (resolvedMedia?.isPhoto == true) {
                val count = resolvedMedia.photos.size
                Text(
                    text = "Photo & Carousel Options",
                    color = TextSecondary,
                    fontSize = 12.sp,
                    fontWeight = FontWeight.SemiBold
                )
                Spacer(modifier = Modifier.height(10.dp))

                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    if (count > 1) {
                        FormatChip(
                            label = "All ($count Photos .ZIP)",
                            isSelected = selectedFormat == "zip",
                            icon = Icons.Default.PhotoLibrary,
                            onClick = { onSelectFormat("zip", "original") }
                        )
                    }
                    FormatChip(
                        label = if (count > 1) "Slide #${activeSlideIndex + 1} (.JPG)" else "Full Photo (.JPG)",
                        isSelected = selectedFormat == "jpg",
                        icon = Icons.Default.Image,
                        onClick = { onSelectFormat("jpg", "original") }
                    )
                    FormatChip(
                        label = if (count > 1) "Slide #${activeSlideIndex + 1} (.PNG)" else "Lossless (.PNG)",
                        isSelected = selectedFormat == "png",
                        icon = Icons.Default.Image,
                        onClick = { onSelectFormat("png", "original") }
                    )
                }

                Spacer(modifier = Modifier.height(14.dp))
            }

            Text(
                text = "Audio Formats (HQ Extraction)",
                color = TextSecondary,
                fontSize = 12.sp,
                fontWeight = FontWeight.SemiBold
            )
            Spacer(modifier = Modifier.height(10.dp))

            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(8.dp)
            ) {
                FormatChip(
                    label = "MP3 (320k)",
                    isSelected = selectedFormat == "mp3" && selectedQuality == "320",
                    onClick = { onSelectFormat("mp3", "320") }
                )
                FormatChip(
                    label = "MP3 (256k)",
                    isSelected = selectedFormat == "mp3" && selectedQuality == "256",
                    onClick = { onSelectFormat("mp3", "256") }
                )
                FormatChip(
                    label = "M4A (AAC)",
                    isSelected = selectedFormat == "m4a",
                    onClick = { onSelectFormat("m4a", "best") }
                )
            }

            Spacer(modifier = Modifier.height(8.dp))

            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(8.dp)
            ) {
                FormatChip(
                    label = "FLAC Lossless",
                    isSelected = selectedFormat == "flac",
                    onClick = { onSelectFormat("flac", "best") }
                )
                FormatChip(
                    label = "WAV PCM",
                    isSelected = selectedFormat == "wav",
                    onClick = { onSelectFormat("wav", "best") }
                )
            }

            Spacer(modifier = Modifier.height(14.dp))

            Text(
                text = "Video Formats (1080p Muxing)",
                color = TextSecondary,
                fontSize = 12.sp,
                fontWeight = FontWeight.SemiBold
            )
            Spacer(modifier = Modifier.height(10.dp))

            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(8.dp)
            ) {
                FormatChip(
                    label = "MP4 (1080p HD)",
                    isSelected = selectedFormat == "mp4" && selectedQuality == "1080",
                    icon = Icons.Default.Videocam,
                    onClick = { onSelectFormat("mp4", "1080") }
                )
                FormatChip(
                    label = "MP4 (720p)",
                    isSelected = selectedFormat == "mp4" && selectedQuality == "720",
                    icon = Icons.Default.Videocam,
                    onClick = { onSelectFormat("mp4", "720") }
                )
            }
        }
    }
}

@Composable
fun FormatChip(
    label: String,
    isSelected: Boolean,
    icon: ImageVector? = null,
    onClick: () -> Unit
) {
    Box(
        modifier = Modifier
            .clip(RoundedCornerShape(8.dp))
            .background(if (isSelected) SpotifyGreen else SurfaceLight)
            .border(
                width = 1.dp,
                color = if (isSelected) SpotifyGreen else HairlineBorder,
                shape = RoundedCornerShape(8.dp)
            )
            .clickable(onClick = onClick)
            .padding(horizontal = 10.dp, vertical = 7.dp)
    ) {
        Row(verticalAlignment = Alignment.CenterVertically) {
            if (icon != null) {
                Icon(
                    imageVector = icon,
                    contentDescription = null,
                    tint = if (isSelected) Color.Black else TextSecondary,
                    modifier = Modifier.size(12.dp)
                )
                Spacer(modifier = Modifier.width(4.dp))
            }
            Text(
                text = label,
                color = if (isSelected) Color.Black else TextPrimary,
                fontSize = 11.5.sp,
                fontWeight = if (isSelected) FontWeight.Bold else FontWeight.Medium
            )
        }
    }
}
