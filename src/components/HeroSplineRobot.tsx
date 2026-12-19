import { useEffect, useRef, useState } from 'react';
import { Sparkles, Box } from 'lucide-react';
import { CodeCraftIcon, InteractiveHeroCore } from './CodeCraftLogo';

const SPLINE_ROBOT_SCENE =
  'https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode';

const SPLINE_RUNTIME_CDNS = [
  'https://cdn.jsdelivr.net/npm/@splinetool/runtime@1.9.82/build/runtime.js',
  'https://unpkg.com/@splinetool/runtime@1.9.82/build/runtime.js'
];

interface SplineAppInstance {
  load: (url: string) => Promise<void>;
  dispose: () => void;
  setBackgroundColor?: (color: string) => void;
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

interface HeroSplineRobotProps {
  onSelectService: (serviceName: string) => void;
}

export function HeroSplineRobot({ onSelectService }: HeroSplineRobotProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  // Default to fast lightweight Core on mobile (< 768px) for instant load & smooth touch scrolling; allow opt-in 3D
  const [enable3D, setEnable3D] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    const conn = (
      navigator as Navigator & { connection?: { saveData?: boolean } }
    ).connection;
    if (conn?.saveData) return false;
    return window.innerWidth >= 768;
  });

  useEffect(() => {
    if (!enable3D) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    let cancelled = false;
    let splineApp: SplineAppInstance | null = null;

    // Defer 3D WebGL initialization slightly so initial HTML/CSS paint finishes instantaneously
    const timer = window.setTimeout(async () => {
      try {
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

        setIsLoaded(true);
      } catch {
        if (!cancelled) {
          setHasError(true);
        }
      }
    }, 280);

    // Only forward pointer events while Hero is visible near top of viewport
    const handleGlobalPointerMove = (e: PointerEvent) => {
      if (!canvas || e.target === canvas) return;
      if (window.scrollY > window.innerHeight) return;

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

    window.addEventListener('pointermove', handleGlobalPointerMove, {
      passive: true
    });

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      window.removeEventListener('pointermove', handleGlobalPointerMove);
      if (splineApp) {
        splineApp.dispose();
      }
    };
  }, [enable3D]);

  if (hasError || !enable3D) {
    return (
      <div className="space-y-3">
        <InteractiveHeroCore onSelectService={onSelectService} />
        {!hasError && (
          <div className="flex justify-center md:hidden">
            <button
              type="button"
              onClick={() => setEnable3D(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold glass-panel border border-cyan-500/35 text-cyan-300 active:scale-95 transition-transform"
            >
              <Box className="w-3.5 h-3.5 text-green-400" />
              Switch to Interactive 3D AI Robot
            </button>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="relative w-full h-[380px] sm:h-[490px] lg:h-[540px] flex flex-col items-center justify-center select-none">
      {/* Cyan & Emerald Neon Backlight Aura Behind 3D Robot */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="w-64 h-64 sm:w-84 sm:h-84 rounded-full bg-gradient-to-tr from-cyan-500/28 via-blue-500/15 to-green-400/25 blur-[70px]" />
        <div className="absolute w-56 h-56 sm:w-76 sm:h-76 rounded-full border border-dashed border-cyan-400/25 animate-orbit" />
        <div className="absolute w-44 h-44 sm:w-60 sm:h-60 rounded-full border border-green-400/15 animate-orbit-reverse" />
      </div>

      {/* Top Floating Interactive Hint Pill */}
      <div className="absolute top-1 right-2 sm:right-4 z-20 flex items-center gap-2">
        <span className="pointer-events-none inline-flex items-center gap-1.5 px-3 py-1 rounded-full glass-panel border border-cyan-500/30 text-[11px] font-semibold text-cyan-300 shadow-lg">
          <Sparkles className="w-3 h-3 text-green-400 animate-pulse" />
          <span className="hidden sm:inline">Interactive 3D AI · Move Cursor</span>
          <span className="sm:hidden">3D AI Active</span>
        </span>
        <button
          type="button"
          onClick={() => {
            setIsLoaded(false);
            setEnable3D(false);
          }}
          className="md:hidden px-2.5 py-1 rounded-full glass-panel border border-gray-700 text-[11px] font-semibold text-gray-300"
        >
          Lite View
        </button>
      </div>

      {/* Animated CodeCraft Emblem Loader While 3D WebGL Scene Initializes */}
      {!isLoaded && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 pointer-events-none">
          <CodeCraftIcon size={88} boosted />
          <span className="text-xs font-semibold text-cyan-300 tracking-wider uppercase animate-pulse">
            Loading 3D AI Core...
          </span>
        </div>
      )}

      {/* Feathered 3D WebGL Canvas */}
      <div
        className={`relative z-10 w-full h-full transition-opacity duration-700 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          WebkitMaskImage:
            'radial-gradient(ellipse 76% 78% at 50% 47%, #000 58%, transparent 98%)',
          maskImage:
            'radial-gradient(ellipse 76% 78% at 50% 47%, #000 58%, transparent 98%)'
        }}
      >
        <canvas
          ref={canvasRef}
          className="w-full h-full block cursor-grab active:cursor-grabbing"
        />
      </div>

      {/* Sleek Bottom Quick-Service Pills */}
      <div className="absolute bottom-1 inset-x-2 sm:inset-x-4 z-20 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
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
            className="px-2.5 sm:px-3 py-1.5 rounded-full text-[11px] sm:text-xs font-semibold glass-panel bg-navy-900/85 border border-gray-700/80 text-gray-200 hover:border-cyan-400 hover:text-cyan-300 transition-all"
          >
            {item.label}
          </a>
        ))}
      </div>
    </div>
  );
}
