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
  type ProjectFilterCategory,
  type ProjectGroup,
  type ProjectItem,
} from '../config/portfolio';
import { ProjectIcon } from './ProjectIcon';
import { ProjectModal } from './ProjectModal';
import { ResilientImage } from './ResilientImage';
import { Reveal } from './Reveal';
import { GitHubIcon } from './SocialIcons';

const FILTER_OPTIONS: Array<'All' | ProjectFilterCategory> = [
  'All',
  'AI',
  'Software',
  'Hardware',
  'Concepts',
];

const GROUPS: Array<{ key: ProjectGroup; index: string; subtitle: string }> = [
  {
    key: 'Software & AI',
    index: '01',
    subtitle: 'Active software platforms, AI research projects, and workspace concepts.',
  },
  {
    key: 'Hardware & Electronics',
    index: '02',
    subtitle: 'Wireless research hardware, signal monitoring demos, and instrument concepts.',
  },
  {
    key: 'Innovation Explorations',
    index: '03',
    subtitle: 'Early-stage ideas and concepts under ongoing exploration.',
  },
];

function isPublished(project: ProjectItem): boolean {
  return Boolean(project.liveUrl || project.apkUrl || project.webAppUrl);
}

interface ProjectCardProps {
  project: ProjectItem;
  compact?: boolean;
  onSelect: (project: ProjectItem) => void;
}

function ProjectCard({ project, compact = false, onSelect }: ProjectCardProps) {
  const isConcept = project.status === 'Concept';
  const primaryLabel = isConcept ? 'View Concept' : 'Explore Project';

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#222226] bg-[#0F0F11] transition-[transform,border-color,background-color] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-[#3E3E46] hover:bg-[#121215]">
      {/* Only show image when a verified image asset exists */}
      {!compact && project.image && (
        <button
          type="button"
          onClick={() => onSelect(project)}
          aria-label={`Inspect ${project.name}`}
          className="block w-full overflow-hidden border-b border-[#222226] bg-[#0A0A0C] text-left"
        >
          <ResilientImage
            src={project.image}
            alt={project.imageAlt ?? `${project.name} preview`}
            fallbackTitle={project.name}
            className="aspect-[16/9] w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
          />
        </button>
      )}

      <div className={`flex flex-1 flex-col ${compact ? 'p-5' : 'p-6'}`}>
        {/* Top row: Icon + quiet metadata */}
        <div className="flex items-start justify-between gap-4">
          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#222226] bg-[#0B0B0D] text-[#F4F4F5] transition-colors duration-150 group-hover:border-[#3A3A42]">
            <ProjectIcon icon={project.icon} className="h-4 w-4" />
          </span>

          <div className="flex flex-wrap items-center justify-end gap-x-2 gap-y-0.5 text-right text-xs text-[#787882]">
            <span className="font-mono tabular-nums">{project.index}.</span>
            <span aria-hidden="true" className="text-[#3F3F46]">
              ·
            </span>
            <span
              className={
                project.status === 'Live' ? 'font-medium text-[#F4F4F5]' : 'text-[#A1A1AA]'
              }
            >
              {project.status}
            </span>
          </div>
        </div>

        {/* Title & category */}
        <h4 className={`mt-4 font-display font-semibold tracking-[-0.02em] text-[#F4F4F5] ${compact ? 'text-lg' : 'text-xl'}`}>
          {project.name}
        </h4>

        <p className="mt-1 text-xs text-[#787882]">{project.categoryLabel}</p>

        {/* Short clear description */}
        <p className={`mt-3 flex-1 leading-relaxed text-[#A1A1AA] ${compact ? 'text-xs' : 'text-sm'}`}>
          {project.description}
        </p>

        {/* Factual key points (non-compact cards) */}
        {!compact && project.keyPoints.length > 0 && (
          <p className="mt-4 text-xs text-[#787882]">
            {project.keyPoints.join(' · ')}
          </p>
        )}

        {/* Action buttons matching verified URL availability */}
        <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-[#222226] pt-4">
          {project.apkUrl ? (
            <>
              <a
                href={project.apkUrl}
                download
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-9 items-center justify-center gap-1.5 rounded-md bg-[#F4F4F5] px-3.5 py-2 text-xs font-medium text-[#070708] whitespace-nowrap transition-[background-color,transform] duration-150 hover:bg-white active:scale-[0.98]"
              >
                <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Download APK</span>
              </a>
              {project.webAppUrl && (
                <a
                  href={project.webAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-9 items-center justify-center gap-1.5 rounded-md border border-[#2C2C32] bg-[#0B0B0D] px-3.5 py-2 text-xs font-medium text-[#F4F4F5] whitespace-nowrap transition-colors duration-150 hover:border-[#4A4A54] hover:bg-[#151518]"
                >
                  <span>Open Web App</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>
              )}
            </>
          ) : project.webAppUrl ? (
            <a
              href={project.webAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-9 items-center justify-center gap-1.5 rounded-md bg-[#F4F4F5] px-3.5 py-2 text-xs font-medium text-[#070708] whitespace-nowrap transition-[background-color,transform] duration-150 hover:bg-white active:scale-[0.98]"
            >
              <span>Open Web App</span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </a>
          ) : project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-9 items-center justify-center gap-1.5 rounded-md bg-[#F4F4F5] px-3.5 py-2 text-xs font-medium text-[#070708] whitespace-nowrap transition-[background-color,transform] duration-150 hover:bg-white active:scale-[0.98]"
            >
              <span>Open Project</span>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </a>
          ) : (
            <button
              type="button"
              onClick={() => onSelect(project)}
              className="inline-flex min-h-9 items-center justify-center gap-1.5 rounded-md border border-[#2C2C32] bg-[#0B0B0D] px-3.5 py-2 text-xs font-medium text-[#F4F4F5] whitespace-nowrap transition-[border-color,background-color,transform] duration-150 hover:border-[#4A4A54] hover:bg-[#151518] active:scale-[0.98]"
            >
              <span>{primaryLabel}</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </button>
          )}

          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-9 items-center justify-center gap-1.5 rounded-md border border-[#2C2C32] bg-[#0B0B0D] px-3.5 py-2 text-xs font-medium text-[#A1A1AA] whitespace-nowrap transition-colors duration-150 hover:border-[#4A4A54] hover:text-[#F4F4F5]"
            >
              <GitHubIcon className="h-3.5 w-3.5 shrink-0" />
              <span>View Source Code</span>
            </a>
          ) : project.id === 'zen-cam' ? (
            <a
              href="#zen-cam"
              className="inline-flex min-h-9 items-center text-xs font-medium text-[#A1A1AA] underline decoration-[#3F3F46] underline-offset-4 transition-colors duration-150 hover:text-[#F4F4F5] hover:decoration-[#F4F4F5]"
            >
              Featured section
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProjectFilterCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const totalCount = PORTFOLIO_CONFIG.projects.length;

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return PORTFOLIO_CONFIG.projects.filter((project) => {
      const matchesCategory =
        selectedCategory === 'All' ||
        (project.filterTags as readonly ProjectFilterCategory[]).includes(selectedCategory);

      if (!matchesCategory) return false;
      if (!query) return true;

      return (
        project.name.toLowerCase().includes(query) ||
        project.description.toLowerCase().includes(query) ||
        project.categoryLabel.toLowerCase().includes(query) ||
        project.group.toLowerCase().includes(query) ||
        project.status.toLowerCase().includes(query)
      );
    });
  }, [selectedCategory, searchQuery]);

  const publishedProjects = filteredProjects.filter(isPublished);
  const unpublishedProjects = filteredProjects.filter((p) => !isPublished(p));

  const resetFilters = () => {
    setSelectedCategory('All');
    setSearchQuery('');
  };

  return (
    <section id="projects" className="border-b border-[#222226] bg-[#070708]">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <Reveal>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm font-medium text-[#787882]">Projects</p>
              <h2 className="mt-4 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-[1.15] tracking-[-0.025em] text-[#F4F4F5] [text-wrap:balance]">
                Complete project showcase &amp; explorations.
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                Active builds, hardware research, and innovation concepts—labeled honestly by stage with real links added only once verified.
              </p>
            </div>

            <p className="font-mono text-xs tabular-nums text-[#787882]">
              Showing {filteredProjects.length} of {totalCount} projects
            </p>
          </div>

          {/* Search & filter toolbar */}
          <div className="mt-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            {/* Search by name */}
            <div className="relative w-full md:max-w-sm">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#787882]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search projects by name..."
                aria-label="Search projects by name"
                className="min-h-11 w-full rounded-lg border border-[#222226] bg-[#0F0F11] pr-10 pl-10 text-sm text-[#F4F4F5] placeholder-[#787882] transition-colors duration-150 focus:border-[#4A4A54] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear project search"
                  className="absolute top-1/2 right-2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-md text-[#787882] transition-colors duration-150 hover:bg-[#1A1A1E] hover:text-[#F4F4F5]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            {/* Category filter tabs */}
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
          </div>
        </Reveal>

        {/* Empty state */}
        {filteredProjects.length === 0 ? (
          <div className="mt-14 rounded-xl border border-[#222226] bg-[#0F0F11] px-6 py-14 text-center">
            <p className="font-display text-lg font-medium text-[#F4F4F5]">
              No matching projects found
            </p>
            <p className="mt-2 text-sm text-[#A1A1AA]">
              Try a different keyword or switch back to all categories.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-6 inline-flex min-h-10 items-center justify-center rounded-md border border-[#2C2C32] bg-[#0B0B0D] px-5 py-2 text-xs font-medium text-[#F4F4F5] transition-colors duration-150 hover:border-[#4A4A54] hover:bg-[#151518]"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="mt-14 space-y-16">
            {/* Automatic Live / Published tier when real links exist */}
            {publishedProjects.length > 0 && (
              <div>
                <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2 border-b border-[#222226] pb-3">
                  <div>
                    <h3 className="font-display text-xl font-semibold text-[#F4F4F5]">
                      Live &amp; Published
                    </h3>
                    <p className="mt-1 text-xs text-[#787882]">
                      Projects with verified live websites or downloadable builds.
                    </p>
                  </div>
                  <span className="font-mono text-xs tabular-nums text-[#787882]">
                    {publishedProjects.length}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  {publishedProjects.map((project) => (
                    <ProjectCard
                      key={project.id}
                      project={project}
                      onSelect={setActiveProject}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Grouped directory: Software & AI, Hardware & Electronics, Innovation Explorations */}
            {GROUPS.map((group) => {
              const items = unpublishedProjects.filter((p) => p.group === group.key);
              if (items.length === 0) return null;

              const isCompactGroup = group.key === 'Innovation Explorations';
              const gridClass =
                group.key === 'Software & AI'
                  ? 'grid grid-cols-1 gap-6 md:grid-cols-2'
                  : 'grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3';

              return (
                <div key={group.key}>
                  <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2 border-b border-[#222226] pb-3">
                    <div>
                      <h3 className="font-display text-xl font-semibold text-[#F4F4F5]">
                        <span className="mr-2 font-mono text-sm font-normal tabular-nums text-[#787882]">
                          {group.index}.
                        </span>
                        {group.key}
                      </h3>
                      <p className="mt-1 text-xs text-[#787882]">{group.subtitle}</p>
                    </div>
                    <span className="font-mono text-xs tabular-nums text-[#787882]">
                      {items.length}
                    </span>
                  </div>

                  <div className={gridClass}>
                    {items.map((project) => (
                      <ProjectCard
                        key={project.id}
                        project={project}
                        compact={isCompactGroup}
                        onSelect={setActiveProject}
                      />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}
