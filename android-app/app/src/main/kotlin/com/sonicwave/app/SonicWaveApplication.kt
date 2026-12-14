package com.sonicwave.app

import android.app.Application
import android.app.NotificationChannel
import android.app.NotificationManager
import android.content.Context
import android.os.Build
import android.util.Log
import com.yausername.aria2c.Aria2c
import com.yausername.ffmpeg.FFmpeg
import com.yausername.youtubedl_android.YoutubeDL
import kotlinx.coroutines.CompletableDeferred
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.launch
import kotlinx.coroutines.sync.Mutex
import kotlinx.coroutines.sync.withLock

class SonicWaveApplication : Application() {

    companion object {
        const val DOWNLOAD_CHANNEL_ID = "sonicwave_downloads"
        const val DOWNLOAD_CHANNEL_NAME = "SonicWave Downloads"

        private val initScope = CoroutineScope(SupervisorJob() + Dispatchers.IO)
        private val initMutex = Mutex()
        @Volatile
        private var enginesReady = false
        private val initSignal = CompletableDeferred<Boolean>()

        /**
         * Initializes yt-dlp, FFmpeg, and aria2c off the main thread so Application.onCreate()
         * never blocks cold start or triggers ANR/watchdog crashes on slower flash storage.
         */
        suspend fun ensureEnginesInitialized(context: Context): Boolean {
            if (enginesReady) return true
            val appContext = context.applicationContext
            initMutex.withLock {
                if (enginesReady) return true
                val ok = try {
                    YoutubeDL.getInstance().init(appContext)
                    FFmpeg.getInstance().init(appContext)
                    Aria2c.getInstance().init(appContext)
                    Log.d("SonicWave", "On-device engine (yt-dlp, FFmpeg, aria2c) initialized successfully")
                    true
                } catch (t: Throwable) {
                    Log.e("SonicWave", "Failed to initialize YoutubeDL on-device engine", t)
                    false
                }
                enginesReady = ok
                if (!initSignal.isCompleted) {
                    initSignal.complete(ok)
                }
                return ok
            }
        }
    }

    override fun onCreate() {
        super.onCreate()
        createNotificationChannels()
        initScope.launch {
            ensureEnginesInitialized(this@SonicWaveApplication)
        }
    }

    private fun createNotificationChannels() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            val channel = NotificationChannel(
                DOWNLOAD_CHANNEL_ID,
                DOWNLOAD_CHANNEL_NAME,
                NotificationManager.IMPORTANCE_LOW
            ).apply {
                description = "Shows live progress during media extraction and conversion"
                setShowBadge(false)
            }
            val manager = getSystemService(NotificationManager::class.java)
            manager?.createNotificationChannel(channel)
        }
    }
}
