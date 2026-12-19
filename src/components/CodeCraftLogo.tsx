import { useId, useState, type MouseEvent } from 'react';
import {
  MonitorSmartphone,
  Smartphone,
  Database,
  Cpu,
  Sparkles,
  ArrowUpRight,
  CheckCircle2,
  ShieldCheck,
  Zap
} from 'lucide-react';

interface CodeCraftIconProps {
  size?: number;
  className?: string;
  boosted?: boolean;
}

export function CodeCraftIcon({
  size = 44,
  className = '',
  boosted = false
}: CodeCraftIconProps) {
  const uid = useId().replace(/:/g, '');
  const [isHovered, setIsHovered] = useState(false);
  const active = isHovered || boosted;

  return (
    <div
      className={`relative inline-flex items-center justify-center select-none ${className}`}
      style={{ width: size, height: size }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <svg
        viewBox="0 0 512 512"
        fill="none"
        className="w-full h-full overflow-visible drop-shadow-[0_0_12px_rgba(1,154,248,0.45)] transition-transform duration-500"
      >
        <defs>
          <radialGradient id={`bg-${uid}`} cx="50%" cy="45%" r="55%">
            <stop offset="0%" stopColor="#0d2654" />
            <stop offset="75%" stopColor="#06132e" />
            <stop offset="100%" stopColor="#040c1e" />
          </radialGradient>
          <linearGradient
            id={`ring-${uid}`}
            x1="60"
            y1="60"
            x2="452"
            y2="452"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#00a6ff" />
            <stop offset="50%" stopColor="#019af8" />
            <stop offset="100%" stopColor="#48ecad" />
          </linearGradient>
          <linearGradient
            id={`emblem-${uid}`}
            x1="60"
            y1="320"
            x2="450"
            y2="60"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#16b0ee" />
            <stop offset="48%" stopColor="#2ad5d0" />
            <stop offset="100%" stopColor="#48ecad" />
          </linearGradient>
          <filter id={`glow-${uid}`} x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Circular Dark Navy Disc */}
        <circle cx="256" cy="256" r="248" fill={`url(#bg-${uid})`} />

        {/* Outer Ambient Glow Ring */}
        <circle
          cx="256"
          cy="256"
          r="224"
          stroke="#019af8"
          strokeWidth={active ? '22' : '16'}
          strokeOpacity={active ? '0.45' : '0.25'}
          filter={`url(#glow-${uid})`}
          className="transition-all duration-500"
        />

        {/* Primary Neon Blue Ring */}
        <circle
          cx="256"
          cy="256"
          r="224"
          stroke={`url(#ring-${uid})`}
          strokeWidth="12"
        />

        {/* Animated Orbital Energy Sweep Arc */}
        <g
          style={{ transformBox: 'view-box', transformOrigin: '256px 256px' }}
          className={active ? 'animate-gear-fast' : 'animate-orbit'}
        >
          <circle
            cx="256"
            cy="256"
            r="224"
            stroke="#48ecad"
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray="160 1260"
            strokeOpacity={active ? '0.95' : '0.45'}
            className="transition-opacity duration-300"
          />
        </g>

        {/* Centered CodeCraft Emblem (< + Rotating Gear + Upward Arrow + >) */}
        <g transform="translate(52, 104) scale(0.78)">
          {/* 8-Tooth Precision Gear — Rotates smoothly behind the diagonal arrow */}
          <g transform="translate(262, 224)">
            <g
              style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
              className={active ? 'animate-gear-fast' : 'animate-gear-slow'}
            >
              <path
                d="M -13 -96 L 13 -96 L 18 -77 L 43 -65 L 58 -78 L 78 -58 L 65 -43 L 77 -18 L 96 -13 L 96 13 L 77 18 L 65 43 L 78 58 L 58 78 L 43 65 L 18 77 L 13 96 L -13 96 L -18 77 L -43 65 L -58 78 L -78 58 L -65 43 L -77 18 L -96 13 L -96 -13 L -77 -18 L -65 -43 L -78 -58 L -58 -78 L -43 -65 L -18 -77 Z"
                fill="#06132e"
                stroke={`url(#emblem-${uid})`}
                strokeWidth="11"
                strokeLinejoin="round"
              />
              <circle
                cx="0"
                cy="0"
                r="53"
                fill="#06132e"
                stroke={`url(#emblem-${uid})`}
                strokeWidth="11"
              />
            </g>
          </g>

          {/* Dark Navy Mask Backing Behind Diagonal Arrow */}
          <g
            style={{
              transform: active ? 'translate(5px, -5px)' : 'translate(0px, 0px)',
              transition: 'transform 350ms cubic-bezier(0.16, 1, 0.3, 1)'
            }}
          >
            <path
              d="M 136 320 L 368 80 L 340 52 L 456 20 L 428 136 L 400 110 L 176 344 Z"
              fill="#06132e"
              stroke="#06132e"
              strokeWidth="14"
              strokeLinejoin="round"
            />
          </g>

          {/* Right '>' Code Bracket — Expands outward on hover */}
          <g
            style={{
              transform: active ? 'translateX(10px)' : 'translateX(0px)',
              transition: 'transform 350ms cubic-bezier(0.16, 1, 0.3, 1)'
            }}
          >
            <path
              d="M 385 126 L 492 224 L 368 338 L 368 290 L 440 224 L 366 156 Z"
              fill="#06132e"
              stroke={`url(#emblem-${uid})`}
              strokeWidth="11"
              strokeLinejoin="round"
            />
          </g>

          {/* Left '<' Code Bracket — Expands outward on hover */}
          <g
            style={{
              transform: active ? 'translateX(-10px)' : 'translateX(0px)',
              transition: 'transform 350ms cubic-bezier(0.16, 1, 0.3, 1)'
            }}
          >
            <path
              d="M 155 114 L 155 162 L 84 224 L 146 280 L 128 298 L 32 224 Z"
              fill="#06132e"
              stroke={`url(#emblem-${uid})`}
              strokeWidth="11"
              strokeLinejoin="round"
            />
          </g>

          {/* Diagonal Upward Growth Arrow — Launches diagonally on hover */}
          <g
            style={{
              transform: active ? 'translate(5px, -5px)' : 'translate(0px, 0px)',
              transition: 'transform 350ms cubic-bezier(0.16, 1, 0.3, 1)'
            }}
          >
            <path
              d="M 32 224 L 152 334 Q 165 346 178 333 L 398 104 L 424 126 L 448 26 L 350 58 L 378 86 L 154 318"
              fill="#06132e"
              stroke={`url(#emblem-${uid})`}
              strokeWidth="11"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        </g>
      </svg>
    </div>
  );
}

interface InteractiveHeroCoreProps {
  onSelectService: (serviceName: string) => void;
}

const coreNodes = [
  {
    id: 'web',
    label: 'Modern Web Apps',
    serviceValue: 'Web Development',
    tech: 'React · Next.js · TypeScript',
    detail: 'Blazing-fast, SEO-ready full-stack web platforms built to convert & scale.',
    icon: MonitorSmartphone,
    accent: 'cyan',
    positionClass: 'top-1 left-0'
  },
  {
    id: 'mobile',
    label: 'Mobile Solutions',
    serviceValue: 'Mobile App',
    tech: 'iOS · Android · Cross-Platform',
    detail: 'Smooth, native-feel mobile applications engineered for engagement.',
    icon: Smartphone,
    accent: 'green',
    positionClass: 'top-1 right-0'
  },
  {
    id: 'database',
    label: 'Database & Cloud',
    serviceValue: 'Custom Software',
    tech: 'PostgreSQL · MongoDB · Firebase',
    detail: 'Secure, high-availability data architectures, real-time sync & cloud APIs.',
    icon: Database,
    accent: 'cyan',
    positionClass: 'bottom-1 left-0'
  },
  {
    id: 'ai',
    label: 'AI & QA Automation',
    serviceValue: 'Custom Software',
    tech: 'Smart Workflows · Automated QA',
    detail: 'Intelligent automation pipelines & zero-regression quality assurance.',
    icon: Cpu,
    accent: 'green',
    positionClass: 'bottom-1 right-0'
  }
] as const;

export function InteractiveHeroCore({ onSelectService }: InteractiveHeroCoreProps) {
  const [activeNodeIndex, setActiveNodeIndex] = useState(0);
  const [isBoosted, setIsBoosted] = useState(false);
  const [pulseCount, setPulseCount] = useState(0);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, spotX: 50, spotY: 50 });

  const activeNode = coreNodes[activeNodeIndex];

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setTilt({
      rotateX: (0.5 - y) * 14,
      rotateY: (x - 0.5) * 14,
      spotX: x * 100,
      spotY: y * 100
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0, spotX: 50, spotY: 50 });
  };

  const handleCoreClick = () => {
    setIsBoosted(true);
    setPulseCount((c) => c + 1);
    setActiveNodeIndex((prev) => (prev + 1) % coreNodes.length);
    window.setTimeout(() => setIsBoosted(false), 1800);
  };

  return (
    <div
      className="relative w-full max-w-lg mx-auto"
      style={{ perspective: '1100px' }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Ambient Backdrop Glow */}
      <div className="absolute -inset-4 bg-gradient-to-tr from-cyan-500/20 via-blue-500/10 to-green-500/20 rounded-3xl blur-2xl pointer-events-none" />

      {/* 3D Interactive Glass Hub */}
      <div
        className="relative rounded-3xl glass-panel border border-cyan-500/30 p-5 sm:p-7 overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.55)] transition-transform duration-200 ease-out"
        style={{
          transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`
        }}
      >
        {/* Dynamic Cursor-Tracking Spotlight */}
        <div
          className="pointer-events-none absolute inset-0 opacity-60 transition-opacity duration-300"
          style={{
            background: `radial-gradient(360px circle at ${tilt.spotX}% ${tilt.spotY}%, rgba(34, 211, 238, 0.16), transparent 70%)`
          }}
        />

        {/* Top Interactive Telemetry Bar */}
        <div className="relative z-10 flex items-center justify-between gap-2 text-xs text-gray-400 mb-3 sm:mb-4 pb-3 border-b border-gray-800/80">
          <div className="flex items-center gap-2 min-w-0">
            <span className="relative flex h-2.5 w-2.5 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-400" />
            </span>
            <span className="font-semibold text-gray-200 tracking-wide truncate">
              CODECRAFT ENGINE
            </span>
          </div>
          <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 font-medium flex items-center gap-1 shrink-0 text-[11px]">
            <Sparkles className="w-3 h-3" />
            Tap Core
          </span>
        </div>

        {/* Central Orbital Arena */}
        <div className="relative h-52 sm:h-80 flex items-center justify-center my-1 sm:my-2">
          {/* Outer Rotating Dashed Orbit Ring */}
          <div className="absolute w-48 h-48 sm:w-68 sm:h-68 rounded-full border border-dashed border-cyan-400/25 animate-orbit pointer-events-none" />
          {/* Inner Counter-Rotating Orbit Ring */}
          <div className="absolute w-36 h-36 sm:w-52 sm:h-52 rounded-full border border-green-400/20 animate-orbit-reverse pointer-events-none" />

          {/* Shockwave Pulse Ring on Core Click */}
          <div
            key={pulseCount}
            className="absolute w-32 h-32 sm:w-40 sm:h-40 rounded-full border-2 border-cyan-400/50 animate-pulse-ring pointer-events-none"
          />

          {/* Interactive Centerpiece CodeCraft Emblem */}
          <button
            type="button"
            onClick={handleCoreClick}
            aria-label="Interact with CodeCraft Solutions Emblem"
            className="relative z-20 group rounded-full p-1.5 sm:p-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 cursor-pointer transition-transform duration-300 hover:scale-105 active:scale-95"
            title="Click to pulse CodeCraft Engine"
          >
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-cyan-500/30 to-green-400/30 blur-xl group-hover:blur-2xl transition-all" />
            <CodeCraftIcon
              size={128}
              boosted={isBoosted}
              className="relative z-10 sm:scale-115"
            />
          </button>

          {/* Desktop/Tablet Orbiting Capability Pills (sm and up) */}
          {coreNodes.map((node, index) => {
            const Icon = node.icon;
            const isSelected = activeNodeIndex === index;
            const isCyan = node.accent === 'cyan';

            return (
              <button
                key={node.id}
                type="button"
                onClick={() => setActiveNodeIndex(index)}
                onMouseEnter={() => setActiveNodeIndex(index)}
                className={`hidden sm:flex absolute z-20 ${node.positionClass} max-w-[47.5%] px-2.5 py-2 rounded-xl border text-left transition-all duration-300 cursor-pointer backdrop-blur-md items-center gap-2 ${
                  isSelected
                    ? isCyan
                      ? 'bg-navy-900/95 border-cyan-400 shadow-[0_0_20px_rgba(34,211,238,0.35)] scale-[1.03]'
                      : 'bg-navy-900/95 border-green-400 shadow-[0_0_20px_rgba(74,222,128,0.35)] scale-[1.03]'
                    : 'bg-navy-900/75 border-gray-700/80 hover:border-cyan-500/50 opacity-85 hover:opacity-100'
                }`}
              >
                <div
                  className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                    isCyan
                      ? 'bg-cyan-500/15 text-cyan-400'
                      : 'bg-green-500/15 text-green-400'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-white leading-tight truncate">
                    {node.label}
                  </div>
                  <div className="text-[10px] text-gray-400 leading-tight mt-0.5 truncate">
                    {node.tech}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Mobile Clean 2x2 Touch Grid (< 640px — Zero Overlap!) */}
        <div className="grid grid-cols-2 gap-2 my-3 sm:hidden relative z-10">
          {coreNodes.map((node, index) => {
            const Icon = node.icon;
            const isSelected = activeNodeIndex === index;
            const isCyan = node.accent === 'cyan';

            return (
              <button
                key={node.id}
                type="button"
                onClick={() => setActiveNodeIndex(index)}
                className={`p-2.5 rounded-xl border text-left transition-all flex items-center gap-2 ${
                  isSelected
                    ? isCyan
                      ? 'bg-navy-900/95 border-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.25)]'
                      : 'bg-navy-900/95 border-green-400 shadow-[0_0_15px_rgba(74,222,128,0.25)]'
                    : 'bg-navy-900/70 border-gray-800'
                }`}
              >
                <div
                  className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                    isCyan
                      ? 'bg-cyan-500/15 text-cyan-400'
                      : 'bg-green-500/15 text-green-400'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                </div>
                <span className="text-xs font-bold text-white leading-tight truncate">
                  {node.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Live Selected Capability Inspector Panel */}
        <div className="relative z-10 mt-2 p-3.5 sm:p-4 rounded-2xl bg-navy-900/85 border border-gray-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-left">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 mb-1">
              <span className="text-sm font-bold text-white">
                {activeNode.label}
              </span>
              <span className="text-[11px] px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
                {activeNode.tech}
              </span>
            </div>
            <p className="text-xs text-gray-400 leading-relaxed">
              {activeNode.detail}
            </p>
          </div>
          <a
            href="#contact"
            onClick={() => onSelectService(activeNode.serviceValue)}
            className="w-full sm:w-auto shrink-0 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 sm:py-2 rounded-xl sm:rounded-lg text-xs font-bold bg-gradient-to-r from-cyan-400 to-green-400 text-navy-900 hover:opacity-95 transition-all shadow-[0_0_15px_rgba(34,211,238,0.3)]"
          >
            Build This
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}

export function OfficialBrandShowcase() {
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [activePillar, setActivePillar] = useState(0);

  const pillars = [
    {
      title: 'Clean Full-Stack Architecture',
      desc: 'Modular TypeScript, React, Node.js & enterprise backends built for longevity.',
      icon: Zap
    },
    {
      title: 'High-Integrity Databases',
      desc: 'Optimized relational & NoSQL schemas across PostgreSQL, MySQL, MongoDB & Firebase.',
      icon: Database
    },
    {
      title: 'Rigorous Automated QA',
      desc: 'End-to-end UI automation, JMeter load testing & unit verification before every release.',
      icon: ShieldCheck
    }
  ];

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setTilt({
      rotateX: (0.5 - y) * 12,
      rotateY: (x - 0.5) * 12
    });
  };

  return (
    <div
      className="relative"
      style={{ perspective: '1000px' }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTilt({ rotateX: 0, rotateY: 0 })}
    >
      <div className="absolute -inset-3 bg-gradient-to-tr from-cyan-500/15 to-green-500/15 rounded-3xl blur-xl pointer-events-none" />

      <div
        className="relative glass-panel rounded-3xl p-6 sm:p-8 border border-gray-700/80 hover:border-cyan-500/40 transition-all duration-300 shadow-2xl"
        style={{
          transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`
        }}
      >
        {/* Official Cleaned db.png Circular Emblem with Animated Orbital Rings */}
        <div className="relative flex flex-col items-center justify-center py-4">
          <div className="relative w-48 h-48 sm:w-56 sm:h-56 flex items-center justify-center">
            <div className="absolute inset-0 rounded-full border border-dashed border-cyan-400/35 animate-orbit" />
            <div className="absolute -inset-3 rounded-full border border-green-400/20 animate-orbit-reverse" />
            <div className="absolute inset-4 rounded-full bg-cyan-500/20 blur-2xl animate-pulse" />
            <img
              src="/db.png"
              alt="CodeCraft Solutions Official Brand Emblem"
              className="relative z-10 w-44 h-44 sm:w-52 sm:h-52 rounded-full object-contain drop-shadow-[0_0_25px_rgba(1,154,248,0.5)] transition-transform duration-500 hover:scale-105 animate-float"
            />
          </div>

          <div className="mt-5 inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-navy-900/90 border border-cyan-500/30 text-xs font-semibold text-cyan-300">
            <CheckCircle2 className="w-3.5 h-3.5 text-green-400" />
            Verified Digital Engineering Partner · Sri Lanka
          </div>
        </div>

        {/* Interactive Engineering Pillars */}
        <div className="mt-6 space-y-2.5">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            const selected = activePillar === idx;
            return (
              <button
                key={pillar.title}
                type="button"
                onClick={() => setActivePillar(idx)}
                onMouseEnter={() => setActivePillar(idx)}
                className={`w-full text-left p-3.5 rounded-xl border transition-all duration-300 cursor-pointer flex items-start gap-3 ${
                  selected
                    ? 'bg-navy-900/90 border-cyan-500/50 shadow-[0_0_18px_rgba(34,211,238,0.12)]'
                    : 'bg-navy-900/40 border-gray-800 hover:border-gray-700'
                }`}
              >
                <div
                  className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                    selected
                      ? 'bg-cyan-500/20 text-cyan-400'
                      : 'bg-gray-800 text-gray-400'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">{pillar.title}</h4>
                  <p className="text-xs text-gray-400 mt-0.5 leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
