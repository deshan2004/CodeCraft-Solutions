import { useEffect, useRef, useState, type SyntheticEvent } from 'react';

interface SeamlessBackgroundVideoProps {
  src: string;
}

export function SeamlessBackgroundVideo({ src }: SeamlessBackgroundVideoProps) {
  const videoARef = useRef<HTMLVideoElement | null>(null);
  const videoBRef = useRef<HTMLVideoElement | null>(null);
  const [isVideoEnabled] = useState(() => {
    if (typeof window === 'undefined') return false;

    const conn = (
      navigator as Navigator & {
        connection?: { saveData?: boolean; effectiveType?: string };
      }
    ).connection;

    return (
      !conn?.saveData &&
      conn?.effectiveType !== 'slow-2g' &&
      conn?.effectiveType !== '2g' &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
  });
  const [isMobile, setIsMobile] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(max-width: 767px)').matches
  );
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    if (!isVideoEnabled) return;

    let timeoutId = 0;
    let idleCallbackId: number | undefined;
    const idleWindow = window as Window & {
      requestIdleCallback?: (
        callback: () => void,
        options?: { timeout: number }
      ) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (idleWindow.requestIdleCallback) {
      idleCallbackId = idleWindow.requestIdleCallback(
        () => setShouldLoadVideo(true),
        { timeout: 1200 }
      );
    } else {
      timeoutId = window.setTimeout(() => setShouldLoadVideo(true), 250);
    }

    return () => {
      window.clearTimeout(timeoutId);
      if (idleCallbackId !== undefined) {
        idleWindow.cancelIdleCallback?.(idleCallbackId);
      }
    };
  }, [isVideoEnabled]);

  useEffect(() => {
    const breakpoint = window.matchMedia('(max-width: 767px)');
    const updateIsMobile = () => setIsMobile(breakpoint.matches);
    breakpoint.addEventListener('change', updateIsMobile);
    return () => breakpoint.removeEventListener('change', updateIsMobile);
  }, []);

  // Use one decoder on mobile and the dual-deck crossfade on larger screens.
  useEffect(() => {
    if (!isVideoEnabled || isMobile) return;

    const vidA = videoARef.current;
    const vidB = videoBRef.current;
    if (!vidA || !vidB) return;

    const decks = [vidA, vidB];
    const PLAYBACK_RATE = 0.72;
    const FADE_WINDOW = 1.15;
    const END_SAFETY = 0.14;

    for (const v of decks) {
      v.defaultMuted = true;
      v.muted = true;
      v.volume = 0;
      v.playbackRate = PLAYBACK_RATE;
    }

    let activeIdx = 0;
    let isCrossfading = false;
    let rafId = 0;

    decks[0].style.zIndex = '1';
    decks[0].style.opacity = '1';
    decks[1].style.zIndex = '2';
    decks[1].style.opacity = '0';

    const safePlay = (v: HTMLVideoElement) => {
      v.muted = true;
      v.volume = 0;
      v.playbackRate = PLAYBACK_RATE;
      v.play().catch(() => {});
    };

    decks[1].pause();
    safePlay(decks[0]);

    const tick = () => {
      if (document.hidden) {
        rafId = requestAnimationFrame(tick);
        return;
      }

      const active = decks[activeIdx];
      const standby = decks[1 - activeIdx];
      const dur = active.duration;

      if (active.paused && active.readyState >= 2) {
        if (dur && active.currentTime >= dur - END_SAFETY) {
          active.currentTime = 0.04;
        }
        safePlay(active);
      }

      if (dur && Number.isFinite(dur) && dur > FADE_WINDOW + END_SAFETY + 0.3) {
        const triggerTime = dur - FADE_WINDOW - END_SAFETY;

        if (active.currentTime >= triggerTime) {
          if (!isCrossfading) {
            isCrossfading = true;
            if (standby.currentTime > 0.2) {
              standby.currentTime = 0.04;
            }
            safePlay(standby);
          }

          const rawProgress = (active.currentTime - triggerTime) / FADE_WINDOW;
          const clamped = Math.min(Math.max(rawProgress, 0), 1);
          const smoothAlpha = clamped * clamped * (3 - 2 * clamped);
          standby.style.opacity = smoothAlpha.toFixed(4);

          if (clamped >= 1) {
            standby.style.zIndex = '1';
            standby.style.opacity = '1';

            active.style.opacity = '0';
            active.style.zIndex = '2';
            active.pause();
            active.currentTime = 0.04;

            activeIdx = 1 - activeIdx;
            isCrossfading = false;
          }
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    const handleVisibility = () => {
      if (document.hidden) {
        decks[0].pause();
        decks[1].pause();
      } else {
        safePlay(decks[activeIdx]);
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [isMobile, isVideoEnabled]);

  const muteLock = (e: SyntheticEvent<HTMLVideoElement>) => {
    e.currentTarget.muted = true;
    e.currentTarget.volume = 0;
  };

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-navy-900"
    >
      {/* Mobile-safe lightweight ambient glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(34,211,238,0.12),_transparent_55%),radial-gradient(ellipse_at_bottom_left,_rgba(74,222,128,0.10),_transparent_55%)]" />

      {isVideoEnabled && shouldLoadVideo && isMobile && (
        <video
          src={src}
          muted
          autoPlay
          loop
          playsInline
          preload="auto"
          disablePictureInPicture
          onCanPlay={() => setIsReady(true)}
          onVolumeChange={muteLock}
          className={`absolute inset-0 w-full h-full object-cover scale-[1.02] transition-opacity duration-1000 ${
            isReady ? 'opacity-45' : 'opacity-0'
          }`}
        />
      )}

      {isVideoEnabled && shouldLoadVideo && !isMobile && (
        <div
          className={`hidden md:block absolute inset-0 transition-opacity duration-1000 ${
            isReady ? 'opacity-45' : 'opacity-0'
          }`}
        >
          <video
            ref={videoARef}
            src={src}
            muted
            autoPlay
            playsInline
            preload="auto"
            disablePictureInPicture
            onCanPlay={() => setIsReady(true)}
            onVolumeChange={muteLock}
            className="absolute inset-0 w-full h-full object-cover scale-[1.02] will-change-[opacity]"
          />
          <video
            ref={videoBRef}
            src={src}
            muted
            playsInline
            preload="none"
            disablePictureInPicture
            onVolumeChange={muteLock}
            className="absolute inset-0 w-full h-full object-cover scale-[1.02] will-change-[opacity]"
          />
        </div>
      )}

      {/* Readability Navy Vignette Overlay */}
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-navy-900/65 via-navy-900/50 to-navy-900/75" />
    </div>
  );
}
