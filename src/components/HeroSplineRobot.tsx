import { useEffect, useRef, useState } from 'react';
import { Sparkles, Volume2, VolumeX, MessageCircle } from 'lucide-react';
import { CodeCraftIcon } from './CodeCraftLogo';
import type { Language } from '../data/siteContent';

const SPLINE_ROBOT_SCENE =
  'https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode';

const SPLINE_RUNTIME_CDNS = [
  'https://cdn.jsdelivr.net/npm/@splinetool/runtime@1.9.82/build/runtime.js',
  'https://unpkg.com/@splinetool/runtime@1.9.82/build/runtime.js'
];

const robotDialogues: Record<Language, { tag: string; text: string }[]> = {
  en: [
    {
      tag: 'CraftAI Guide',
      text: "Hi! I'm CraftAI — welcome to CodeCraft Solutions."
    },
    {
      tag: 'Web Engineering',
      text: 'We build blazing-fast Next.js, React & full-stack web apps.'
    },
    {
      tag: 'Mobile Studio',
      text: 'Need a Flutter or React Native app for iOS & Android? Ask us!'
    },
    {
      tag: 'AI & Cloud',
      text: 'Smart AI tools, cloud databases & automated QA built to scale.'
    },
    {
      tag: 'Let’s Build',
      text: 'Tap "Get a Free Quote" or WhatsApp us to launch your idea!'
    }
  ],
  si: [
    {
      tag: 'CraftAI සහායක',
      text: 'ආයුබෝවන්! මම CraftAI — CodeCraft Solutions වෙත සාදරයෙන් පිළිගනිමු.'
    },
    {
      tag: 'Web සංවර්ධනය',
      text: 'අපි වේගවත් Next.js, React සහ නවීන Web Apps නිර්මාණය කරමු.'
    },
    {
      tag: 'Mobile Apps',
      text: 'Flutter සහ React Native iOS / Android Apps අපෙන් ලබාගන්න!'
    },
    {
      tag: 'AI & Cloud',
      text: 'AI විසඳුම්, Cloud Databases සහ Automated QA සේවා එකම තැනකින්.'
    },
    {
      tag: 'අදම අරඹමු',
      text: 'නොමිලේ Quote එකක් ගන්න WhatsApp හරහා අප හා සම්බන්ධ වන්න!'
    }
  ]
};

interface SplineAppInstance {
  load: (url: string) => Promise<void>;
  dispose: () => void;
  setBackgroundColor?: (color: string) => void;
  setSize?: (width: number, height: number) => void;
  stop?: () => void;
  play?: () => void;
}

interface SplineRuntimeModule {
  Application: new (canvas: HTMLCanvasElement) => SplineAppInstance;
}

async function loadSplineRuntime(): Promise<SplineRuntimeModule> {
  let lastError: unknown = null;
  for (const url of SPLINE_RUNTIME_CDNS) {
    try {
      const mod = (await import(
        /* @vite-ignore */ url
      )) as SplineRuntimeModule;
      if (mod && typeof mod.Application === 'function') {
        return mod;
      }
    } catch (err) {
      lastError = err;
    }
  }
  throw lastError ?? new Error('Unable to load Spline 3D runtime');
}

function isMobileOrIOSDevice(): boolean {
  if (typeof window === 'undefined') return false;
  const ua = navigator.userAgent || '';
  const isIOS =
    /iPhone|iPad|iPod/i.test(ua) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const isAndroid = /Android/i.test(ua);
  return isIOS || isAndroid || window.innerWidth < 768;
}

interface InteractiveVectorRobotProps {
  isSpeaking: boolean;
  onTap: () => void;
}

function InteractiveVectorRobot({
  isSpeaking,
  onTap
}: InteractiveVectorRobotProps) {
  const [look, setLook] = useState({ x: 0, y: 0 });
  const pointerPositionRef = useRef({ x: 0, y: 0 });
  const pointerFrameRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (pointerFrameRef.current !== null) {
        window.cancelAnimationFrame(pointerFrameRef.current);
      }
    };
  }, []);

  const headTransform = `translate(${look.x * 7}px, ${look.y * 5}px) rotate(${
    look.x * 5
  }deg)`;
  const eyeOffset = `translate(${look.x * 5}px, ${look.y * 3}px)`;

  return (
    <button
      type="button"
      onClick={onTap}
      onPointerMove={(event) => {
        if (event.pointerType === 'touch') return;

        const bounds = event.currentTarget.getBoundingClientRect();
        pointerPositionRef.current = {
          x: Math.max(-1, Math.min(1, ((event.clientX - bounds.left) / bounds.width - 0.5) * 2)),
          y: Math.max(-1, Math.min(1, ((event.clientY - bounds.top) / bounds.height - 0.5) * 2))
        };
        if (pointerFrameRef.current !== null) return;

        pointerFrameRef.current = window.requestAnimationFrame(() => {
          setLook(pointerPositionRef.current);
          pointerFrameRef.current = null;
        });
      }}
      onPointerLeave={() => {
        if (pointerFrameRef.current !== null) {
          window.cancelAnimationFrame(pointerFrameRef.current);
          pointerFrameRef.current = null;
        }
        setLook({ x: 0, y: 0 });
      }}
      aria-label="CraftAI Interactive Robot"
      className="relative flex items-center justify-center w-56 h-64 sm:w-64 sm:h-72 animate-float focus:outline-none cursor-pointer bg-transparent"
    >
      <svg
        viewBox="0 0 240 270"
        fill="none"
        className="w-full h-full drop-shadow-[0_12px_32px_rgba(34,211,238,0.35)]"
      >
        <defs>
          <linearGradient
            id="cyberShell"
            x1="40"
            y1="20"
            x2="200"
            y2="250"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#334155" />
            <stop offset="45%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>
          <linearGradient
            id="visorShell"
            x1="75"
            y1="30"
            x2="165"
            y2="115"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="50%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#091322" />
          </linearGradient>
          <linearGradient
            id="neonTrim"
            x1="40"
            y1="30"
            x2="200"
            y2="220"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#22d3ee" />
            <stop offset="100%" stopColor="#4ade80" />
          </linearGradient>
          <linearGradient
            id="visorGloss"
            x1="80"
            y1="32"
            x2="155"
            y2="85"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Left & Right Articulated Arms */}
        <g
          style={{
            transform: `rotate(${look.x * -4}deg)`,
            transformOrigin: '60px 132px',
            transition: 'transform 180ms ease-out'
          }}
        >
          <rect
            x="24"
            y="128"
            width="28"
            height="68"
            rx="14"
            fill="url(#cyberShell)"
            stroke="url(#neonTrim)"
            strokeWidth="2.5"
          />
          <circle cx="38" cy="144" r="5" fill="#22d3ee" opacity="0.7" />
        </g>

        <g
          style={{
            transform: `rotate(${look.x * -4}deg)`,
            transformOrigin: '180px 132px',
            transition: 'transform 180ms ease-out'
          }}
        >
          <rect
            x="188"
            y="128"
            width="28"
            height="68"
            rx="14"
            fill="url(#cyberShell)"
            stroke="url(#neonTrim)"
            strokeWidth="2.5"
          />
          <circle cx="202" cy="144" r="5" fill="#4ade80" opacity="0.7" />
        </g>

        {/* Torso */}
        <path
          d="M 62 126 C 62 114 178 114 178 126 L 164 210 C 161 222 79 222 76 210 Z"
          fill="url(#cyberShell)"
          stroke="url(#neonTrim)"
          strokeWidth="3"
        />
        {/* Chest Power Core */}
        <circle
          cx="120"
          cy="164"
          r="18"
          fill="#061426"
          stroke="url(#neonTrim)"
          strokeWidth="2.5"
        />
        <circle
          cx="120"
          cy="164"
          r={isSpeaking ? '9' : '6.5'}
          fill={isSpeaking ? '#4ade80' : '#22d3ee'}
          className="transition-all duration-300"
        />

        {/* Upper Legs */}
        <rect
          x="82"
          y="222"
          width="28"
          height="36"
          rx="10"
          fill="url(#cyberShell)"
          stroke="url(#neonTrim)"
          strokeWidth="2.5"
        />
        <rect
          x="130"
          y="222"
          width="28"
          height="36"
          rx="10"
          fill="url(#cyberShell)"
          stroke="url(#neonTrim)"
          strokeWidth="2.5"
        />

        {/* Neck */}
        <rect
          x="106"
          y="102"
          width="28"
          height="16"
          rx="5"
          fill="#0f172a"
          stroke="#22d3ee"
          strokeWidth="2"
        />

        {/* Articulated Head Group (Tracks Touch & Pointer) */}
        <g
          style={{
            transform: headTransform,
            transformOrigin: '120px 72px',
            transition: 'transform 160ms ease-out'
          }}
        >
          {/* Helmet / Head Shell */}
          <rect
            x="72"
            y="24"
            width="96"
            height="80"
            rx="40"
            fill="url(#visorShell)"
            stroke="url(#neonTrim)"
            strokeWidth="3"
          />
          {/* Glossy Top Visor Reflection */}
          <path
            d="M 86 44 C 98 28 142 28 154 44 C 140 52 100 52 86 44 Z"
            fill="url(#visorGloss)"
          />

          {/* LED Matrix Eyes */}
          <g
            style={{
              transform: eyeOffset,
              transition: 'transform 140ms ease-out'
            }}
          >
            {/* Left LED Eye */}
            <rect
              x="93"
              y="62"
              width="14"
              height={isSpeaking ? '9' : '7'}
              rx="4"
              fill="#22d3ee"
            />
            {/* Right LED Eye */}
            <rect
              x="133"
              y="62"
              width="14"
              height={isSpeaking ? '9' : '7'}
              rx="4"
              fill="#4ade80"
            />
            {/* Speaking Mouth Waveform Bar */}
            <rect
              x={isSpeaking ? '106' : '111'}
              y="81"
              width={isSpeaking ? '28' : '18'}
              height="4"
              rx="2"
              fill="url(#neonTrim)"
              opacity={isSpeaking ? '0.95' : '0.45'}
              className="transition-all duration-200"
            />
          </g>
        </g>
      </svg>
    </button>
  );
}

interface HeroSplineRobotProps {
  lang?: Language;
  onSelectService: (serviceName: string) => void;
}

export function HeroSplineRobot({
  lang = 'en',
  onSelectService
}: HeroSplineRobotProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [useLightweightRobot, setUseLightweightRobot] = useState(false);

  // Robot speaking dialogue state
  const [lineIndex, setLineIndex] = useState(0);
  const [typedText, setTypedText] = useState('');
  const [isTyping, setIsTyping] = useState(true);
  const [voiceEnabled, setVoiceEnabled] = useState(false);

  const lines = robotDialogues[lang] ?? robotDialogues.en;
  const activeLine = lines[lineIndex % lines.length];

  // Reset line cleanly when switching EN / සිං
  useEffect(() => {
    setLineIndex(0);
    setTypedText('');
    setIsTyping(true);
  }, [lang]);

  // Smooth typewriter speaking effect + optional Web Speech API voice
  useEffect(() => {
    const fullText = activeLine.text;
    let charPos = 0;
    setTypedText('');
    setIsTyping(true);

    if (
      voiceEnabled &&
      typeof window !== 'undefined' &&
      'speechSynthesis' in window
    ) {
      try {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(fullText);
        utter.lang = lang === 'si' ? 'si-LK' : 'en-US';
        utter.rate = 1.02;
        utter.pitch = 1.06;
        window.speechSynthesis.speak(utter);
      } catch {
        // Ignore if speech synthesis is unavailable
      }
    }

    const typeTimer = window.setInterval(() => {
      charPos += 1;
      setTypedText(fullText.slice(0, charPos));
      if (charPos >= fullText.length) {
        window.clearInterval(typeTimer);
        setIsTyping(false);
      }
    }, 34);

    const nextTimer = window.setTimeout(() => {
      setLineIndex((prev) => (prev + 1) % lines.length);
    }, Math.max(4600, fullText.length * 65 + 2200));

    return () => {
      window.clearInterval(typeTimer);
      window.clearTimeout(nextTimer);
    };
  }, [activeLine.text, lang, lines.length, voiceEnabled]);

  useEffect(() => {
    if (
      !voiceEnabled &&
      typeof window !== 'undefined' &&
      'speechSynthesis' in window
    ) {
      window.speechSynthesis.cancel();
    }
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [voiceEnabled]);

  // Render the same 3D scene on phones at a lower resolution to reduce GPU memory use.
  useEffect(() => {
    if (useLightweightRobot) return;

    const canvas = canvasRef.current;
    const stage = stageRef.current;
    if (!canvas || !stage) return;

    let cancelled = false;
    let splineApp: SplineAppInstance | null = null;
    let contextRecoveryTimeout: number | null = null;
    const isMobileDevice = isMobileOrIOSDevice();

    const syncCanvasSize = () => {
      if (!stage || !canvas) return;
      const rect = stage.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        const devicePixelRatio = window.devicePixelRatio || 1;
        const canvasHeight = isMobileDevice
          ? Math.min(rect.height, rect.width / 1.6)
          : rect.height;
        const dpr = Math.min(
          devicePixelRatio,
          isMobileDevice ? 1 : 2
        );
        canvas.style.height = `${canvasHeight}px`;
        if (splineApp && typeof splineApp.setSize === 'function') {
          const renderScale = dpr / devicePixelRatio;
          splineApp.setSize(
            rect.width * renderScale,
            canvasHeight * renderScale
          );
          canvas.style.width = '100%';
        } else {
          canvas.width = Math.round(rect.width * dpr);
          canvas.height = Math.round(canvasHeight * dpr);
        }
      }
    };

    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries[0]?.isIntersecting;
        if (!splineApp) return;
        if (visible && typeof splineApp.play === 'function') {
          splineApp.play();
        } else if (!visible && typeof splineApp.stop === 'function') {
          splineApp.stop();
        }
      },
      { threshold: 0.05 }
    );
    visibilityObserver.observe(stage);

    const handleContextLost = (event: Event) => {
      event.preventDefault();
      if (contextRecoveryTimeout !== null) {
        window.clearTimeout(contextRecoveryTimeout);
      }
      contextRecoveryTimeout = window.setTimeout(() => {
        if (!cancelled) setUseLightweightRobot(true);
      }, 5000);
    };
    const handleContextRestored = () => {
      if (contextRecoveryTimeout !== null) {
        window.clearTimeout(contextRecoveryTimeout);
        contextRecoveryTimeout = null;
      }
      syncCanvasSize();
      splineApp?.play?.();
    };
    canvas.addEventListener('webglcontextlost', handleContextLost);
    canvas.addEventListener('webglcontextrestored', handleContextRestored);

    const timer = window.setTimeout(async () => {
      try {
        syncCanvasSize();
        const { Application } = await loadSplineRuntime();
        if (cancelled || !canvas) return;

        const app = new Application(canvas);
        splineApp = app;

        await app.load(SPLINE_ROBOT_SCENE);
        if (cancelled) {
          app.dispose();
          return;
        }

        if (typeof app.setBackgroundColor === 'function') {
          try {
            app.setBackgroundColor('rgba(0, 0, 0, 0)');
          } catch {
            // Scene manages its own clear color
          }
        }

        syncCanvasSize();
        window.dispatchEvent(new Event('resize'));
        setIsLoaded(true);
      } catch {
        if (!cancelled) {
          setUseLightweightRobot(true);
        }
      }
    }, 180);

    const handleGlobalPointerMove = (e: PointerEvent) => {
      if (isMobileDevice || !canvas || e.target === canvas) return;
      if (window.scrollY > window.innerHeight * 1.4) return;

      const forwarded = new PointerEvent('pointermove', {
        clientX: e.clientX,
        clientY: e.clientY,
        screenX: e.screenX,
        screenY: e.screenY,
        pointerId: e.pointerId || 1,
        pointerType: e.pointerType || 'mouse',
        bubbles: false
      });
      canvas.dispatchEvent(forwarded);
    };

    window.addEventListener('resize', syncCanvasSize, { passive: true });
    if (!isMobileDevice) {
      window.addEventListener('pointermove', handleGlobalPointerMove, {
        passive: true
      });
    }

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      if (contextRecoveryTimeout !== null) {
        window.clearTimeout(contextRecoveryTimeout);
      }
      visibilityObserver.disconnect();
      canvas.removeEventListener('webglcontextlost', handleContextLost);
      canvas.removeEventListener('webglcontextrestored', handleContextRestored);
      window.removeEventListener('resize', syncCanvasSize);
      window.removeEventListener('pointermove', handleGlobalPointerMove);
      if (splineApp) {
        splineApp.dispose();
      }
    };
  }, [useLightweightRobot]);

  return (
    <div className="relative w-full flex flex-col items-center justify-between select-none py-1">
      {/* Ambient Circular Cyan & Emerald Glows (No outer box or frame) */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="w-60 h-60 sm:w-80 sm:h-80 rounded-full bg-gradient-to-tr from-cyan-400/25 via-sky-400/15 to-emerald-400/25 blur-[80px]" />
        <div className="absolute w-56 h-56 sm:w-80 sm:h-80 rounded-full border border-dashed border-cyan-300/25 animate-orbit" />
        <div className="absolute w-44 h-44 sm:w-64 sm:h-64 rounded-full border border-emerald-300/20 animate-orbit-reverse" />
        <div className="absolute bottom-14 w-52 sm:w-72 h-10 rounded-[100%] bg-gradient-to-r from-cyan-400/25 via-emerald-300/30 to-cyan-400/25 blur-xl" />
      </div>

      {/* Top Row: Speaking Holographic Speech Bubble + Voice Toggle */}
      <div className="relative z-20 w-full flex items-start justify-between gap-2">
        <button
          type="button"
          onClick={() => setLineIndex((prev) => (prev + 1) % lines.length)}
          title="Tap to hear next message"
          className="relative flex-1 min-w-0 text-left px-3.5 py-2.5 rounded-2xl bg-[#082238]/90 backdrop-blur-xl border border-cyan-300/45 shadow-[0_0_25px_rgba(34,211,238,0.22)] hover:border-emerald-300/70 transition-all cursor-pointer"
        >
          <div className="flex items-center justify-between gap-2 mb-1">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-cyan-300">
              <MessageCircle className="w-3 h-3 text-emerald-300" />
              {activeLine.tag}
            </span>
            <div className="flex items-end gap-[2.5px] h-3" aria-hidden="true">
              {[0, 0.14, 0.28, 0.1, 0.22].map((delay, i) => (
                <span
                  key={i}
                  className={`w-[2.5px] h-full rounded-full origin-bottom bg-gradient-to-t from-cyan-400 to-emerald-300 ${
                    isTyping ? 'opacity-100' : 'opacity-45'
                  }`}
                  style={{
                    animation: isTyping
                      ? `voiceWave 0.65s ease-in-out ${delay}s infinite`
                      : `voiceWave 1.8s ease-in-out ${delay}s infinite`
                  }}
                />
              ))}
            </div>
          </div>

          <p className="text-xs sm:text-[13px] font-medium text-white leading-snug min-h-[2.4em]">
            {typedText}
            <span
              className={`inline-block w-[2px] h-3.5 ml-0.5 align-middle bg-cyan-300 ${
                isTyping ? 'animate-pulse' : 'opacity-0'
              }`}
            />
          </p>

          <span
            aria-hidden="true"
            className="absolute -bottom-2 left-10 sm:left-14 w-3.5 h-3.5 rotate-45 bg-[#082238]/95 border-r border-b border-cyan-300/45"
          />
        </button>

        <button
          type="button"
          onClick={() => setVoiceEnabled((prev) => !prev)}
          aria-label={voiceEnabled ? 'Mute robot voice' : 'Enable robot voice'}
          title={voiceEnabled ? 'Mute Robot Voice' : 'Turn On Robot Voice'}
          className={`shrink-0 w-10 h-10 rounded-xl border backdrop-blur-md flex items-center justify-center transition-all cursor-pointer ${
            voiceEnabled
              ? 'bg-gradient-to-tr from-cyan-400 to-emerald-400 text-navy-900 border-transparent shadow-[0_0_18px_rgba(34,211,238,0.5)]'
              : 'bg-[#082238]/85 border-cyan-400/35 text-cyan-200 hover:border-cyan-300 hover:text-white'
          }`}
        >
          {voiceEnabled ? (
            <Volume2 className="w-4 h-4" />
          ) : (
            <VolumeX className="w-4 h-4" />
          )}
        </button>
      </div>

      {/* Explicit-Height 100% Transparent Robot Stage */}
      <div
        ref={stageRef}
        className="relative z-10 w-full h-[270px] sm:h-[330px] lg:h-[370px] flex items-center justify-center my-2"
      >
        {useLightweightRobot ? (
          <InteractiveVectorRobot
            isSpeaking={isTyping}
            onTap={() => setLineIndex((prev) => (prev + 1) % lines.length)}
          />
        ) : (
          <>
            {!isLoaded && (
              <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 pointer-events-none">
                <CodeCraftIcon size={80} boosted />
                <span className="text-xs font-semibold text-cyan-200 tracking-wider uppercase animate-pulse flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-emerald-300" />
                  Waking up CraftAI 3D...
                </span>
              </div>
            )}

            <canvas
              ref={canvasRef}
              className={`w-full h-full block cursor-grab active:cursor-grabbing transition-opacity duration-700 ${
                isLoaded ? 'opacity-100' : 'opacity-0'
              }`}
              style={{
                filter: 'brightness(1.18) contrast(1.08) saturate(1.15)'
              }}
            />
          </>
        )}
      </div>

      {/* Bottom Quick-Service Pills */}
      <div className="relative z-20 w-full flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
        {[
          { label: 'Web Apps', service: 'Web Development' },
          { label: 'Mobile Apps', service: 'Mobile App' },
          { label: 'AI & Automation', service: 'Custom Software' },
          { label: 'UI/UX Design', service: 'UI/UX Design' }
        ].map((item) => (
          <a
            key={item.label}
            href="#contact"
            onClick={() => onSelectService(item.service)}
            className="px-2.5 sm:px-3 py-1.5 rounded-full text-[11px] sm:text-xs font-semibold bg-[#082238]/85 backdrop-blur-md border border-cyan-300/30 text-cyan-100 hover:border-emerald-300 hover:text-white hover:bg-cyan-500/20 transition-all"
          >
            {item.label}
          </a>
        ))}
      </div>
    </div>
  );
}
