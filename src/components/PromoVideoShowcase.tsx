import {
  useEffect,
  useRef,
  useState,
  type MouseEvent
} from 'react';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize2,
  RotateCcw,
  Sparkles,
  Film
} from 'lucide-react';
import { Reveal } from './MotionPrimitives';

interface PromoChapter {
  label: string;
  time: number;
  end: number;
}

const chapters: PromoChapter[] = [
  { label: 'Intro', time: 0, end: 5 },
  { label: 'Solutions', time: 5, end: 10 },
  { label: 'Our Services', time: 10, end: 17 },
  { label: 'Why Choose Us', time: 17, end: 22 },
  { label: 'Get in Touch', time: 22, end: 31 }
];

interface PromoVideoShowcaseProps {
  playWithSoundSignal?: number;
}

export function PromoVideoShowcase({
  playWithSoundSignal = 0
}: PromoVideoShowcaseProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(30);
  const [hasEnabledSound, setHasEnabledSound] = useState(false);

  // Auto-play muted preview when scrolled into viewport; pause when out of view
  useEffect(() => {
    const node = containerRef.current;
    const video = videoRef.current;
    if (!node || !video) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          video.play().catch(() => {
            // Ignore autoplay restriction errors
          });
        } else if (!video.paused) {
          video.pause();
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Respond to "Watch Showreel" click from Hero section
  useEffect(() => {
    if (playWithSoundSignal <= 0) return;
    const video = videoRef.current;
    if (!video) return;

    video.currentTime = 0;
    video.muted = false;
    setIsMuted(false);
    setHasEnabledSound(true);
    video.play().catch(() => {
      // Fallback to muted play if browser blocks audio
      video.muted = true;
      setIsMuted(true);
      video.play().catch(() => {});
    });
  }, [playWithSoundSignal]);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !video.muted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
    if (!nextMuted) {
      setHasEnabledSound(true);
    }
  };

  const handlePlayWithVoiceover = () => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = 0;
    video.muted = false;
    setIsMuted(false);
    setHasEnabledSound(true);
    video.play().catch(() => {});
  };

  const handleReplay = () => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = 0;
    video.play().catch(() => {});
  };

  const handleSeek = (e: MouseEvent<HTMLDivElement>) => {
    const video = videoRef.current;
    if (!video) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1);
    const nextTime = ratio * (video.duration || duration);
    video.currentTime = nextTime;
    setCurrentTime(nextTime);
  };

  const jumpToChapter = (time: number) => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = time;
    setCurrentTime(time);
    video.play().catch(() => {});
  };

  const handleFullscreen = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.requestFullscreen) {
      video.requestFullscreen().catch(() => {});
    }
  };

  const formatTime = (sec: number) => {
    const s = Math.max(0, Math.floor(sec));
    const mins = Math.floor(s / 60);
    const rem = s % 60;
    return `${mins}:${rem < 10 ? '0' : ''}${rem}`;
  };

  const progressPercent =
    duration > 0 ? Math.min((currentTime / duration) * 100, 100) : 0;

  return (
    <section
      id="showreel"
      ref={containerRef}
      className="py-24 relative z-10 overflow-hidden bg-navy-900/40 border-y border-gray-800/70"
    >
      {/* Ambient Cinema Backlight Glow */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-[480px] h-[320px] bg-cyan-500/15 rounded-full blur-[140px]" />
        <div className="absolute top-1/2 right-1/3 -translate-y-1/2 w-[480px] h-[320px] bg-green-500/15 rounded-full blur-[140px]" />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <Reveal className="text-center mb-12">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-xs font-bold uppercase tracking-widest text-cyan-300 mb-3">
            <Film className="w-3.5 h-3.5 text-green-400" />
            Official Brand Showreel
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            See <span className="text-cyan-400">CodeCraft</span> in{' '}
            <span className="text-green-400">Action</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-green-400 mx-auto rounded-full" />
          <p className="text-gray-400 mt-5 max-w-2xl mx-auto">
            Discover how we craft modern, fast, and reliable digital products in
            30 seconds.
          </p>
        </Reveal>

        {/* Glassmorphic Studio Cinema Frame */}
        <Reveal direction="scale" delay={100}>
          <div className="relative rounded-3xl p-[1.5px] bg-gradient-to-tr from-cyan-500/50 via-gray-700/40 to-green-400/50 shadow-[0_25px_70px_rgba(0,0,0,0.65)]">
            <div className="rounded-3xl bg-navy-900/95 backdrop-blur-xl overflow-hidden">
              {/* Top Window Studio Header */}
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-gray-800/90 bg-navy-800/60">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-red-500/80" />
                  <span className="w-3 h-3 rounded-full bg-amber-400/80" />
                  <span className="w-3 h-3 rounded-full bg-green-400/80" />
                  <span className="ml-2 text-xs font-semibold text-gray-400 hidden sm:inline">
                    codecraft-official-promo.mp4
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-cyan-500/10 text-cyan-300 border border-cyan-500/25">
                    1080p HD
                  </span>
                  {!isMuted && isPlaying && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-green-500/15 text-green-400 border border-green-500/30">
                      <Volume2 className="w-3 h-3 animate-pulse" />
                      Audio On
                    </span>
                  )}
                </div>
              </div>

              {/* 16:9 Video Viewport */}
              <div className="relative aspect-video w-full bg-navy-900 group">
                <video
                  ref={videoRef}
                  src="/codecraft_promo_final.mp4"
                  muted={isMuted}
                  loop
                  playsInline
                  preload="metadata"
                  onClick={togglePlay}
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  onLoadedMetadata={(e) => {
                    if (e.currentTarget.duration) {
                      setDuration(e.currentTarget.duration);
                    }
                  }}
                  onTimeUpdate={(e) =>
                    setCurrentTime(e.currentTarget.currentTime)
                  }
                  className="w-full h-full object-cover cursor-pointer"
                />

                {/* Floating "Play with Voiceover" Prompt when muted */}
                {isMuted && !hasEnabledSound && (
                  <button
                    type="button"
                    onClick={handlePlayWithVoiceover}
                    className="shimmer-btn absolute bottom-16 right-4 sm:bottom-20 sm:right-6 z-20 inline-flex items-center gap-2.5 px-4 sm:px-5 py-2.5 rounded-full font-bold text-xs sm:text-sm text-navy-900 bg-gradient-to-r from-cyan-400 to-green-400 shadow-[0_0_25px_rgba(34,211,238,0.55)] hover:scale-105 transition-transform cursor-pointer"
                  >
                    <Volume2 className="w-4 h-4" />
                    Play with Sound (0:30)
                  </button>
                )}

                {/* Center Big Play Overlay when paused */}
                {!isPlaying && (
                  <button
                    type="button"
                    onClick={togglePlay}
                    aria-label="Play promo video"
                    className="absolute inset-0 z-10 flex items-center justify-center bg-navy-900/40 backdrop-blur-[2px] cursor-pointer group/play"
                  >
                    <div className="relative w-18 h-18 sm:w-20 sm:h-20 rounded-full bg-gradient-to-r from-cyan-400 to-green-400 text-navy-900 flex items-center justify-center shadow-[0_0_35px_rgba(34,211,238,0.6)] group-hover/play:scale-110 transition-transform">
                      <span className="absolute inset-0 rounded-full border-2 border-cyan-300 animate-pulse-ring" />
                      <Play className="w-8 h-8 fill-current ml-1" />
                    </div>
                  </button>
                )}

                {/* Custom Glassmorphic Bottom Control Bar */}
                <div className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-navy-900/95 via-navy-900/70 to-transparent px-4 sm:px-6 pt-8 pb-3.5">
                  {/* Scrubbable Neon Progress Bar */}
                  <div
                    onClick={handleSeek}
                    role="slider"
                    aria-label="Video timeline"
                    aria-valuemin={0}
                    aria-valuemax={Math.round(duration)}
                    aria-valuenow={Math.round(currentTime)}
                    tabIndex={0}
                    className="w-full h-1.5 hover:h-2.5 bg-gray-700/80 rounded-full cursor-pointer mb-3 transition-all relative overflow-hidden"
                  >
                    <div
                      className="h-full bg-gradient-to-r from-cyan-400 to-green-400 rounded-full shadow-[0_0_10px_rgba(34,211,238,0.8)]"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>

                  <div className="flex items-center justify-between gap-3 text-xs sm:text-sm">
                    <div className="flex items-center gap-2.5 sm:gap-3.5">
                      <button
                        type="button"
                        onClick={togglePlay}
                        aria-label={isPlaying ? 'Pause' : 'Play'}
                        className="p-1.5 rounded-lg bg-navy-800/80 border border-gray-700 text-white hover:text-cyan-400 hover:border-cyan-400/50 transition-colors cursor-pointer"
                      >
                        {isPlaying ? (
                          <Pause className="w-4 h-4" />
                        ) : (
                          <Play className="w-4 h-4" />
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={toggleMute}
                        aria-label={isMuted ? 'Unmute' : 'Mute'}
                        className={`px-2.5 py-1.5 rounded-lg border transition-colors cursor-pointer inline-flex items-center gap-1.5 font-semibold text-xs ${
                          isMuted
                            ? 'bg-navy-800/80 border-gray-700 text-gray-300 hover:text-cyan-400 hover:border-cyan-400/50'
                            : 'bg-cyan-500/15 border-cyan-400/50 text-cyan-300'
                        }`}
                      >
                        {isMuted ? (
                          <>
                            <VolumeX className="w-4 h-4" />
                            <span className="hidden sm:inline">Muted</span>
                          </>
                        ) : (
                          <>
                            <Volume2 className="w-4 h-4 text-green-400" />
                            <span className="hidden sm:inline">Sound On</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={handleReplay}
                        aria-label="Replay from start"
                        title="Replay"
                        className="p-1.5 rounded-lg bg-navy-800/80 border border-gray-700 text-gray-300 hover:text-cyan-400 hover:border-cyan-400/50 transition-colors cursor-pointer"
                      >
                        <RotateCcw className="w-4 h-4" />
                      </button>

                      <span className="text-xs font-mono text-gray-300 tabular-nums">
                        {formatTime(currentTime)} / {formatTime(duration)}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={handleFullscreen}
                      aria-label="Fullscreen"
                      title="Fullscreen"
                      className="p-1.5 rounded-lg bg-navy-800/80 border border-gray-700 text-gray-300 hover:text-cyan-400 hover:border-cyan-400/50 transition-colors cursor-pointer"
                    >
                      <Maximize2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Interactive Chapter Jump Bar */}
              <div className="px-4 sm:px-6 py-3.5 bg-navy-800/50 border-t border-gray-800/90 flex items-center justify-between gap-2 flex-wrap">
                <span className="text-[11px] uppercase tracking-wider font-bold text-gray-400 inline-flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                  Chapters:
                </span>
                <div className="flex flex-wrap gap-2">
                  {chapters.map((ch) => {
                    const isCurrent =
                      currentTime >= ch.time && currentTime < ch.end;
                    return (
                      <button
                        key={ch.label}
                        type="button"
                        onClick={() => jumpToChapter(ch.time)}
                        className={`px-3 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                          isCurrent
                            ? 'bg-gradient-to-r from-cyan-400 to-green-400 text-navy-900 font-bold shadow-[0_0_12px_rgba(34,211,238,0.4)]'
                            : 'bg-navy-900/80 text-gray-300 border border-gray-700/80 hover:border-cyan-400/50 hover:text-white'
                        }`}
                      >
                        {formatTime(ch.time)} · {ch.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
