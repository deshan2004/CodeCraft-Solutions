import { useState } from 'react';
import {
  Check,
  Sparkles,
  Calendar,
  Layers,
  Send,
  ArrowDownRight
} from 'lucide-react';
import { Reveal } from './MotionPrimitives';
import {
  WHATSAPP_NUMBER,
  uiCopy,
  type Language
} from '../data/siteContent';

interface ProjectEstimatorProps {
  lang: Language;
  onPrefillContact: (service: string, summary: string) => void;
}

const platforms = [
  { id: 'landing', label: 'Business Website / Landing', service: 'Web Development', weight: 1 },
  { id: 'webapp', label: 'Full-Stack Web Application', service: 'Web Development', weight: 2 },
  { id: 'mobile', label: 'Mobile App (iOS & Android)', service: 'Mobile App', weight: 3 },
  { id: 'both', label: 'Web + Mobile Ecosystem', service: 'Mobile App', weight: 4 },
  { id: 'ai', label: 'AI / Enterprise Custom System', service: 'Custom Software', weight: 4 }
] as const;

const featureOptions = [
  'Custom UI/UX Design',
  'Admin Dashboard',
  'User Login & Roles',
  'Cloud Database (PostgreSQL / Firebase)',
  'Online Payments (PayHere / Stripe)',
  'AI / Chatbot / OCR Integration',
  'Multi-Language (EN / සිං / தமிழ்)',
  'SEO & Speed Optimization'
] as const;

const timelines = [
  { id: 'fast', label: 'Fast-Track (1 – 2 Weeks)' },
  { id: 'standard', label: 'Standard (3 – 6 Weeks)' },
  { id: 'flexible', label: 'Flexible / Phased Rollout' }
] as const;

export function ProjectEstimator({
  lang,
  onPrefillContact
}: ProjectEstimatorProps) {
  const [selectedPlatform, setSelectedPlatform] = useState<string>('webapp');
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([
    'Custom UI/UX Design',
    'Admin Dashboard',
    'Cloud Database (PostgreSQL / Firebase)'
  ]);
  const [selectedTimeline, setSelectedTimeline] = useState<string>('standard');

  const copy = uiCopy[lang].estimator;

  const toggleFeature = (feat: string) => {
    setSelectedFeatures((prev) =>
      prev.includes(feat) ? prev.filter((f) => f !== feat) : [...prev, feat]
    );
  };

  const currentPlatform =
    platforms.find((p) => p.id === selectedPlatform) ?? platforms[1];
  const currentTimeline =
    timelines.find((t) => t.id === selectedTimeline) ?? timelines[1];

  const complexityScore = currentPlatform.weight + selectedFeatures.length * 0.6;
  const recommendedTier =
    complexityScore <= 2.4
      ? 'Starter'
      : complexityScore <= 4.8
        ? 'Professional'
        : 'Enterprise';

  const summaryText = [
    `Hi CodeCraft Solutions! Here is my custom project scope:`,
    `• Platform: ${currentPlatform.label}`,
    `• Key Features: ${
      selectedFeatures.length > 0 ? selectedFeatures.join(', ') : 'Core essentials'
    }`,
    `• Target Timeline: ${currentTimeline.label}`,
    `• Matched Tier: ${recommendedTier} Package`,
    `Could we discuss a custom quote?`
  ].join('\n');

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    summaryText
  )}`;

  return (
    <section id="estimator" className="py-16 sm:py-24 relative z-10 bg-navy-800/25">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center mb-10 sm:mb-14">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-cyan-400">
            <Sparkles className="w-3.5 h-3.5" />
            {copy.eyebrow}
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mt-2 mb-4 text-white">
            {copy.titlePre}{' '}
            <span className="text-cyan-400">{copy.titleHighlight}</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-green-400 mx-auto rounded-full" />
          <p className="text-gray-400 text-sm sm:text-base mt-4 sm:mt-5 max-w-2xl mx-auto">
            {copy.subtitle}
          </p>
        </Reveal>

        <Reveal delay={100}>
          <div className="grid lg:grid-cols-12 gap-6 sm:gap-8 glass-panel rounded-2xl sm:rounded-3xl p-4 sm:p-9 border border-cyan-500/30 shadow-[0_20px_60px_rgba(0,0,0,0.45)]">
            {/* Left Configurator Controls */}
            <div className="lg:col-span-7 space-y-7">
              {/* Step 1: Platform */}
              <div>
                <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 mb-3">
                  <Layers className="w-4 h-4" />
                  1. What are we building?
                </label>
                <div className="grid sm:grid-cols-2 gap-2.5">
                  {platforms.map((plat) => {
                    const active = selectedPlatform === plat.id;
                    return (
                      <button
                        key={plat.id}
                        type="button"
                        onClick={() => setSelectedPlatform(plat.id)}
                        className={`px-4 py-3 rounded-xl text-left text-xs sm:text-sm font-semibold border transition-all cursor-pointer flex items-center justify-between ${
                          active
                            ? 'bg-cyan-500/15 border-cyan-400 text-white shadow-[0_0_16px_rgba(34,211,238,0.2)]'
                            : 'bg-navy-900/70 border-gray-700/80 text-gray-300 hover:border-cyan-500/40'
                        }`}
                      >
                        <span>{plat.label}</span>
                        {active && (
                          <Check className="w-4 h-4 text-cyan-400 shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Features */}
              <div>
                <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-green-400 mb-3">
                  <Sparkles className="w-4 h-4" />
                  2. Select key features ({selectedFeatures.length} selected)
                </label>
                <div className="flex flex-wrap gap-2">
                  {featureOptions.map((feat) => {
                    const active = selectedFeatures.includes(feat);
                    return (
                      <button
                        key={feat}
                        type="button"
                        onClick={() => toggleFeature(feat)}
                        className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer inline-flex items-center gap-1.5 ${
                          active
                            ? 'bg-green-500/15 border-green-400 text-green-300 shadow-[0_0_12px_rgba(74,222,128,0.2)]'
                            : 'bg-navy-900/70 border-gray-700/80 text-gray-400 hover:text-gray-200 hover:border-gray-600'
                        }`}
                      >
                        {active && <Check className="w-3.5 h-3.5" />}
                        {feat}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 3: Timeline */}
              <div>
                <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 mb-3">
                  <Calendar className="w-4 h-4" />
                  3. Preferred launch timeline
                </label>
                <div className="grid sm:grid-cols-3 gap-2.5">
                  {timelines.map((tl) => {
                    const active = selectedTimeline === tl.id;
                    return (
                      <button
                        key={tl.id}
                        type="button"
                        onClick={() => setSelectedTimeline(tl.id)}
                        className={`px-3.5 py-2.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer text-center ${
                          active
                            ? 'bg-cyan-500/15 border-cyan-400 text-cyan-300'
                            : 'bg-navy-900/70 border-gray-700/80 text-gray-400 hover:border-gray-600'
                        }`}
                      >
                        {tl.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Live Blueprint Summary Card */}
            <div className="lg:col-span-5 flex">
              <div className="w-full rounded-2xl bg-navy-900/90 border border-gray-800 p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between pb-4 mb-5 border-b border-gray-800">
                    <span className="text-xs font-bold uppercase tracking-wider text-gray-400">
                      Your Project Blueprint
                    </span>
                    <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-gradient-to-r from-cyan-400 to-green-400 text-navy-900">
                      {recommendedTier} Fit
                    </span>
                  </div>

                  <div className="space-y-4 text-sm">
                    <div>
                      <span className="text-xs text-gray-500 block mb-0.5">
                        Selected Solution
                      </span>
                      <span className="font-bold text-white">
                        {currentPlatform.label}
                      </span>
                    </div>

                    <div>
                      <span className="text-xs text-gray-500 block mb-1.5">
                        Included Capabilities
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedFeatures.length > 0 ? (
                          selectedFeatures.map((f) => (
                            <span
                              key={f}
                              className="text-[11px] px-2.5 py-0.5 rounded-md bg-navy-800 border border-cyan-500/25 text-cyan-200"
                            >
                              {f}
                            </span>
                          ))
                        ) : (
                          <span className="text-xs text-gray-400">
                            Core standard setup
                          </span>
                        )}
                      </div>
                    </div>

                    <div>
                      <span className="text-xs text-gray-500 block mb-0.5">
                        Target Delivery
                      </span>
                      <span className="font-semibold text-green-400">
                        {currentTimeline.label}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-7 pt-5 border-t border-gray-800 space-y-3">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shimmer-btn w-full py-3.5 px-5 rounded-xl font-bold text-sm text-navy-900 bg-gradient-to-r from-green-400 to-cyan-400 hover:opacity-95 transition-all shadow-[0_0_22px_rgba(74,222,128,0.4)] inline-flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    Send Scope on WhatsApp
                  </a>

                  <a
                    href="#contact"
                    onClick={() =>
                      onPrefillContact(currentPlatform.service, summaryText)
                    }
                    className="w-full py-2.5 px-4 rounded-xl font-semibold text-xs text-gray-300 border border-gray-700 hover:border-cyan-400 hover:text-cyan-300 transition-all inline-flex items-center justify-center gap-1.5"
                  >
                    Or Attach to Email Form Below
                    <ArrowDownRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
