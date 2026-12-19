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

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(30);

  // Auto-play muted preview when scrolled into viewport; pause when scrolled away
  useEffect(() => {
    const node = containerRef.current;
    const video = videoRef.current;
    if (!node || !video) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else if (!video.paused) {
          video.pause();
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Respond to "Watch Showreel" button click from Hero section
  useEffect(() => {
    if (playWithSoundSignal <= 0) return;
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
    if (!nextMuted && video.paused) {
      video.play().catch(() => {});
    }
  };

  const handleReplay = () => {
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
      className="py-24 relative z-10 overflow-hidden bg-navy-900/40 border-y border-gray-800/70"
    >
      {/* Ambient Studio Backlight */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-[480px] h-[320px] bg-cyan-500/12 rounded-full blur-[140px]" />
        <div className="absolute top-1/2 right-1/3 -translate-y-1/2 w-[480px] h-[320px] bg-green-500/12 rounded-full blur-[140px]" />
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
            Discover how we engineer modern, fast, and reliable digital
            solutions in 30 seconds.
          </p>
        </Reveal>

        {/* Executive Studio Player Frame */}
        <Reveal direction="scale" delay={100}>
          <div className="rounded-2xl sm:rounded-3xl p-px bg-gradient-to-b from-cyan-400/40 via-gray-700/40 to-gray-800/70 shadow-[0_30px_80px_rgba(0,0,0,0.7)]">
            <div className="rounded-2xl sm:rounded-3xl bg-[#070d1a]/95 backdrop-blur-xl overflow-hidden">
              {/* Top Minimal Studio Chrome */}
              <div className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-gray-800/80 bg-navy-900/70">
                <div className="flex items-center gap-3">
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

                <div className="flex items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-navy-800/90 border border-gray-700/80 text-[11px] font-semibold text-gray-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                    {activeChapter.num} · {activeChapter.label}
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-cyan-500/10 border border-cyan-500/25 text-[10px] font-bold tracking-wider text-cyan-300 uppercase">
                    1080p HD
                  </span>
                </div>
              </div>

              {/* 100% Unobstructed 16:9 Cinema Canvas (Nothing covers video cards or QR codes) */}
              <div className="relative aspect-video w-full bg-[#050a14]">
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
                    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-navy-900/85 border border-cyan-400/60 text-cyan-300 flex items-center justify-center shadow-[0_0_40px_rgba(34,211,238,0.4)] group-hover:scale-105 group-hover:bg-cyan-400 group-hover:text-navy-900 transition-all duration-300">
                      <Play className="w-7 h-7 fill-current ml-1" />
                    </div>
                  </button>
                )}
              </div>

              {/* Dedicated Precision Control & Chapter Dock (Below Video — Zero Video Overlap) */}
              <div className="px-4 sm:px-6 pt-4 pb-4 bg-navy-900/90 border-t border-gray-800/90 space-y-3.5">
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

                {/* Transport Controls Row */}
                <div className="flex items-center justify-between gap-3 pt-1 border-t border-gray-800/60">
                  {/* Left: Play/Pause, Replay, Timecode */}
                  <div className="flex items-center gap-2 sm:gap-2.5">
                    <button
                      type="button"
                      onClick={togglePlay}
                      aria-label={isPlaying ? 'Pause' : 'Play'}
                      className="w-9 h-9 rounded-xl bg-navy-800 border border-gray-700/80 text-white hover:text-cyan-300 hover:border-cyan-400/50 flex items-center justify-center transition-all cursor-pointer"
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
                      className="w-9 h-9 rounded-xl bg-navy-800 border border-gray-700/80 text-gray-300 hover:text-cyan-300 hover:border-cyan-400/50 flex items-center justify-center transition-all cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4" />
                    </button>

                    <div className="px-3 py-1.5 rounded-xl bg-navy-800/60 border border-gray-800 text-xs font-mono text-gray-300 tabular-nums">
                      <span className="text-white font-semibold">
                        {formatTime(currentTime)}
                      </span>
                      <span className="text-gray-500 mx-1">/</span>
                      <span className="text-gray-400">
                        {formatTime(safeDuration)}
                      </span>
                    </div>
                  </div>

                  {/* Mobile Quick Chapter Stepper */}
                  <div className="flex sm:hidden items-center gap-1 overflow-x-auto">
                    {chapters.map((ch) => {
                      const isCurrent = activeChapter.num === ch.num;
                      return (
                        <button
                          key={ch.num}
                          type="button"
                          onClick={() => jumpToChapter(ch.time)}
                          className={`px-2 py-1 rounded-md text-[10px] font-bold transition-colors ${
                            isCurrent
                              ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/40'
                              : 'text-gray-500'
                          }`}
                        >
                          {ch.num}
                        </button>
                      );
                    })}
                  </div>

                  {/* Right: Voiceover Audio Toggle + Fullscreen */}
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={toggleMute}
                      aria-label={isMuted ? 'Enable audio' : 'Mute audio'}
                      className={`h-9 px-3.5 rounded-xl text-xs font-bold transition-all cursor-pointer inline-flex items-center gap-2 ${
                        isMuted
                          ? 'bg-gradient-to-r from-cyan-400 to-emerald-400 text-navy-900 shadow-[0_0_18px_rgba(34,211,238,0.3)] hover:opacity-95'
                          : 'bg-cyan-500/15 border border-cyan-400/50 text-cyan-300 hover:bg-cyan-500/25'
                      }`}
                    >
                      {isMuted ? (
                        <>
                          <VolumeX className="w-4 h-4" />
                          <span>Unmute Audio</span>
                        </>
                      ) : (
                        <>
                          <Volume2 className="w-4 h-4 text-green-400" />
                          <span>Audio On</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={handleFullscreen}
                      aria-label="Fullscreen"
                      title="Fullscreen"
                      className="w-9 h-9 rounded-xl bg-navy-800 border border-gray-700/80 text-gray-300 hover:text-cyan-300 hover:border-cyan-400/50 flex items-center justify-center transition-all cursor-pointer"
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
