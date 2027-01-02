import { useEffect } from 'react';
import { ArrowUpRight, Download, ExternalLink, X } from 'lucide-react';
import type { ProjectItem } from '../config/portfolio';
import { ProjectIcon } from './ProjectIcon';
import { ResilientImage } from './ResilientImage';
import { GitHubIcon } from './SocialIcons';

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

  const hasAnyExternalLink = Boolean(
    project.liveUrl || project.webAppUrl || project.apkUrl || project.githubUrl
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="animate-modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-black/84 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="animate-modal-panel relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#282830] bg-[#0B0B0E] text-[#F4F4F5]"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Header bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-[#202025] bg-[#0B0B0E]/95 px-6 py-4 backdrop-blur-sm">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#A1A1AA]">
            <span className="font-mono tabular-nums text-[#767680]">
              {project.index}.
            </span>
            <span aria-hidden="true" className="text-[#3F3F46]">
              ·
            </span>
            <span>{project.categoryLabel}</span>
            <span aria-hidden="true" className="text-[#3F3F46]">
              ·
            </span>
            <span className="text-[#F4F4F5]">{project.status}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[#282830] text-[#A1A1AA] transition-colors duration-150 hover:border-[#3A3A44] hover:bg-[#141418] hover:text-[#F4F4F5]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Optional verified image */}
        {project.image && (
          <div className="border-b border-[#202025] bg-[#0D0D10]">
            <ResilientImage
              src={project.image}
              alt={project.imageAlt ?? `${project.name} visual`}
              fallbackTitle={project.name}
              priority
              className="aspect-[16/9] w-full object-cover"
            />
          </div>
        )}

        {/* Body */}
        <div className="p-6 sm:p-8">
          <div className="flex items-start gap-4">
            <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#202025] bg-[#0D0D10] text-[#F4F4F5]">
              <ProjectIcon icon={project.icon} className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <h3
                id="project-modal-title"
                className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#F4F4F5] sm:text-3xl"
              >
                {project.name}
              </h3>
              <p className="mt-1 text-sm text-[#A1A1AA]">{project.description}</p>
            </div>
          </div>

          {/* Case Study notes when available */}
          {project.caseStudy && (
            <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[#202025] pt-6 sm:grid-cols-3">
              <div>
                <p className="text-xs font-medium text-[#767680]">Problem / Intent</p>
                <p className="mt-2 text-sm leading-relaxed text-[#D4D4D8]">
                  {project.caseStudy.intent}
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-[#767680]">Approach</p>
                <p className="mt-2 text-sm leading-relaxed text-[#D4D4D8]">
                  {project.caseStudy.approach}
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-[#767680]">Current Stage</p>
                <p className="mt-2 text-sm leading-relaxed text-[#D4D4D8]">
                  {project.caseStudy.currentStage}
                </p>
              </div>
            </div>
          )}

          {/* Factual features / scope */}
          {project.features.length > 0 && (
            <div className="mt-8 border-t border-[#202025] pt-6">
              <p className="text-xs font-medium text-[#767680]">Focus &amp; Features</p>
              <ul className="mt-3 space-y-2 text-sm text-[#A1A1AA]">
                {project.features.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#52525B]"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Verified links row */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#202025] pt-6">
            {hasAnyExternalLink ? (
              <div className="flex flex-wrap items-center gap-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 rounded-md bg-[#F4F4F5] px-5 py-2.5 text-sm font-medium text-[#060607] transition-[background-color,transform] duration-150 hover:-translate-y-0.5 hover:bg-white"
                  >
                    <span>Open Project</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                )}

                {project.apkUrl && (
                  <a
                    href={project.apkUrl}
                    download
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 rounded-md bg-[#F4F4F5] px-5 py-2.5 text-sm font-medium text-[#060607] transition-[background-color,transform] duration-150 hover:-translate-y-0.5 hover:bg-white"
                  >
                    <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Download APK</span>
                  </a>
                )}

                {project.webAppUrl && (
                  <a
                    href={project.webAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 rounded-md border border-[#2C2C34] bg-[#0D0D10] px-5 py-2.5 text-sm font-medium text-[#F4F4F5] transition-[border-color,background-color,transform] duration-150 hover:-translate-y-0.5 hover:border-[#4A4A54] hover:bg-[#141418]"
                  >
                    <span>Open Web App</span>
                    <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                )}

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 rounded-md border border-[#2C2C34] bg-[#0D0D10] px-5 py-2.5 text-sm font-medium text-[#F4F4F5] transition-[border-color,background-color,transform] duration-150 hover:-translate-y-0.5 hover:border-[#4A4A54] hover:bg-[#141418]"
                  >
                    <GitHubIcon className="h-4 w-4 shrink-0" />
                    <span>GitHub</span>
                  </a>
                )}
              </div>
            ) : (
              <p className="max-w-sm text-xs leading-relaxed text-[#767680]">
                Public URLs, APK, or repository links can be added in{' '}
                <code className="font-mono text-[#A1A1AA]">
                  src/config/portfolio.ts
                </code>{' '}
                once verified.
              </p>
            )}

            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-11 items-center justify-center rounded-md border border-[#2C2C34] px-5 py-2.5 text-sm font-medium text-[#F4F4F5] transition-colors duration-150 hover:border-[#4A4A54] hover:bg-[#141418]"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
