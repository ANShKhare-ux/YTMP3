package com.sonicwave.app.ui

import android.Manifest
import android.content.ClipDescription
import android.content.ClipboardManager
import android.content.Context
import android.content.pm.PackageManager
import android.os.Build
import android.content.Intent
import android.net.Uri
import android.widget.Toast
import androidx.compose.material.icons.filled.SystemUpdate
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.core.FastOutSlowInEasing
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.tween
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.navigationBarsPadding
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.statusBarsPadding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.KeyboardActions
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Clear
import androidx.compose.material.icons.filled.ContentCut
import androidx.compose.material.icons.filled.ContentPaste
import androidx.compose.material.icons.filled.Download
import androidx.compose.material.icons.filled.GraphicEq
import androidx.compose.material.icons.filled.History
import androidx.compose.material.icons.filled.Link
import androidx.compose.material.icons.filled.Menu
import androidx.compose.material.icons.filled.MusicNote
import androidx.compose.material.icons.filled.Search
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.DrawerValue
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.ModalDrawerSheet
import androidx.compose.material3.ModalNavigationDrawer
import androidx.compose.material3.NavigationDrawerItem
import androidx.compose.material3.NavigationDrawerItemDefaults
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.OutlinedTextFieldDefaults
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.material3.rememberDrawerState
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.collectAsState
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
import androidx.compose.ui.platform.LocalFocusManager
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.core.content.ContextCompat
import androidx.lifecycle.viewmodel.compose.viewModel
import com.sonicwave.app.engine.JobStatus
import kotlinx.coroutines.launch

@Composable
fun SonicWaveAppScreen(
    initialUrl: String = "",
    viewModel: SonicWaveViewModel = viewModel()
) {
    val context = LocalContext.current
    val focusManager = LocalFocusManager.current

    val selectedTab by viewModel.selectedTab.collectAsState()
    val urlInput by viewModel.urlInput.collectAsState()
    val resolvedMedia by viewModel.resolvedMedia.collectAsState()
    val isResolving by viewModel.isResolving.collectAsState()
    val resolveError by viewModel.resolveError.collectAsState()
    val activeSlideIndex by viewModel.activeSlideIndex.collectAsState()

    val selectedFormat by viewModel.selectedFormat.collectAsState()
    val selectedQuality by viewModel.selectedQuality.collectAsState()
    val currentJob by viewModel.currentJob.collectAsState()
    val historyEntries by viewModel.history.collectAsState()
    val playbackState by viewModel.playbackState.collectAsState()
    val appUpdateInfo by viewModel.appUpdateInfo.collectAsState()
    val showUpdateDialog by viewModel.showUpdateDialog.collectAsState()
    val updateStatusMessage by viewModel.updateStatusMessage.collectAsState()

    LaunchedEffect(updateStatusMessage) {
        updateStatusMessage?.let { msg ->
            Toast.makeText(context, msg, Toast.LENGTH_SHORT).show()
            viewModel.clearUpdateStatusMessage()
        }
    }

    var pendingConversionAction by remember { mutableStateOf<(() -> Unit)?>(null) }
    val notificationPermissionLauncher = rememberLauncherForActivityResult(
        contract = ActivityResultContracts.RequestPermission()
    ) { granted ->
        if (!granted) {
            Toast.makeText(
                context,
                "Notification permission skipped — downloads will still run in background",
                Toast.LENGTH_SHORT
            ).show()
        }
        pendingConversionAction?.invoke()
        pendingConversionAction = null
    }

    fun dispatchConversionWithPermission(action: () -> Unit) {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            val granted = ContextCompat.checkSelfPermission(
                context,
                Manifest.permission.POST_NOTIFICATIONS
            ) == PackageManager.PERMISSION_GRANTED
            if (!granted) {
                pendingConversionAction = action
                notificationPermissionLauncher.launch(Manifest.permission.POST_NOTIFICATIONS)
                return
            }
        }
        action()
    }

    fun triggerResolve(targetUrl: String) {
        val trimmed = targetUrl.trim()
        if (trimmed.isBlank()) return
        focusManager.clearFocus()
        viewModel.resolveMedia(trimmed)
    }

    LaunchedEffect(initialUrl) {
        if (initialUrl.isNotBlank()) {
            viewModel.onSharedUrlReceived(initialUrl)
        }
    }

    val animatedProgress by animateFloatAsState(
        targetValue = (currentJob?.progress ?: 0f) / 100f,
        animationSpec = tween(durationMillis = 300, easing = FastOutSlowInEasing),
        label = "progress"
    )

    val drawerState = rememberDrawerState(initialValue = DrawerValue.Closed)
    val drawerScope = rememberCoroutineScope()

    ModalNavigationDrawer(
        drawerState = drawerState,
        drawerContent = {
            ModalDrawerSheet(
                drawerContainerColor = SurfaceDark,
                drawerContentColor = TextPrimary
            ) {
                Column(modifier = Modifier.padding(16.dp)) {
                    Row(verticalAlignment = Alignment.CenterVertically) {
                        Box(
                            modifier = Modifier
                                .size(32.dp)
                                .clip(RoundedCornerShape(8.dp))
                                .background(Color(0xFF0F1011))
                                .border(1.dp, HairlineBorder, RoundedCornerShape(8.dp)),
                            contentAlignment = Alignment.Center
                        ) {
                            Icon(
                                imageVector = Icons.Default.MusicNote,
                                contentDescription = null,
                                tint = SpotifyGreen,
                                modifier = Modifier.size(18.dp)
                            )
                        }
                        Spacer(modifier = Modifier.width(10.dp))
                        Text(
                            text = "SonicWave",
                            color = TextPrimary,
                            fontSize = 18.sp,
                            fontWeight = FontWeight.Bold
                        )
                    }
                    Spacer(modifier = Modifier.height(18.dp))

                    val navItemColors = NavigationDrawerItemDefaults.colors(
                        selectedContainerColor = Color(0x1F1ED760),
                        selectedIconColor = SpotifyGreen,
                        selectedTextColor = SpotifyGreen,
                        unselectedContainerColor = Color.Transparent,
                        unselectedIconColor = TextSecondary,
                        unselectedTextColor = TextPrimary
                    )

                    NavigationDrawerItem(
                        label = { Text("Converter", fontWeight = FontWeight.SemiBold) },
                        selected = selectedTab == SonicWaveTab.CONVERTER,
                        onClick = {
                            viewModel.selectTab(SonicWaveTab.CONVERTER)
                            drawerScope.launch { drawerState.close() }
                        },
                        icon = { Icon(Icons.Default.Download, contentDescription = null) },
                        colors = navItemColors
                    )
                    Spacer(modifier = Modifier.height(4.dp))
                    NavigationDrawerItem(
                        label = { Text("History (${historyEntries.size})", fontWeight = FontWeight.SemiBold) },
                        selected = selectedTab == SonicWaveTab.HISTORY,
                        onClick = {
                            viewModel.selectTab(SonicWaveTab.HISTORY)
                            drawerScope.launch { drawerState.close() }
                        },
                        icon = { Icon(Icons.Default.History, contentDescription = null) },
                        colors = navItemColors
                    )
                    Spacer(modifier = Modifier.height(4.dp))
                    NavigationDrawerItem(
                        label = { Text("Audio Analyser", fontWeight = FontWeight.SemiBold) },
                        selected = selectedTab == SonicWaveTab.ANALYZER,
                        onClick = {
                            viewModel.selectTab(SonicWaveTab.ANALYZER)
                            drawerScope.launch { drawerState.close() }
                        },
                        icon = { Icon(Icons.Default.GraphicEq, contentDescription = null) },
                        colors = navItemColors
                    )
                    Spacer(modifier = Modifier.height(4.dp))
                    NavigationDrawerItem(
                        label = { Text("Audio Editor", fontWeight = FontWeight.SemiBold) },
                        selected = selectedTab == SonicWaveTab.EDITOR,
                        onClick = {
                            viewModel.selectTab(SonicWaveTab.EDITOR)
                            drawerScope.launch { drawerState.close() }
                        },
                        icon = { Icon(Icons.Default.ContentCut, contentDescription = null) },
                        colors = navItemColors
                    )

                    Spacer(modifier = Modifier.height(12.dp))
                    HorizontalDivider(color = HairlineBorder)
                    Spacer(modifier = Modifier.height(12.dp))

                    NavigationDrawerItem(
                        label = { Text("Check for Updates", fontWeight = FontWeight.SemiBold) },
                        selected = false,
                        onClick = {
                            viewModel.checkForAppUpdate(manual = true)
                            drawerScope.launch { drawerState.close() }
                        },
                        icon = { Icon(Icons.Default.SystemUpdate, contentDescription = null) },
                        colors = navItemColors
                    )
                }
            }
        }
    ) {
    Column(
        modifier = Modifier
            .fillMaxSize()
            .background(DarkBackground)
            .statusBarsPadding()
            .navigationBarsPadding()
    ) {
        Column(
            modifier = Modifier
                .weight(1f)
                .fillMaxWidth()
                .verticalScroll(rememberScrollState())
                .padding(horizontal = 16.dp, vertical = 14.dp),
            horizontalAlignment = Alignment.CenterHorizontally
        ) {
            // Brand Crest & Header with Side Navbar Toggle
            Box(modifier = Modifier.fillMaxWidth()) {
                IconButton(
                    onClick = { drawerScope.launch { drawerState.open() } },
                    modifier = Modifier.align(Alignment.CenterStart)
                ) {
                    Icon(
                        imageVector = Icons.Default.Menu,
                        contentDescription = "Open navigation menu",
                        tint = TextPrimary
                    )
                }

                Row(
                    modifier = Modifier.align(Alignment.Center),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.Center
                ) {
                    Box(
                        modifier = Modifier
                            .size(36.dp)
                            .clip(RoundedCornerShape(8.dp))
                            .background(Color(0xFF0F1011))
                            .border(1.dp, HairlineBorder, RoundedCornerShape(8.dp)),
                        contentAlignment = Alignment.Center
                    ) {
                        Icon(
                            imageVector = Icons.Default.MusicNote,
                            contentDescription = null,
                            tint = SpotifyGreen,
                            modifier = Modifier.size(20.dp)
                        )
                    }
                    Spacer(modifier = Modifier.width(10.dp))
                    Text(
                        text = "SonicWave",
                        color = TextPrimary,
                        fontSize = 22.sp,
                        fontWeight = FontWeight.Bold,
                        letterSpacing = (-0.5).sp
                    )
                }
            }

            Spacer(modifier = Modifier.height(6.dp))

            // Status Pill
            Box(
                modifier = Modifier
                    .clip(CircleShape)
                    .background(Color(0x1A1ED760))
                    .border(1.dp, Color(0x331ED760), CircleShape)
                    .padding(horizontal = 10.dp, vertical = 4.dp)
            ) {
                Text(
                    text = "ON-DEVICE ENGINE • PHOTO & CAROUSEL READY • 16X TURBO",
                    color = SpotifyGreen,
                    fontSize = 9.5.sp,
                    fontWeight = FontWeight.Bold,
                    letterSpacing = 0.5.sp
                )
            }

            Spacer(modifier = Modifier.height(14.dp))

            // Segmented Tab Bar (Converter | History) — hidden on Audio Analyser & Audio Editor pages
            if (selectedTab != SonicWaveTab.ANALYZER && selectedTab != SonicWaveTab.EDITOR) {
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .clip(RoundedCornerShape(12.dp))
                        .background(SurfaceDark)
                        .border(1.dp, HairlineBorder, RoundedCornerShape(12.dp))
                        .padding(4.dp),
                    horizontalArrangement = Arrangement.spacedBy(6.dp)
                ) {
                    val isConverter = selectedTab == SonicWaveTab.CONVERTER
                    val isHistory = selectedTab == SonicWaveTab.HISTORY
                    Box(
                        modifier = Modifier
                            .weight(1f)
                            .clip(RoundedCornerShape(9.dp))
                            .background(if (isConverter) SpotifyGreen else Color.Transparent)
                            .clickable { viewModel.selectTab(SonicWaveTab.CONVERTER) }
                            .padding(vertical = 8.dp),
                        contentAlignment = Alignment.Center
                    ) {
                        Text(
                            text = "Converter",
                            color = if (isConverter) Color.Black else TextSecondary,
                            fontSize = 12.5.sp,
                            fontWeight = FontWeight.Bold
                        )
                    }
                    Box(
                        modifier = Modifier
                            .weight(1f)
                            .clip(RoundedCornerShape(9.dp))
                            .background(if (isHistory) SpotifyGreen else Color.Transparent)
                            .clickable { viewModel.selectTab(SonicWaveTab.HISTORY) }
                            .padding(vertical = 8.dp),
                        contentAlignment = Alignment.Center
                    ) {
                        Row(verticalAlignment = Alignment.CenterVertically) {
                            Icon(
                                imageVector = Icons.Default.History,
                                contentDescription = null,
                                tint = if (isHistory) Color.Black else TextSecondary,
                                modifier = Modifier.size(14.dp)
                            )
                            Spacer(modifier = Modifier.width(5.dp))
                            Text(
                                text = "History (${historyEntries.size})",
                                color = if (isHistory) Color.Black else TextSecondary,
                                fontSize = 12.5.sp,
                                fontWeight = FontWeight.Bold
                            )
                        }
                    }
                }
            }

            Spacer(modifier = Modifier.height(16.dp))

            if (selectedTab == SonicWaveTab.ANALYZER) {
                AudioAnalyzerScreen()
            } else if (selectedTab == SonicWaveTab.EDITOR) {
                AudioEditorScreen()
            } else if (selectedTab == SonicWaveTab.CONVERTER) {

        // Input Card
        Card(
            modifier = Modifier.fillMaxWidth(),
            colors = CardDefaults.cardColors(containerColor = SurfaceDark),
            shape = RoundedCornerShape(16.dp),
            border = androidx.compose.foundation.BorderStroke(1.dp, HairlineBorder)
        ) {
            Column(modifier = Modifier.padding(14.dp)) {
                Text(
                    text = "Social Media / Video URL",
                    color = TextSecondary,
                    fontSize = 11.5.sp,
                    fontWeight = FontWeight.SemiBold
                )
                Spacer(modifier = Modifier.height(8.dp))

                OutlinedTextField(
                    value = urlInput,
                    onValueChange = { viewModel.updateUrlInput(it) },
                    modifier = Modifier.fillMaxWidth(),
                    placeholder = {
                        Text(
                            "Paste Spotify, Instagram, YouTube, TikTok, Reddit, X link...",
                            color = Color(0xFF666666),
                            fontSize = 12.5.sp
                        )
                    },
                    leadingIcon = {
                        Icon(
                            imageVector = Icons.Default.Link,
                            contentDescription = null,
                            tint = SpotifyGreen
                        )
                    },
                    trailingIcon = {
                        Row {
                            if (urlInput.isNotBlank()) {
                                IconButton(onClick = { viewModel.clearInput() }) {
                                    Icon(
                                        imageVector = Icons.Default.Clear,
                                        contentDescription = "Clear",
                                        tint = TextSecondary,
                                        modifier = Modifier.size(18.dp)
                                    )
                                }
                            }
                            IconButton(onClick = {
                                val clipboard = context.getSystemService(Context.CLIPBOARD_SERVICE) as ClipboardManager
                                if (clipboard.hasPrimaryClip() && clipboard.primaryClipDescription?.hasMimeType(ClipDescription.MIMETYPE_TEXT_PLAIN) == true) {
                                    val item = clipboard.primaryClip?.getItemAt(0)
                                    val pasteData = item?.text?.toString() ?: ""
                                    if (pasteData.isNotBlank()) {
                                        viewModel.updateUrlInput(pasteData)
                                        triggerResolve(pasteData)
                                    }
                                }
                            }) {
                                Icon(
                                    imageVector = Icons.Default.ContentPaste,
                                    contentDescription = "Paste from clipboard",
                                    tint = AccentLavender,
                                    modifier = Modifier.size(18.dp)
                                )
                            }
                        }
                    },
                    colors = OutlinedTextFieldDefaults.colors(
                        focusedBorderColor = SpotifyGreen,
                        unfocusedBorderColor = HairlineBorder,
                        focusedTextColor = TextPrimary,
                        unfocusedTextColor = TextPrimary,
                        cursorColor = SpotifyGreen
                    ),
                    shape = RoundedCornerShape(10.dp),
                    singleLine = true,
                    keyboardOptions = KeyboardOptions(
                        keyboardType = KeyboardType.Uri,
                        imeAction = ImeAction.Done
                    ),
                    keyboardActions = KeyboardActions(onDone = {
                        triggerResolve(urlInput)
                    })
                )

                if (!resolveError.isNullOrBlank()) {
                    Spacer(modifier = Modifier.height(8.dp))
                    Text(
                        text = resolveError!!,
                        color = Color(0xFFEF4444),
                        fontSize = 11.5.sp,
                        fontFamily = FontFamily.Monospace
                    )
                }

                Spacer(modifier = Modifier.height(10.dp))

                // Analyze / Preview Action Button
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.End
                ) {
                    Button(
                        onClick = { triggerResolve(urlInput) },
                        colors = ButtonDefaults.buttonColors(
                            containerColor = SurfaceLight,
                            contentColor = TextPrimary
                        ),
                        shape = RoundedCornerShape(8.dp),
                        enabled = !isResolving && urlInput.isNotBlank()
                    ) {
                        if (isResolving) {
                            CircularProgressIndicator(
                                modifier = Modifier.size(14.dp),
                                color = SpotifyGreen,
                                strokeWidth = 1.5.dp
                            )
                            Spacer(modifier = Modifier.width(6.dp))
                            Text("Analyzing Post...", fontSize = 11.5.sp)
                        } else {
                            Icon(Icons.Default.Search, contentDescription = null, modifier = Modifier.size(14.dp), tint = SpotifyGreen)
                            Spacer(modifier = Modifier.width(6.dp))
                            Text("Inspect & Preview Media", fontSize = 11.5.sp)
                        }
                    }
                }
            }
        }

        if (resolvedMedia != null) {
            Spacer(modifier = Modifier.height(16.dp))
            MediaPreviewCard(
                media = resolvedMedia!!,
                activeSlideIndex = activeSlideIndex,
                selectedFormat = selectedFormat,
                onSelectSlide = { viewModel.setActiveSlide(it) },
                onSelectFormat = { fmt, qual -> viewModel.selectFormat(fmt, qual) },
                onDownloadSlide = { slideIdx ->
                    val media = resolvedMedia ?: return@MediaPreviewCard
                    viewModel.setActiveSlide(slideIdx)
                    viewModel.selectFormat("jpg", "original")
                    dispatchConversionWithPermission {
                        viewModel.startConversion(
                            urlOverride = media.url,
                            formatOverride = "jpg",
                            qualityOverride = "original",
                            mediaOverride = media,
                            slideIndexOverride = slideIdx
                        )
                    }
                },
                onDownloadAllZip = {
                    val media = resolvedMedia ?: return@MediaPreviewCard
                    viewModel.selectFormat("zip", "original")
                    dispatchConversionWithPermission {
                        viewModel.startConversion(
                            urlOverride = media.url,
                            formatOverride = "zip",
                            qualityOverride = "original",
                            mediaOverride = media
                        )
                    }
                }
            )
        }

        Spacer(modifier = Modifier.height(18.dp))

        FormatSelectorCard(
            resolvedMedia = resolvedMedia,
            activeSlideIndex = activeSlideIndex,
            selectedFormat = selectedFormat,
            selectedQuality = selectedQuality,
            onSelectFormat = { fmt, qual -> viewModel.selectFormat(fmt, qual) }
        )

        Spacer(modifier = Modifier.height(20.dp))

        // =========================================================================
        // MAIN CONVERT & DOWNLOAD BUTTON
        // =========================================================================
        val isConverting = currentJob?.status == JobStatus.DOWNLOADING ||
                currentJob?.status == JobStatus.RESOLVING ||
                currentJob?.status == JobStatus.PROCESSING

        val buttonText = when {
            isConverting -> if (currentJob?.status == JobStatus.PROCESSING) "Finalizing..." else "Downloading On-Device..."
            selectedFormat == "zip" -> "DOWNLOAD ALL PHOTOS (.ZIP)"
            selectedFormat == "jpg" || selectedFormat == "png" -> {
                val count = resolvedMedia?.photos?.size ?: 1
                if (count > 1) "DOWNLOAD SLIDE #${activeSlideIndex + 1} (${selectedFormat.uppercase()})"
                else "DOWNLOAD PHOTO (${selectedFormat.uppercase()})"
            }
            selectedFormat == "mp4" -> "DOWNLOAD MP4 VIDEO (${selectedQuality}p)"
            else -> "CONVERT TO ${selectedFormat.uppercase()} (${selectedQuality}k)"
        }

        Button(
            onClick = {
                if (urlInput.isBlank()) {
                    Toast.makeText(context, "Please enter or paste a media link", Toast.LENGTH_SHORT).show()
                    return@Button
                }
                focusManager.clearFocus()
                dispatchConversionWithPermission {
                    viewModel.startConversion(
                        urlOverride = urlInput.trim(),
                        formatOverride = selectedFormat,
                        qualityOverride = selectedQuality,
                        mediaOverride = resolvedMedia,
                        slideIndexOverride = activeSlideIndex
                    )
                }
            },
            modifier = Modifier
                .fillMaxWidth()
                .height(52.dp),
            colors = ButtonDefaults.buttonColors(
                containerColor = if (isConverting) SurfaceLight else SpotifyGreen,
                contentColor = if (isConverting) TextSecondary else Color.Black
            ),
            shape = RoundedCornerShape(26.dp),
            enabled = !isConverting
        ) {
            if (isConverting) {
                CircularProgressIndicator(
                    modifier = Modifier.size(20.dp),
                    color = SpotifyGreen,
                    strokeWidth = 2.dp
                )
                Spacer(modifier = Modifier.width(10.dp))
                Text(
                    text = buttonText,
                    fontSize = 14.5.sp,
                    fontWeight = FontWeight.Bold
                )
            } else {
                Icon(
                    imageVector = Icons.Default.Download,
                    contentDescription = null,
                    modifier = Modifier.size(18.dp)
                )
                Spacer(modifier = Modifier.width(8.dp))
                Text(
                    text = buttonText,
                    fontSize = 14.5.sp,
                    fontWeight = FontWeight.Bold
                )
            }
        }

        ConversionProgressCard(
            currentJob = currentJob,
            animatedProgress = animatedProgress,
            isConverting = isConverting,
            playbackState = playbackState,
            onCancel = { viewModel.cancelConversion() },
            onPlayJob = { job ->
                viewModel.playMedia(
                    entryId = job.id,
                    title = job.title.ifBlank { "SonicWave Audio" },
                    subtitle = "${job.format.uppercase()} • ${job.uploader.ifBlank { "SonicWave" }}",
                    format = job.format,
                    outputUri = job.outputUri,
                    outputPath = job.outputPath
                )
            }
        )

            } else {
                HistoryTabSection(
                    entries = historyEntries,
                    activePlaybackId = playbackState.entryId,
                    isPlaying = playbackState.isPlaying,
                    onPlay = { entry ->
                        viewModel.playMedia(
                            entryId = entry.id,
                            title = entry.title,
                            subtitle = "${entry.format.uppercase()} • ${entry.uploader.ifBlank { "SonicWave" }}",
                            format = entry.format,
                            outputUri = entry.outputUri,
                            outputPath = entry.outputPath
                        )
                    },
                    onOpen = { entry ->
                        val uri = resolveMediaUri(context, entry.outputUri, entry.outputPath)
                        if (uri != null) {
                            openMediaUri(context, uri, entry.outputPath)
                        } else {
                            Toast.makeText(context, "Saved file not found on device", Toast.LENGTH_SHORT).show()
                        }
                    },
                    onShare = { entry ->
                        val uri = resolveMediaUri(context, entry.outputUri, entry.outputPath)
                        if (uri != null) {
                            shareMediaUri(context, uri)
                        } else {
                            Toast.makeText(context, "Saved file not found on device", Toast.LENGTH_SHORT).show()
                        }
                    },
                    onReload = { entry -> viewModel.reloadFromHistory(entry) },
                    onDelete = { entry -> viewModel.removeHistoryEntry(entry.id) },
                    onClearAll = { viewModel.clearHistory() }
                )
            }

            Spacer(modifier = Modifier.height(26.dp))

            // Feature Highlights
            Text(
                text = "Supported: Spotify • YT Music • Instagram (Posts, Reels & Carousels) • YouTube • TikTok • SoundCloud • Reddit • Twitter/X",
                color = Color(0xFF777777),
                fontSize = 11.sp,
                textAlign = TextAlign.Center
            )
            Spacer(modifier = Modifier.height(4.dp))
            Text(
                text = "100% executes locally on phone hardware with embedded yt-dlp & FFmpeg",
                color = Color(0xFF555555),
                fontSize = 10.sp,
                textAlign = TextAlign.Center
            )
        }

        if (showUpdateDialog && appUpdateInfo != null) {
            val info = appUpdateInfo!!
            AlertDialog(
                onDismissRequest = { viewModel.dismissUpdateDialog() },
                containerColor = SurfaceDark,
                titleContentColor = TextPrimary,
                textContentColor = TextSecondary,
                title = {
                    Text(
                        text = "SonicWave Update Available",
                        fontWeight = FontWeight.Bold,
                        fontSize = 18.sp
                    )
                },
                text = {
                    Column {
                        Text(
                            text = "v${info.currentVersion} → v${info.latestVersion}",
                            color = SpotifyGreen,
                            fontWeight = FontWeight.SemiBold,
                            fontSize = 13.sp
                        )
                        if (info.releaseNotes.isNotBlank()) {
                            Spacer(modifier = Modifier.height(8.dp))
                            Text(text = info.releaseNotes, fontSize = 13.sp)
                        }
                    }
                },
                confirmButton = {
                    Button(
                        onClick = {
                            viewModel.dismissUpdateDialog()
                            runCatching {
                                val intent = Intent(Intent.ACTION_VIEW, Uri.parse(info.apkUrl))
                                context.startActivity(intent)
                            }
                        },
                        colors = ButtonDefaults.buttonColors(containerColor = SpotifyGreen, contentColor = Color.Black)
                    ) {
                        Text("Download Update (.apk)", fontWeight = FontWeight.Bold)
                    }
                },
                dismissButton = {
                    TextButton(onClick = { viewModel.dismissUpdateDialog() }) {
                        Text("Later", color = TextSecondary)
                    }
                }
            )
        }

        // Docked In-App Mini Audio / Media Player Bar
        AnimatedVisibility(visible = playbackState.entryId != null) {
            AudioMiniPlayerBar(
                state = playbackState,
                onTogglePlayPause = { viewModel.togglePlayPause() },
                onSeek = { pos -> viewModel.seekTo(pos) },
                onClose = { viewModel.stopPlayback() }
            )
        }
    }
    }
}
