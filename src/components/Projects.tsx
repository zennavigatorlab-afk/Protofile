import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  PORTFOLIO_CONFIG,
  type ProjectCategory,
  type ProjectItem,
} from '../config/portfolio';
import { ProjectModal } from './ProjectModal';
import { ResilientImage } from './ResilientImage';
import { Reveal } from './Reveal';

const FILTER_OPTIONS: Array<'All' | ProjectCategory> = [
  'All',
  'AI & Research',
  'Platform',
  'Experiments',
  'Initiative',
];

export function Projects() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProjectCategory>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const filteredProjects =
    selectedCategory === 'All'
      ? PORTFOLIO_CONFIG.projects
      : PORTFOLIO_CONFIG.projects.filter((item) => item.category === selectedCategory);

  return (
    <section id="projects" className="border-b border-[#222226] bg-[#070708]">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <Reveal className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-medium text-[#787882]">Projects</p>
            <h2 className="mt-4 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-[1.15] tracking-[-0.025em] text-[#F4F4F5] [text-wrap:balance]">
              Selected work &amp; active initiatives.
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
              Each project reflects its current stage—research, in development, or experimental—with live links added only once launched.
            </p>
          </div>

          {/* Interactive filter control */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1 rounded-lg border border-[#222226] bg-[#0F0F11] p-1"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = selectedCategory === option;
              return (
                <button
                  key={option}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(option)}
                  className={`min-h-9 rounded-md px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    isActive
                      ? 'bg-[#F4F4F5] text-[#070708]'
                      : 'text-[#A1A1AA] hover:text-[#F4F4F5]'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Project cards grid */}
        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2">
          {filteredProjects.map((project, idx) => (
            <Reveal key={project.id} delayMs={idx * 75}>
              <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#222226] bg-[#0F0F11] transition-[transform,border-color,background-color] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-[#3E3E46] hover:bg-[#121215]">
                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  aria-label={`Inspect ${project.name} details`}
                  className="block w-full overflow-hidden border-b border-[#222226] bg-[#0A0A0C] text-left"
                >
                  <ResilientImage
                    src={project.image}
                    alt={project.imageAlt}
                    fallbackTitle={project.name}
                    className="aspect-[4/3] w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                  />
                </button>

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  {/* Quiet unboxed metadata line */}
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#787882]">
                    <span className="font-mono tabular-nums">{project.index}.</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#A1A1AA]">{project.status}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.timeline}</span>
                  </div>

                  <h3 className="mt-3 font-display text-2xl font-semibold tracking-[-0.02em] text-[#F4F4F5]">
                    {project.name}
                  </h3>

                  <p className="mt-1 text-sm font-medium text-[#D4D4D8]">
                    {project.tagline}
                  </p>

                  <p className="mt-3 flex-1 text-sm leading-relaxed text-[#A1A1AA]">
                    {project.description}
                  </p>

                  {/* Unboxed technology list */}
                  <p className="mt-6 text-xs text-[#787882]">
                    {project.technologies.join(' · ')}
                  </p>

                  {/* Action row */}
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#222226] pt-5">
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="inline-flex min-h-9 items-center gap-1.5 text-sm font-medium text-[#F4F4F5] underline decoration-[#3F3F46] underline-offset-4 transition-colors duration-150 hover:decoration-[#F4F4F5]"
                    >
                      <span>View details</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                    </button>

                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-9 items-center gap-1.5 text-sm font-medium text-[#A1A1AA] transition-colors duration-150 hover:text-[#F4F4F5]"
                      >
                        <span>Live site</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="text-xs text-[#787882]">
                        No public link yet
                      </span>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}
