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

function FallbackCyberRobot() {
  return (
    <div className="relative flex items-center justify-center w-52 h-56 sm:w-60 sm:h-64 animate-float">
      <svg
        viewBox="0 0 220 240"
        fill="none"
        className="w-full h-full drop-shadow-[0_0_28px_rgba(34,211,238,0.45)]"
      >
        <defs>
          <linearGradient id="robBody" x1="30" y1="20" x2="190" y2="220" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1e3a5f" />
            <stop offset="50%" stopColor="#0f2744" />
            <stop offset="100%" stopColor="#0a3b42" />
          </linearGradient>
          <linearGradient id="robNeon" x1="40" y1="30" x2="180" y2="180" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#22d3ee" />
            <stop offset="100%" stopColor="#4ade80" />
          </linearGradient>
        </defs>
        {/* Antenna */}
        <line x1="110" y1="12" x2="110" y2="34" stroke="url(#robNeon)" strokeWidth="4" strokeLinecap="round" />
        <circle cx="110" cy="10" r="6" fill="#4ade80" />
        {/* Head */}
        <rect x="64" y="34" width="92" height="68" rx="28" fill="url(#robBody)" stroke="url(#robNeon)" strokeWidth="3.5" />
        {/* Visor */}
        <rect x="76" y="48" width="68" height="36" rx="16" fill="#061426" stroke="#22d3ee" strokeWidth="2" />
        {/* Glowing Eyes */}
        <circle cx="95" cy="66" r="6" fill="#22d3ee" />
        <circle cx="125" cy="66" r="6" fill="#4ade80" />
        {/* Neck */}
        <rect x="98" y="102" width="24" height="14" rx="4" fill="#0f2744" stroke="#22d3ee" strokeWidth="2" />
        {/* Torso */}
        <path
          d="M 60 120 C 60 112 160 112 160 120 L 148 192 C 146 202 74 202 72 192 Z"
          fill="url(#robBody)"
          stroke="url(#robNeon)"
          strokeWidth="3.5"
        />
        {/* Chest Core */}
        <circle cx="110" cy="154" r="14" fill="#061426" stroke="url(#robNeon)" strokeWidth="2.5" />
        <circle cx="110" cy="154" r="6" fill="#22d3ee" />
        {/* Arms */}
        <rect x="30" y="122" width="22" height="58" rx="11" fill="url(#robBody)" stroke="url(#robNeon)" strokeWidth="3" />
        <rect x="168" y="122" width="22" height="58" rx="11" fill="url(#robBody)" stroke="url(#robNeon)" strokeWidth="3" />
      </svg>
    </div>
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
  const [hasError, setHasError] = useState(false);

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

  // Initialize Spline 3D Robot on ALL devices (Desktop, Tablet & Mobile!)
  useEffect(() => {
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    if (!canvas || !stage) return;

    let cancelled = false;
    let splineApp: SplineAppInstance | null = null;

    const syncCanvasSize = () => {
      if (!stage || !canvas) return;
      const rect = stage.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        const isMobile = window.innerWidth < 768;
        const dpr = isMobile ? 1 : Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.round(rect.width * dpr);
        canvas.height = Math.round(rect.height * dpr);
        if (splineApp && typeof splineApp.setSize === 'function') {
          splineApp.setSize(rect.width, rect.height);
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
          setHasError(true);
        }
      }
    }, 180);

    const handleGlobalPointerMove = (e: PointerEvent) => {
      if (!canvas || e.target === canvas) return;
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

    const handleTouchMove = (e: TouchEvent) => {
      if (!canvas || e.touches.length === 0) return;
      const touch = e.touches[0];
      const forwarded = new PointerEvent('pointermove', {
        clientX: touch.clientX,
        clientY: touch.clientY,
        screenX: touch.screenX,
        screenY: touch.screenY,
        pointerId: 1,
        pointerType: 'touch',
        bubbles: false
      });
      canvas.dispatchEvent(forwarded);
    };

    window.addEventListener('resize', syncCanvasSize, { passive: true });
    window.addEventListener('pointermove', handleGlobalPointerMove, {
      passive: true
    });
    window.addEventListener('touchstart', handleTouchMove, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      visibilityObserver.disconnect();
      window.removeEventListener('resize', syncCanvasSize);
      window.removeEventListener('pointermove', handleGlobalPointerMove);
      window.removeEventListener('touchstart', handleTouchMove);
      window.removeEventListener('touchmove', handleTouchMove);
      if (splineApp) {
        splineApp.dispose();
      }
    };
  }, []);

  return (
    <div className="relative w-full flex flex-col items-center justify-between select-none py-1">
      {/* Ambient Circular Cyan & Emerald Glows (No outer box or frame) */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="w-64 h-64 sm:w-80 sm:h-80 rounded-full bg-gradient-to-tr from-cyan-400/25 via-sky-400/15 to-emerald-400/25 blur-[90px]" />
        <div className="absolute w-56 h-56 sm:w-80 sm:h-80 rounded-full border border-dashed border-cyan-300/25 animate-orbit" />
        <div className="absolute w-44 h-44 sm:w-64 sm:h-64 rounded-full border border-emerald-300/20 animate-orbit-reverse" />
        <div className="absolute bottom-14 w-56 sm:w-72 h-10 rounded-[100%] bg-gradient-to-r from-cyan-400/25 via-emerald-300/30 to-cyan-400/25 blur-xl" />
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

      {/* Explicit-Height Transparent 3D WebGL Robot Stage (No inner box or frame) */}
      <div
        ref={stageRef}
        className="relative z-10 w-full h-[270px] sm:h-[330px] lg:h-[370px] flex items-center justify-center my-2"
      >
        {hasError ? (
          <FallbackCyberRobot />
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
