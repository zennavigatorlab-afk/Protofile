import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Download,
  ExternalLink,
  Search,
  X,
} from 'lucide-react';
import {
  PORTFOLIO_CONFIG,
  type ExplorationItem,
  type ProjectFilterCategory,
  type ProjectItem,
} from '../config/portfolio';
import { ProjectIcon } from './ProjectIcon';
import { ProjectModal } from './ProjectModal';
import { ResilientImage } from './ResilientImage';
import { Reveal } from './Reveal';
import { GitHubIcon } from './SocialIcons';

type FilterValue = 'All' | ProjectFilterCategory;

const FILTER_OPTIONS: FilterValue[] = [
  'All',
  'AI',
  'Software',
  'Hardware',
  'Concepts',
];

function ProjectActionRow({
  project,
  onOpenCaseStudy,
}: {
  project: ProjectItem;
  onOpenCaseStudy: (project: ProjectItem) => void;
}) {
  const hasRealLinks = Boolean(
    project.liveUrl || project.apkUrl || project.webAppUrl || project.githubUrl
  );

  return (
    <div className="mt-6 flex flex-wrap items-center gap-3">
      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-md bg-[#F4F4F5] px-4 py-2 text-xs font-medium text-[#060607] whitespace-nowrap transition-[background-color,transform] duration-150 hover:-translate-y-0.5 hover:bg-white active:translate-y-0"
        >
          <span>Open Project</span>
          <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        </a>
      )}

      {project.apkUrl && (
        <a
          href={project.apkUrl}
          download
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-md bg-[#F4F4F5] px-4 py-2 text-xs font-medium text-[#060607] whitespace-nowrap transition-[background-color,transform] duration-150 hover:-translate-y-0.5 hover:bg-white active:translate-y-0"
        >
          <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>Download APK</span>
        </a>
      )}

      {project.webAppUrl && (
        <a
          href={project.webAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-md border border-[#2C2C34] bg-[#0D0D10] px-4 py-2 text-xs font-medium text-[#F4F4F5] whitespace-nowrap transition-[border-color,background-color,transform] duration-150 hover:-translate-y-0.5 hover:border-[#4A4A54] hover:bg-[#141418] active:translate-y-0"
        >
          <span>Open Web App</span>
          <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        </a>
      )}

      {project.githubUrl && (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-md border border-[#2C2C34] bg-[#0D0D10] px-4 py-2 text-xs font-medium text-[#F4F4F5] whitespace-nowrap transition-[border-color,background-color,transform] duration-150 hover:-translate-y-0.5 hover:border-[#4A4A54] hover:bg-[#141418] active:translate-y-0"
        >
          <GitHubIcon className="h-3.5 w-3.5 shrink-0" />
          <span>GitHub</span>
        </a>
      )}

      {project.caseStudy && (
        <button
          type="button"
          onClick={() => onOpenCaseStudy(project)}
          className={`inline-flex min-h-10 items-center justify-center gap-1.5 rounded-md px-4 py-2 text-xs font-medium whitespace-nowrap transition-[border-color,background-color,color,transform] duration-150 hover:-translate-y-0.5 active:translate-y-0 ${
            hasRealLinks
              ? 'border border-[#2C2C34] bg-transparent text-[#F4F4F5] hover:border-[#4A4A54] hover:bg-[#121216]'
              : 'border border-[#2C2C34] bg-[#0D0D10] text-[#F4F4F5] hover:border-[#4A4A54] hover:bg-[#141418]'
          }`}
        >
          <span>Case Study</span>
          <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#A1A1AA]" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}

function ExplorationCard({ item }: { item: ExplorationItem }) {
  const hasLinks = Boolean(item.liveUrl || item.githubUrl);

  return (
    <article className="group flex h-full flex-col justify-between border-t border-[#202025] py-6 transition-colors duration-150 hover:border-[#3A3A44]">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#202025] bg-[#0D0D10] text-[#A1A1AA] transition-colors duration-150 group-hover:border-[#34343C] group-hover:text-[#F4F4F5]">
              <ProjectIcon icon={item.icon} className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <p className="font-mono text-[11px] tabular-nums text-[#767680]">
                {item.index}.
              </p>
              <h4 className="truncate font-display text-base font-semibold tracking-[-0.015em] text-[#F4F4F5]">
                {item.name}
              </h4>
            </div>
          </div>

          <span className="shrink-0 text-[11px] font-medium text-[#767680]">
            {item.status}
          </span>
        </div>

        <p className="mt-3 text-xs text-[#767680]">{item.categoryLabel}</p>
        <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
          {item.description}
        </p>
      </div>

      {hasLinks && (
        <div className="mt-4 flex flex-wrap items-center gap-4 text-xs">
          {item.liveUrl && (
            <a
              href={item.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-[#F4F4F5] underline decoration-[#3F3F46] underline-offset-4 transition-colors duration-150 hover:decoration-[#F4F4F5]"
            >
              <span>Open Project</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
          {item.githubUrl && (
            <a
              href={item.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-[#A1A1AA] transition-colors duration-150 hover:text-[#F4F4F5]"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </a>
          )}
        </div>
      )}
    </article>
  );
}

export function Projects() {
  const projects: readonly ProjectItem[] = PORTFOLIO_CONFIG.projects;
  const explorations: readonly ExplorationItem[] = PORTFOLIO_CONFIG.explorations;
  const [selectedFilter, setSelectedFilter] = useState<FilterValue>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [showAllExplorations, setShowAllExplorations] = useState(false);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesFilter =
        selectedFilter === 'All' ||
        (project.discipline as readonly ProjectFilterCategory[]).includes(
          selectedFilter
        );

      if (!matchesFilter) return false;
      if (!normalizedQuery) return true;

      const haystack = [
        project.name,
        project.description,
        project.categoryLabel,
        project.status,
        ...project.features,
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(normalizedQuery);
    });
  }, [projects, selectedFilter, normalizedQuery]);

  const filteredExplorations = useMemo(() => {
    return explorations.filter((item) => {
      const matchesFilter =
        selectedFilter === 'All' || item.discipline === selectedFilter;

      if (!matchesFilter) return false;
      if (!normalizedQuery) return true;

      const haystack = [
        item.name,
        item.description,
        item.categoryLabel,
        item.status,
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(normalizedQuery);
    });
  }, [explorations, selectedFilter, normalizedQuery]);

  const flagshipShowcases = filteredProjects.filter((project) =>
    ['01', '02', '03', '04'].includes(project.index)
  );
  const secondaryShowcases = filteredProjects.filter(
    (project) => !['01', '02', '03', '04'].includes(project.index)
  );

  const isFiltered = selectedFilter !== 'All' || normalizedQuery.length > 0;
  const visibleExplorations =
    showAllExplorations || isFiltered
      ? filteredExplorations
      : filteredExplorations.slice(0, 9);

  const handleResetFilters = () => {
    setSelectedFilter('All');
    setSearchQuery('');
  };

  return (
    <section id="projects" className="border-b border-[#202025] bg-[#060607]">
      <div className="chapter-space mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Header */}
        <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-medium text-[#767680]">Projects</p>
            <h2 className="mt-4 font-display text-[clamp(2rem,3.8vw,3.25rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-[#F4F4F5] [text-wrap:balance]">
              Selected work across software, AI &amp; hardware.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#A1A1AA]">
            {projects.length} featured project showcases followed by{' '}
            {explorations.length} early-stage concepts in Explorations. Only
            verified links and honest current statuses are shown.
          </p>
        </Reveal>

        {/* Controls: Filter tabs + Search */}
        <Reveal
          delayMs={60}
          className="mt-12 flex flex-col gap-4 border-y border-[#202025] py-4 md:flex-row md:items-center md:justify-between"
        >
          <div
            role="group"
            aria-label="Filter projects by discipline"
            className="flex flex-wrap items-center gap-1.5"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = selectedFilter === option;
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => setSelectedFilter(option)}
                  aria-pressed={isActive}
                  className={`min-h-9 rounded-md px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors duration-150 ${
                    isActive
                      ? 'bg-[#F4F4F5] text-[#060607]'
                      : 'text-[#A1A1AA] hover:bg-[#121216] hover:text-[#F4F4F5]'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:max-w-xs">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#767680]"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search projects & concepts…"
              aria-label="Search projects and explorations"
              className="min-h-10 w-full rounded-md border border-[#24242A] bg-[#0D0D10] pr-9 pl-9 text-sm text-[#F4F4F5] placeholder:text-[#767680] transition-colors duration-150 focus:border-[#4A4A54] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute top-1/2 right-2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded text-[#A1A1AA] hover:text-[#F4F4F5]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </Reveal>

        {/* Empty state when both groups return zero */}
        {filteredProjects.length === 0 && filteredExplorations.length === 0 ? (
          <div className="mt-12 rounded-xl border border-[#202025] bg-[#0D0D10] px-6 py-16 text-center">
            <p className="font-display text-lg font-medium text-[#F4F4F5]">
              No matching projects or concepts.
            </p>
            <p className="mt-2 text-sm text-[#A1A1AA]">
              Try clearing your search or switching back to all disciplines.
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="mt-6 inline-flex min-h-10 items-center justify-center rounded-md bg-[#F4F4F5] px-5 py-2 text-xs font-medium text-[#060607] transition-colors duration-150 hover:bg-white"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <>
            {/* Flagship visual spreads (01–04) */}
            {flagshipShowcases.length > 0 && (
              <div className="mt-14 space-y-16 sm:space-y-24">
                {flagshipShowcases.map((project, idx) => {
                  const reverseOrder = idx % 2 === 1;
                  return (
                    <Reveal key={project.id}>
                      <article className="grid grid-cols-1 items-center gap-8 border-b border-[#202025] pb-16 sm:pb-24 lg:grid-cols-12 lg:gap-12">
                        {/* Visual Frame */}
                        <div
                          className={`lg:col-span-7 ${
                            reverseOrder ? 'lg:order-2' : 'lg:order-1'
                          }`}
                        >
                          <div className="group overflow-hidden rounded-2xl border border-[#202025] bg-[#0D0D10]">
                            {project.image ? (
                              <ResilientImage
                                src={project.image}
                                alt={project.imageAlt ?? `${project.name} visual`}
                                fallbackTitle={project.name}
                                className="aspect-[16/10] w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]"
                              />
                            ) : (
                              <div className="flex aspect-[16/10] items-center justify-center bg-[#0D0D10]">
                                <ProjectIcon
                                  icon={project.icon}
                                  className="h-10 w-10 text-[#52525B]"
                                />
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Editorial Copy */}
                        <div
                          className={`lg:col-span-5 ${
                            reverseOrder ? 'lg:order-1' : 'lg:order-2'
                          }`}
                        >
                          <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#A1A1AA]">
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
                          </p>

                          <div className="mt-4 flex items-center gap-3">
                            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#202025] bg-[#0D0D10] text-[#F4F4F5]">
                              <ProjectIcon icon={project.icon} className="h-4 w-4" />
                            </span>
                            <h3 className="font-display text-2xl font-semibold tracking-[-0.025em] text-[#F4F4F5] sm:text-3xl">
                              {project.name}
                            </h3>
                          </div>

                          <p className="mt-4 text-base leading-[1.68] text-[#D4D4D8]">
                            {project.description}
                          </p>

                          {project.features.length > 0 && (
                            <ul className="mt-5 space-y-2 text-sm text-[#A1A1AA]">
                              {project.features.map((feature) => (
                                <li
                                  key={feature}
                                  className="flex items-start gap-2.5"
                                >
                                  <span
                                    aria-hidden="true"
                                    className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#52525B]"
                                  />
                                  <span>{feature}</span>
                                </li>
                              ))}
                            </ul>
                          )}

                          <ProjectActionRow
                            project={project}
                            onOpenCaseStudy={setActiveProject}
                          />
                        </div>
                      </article>
                    </Reveal>
                  );
                })}
              </div>
            )}

            {/* Secondary core showcases (05–12) */}
            {secondaryShowcases.length > 0 && (
              <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2">
                {secondaryShowcases.map((project, idx) => (
                  <Reveal key={project.id} delayMs={(idx % 2) * 60}>
                    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#202025] bg-[#0D0D10] transition-[border-color,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-[#34343C]">
                      {/* Verified photo when available; otherwise quiet architectural plate */}
                      {project.image ? (
                        <div className="overflow-hidden border-b border-[#202025]">
                          <ResilientImage
                            src={project.image}
                            alt={project.imageAlt ?? `${project.name} visual`}
                            fallbackTitle={project.name}
                            className="aspect-[16/9] w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]"
                          />
                        </div>
                      ) : (
                        <div className="flex items-center justify-between border-b border-[#202025] bg-[#09090B] px-6 py-5">
                          <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#202025] bg-[#0D0D10] text-[#F4F4F5]">
                            <ProjectIcon icon={project.icon} className="h-5 w-5" />
                          </span>
                          <span className="font-mono text-xs tabular-nums text-[#767680]">
                            {project.index}
                          </span>
                        </div>
                      )}

                      <div className="flex flex-1 flex-col justify-between p-6">
                        <div>
                          <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#A1A1AA]">
                            {project.image && (
                              <>
                                <span className="font-mono tabular-nums text-[#767680]">
                                  {project.index}.
                                </span>
                                <span aria-hidden="true" className="text-[#3F3F46]">
                                  ·
                                </span>
                              </>
                            )}
                            <span>{project.categoryLabel}</span>
                            <span aria-hidden="true" className="text-[#3F3F46]">
                              ·
                            </span>
                            <span className="text-[#F4F4F5]">{project.status}</span>
                          </p>

                          <h3 className="mt-3 font-display text-xl font-semibold tracking-[-0.02em] text-[#F4F4F5] sm:text-2xl">
                            {project.name}
                          </h3>

                          <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                            {project.description}
                          </p>

                          {project.features.length > 0 && (
                            <ul className="mt-4 space-y-1.5 text-xs text-[#A1A1AA]">
                              {project.features.map((feature) => (
                                <li
                                  key={feature}
                                  className="flex items-start gap-2"
                                >
                                  <span
                                    aria-hidden="true"
                                    className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#52525B]"
                                  />
                                  <span>{feature}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>

                        <ProjectActionRow
                          project={project}
                          onOpenCaseStudy={setActiveProject}
                        />
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            )}

            {/* Separate Explorations archive (13–38) */}
            {filteredExplorations.length > 0 && (
              <div
                id="explorations"
                className="mt-24 border-t border-[#202025] pt-16 sm:pt-20"
              >
                <Reveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="text-sm font-medium text-[#767680]">
                      Explorations
                    </p>
                    <h3 className="mt-3 font-display text-[clamp(1.6rem,2.8vw,2.25rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-[#F4F4F5]">
                      Additional concepts &amp; idea archive.
                    </h3>
                  </div>

                  <p className="max-w-sm text-xs leading-relaxed text-[#A1A1AA]">
                    {filteredExplorations.length} early-stage notes recorded in
                    ZEN LAB. Descriptions remain intentionally minimal until a
                    prototype is built.
                  </p>
                </Reveal>

                <Reveal
                  delayMs={60}
                  className="mt-10 grid grid-cols-1 gap-x-8 sm:grid-cols-2 lg:grid-cols-3"
                >
                  {visibleExplorations.map((item) => (
                    <ExplorationCard key={item.id} item={item} />
                  ))}
                </Reveal>

                {!isFiltered && filteredExplorations.length > 9 && (
                  <div className="mt-6 flex justify-start border-t border-[#202025] pt-8">
                    <button
                      type="button"
                      onClick={() => setShowAllExplorations((prev) => !prev)}
                      aria-expanded={showAllExplorations}
                      className="inline-flex min-h-11 items-center justify-center rounded-md border border-[#2C2C34] bg-[#0D0D10] px-5 py-2.5 text-xs font-medium text-[#F4F4F5] transition-[border-color,background-color] duration-150 hover:border-[#4A4A54] hover:bg-[#141418]"
                    >
                      {showAllExplorations
                        ? 'Show fewer explorations'
                        : `View all ${filteredExplorations.length} explorations`}
                    </button>
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </div>

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}
