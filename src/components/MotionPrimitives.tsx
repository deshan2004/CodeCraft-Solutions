import {
  useEffect,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode
} from 'react';

interface RevealProps {
  children: ReactNode;
  delay?: number;
  direction?: 'up' | 'left' | 'right' | 'scale';
  className?: string;
}

export function Reveal({
  children,
  delay = 0,
  direction = 'up',
  className = ''
}: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const hiddenTransform =
    direction === 'left'
      ? '-translate-x-8 opacity-0'
      : direction === 'right'
        ? 'translate-x-8 opacity-0'
        : direction === 'scale'
          ? 'scale-95 opacity-0'
          : 'translate-y-8 opacity-0';

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform ${
        visible
          ? 'translate-x-0 translate-y-0 scale-100 opacity-100'
          : hiddenTransform
      } ${className}`}
    >
      {children}
    </div>
  );
}

interface AnimatedCounterProps {
  target: number;
  suffix?: string;
  duration?: number;
}

export function AnimatedCounter({
  target,
  suffix = '',
  duration = 1500
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;

    let frameId = 0;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [started, target, duration]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  glowColor?: 'cyan' | 'green';
}

export function SpotlightCard({
  children,
  className = '',
  glowColor = 'cyan'
}: SpotlightCardProps) {
  const [coords, setCoords] = useState({ x: 50, y: 50, active: false });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true
    });
  };

  const rgb = glowColor === 'cyan' ? '34, 211, 238' : '74, 222, 128';

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setCoords((prev) => ({ ...prev, active: false }))}
      className={`relative overflow-hidden ${className}`}
    >
      <div
        className="pointer-events-none absolute -inset-px transition-opacity duration-300 z-0"
        style={{
          opacity: coords.active ? 1 : 0,
          background: `radial-gradient(320px circle at ${coords.x}px ${coords.y}px, rgba(${rgb}, 0.14), transparent 75%)`
        }}
      />
      <div className="relative z-10 h-full flex flex-col">{children}</div>
    </div>
  );
}

const marqueeItems = [
  'Next.js',
  'React',
  'TypeScript',
  'Flutter',
  'React Native',
  'Node.js',
  'Spring Boot',
  'FastAPI',
  'Supabase',
  'PostgreSQL',
  'Firebase',
  'MongoDB',
  'Unity 6',
  'Tailwind CSS'
];

export function TechMarquee() {
  const doubled = [...marqueeItems, ...marqueeItems];

  return (
    <div className="relative z-10 w-full overflow-hidden py-4 bg-navy-900/40 backdrop-blur-sm border-b border-gray-800/70">
      {/* Left & Right Soft Fade Masks */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-20 sm:w-32 bg-gradient-to-r from-navy-900/85 to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-20 sm:w-32 bg-gradient-to-l from-navy-900/85 to-transparent z-10" />

      <div className="animate-marquee gap-4 items-center">
        {doubled.map((tech, idx) => (
          <div
            key={`${tech}-${idx}`}
            className="mx-2 inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-navy-800/70 border border-gray-700/70 text-xs sm:text-sm font-semibold text-gray-300 hover:border-cyan-400/60 hover:text-cyan-300 transition-colors shrink-0"
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                idx % 2 === 0 ? 'bg-cyan-400' : 'bg-green-400'
              }`}
            />
            {tech}
          </div>
        ))}
      </div>
    </div>
  );
}

const rotatingSpecialties = [
  'Full-Stack Web Platforms',
  'Flutter & React Native Apps',
  'AI & Smart Automation',
  'Scalable Cloud Databases',
  'Interactive 3D & Web Games'
];

export function RotatingSpecialtyText() {
  const [index, setIndex] = useState(0);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setFade(false);
      window.setTimeout(() => {
        setIndex((prev) => (prev + 1) % rotatingSpecialties.length);
        setFade(true);
      }, 240);
    }, 2800);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <span
      className={`inline-block font-semibold text-cyan-300 transition-all duration-300 ${
        fade ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-1.5'
      }`}
    >
      {rotatingSpecialties[index]}
    </span>
  );
}
