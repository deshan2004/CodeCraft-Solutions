import { useEffect, useRef, useState, type SyntheticEvent } from 'react';

interface SeamlessBackgroundVideoProps {
  src: string;
}

export function SeamlessBackgroundVideo({ src }: SeamlessBackgroundVideoProps) {
  const videoARef = useRef<HTMLVideoElement | null>(null);
  const videoBRef = useRef<HTMLVideoElement | null>(null);
  const [mediaSrc, setMediaSrc] = useState<string | null>(null);
  const [isReady, setIsReady] = useState(false);

  // Run dual-deck HD background video on desktop/tablet (>= 768px);
  // On mobile (< 768px), skip heavy dual video decoders so mobile GPU/RAM stays free for smooth scrolling & 3D Robot without crashing.
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.innerWidth < 768) return;

    const conn = (
      navigator as Navigator & {
        connection?: { saveData?: boolean; effectiveType?: string };
      }
    ).connection;

    if (
      conn?.saveData ||
      conn?.effectiveType === 'slow-2g' ||
      conn?.effectiveType === '2g'
    ) {
      return;
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    let objectUrl: string | null = null;
    let cancelled = false;

    const timer = window.setTimeout(() => {
      fetch(src)
        .then((res) => (res.ok ? res.blob() : null))
        .then((blob) => {
          if (cancelled) return;
          if (blob) {
            objectUrl = URL.createObjectURL(blob);
            setMediaSrc(objectUrl);
          } else {
            setMediaSrc(src);
          }
        })
        .catch(() => {
          if (!cancelled) {
            setMediaSrc(src);
          }
        });
    }, 350);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
    };
  }, [src]);

  // Dual-deck 60fps crossfade engine (desktop/tablet only)
  useEffect(() => {
    if (!mediaSrc) return;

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
  }, [mediaSrc]);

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

      {mediaSrc && (
        <div
          className={`hidden md:block absolute inset-0 transition-opacity duration-1000 ${
            isReady ? 'opacity-45' : 'opacity-0'
          }`}
        >
          <video
            ref={videoARef}
            src={mediaSrc}
            muted
            playsInline
            preload="auto"
            disablePictureInPicture
            onCanPlay={() => setIsReady(true)}
            onVolumeChange={muteLock}
            className="absolute inset-0 w-full h-full object-cover scale-[1.02] will-change-[opacity]"
          />
          <video
            ref={videoBRef}
            src={mediaSrc}
            muted
            playsInline
            preload="auto"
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
