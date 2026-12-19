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
  Film
} from 'lucide-react';
import { Reveal } from './MotionPrimitives';

interface PromoChapter {
  num: string;
  label: string;
  time: number;
  end: number;
}

const chapters: PromoChapter[] = [
  { num: '01', label: 'Intro', time: 0, end: 5 },
  { num: '02', label: 'Solutions', time: 5, end: 10 },
  { num: '03', label: 'Services', time: 10, end: 16 },
  { num: '04', label: 'Why Us', time: 16, end: 22 },
  { num: '05', label: 'Contact', time: 22, end: 30 }
];

interface PromoVideoShowcaseProps {
  playWithSoundSignal?: number;
}

export function PromoVideoShowcase({
  playWithSoundSignal = 0
}: PromoVideoShowcaseProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  // Lazy-attach the 13MB video src ONLY when user scrolls near #showreel or clicks Watch Showreel
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(30);

  // Preload observer (starts loading when within 400px of viewport)
  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    const preloadObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldLoadVideo(true);
          preloadObserver.disconnect();
        }
      },
      { rootMargin: '400px 0px' }
    );

    preloadObserver.observe(node);
    return () => preloadObserver.disconnect();
  }, []);

  // Play/Pause observer when actually visible in viewport
  useEffect(() => {
    if (!shouldLoadVideo) return;
    const node = containerRef.current;
    const video = videoRef.current;
    if (!node || !video) return;

    const playObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else if (!video.paused) {
          video.pause();
        }
      },
      { threshold: 0.3 }
    );

    playObserver.observe(node);
    return () => playObserver.disconnect();
  }, [shouldLoadVideo]);

  // Respond to "Watch Showreel" button click from Hero section
  useEffect(() => {
    if (playWithSoundSignal <= 0) return;
    setShouldLoadVideo(true);

    const timer = window.setTimeout(() => {
      const video = videoRef.current;
      if (!video) return;
      video.currentTime = 0;
      video.muted = false;
      setIsMuted(false);
      video.play().catch(() => {
        video.muted = true;
        setIsMuted(true);
        video.play().catch(() => {});
      });
    }, 50);

    return () => window.clearTimeout(timer);
  }, [playWithSoundSignal]);

  const togglePlay = () => {
    setShouldLoadVideo(true);
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  };

  const toggleMute = () => {
    setShouldLoadVideo(true);
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !video.muted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
    if (!nextMuted && video.paused) {
      video.play().catch(() => {});
    }
  };

  const handleReplay = () => {
    setShouldLoadVideo(true);
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = 0;
    setCurrentTime(0);
    video.play().catch(() => {});
  };

  const handleSegmentSeek = (
    e: MouseEvent<HTMLButtonElement>,
    segStart: number,
    segEnd: number
  ) => {
    setShouldLoadVideo(true);
    const video = videoRef.current;
    if (!video) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1);
    const nextTime = segStart + ratio * (segEnd - segStart);
    video.currentTime = nextTime;
    setCurrentTime(nextTime);
    if (video.paused) {
      video.play().catch(() => {});
    }
  };

  const jumpToChapter = (time: number) => {
    setShouldLoadVideo(true);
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

  const activeChapter =
    chapters.find(
      (ch, idx) =>
        currentTime >= ch.time &&
        (currentTime < ch.end || idx === chapters.length - 1)
    ) ?? chapters[0];

  const safeDuration = Math.max(duration, 30);

  return (
    <section
      id="showreel"
      ref={containerRef}
      className="py-16 sm:py-24 relative z-10 overflow-hidden bg-navy-900/40 border-y border-gray-800/70"
    >
      {/* Ambient Studio Backlight */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-72 sm:w-[480px] h-56 sm:h-[320px] bg-cyan-500/12 rounded-full blur-[120px]" />
        <div className="absolute top-1/2 right-1/3 -translate-y-1/2 w-72 sm:w-[480px] h-56 sm:h-[320px] bg-green-500/12 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <Reveal className="text-center mb-8 sm:mb-12">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-xs font-bold uppercase tracking-widest text-cyan-300 mb-3">
            <Film className="w-3.5 h-3.5 text-green-400" />
            Official Brand Showreel
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">
            See <span className="text-cyan-400">CodeCraft</span> in{' '}
            <span className="text-green-400">Action</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-green-400 mx-auto rounded-full" />
          <p className="text-gray-400 text-sm sm:text-base mt-4 sm:mt-5 max-w-2xl mx-auto">
            Discover how we engineer modern, fast, and reliable digital
            solutions in 30 seconds.
          </p>
        </Reveal>

        {/* Executive Studio Player Frame */}
        <Reveal direction="scale" delay={100}>
          <div className="rounded-2xl sm:rounded-3xl p-px bg-gradient-to-b from-cyan-400/40 via-gray-700/40 to-gray-800/70 shadow-[0_30px_80px_rgba(0,0,0,0.7)]">
            <div className="rounded-2xl sm:rounded-3xl bg-[#070d1a]/95 backdrop-blur-xl overflow-hidden">
              {/* Top Minimal Studio Chrome */}
              <div className="flex items-center justify-between px-3.5 sm:px-6 py-2.5 sm:py-3 border-b border-gray-800/80 bg-navy-900/70">
                <div className="flex items-center gap-2.5">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-gray-700" />
                    <span className="w-2.5 h-2.5 rounded-full bg-gray-700" />
                    <span className="w-2.5 h-2.5 rounded-full bg-gray-700" />
                  </div>
                  <span className="h-3.5 w-px bg-gray-800 hidden sm:inline-block" />
                  <span className="text-xs font-medium text-gray-400 tracking-wide hidden sm:inline">
                    CodeCraft Solutions — Official Overview
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-navy-800/90 border border-gray-700/80 text-[11px] font-semibold text-gray-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                    {activeChapter.num} · {activeChapter.label}
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-cyan-500/10 border border-cyan-500/25 text-[10px] font-bold tracking-wider text-cyan-300 uppercase">
                    1080p HD
                  </span>
                </div>
              </div>

              {/* 100% Unobstructed 16:9 Cinema Canvas */}
              <div className="relative aspect-video w-full bg-[#050a14]">
                <video
                  ref={videoRef}
                  src={shouldLoadVideo ? '/codecraft_promo_final.mp4' : undefined}
                  muted={isMuted}
                  loop
                  playsInline
                  preload="none"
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
                  className="w-full h-full object-contain cursor-pointer"
                />

                {/* Minimal Center Play Button ONLY when paused */}
                {!isPlaying && (
                  <button
                    type="button"
                    onClick={togglePlay}
                    aria-label="Play showreel"
                    className="absolute inset-0 z-10 flex items-center justify-center bg-navy-900/35 backdrop-blur-[1px] cursor-pointer group"
                  >
                    <div className="w-14 h-14 sm:w-20 sm:h-20 rounded-full bg-navy-900/85 border border-cyan-400/60 text-cyan-300 flex items-center justify-center shadow-[0_0_40px_rgba(34,211,238,0.4)] group-hover:scale-105 group-hover:bg-cyan-400 group-hover:text-navy-900 transition-all duration-300">
                      <Play className="w-6 h-6 sm:w-7 sm:h-7 fill-current ml-1" />
                    </div>
                  </button>
                )}
              </div>

              {/* Dedicated Precision Control & Chapter Dock */}
              <div className="px-3.5 sm:px-6 pt-3 sm:pt-4 pb-3.5 sm:pb-4 bg-navy-900/90 border-t border-gray-800/90 space-y-3">
                {/* Segmented Chapter Scrubber Timeline */}
                <div
                  className="flex items-center gap-1.5 w-full"
                  role="group"
                  aria-label="Showreel chapters timeline"
                >
                  {chapters.map((ch, idx) => {
                    const segEnd =
                      idx === chapters.length - 1 ? safeDuration : ch.end;
                    const segSpan = Math.max(segEnd - ch.time, 1);
                    const widthPct = (segSpan / safeDuration) * 100;

                    let fillPct = 0;
                    if (currentTime >= segEnd) {
                      fillPct = 100;
                    } else if (currentTime > ch.time) {
                      fillPct = ((currentTime - ch.time) / segSpan) * 100;
                    }

                    const isCurrent = activeChapter.num === ch.num;

                    return (
                      <button
                        key={ch.num}
                        type="button"
                        onClick={(e) => handleSegmentSeek(e, ch.time, segEnd)}
                        title={`${formatTime(ch.time)} · ${ch.label}`}
                        style={{ width: `${widthPct}%` }}
                        className="group/seg py-1.5 focus:outline-none cursor-pointer text-left"
                      >
                        <div className="h-1.5 group-hover/seg:h-2 bg-gray-800 rounded-full overflow-hidden transition-all">
                          <div
                            className="h-full bg-gradient-to-r from-cyan-400 to-emerald-400 rounded-full transition-[width] duration-100"
                            style={{ width: `${fillPct}%` }}
                          />
                        </div>
                        <div
                          className={`mt-1.5 text-[11px] font-medium truncate transition-colors hidden sm:block ${
                            isCurrent
                              ? 'text-cyan-300 font-semibold'
                              : 'text-gray-500 group-hover/seg:text-gray-300'
                          }`}
                        >
                          <span className="opacity-60 mr-1">{ch.num}</span>
                          {ch.label}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Mobile Swipeable Chapter Chips (Clean dedicated row on < 640px) */}
                <div className="flex sm:hidden items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
                  {chapters.map((ch) => {
                    const isCurrent = activeChapter.num === ch.num;
                    return (
                      <button
                        key={ch.num}
                        type="button"
                        onClick={() => jumpToChapter(ch.time)}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold shrink-0 transition-colors ${
                          isCurrent
                            ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/40'
                            : 'bg-navy-800/70 text-gray-400 border border-gray-800'
                        }`}
                      >
                        {ch.num} · {ch.label}
                      </button>
                    );
                  })}
                </div>

                {/* Transport Controls Row */}
                <div className="flex items-center justify-between gap-2 pt-1 border-t border-gray-800/60">
                  {/* Left: Play/Pause, Replay, Timecode */}
                  <div className="flex items-center gap-1.5 sm:gap-2.5">
                    <button
                      type="button"
                      onClick={togglePlay}
                      aria-label={isPlaying ? 'Pause' : 'Play'}
                      className="w-10 h-10 sm:w-9 sm:h-9 rounded-xl bg-navy-800 border border-gray-700/80 text-white hover:text-cyan-300 hover:border-cyan-400/50 flex items-center justify-center transition-all cursor-pointer shrink-0"
                    >
                      {isPlaying ? (
                        <Pause className="w-4 h-4" />
                      ) : (
                        <Play className="w-4 h-4 ml-0.5" />
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={handleReplay}
                      aria-label="Restart video"
                      title="Restart from 0:00"
                      className="w-10 h-10 sm:w-9 sm:h-9 rounded-xl bg-navy-800 border border-gray-700/80 text-gray-300 hover:text-cyan-300 hover:border-cyan-400/50 flex items-center justify-center transition-all cursor-pointer shrink-0"
                    >
                      <RotateCcw className="w-4 h-4" />
                    </button>

                    <div className="px-2.5 sm:px-3 py-1.5 rounded-xl bg-navy-800/60 border border-gray-800 text-[11px] sm:text-xs font-mono text-gray-300 tabular-nums shrink-0">
                      <span className="text-white font-semibold">
                        {formatTime(currentTime)}
                      </span>
                      <span className="text-gray-500 mx-0.5 sm:mx-1">/</span>
                      <span className="text-gray-400">
                        {formatTime(safeDuration)}
                      </span>
                    </div>
                  </div>

                  {/* Right: Voiceover Audio Toggle + Fullscreen */}
                  <div className="flex items-center gap-1.5 sm:gap-2">
                    <button
                      type="button"
                      onClick={toggleMute}
                      aria-label={isMuted ? 'Enable audio' : 'Mute audio'}
                      className={`h-10 sm:h-9 px-3 sm:px-3.5 rounded-xl text-xs font-bold transition-all cursor-pointer inline-flex items-center gap-1.5 sm:gap-2 shrink-0 ${
                        isMuted
                          ? 'bg-gradient-to-r from-cyan-400 to-emerald-400 text-navy-900 shadow-[0_0_18px_rgba(34,211,238,0.3)] hover:opacity-95'
                          : 'bg-cyan-500/15 border border-cyan-400/50 text-cyan-300 hover:bg-cyan-500/25'
                      }`}
                    >
                      {isMuted ? (
                        <>
                          <VolumeX className="w-4 h-4 shrink-0" />
                          <span>Unmute</span>
                          <span className="hidden sm:inline">Audio</span>
                        </>
                      ) : (
                        <>
                          <Volume2 className="w-4 h-4 text-green-400 shrink-0" />
                          <span>Audio On</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={handleFullscreen}
                      aria-label="Fullscreen"
                      title="Fullscreen"
                      className="w-10 h-10 sm:w-9 sm:h-9 rounded-xl bg-navy-800 border border-gray-700/80 text-gray-300 hover:text-cyan-300 hover:border-cyan-400/50 flex items-center justify-center transition-all cursor-pointer shrink-0"
                    >
                      <Maximize2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
