import { useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import type { ProjectItem } from '../config/portfolio';
import { ResilientImage } from './ResilientImage';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="animate-modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="animate-modal-panel relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-xl border border-[#27272D] bg-[#0B0B0D] text-[#F4F4F5]"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Top bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#222226] bg-[#0B0B0D]/95 px-6 py-4 backdrop-blur-sm">
          <div className="flex items-center gap-2 text-xs text-[#A1A1AA]">
            <span className="font-mono tabular-nums text-[#787882]">{project.index}.</span>
            <span aria-hidden="true">·</span>
            <span>{project.status}</span>
            <span aria-hidden="true">·</span>
            <span>{project.timeline}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#27272D] text-[#A1A1AA] transition-colors duration-150 hover:border-[#3A3A42] hover:bg-[#151518] hover:text-[#F4F4F5]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Media preview */}
        <div className="border-b border-[#222226] bg-[#0F0F11]">
          <ResilientImage
            src={project.image}
            alt={project.imageAlt}
            fallbackTitle={project.name}
            priority
            className="aspect-[16/9] w-full object-cover"
          />
        </div>

        {/* Editorial details */}
        <div className="p-6 sm:p-8">
          <h3
            id="project-modal-title"
            className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#F4F4F5] sm:text-3xl"
          >
            {project.name}
          </h3>
          <p className="mt-2 text-base text-[#A1A1AA]">{project.tagline}</p>

          <div className="mt-6 space-y-4 text-[15px] leading-[1.7] text-[#A1A1AA]">
            {project.details.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-8 border-t border-[#222226] pt-6">
            <p className="text-xs font-medium text-[#787882]">Technologies &amp; Focus</p>
            <p className="mt-2 text-sm text-[#F4F4F5]">
              {project.technologies.join(' · ')}
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#222226] pt-6">
            {project.liveUrl || project.repoUrl ? (
              <div className="flex flex-wrap items-center gap-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 rounded-md bg-[#F4F4F5] px-5 py-2.5 text-sm font-medium text-[#070708] transition-colors duration-150 hover:bg-white"
                  >
                    <span>Visit Website</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 rounded-md border border-[#2C2C32] px-5 py-2.5 text-sm font-medium text-[#F4F4F5] transition-colors duration-150 hover:border-[#4A4A54] hover:bg-[#151518]"
                  >
                    <span>View Source</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
              </div>
            ) : (
              <p className="text-sm text-[#787882]">
                Live link not published yet. Editable in{' '}
                <code className="font-mono text-xs text-[#A1A1AA]">
                  src/config/portfolio.ts
                </code>
                .
              </p>
            )}

            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-11 items-center justify-center rounded-md border border-[#2C2C32] px-5 py-2.5 text-sm font-medium text-[#F4F4F5] transition-colors duration-150 hover:border-[#4A4A54] hover:bg-[#151518]"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
