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

  const hasLiveLink = Boolean(project.liveUrl || project.webAppUrl);
  const hasAnyExternalLink = Boolean(
    project.liveUrl || project.webAppUrl || project.apkUrl || project.githubUrl
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="animate-modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-black/82 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="animate-modal-panel relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#27272D] bg-[#0B0B0D] text-[#F4F4F5]"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Modal header */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-[#222226] bg-[#0B0B0D]/95 px-6 py-4 backdrop-blur-sm">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#A1A1AA]">
            <span className="font-mono tabular-nums text-[#787882]">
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
            aria-label="Close project details"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[#27272D] text-[#A1A1AA] transition-colors duration-150 hover:border-[#3A3A42] hover:bg-[#151518] hover:text-[#F4F4F5]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Optional verified image (never fake screenshots) */}
        {project.image && (
          <div className="border-b border-[#222226] bg-[#0F0F11]">
            <ResilientImage
              src={project.image}
              alt={project.imageAlt ?? `${project.name} visual`}
              fallbackTitle={project.name}
              priority
              className="aspect-[16/9] w-full object-cover"
            />
          </div>
        )}

        {/* Details body */}
        <div className="p-6 sm:p-8">
          <div className="flex items-start gap-4">
            <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#222226] bg-[#0F0F11] text-[#F4F4F5]">
              <ProjectIcon icon={project.icon} className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <h3
                id="project-modal-title"
                className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#F4F4F5] sm:text-3xl"
              >
                {project.name}
              </h3>
              <p className="mt-1 text-xs text-[#787882]">{project.group}</p>
            </div>
          </div>

          <p className="mt-6 text-[15px] leading-[1.7] text-[#D4D4D8] sm:text-base">
            {project.description}
          </p>

          {project.keyPoints.length > 0 && (
            <div className="mt-6 border-t border-[#222226] pt-6">
              <p className="text-xs font-medium text-[#787882]">Focus &amp; Scope</p>
              <ul className="mt-3 space-y-2 text-sm text-[#A1A1AA]">
                {project.keyPoints.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#52525B]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Action buttons */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#222226] pt-6">
            {hasAnyExternalLink ? (
              <div className="flex flex-wrap items-center gap-3">
                {project.apkUrl && (
                  <a
                    href={project.apkUrl}
                    download
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 rounded-md bg-[#F4F4F5] px-5 py-2.5 text-sm font-medium text-[#070708] transition-[background-color,transform] duration-150 hover:-translate-y-0.5 hover:bg-white"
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
                    className="inline-flex min-h-11 items-center gap-2 rounded-md border border-[#2C2C32] bg-[#0F0F11] px-5 py-2.5 text-sm font-medium text-[#F4F4F5] transition-[border-color,background-color,transform] duration-150 hover:-translate-y-0.5 hover:border-[#4A4A54] hover:bg-[#151518]"
                  >
                    <span>Open Web App</span>
                    <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                )}

                {!project.webAppUrl && project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 rounded-md bg-[#F4F4F5] px-5 py-2.5 text-sm font-medium text-[#070708] transition-[background-color,transform] duration-150 hover:-translate-y-0.5 hover:bg-white"
                  >
                    <span>Open Project</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                )}

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 rounded-md border border-[#2C2C32] bg-[#0F0F11] px-5 py-2.5 text-sm font-medium text-[#F4F4F5] transition-[border-color,background-color,transform] duration-150 hover:-translate-y-0.5 hover:border-[#4A4A54] hover:bg-[#151518]"
                  >
                    <GitHubIcon className="h-4 w-4 shrink-0" />
                    <span>View Source Code</span>
                  </a>
                )}
              </div>
            ) : (
              <p className="max-w-sm text-xs leading-relaxed text-[#787882]">
                {hasLiveLink ? '' : 'No public URL or APK is published yet. Add verified links directly in '}
                <code className="font-mono text-[#A1A1AA]">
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
