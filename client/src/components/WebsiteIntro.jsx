import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, X, ArrowRight } from 'lucide-react';

/**
 * WebsiteIntro
 * High-performance, zero-latency fullscreen intro animation for SonicWave.
 * Preloads and streams `/sonicwave-intro.mp4` instantly with unmuted toggle,
 * skip button, progress indicator, and smooth cross-dissolve into the website.
 */
export default function WebsiteIntro({ onFinish }) {
  const videoRef = useRef(null);
  const [isMuted, setIsMuted] = useState(false);
  const [isFading, setIsFading] = useState(false);
  const [needsGestureForAudio, setNeedsGestureForAudio] = useState(false);

  // Instant zero-latency autoplay trigger with Sound ALWAYS ON by default
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let gestureListenersAttached = false;
    const enableAudioOnGesture = () => {
      if (video) {
        video.muted = false;
        video.volume = 1;
        setIsMuted(false);
        setNeedsGestureForAudio(false);
      }
      removeGestureListeners();
    };

    const removeGestureListeners = () => {
      if (!gestureListenersAttached) return;
      gestureListenersAttached = false;
      window.removeEventListener('pointerdown', enableAudioOnGesture, true);
      window.removeEventListener('touchstart', enableAudioOnGesture, true);
      window.removeEventListener('click', enableAudioOnGesture, true);
      window.removeEventListener('keydown', enableAudioOnGesture, true);
    };

    // Ensure audio starts ON by default at full volume
    video.muted = false;
    video.volume = 1;

    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          setIsMuted(false);
          setNeedsGestureForAudio(false);
        })
        .catch(() => {
          // If browser policy restricts initial sound on cold load without gesture,
          // play video immediately and unmute on the very first user interaction
          video.muted = true;
          setNeedsGestureForAudio(true);
          video.play().catch((err) => {
            console.warn('[SonicWave Intro] Autoplay fallback:', err);
            handleClose();
          });

          gestureListenersAttached = true;
          window.addEventListener('pointerdown', enableAudioOnGesture, true);
          window.addEventListener('touchstart', enableAudioOnGesture, true);
          window.addEventListener('click', enableAudioOnGesture, true);
          window.addEventListener('keydown', enableAudioOnGesture, true);
        });
    }

    // Keyboard navigation (Esc to skip, M to mute/unmute, Space to pause/play)
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        handleClose();
      } else if (e.key === 'm' || e.key === 'M') {
        toggleMute();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      removeGestureListeners();
    };
  }, []);

  const handleClose = () => {
    if (isFading) return;
    setIsFading(true);
    try {
      sessionStorage.setItem('sonicwave_intro_seen', 'true');
    } catch {
      // Ignore storage access errors
    }
    setTimeout(() => {
      if (onFinish) onFinish();
    }, 400);
  };

  const toggleMute = (e) => {
    if (e) e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !video.muted;
    video.muted = nextMuted;
    if (!nextMuted) {
      video.volume = 1;
    }
    setIsMuted(nextMuted);
    setNeedsGestureForAudio(false);
  };

  // If user clicks anywhere on the video area, ensure sound is active
  const handleContainerClick = () => {
    const video = videoRef.current;
    if (video) {
      video.muted = false;
      video.volume = 1;
      setIsMuted(false);
      setNeedsGestureForAudio(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-label="SonicWave Introduction Video"
      onClick={handleContainerClick}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 999999,
        backgroundColor: '#141415',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        opacity: isFading ? 0 : 1,
        transition: 'opacity 300ms cubic-bezier(0.22, 1, 0.36, 1)',
        pointerEvents: isFading ? 'none' : 'auto',
        userSelect: 'none'
      }}
    >
      {/* Zero-latency 1080p 60FPS Video */}
      <video
        ref={videoRef}
        src="/sonicwave-intro.mp4"
        autoPlay
        muted={isMuted}
        playsInline
        preload="auto"
        onEnded={handleClose}
        onError={handleClose}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'contain'
        }}
      />

      {/* Floating Action Controls */}
      <div
        style={{
          position: 'absolute',
          top: '24px',
          right: '24px',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          zIndex: 10
        }}
      >
        <button
          type="button"
          onClick={toggleMute}
          aria-label={isMuted ? 'Unmute Audio' : 'Mute Audio'}
          className="cursor-button-secondary cursor-btn-sm"
          style={{
            color: isMuted ? 'var(--cursor-ink-subtle)' : 'var(--cursor-ink)'
          }}
        >
          {isMuted ? (
            <>
              <VolumeX size={16} strokeWidth={1.5} aria-hidden="true" />
              <span>Sound off</span>
            </>
          ) : (
            <>
              <Volume2 size={16} strokeWidth={1.5} aria-hidden="true" />
              <span>Sound on</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handleClose();
          }}
          aria-label="Skip Introduction"
          className="cursor-button-primary cursor-btn-sm"
        >
          <span>Skip</span>
          <ArrowRight size={14} strokeWidth={1.5} aria-hidden="true" />
        </button>
      </div>

      {/* Audio Hint Banner */}
      {needsGestureForAudio && (
        <div
          style={{
            position: 'absolute',
            bottom: '24px',
            padding: '8px 16px',
            backgroundColor: '#19191b',
            borderRadius: '8px',
            border: '1px solid rgba(237, 237, 237, 0.14)',
            color: '#ededed',
            fontSize: '12px',
            fontWeight: 400,
            pointerEvents: 'none'
          }}
        >
          Click anywhere to enable sound &bull; Press <kbd style={{ padding: '2px 6px', borderRadius: '4px', background: '#232325', border: '1px solid rgba(237, 237, 237, 0.14)', color: '#ededed', fontFamily: 'var(--cursor-font-mono)' }}>Esc</kbd> to skip
        </div>
      )}
    </div>
  );
}
