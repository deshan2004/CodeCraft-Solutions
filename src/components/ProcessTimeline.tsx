import { useEffect, useState } from 'react';
import {
  MessageSquareText,
  Palette,
  Code2,
  Rocket,
  CheckCircle2
} from 'lucide-react';
import { Reveal, SpotlightCard } from './MotionPrimitives';
import { uiCopy, type Language } from '../data/siteContent';

interface ProcessTimelineProps {
  lang: Language;
}

const stepsContent = {
  en: [
    {
      num: '01',
      title: 'Discovery & Free Consultation',
      duration: 'Day 1 – 2',
      desc: 'We discuss your business goals, target users, features, and recommend the ideal architecture.',
      deliverables: ['Requirement Scope', 'Tech Blueprint'],
      icon: MessageSquareText
    },
    {
      num: '02',
      title: 'UI/UX Prototype & Design',
      duration: 'Week 1',
      desc: 'Interactive wireframes and modern dark/light visual designs crafted for maximum conversion.',
      deliverables: ['Figma Prototype', 'Design System'],
      icon: Palette
    },
    {
      num: '03',
      title: 'Agile Build & Automated QA',
      duration: 'Week 2 – 4',
      desc: 'Clean full-stack & mobile coding, database security, weekly live previews, and automated testing.',
      deliverables: ['Weekly Demo Links', 'QA Test Suite'],
      icon: Code2
    },
    {
      num: '04',
      title: 'Cloud Launch & 24/7 Support',
      duration: 'Go-Live & Beyond',
      desc: 'Zero-downtime deployment, SEO setup, team walkthrough, and continuous technical support.',
      deliverables: ['Production Launch', '24/7 Care'],
      icon: Rocket
    }
  ],
  si: [
    {
      num: '01',
      title: 'නොමිලේ සාකච්ඡාව සහ සැලසුම්කරණය',
      duration: 'දින 1 – 2',
      desc: 'ඔබේ ව්‍යාපාරික අරමුණු සහ අවශ්‍ය පහසුකම් හඳුනාගෙන වඩාත් ගැළපෙන තාක්ෂණික සැලැස්ම සකස් කිරීම.',
      deliverables: ['Project සැලැස්ම', 'තාක්ෂණික උපදෙස්'],
      icon: MessageSquareText
    },
    {
      num: '02',
      title: 'Modern UI/UX නිර්මාණය',
      duration: 'පළමු සතිය',
      desc: 'පාරිභෝගිකයින් ආකර්ෂණය වන පරිදි Mobile සහ Desktop සඳහා අලංකාර අතුරුමුහුණත් සැලසුම් කිරීම.',
      deliverables: ['Figma Prototype', 'නවීන UI Design'],
      icon: Palette
    },
    {
      num: '03',
      title: 'Development සහ QA පරීක්ෂාව',
      duration: 'සති 2 – 4',
      desc: 'පිරිසිදු කේතකරණය, ආරක්ෂිත Database සම්බන්ධතාව සහ සෑම කොටසක්ම දෝෂ රහිතව පරීක්ෂා කිරීම.',
      deliverables: ['සතිපතා Live Preview', 'QA වාර්තාව'],
      icon: Code2
    },
    {
      num: '04',
      title: 'Launch කිරීම සහ 24/7 සහාය',
      duration: 'දියත් කිරීම',
      desc: 'වේගවත් Cloud Server වෙත දියත් කිරීම, SEO සැකසුම් සහ අඛණ්ඩ තාක්ෂණික සහාය ලබාදීම.',
      deliverables: ['Live Launch', '24/7 සහාය'],
      icon: Rocket
    }
  ]
} as const;

export function ProcessTimeline({ lang }: ProcessTimelineProps) {
  const [activeStep, setActiveStep] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const steps = stepsContent[lang];
  const copy = uiCopy[lang].process;

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveStep((prev) => (prev + 1) % 4);
    }, 3400);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const progressWidth = ((activeStep + 1) / 4) * 100;

  return (
    <section
      id="process"
      className="py-24 relative z-10 bg-navy-900/35 border-y border-gray-800/70 overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <Reveal className="text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">
            {copy.eyebrow}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4 text-white">
            {copy.titlePre}{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-green-400">
              {copy.titleHighlight}
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-green-400 mx-auto rounded-full" />
          <p className="text-gray-400 mt-5 max-w-2xl mx-auto">
            {copy.subtitle}
          </p>
        </Reveal>

        {/* Desktop Glowing Connector Rail */}
        <div className="hidden lg:block relative max-w-5xl mx-auto mb-10 px-12">
          <div className="h-1 w-full bg-gray-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-cyan-400 to-green-400 rounded-full shadow-[0_0_15px_rgba(34,211,238,0.75)] transition-all duration-500 ease-out"
              style={{ width: `${progressWidth}%` }}
            />
          </div>
          <div className="grid grid-cols-4 -mt-3.5">
            {steps.map((step, idx) => {
              const reached = idx <= activeStep;
              return (
                <div key={step.num} className="flex justify-center">
                  <button
                    type="button"
                    onClick={() => setActiveStep(idx)}
                    aria-label={`Step ${step.num}`}
                    className={`w-6 h-6 rounded-full border-2 transition-all duration-300 cursor-pointer flex items-center justify-center ${
                      reached
                        ? 'bg-navy-900 border-cyan-400 shadow-[0_0_14px_rgba(34,211,238,0.7)] scale-110'
                        : 'bg-navy-900 border-gray-700'
                    }`}
                  >
                    <span
                      className={`w-2 h-2 rounded-full ${
                        reached ? 'bg-green-400' : 'bg-gray-600'
                      }`}
                    />
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* 4 Interactive Step Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-7">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            const isActive = activeStep === idx;

            return (
              <Reveal key={step.num} delay={idx * 90} className="h-full">
                <div
                  onClick={() => setActiveStep(idx)}
                  onMouseEnter={() => setActiveStep(idx)}
                  className="h-full cursor-pointer"
                >
                  <SpotlightCard
                    glowColor={idx % 2 === 0 ? 'cyan' : 'green'}
                    className={`h-full glass-panel p-6 rounded-2xl transition-all duration-300 ${
                      isActive
                        ? 'border-cyan-400/70 -translate-y-2 shadow-[0_14px_38px_rgba(34,211,238,0.16)]'
                        : 'border-gray-700/80 hover:border-cyan-500/40'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-5">
                      <div
                        className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors ${
                          isActive
                            ? 'bg-gradient-to-tr from-cyan-400 to-green-400 text-navy-900 shadow-[0_0_18px_rgba(34,211,238,0.4)]'
                            : 'bg-navy-900/90 text-cyan-400 border border-gray-700'
                        }`}
                      >
                        <Icon className="w-6 h-6" />
                      </div>
                      <div className="text-right">
                        <span className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-green-400">
                          {step.num}
                        </span>
                        <div className="text-[11px] font-semibold text-gray-400">
                          {step.duration}
                        </div>
                      </div>
                    </div>

                    <h3 className="text-lg font-bold text-white mb-2.5">
                      {step.title}
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed mb-5 flex-grow">
                      {step.desc}
                    </p>

                    <div className="pt-3.5 border-t border-gray-800/80 space-y-1.5">
                      {step.deliverables.map((item) => (
                        <div
                          key={item}
                          className="flex items-center gap-2 text-xs text-gray-300 font-medium"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-green-400 shrink-0" />
                          {item}
                        </div>
                      ))}
                    </div>
                  </SpotlightCard>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
