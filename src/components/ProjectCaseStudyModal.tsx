import { useEffect } from 'react';
import {
  X,
  ExternalLink,
  CheckCircle2,
  Sparkles,
  Target,
  Cpu
} from 'lucide-react';
import { WHATSAPP_NUMBER, type ProjectItem } from '../data/siteContent';

interface ProjectCaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectCaseStudyModal({
  project,
  onClose
}: ProjectCaseStudyModalProps) {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const whatsappInquiry = encodeURIComponent(
    `Hi CodeCraft Solutions! I saw your "${project.name}" case study and would love to discuss building a similar solution.`
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6 bg-navy-900/85 backdrop-blur-md"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl max-h-[92dvh] sm:max-h-[90vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl glass-panel border border-cyan-500/40 bg-navy-900/98 shadow-[0_25px_80px_rgba(0,0,0,0.85)] pb-[env(safe-area-inset-bottom)]"
      >
        {/* Hero Banner */}
        <div className="relative h-44 sm:h-64 w-full overflow-hidden bg-gray-800">
          <img
            src={project.image}
            alt={project.name}
            decoding="async"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/55 to-navy-900/20" />

          {/* Close Button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-navy-900/85 backdrop-blur-md border border-gray-700 text-gray-300 hover:text-white hover:border-cyan-400 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Badges */}
          <div className="absolute top-4 left-4 flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-navy-900/85 backdrop-blur-md text-cyan-300 border border-cyan-500/35">
              {project.category}
            </span>
            {project.isNew && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-extrabold uppercase bg-gradient-to-r from-cyan-400 to-green-400 text-navy-900">
                <Sparkles className="w-3 h-3" />
                New Release
              </span>
            )}
          </div>

          <div className="absolute bottom-3.5 left-4 right-4 sm:bottom-4 sm:left-6 sm:right-6">
            <h3
              id="case-study-title"
              className="text-xl sm:text-3xl font-extrabold text-white leading-tight"
            >
              {project.name}
            </h3>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-8 space-y-5 sm:space-y-6">
          <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
            {project.description}
          </p>

          {/* Challenge & Solution Grid */}
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-navy-800/70 border border-gray-800">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 mb-2">
                <Target className="w-4 h-4" />
                The Challenge
              </div>
              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                {project.challenge}
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-navy-800/70 border border-gray-800">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-green-400 mb-2">
                <Cpu className="w-4 h-4" />
                Our Solution
              </div>
              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                {project.solution}
              </p>
            </div>
          </div>

          {/* Key Highlights */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3">
              Key Engineering Highlights
            </h4>
            <ul className="space-y-2.5">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-gray-200"
                >
                  <CheckCircle2 className="w-4 h-4 text-green-400 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tech Stack */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2.5">
              Technologies Used
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-lg text-xs font-semibold bg-navy-800 text-cyan-200 border border-cyan-500/25"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="pt-4 border-t border-gray-800 flex flex-col sm:flex-row flex-wrap gap-3">
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="shimmer-btn flex-1 py-3 px-5 rounded-xl font-bold text-sm text-navy-900 bg-gradient-to-r from-cyan-400 to-emerald-400 hover:opacity-95 transition-all inline-flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(34,211,238,0.35)]"
            >
              {project.isLive ? 'Launch Live Demo' : 'Explore GitHub Repo'}
              <ExternalLink className="w-4 h-4" />
            </a>

            {project.repoLink && (
              <a
                href={project.repoLink}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 px-5 rounded-xl font-bold text-sm text-gray-200 bg-navy-800 border border-gray-700 hover:border-cyan-400 hover:text-white transition-all inline-flex items-center justify-center gap-2"
              >
                Source Code
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}

            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappInquiry}`}
              target="_blank"
              rel="noopener noreferrer"
              className="py-3 px-5 rounded-xl font-bold text-sm text-green-400 border border-green-400/70 hover:bg-green-500 hover:border-green-500 hover:text-navy-900 transition-all inline-flex items-center justify-center gap-2"
            >
              Build Similar on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
