import { useEffect, useRef, useState } from 'react';
import { Sparkles } from 'lucide-react';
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

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let cancelled = false;
    let splineApp: SplineAppInstance | null = null;

    async function initSpline() {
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
            // Scene handles its own clear color
          }
        }

        setIsLoaded(true);
      } catch {
        if (!cancelled) {
          setHasError(true);
        }
      }
    }

    initSpline();

    // Forward global pointer movement so the 3D robot tracks the cursor across the entire Hero section
    const handleGlobalPointerMove = (e: PointerEvent) => {
      if (!canvas || e.target === canvas) return;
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
      window.removeEventListener('pointermove', handleGlobalPointerMove);
      if (splineApp) {
        splineApp.dispose();
      }
    };
  }, []);

  if (hasError) {
    return <InteractiveHeroCore onSelectService={onSelectService} />;
  }

  return (
    <div className="relative w-full h-[440px] sm:h-[510px] lg:h-[550px] flex flex-col items-center justify-center select-none">
      {/* Cyan & Emerald Neon Backlight Aura Behind 3D Robot */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="w-72 h-72 sm:w-88 sm:h-88 rounded-full bg-gradient-to-tr from-cyan-500/28 via-blue-500/15 to-green-400/25 blur-[75px]" />
        <div className="absolute w-64 h-64 sm:w-80 sm:h-80 rounded-full border border-dashed border-cyan-400/25 animate-orbit" />
        <div className="absolute w-52 h-52 sm:w-64 sm:h-64 rounded-full border border-green-400/15 animate-orbit-reverse" />
      </div>

      {/* Top Floating Interactive Hint Pill */}
      <div className="absolute top-1 right-2 sm:right-4 z-20 pointer-events-none">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full glass-panel border border-cyan-500/30 text-[11px] font-semibold text-cyan-300 shadow-lg">
          <Sparkles className="w-3 h-3 text-green-400 animate-pulse" />
          Interactive 3D AI · Move Cursor
        </span>
      </div>

      {/* Animated CodeCraft Emblem Loader While 3D WebGL Scene Initializes */}
      {!isLoaded && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 pointer-events-none">
          <CodeCraftIcon size={96} boosted />
          <span className="text-xs font-semibold text-cyan-300 tracking-wider uppercase animate-pulse">
            Loading 3D AI Core...
          </span>
        </div>
      )}

      {/* Feathered 3D WebGL Canvas — Blends seamlessly into dark navy & background video with zero border or watermark */}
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
      <div className="absolute bottom-1 inset-x-2 sm:inset-x-6 z-20 flex flex-wrap items-center justify-center gap-2">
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
            className="px-3 py-1.5 rounded-full text-xs font-semibold glass-panel bg-navy-900/80 border border-gray-700/80 text-gray-200 hover:border-cyan-400 hover:text-cyan-300 hover:-translate-y-0.5 transition-all"
          >
            {item.label}
          </a>
        ))}
      </div>
    </div>
  );
}
