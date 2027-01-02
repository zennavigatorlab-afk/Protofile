import { useState } from 'react';
import { PORTFOLIO_CONFIG, type SkillCategory } from '../config/portfolio';
import { Reveal } from './Reveal';

const CATEGORY_FILTERS: Array<'All' | SkillCategory> = [
  'All',
  'AI & Product',
  'Frontend & Web',
  'Languages & Backend',
];

export function Skills() {
  const [categoryFilter, setCategoryFilter] = useState<'All' | SkillCategory>('All');

  const filteredSkills =
    categoryFilter === 'All'
      ? PORTFOLIO_CONFIG.skills
      : PORTFOLIO_CONFIG.skills.filter((skill) => skill.category === categoryFilter);

  return (
    <section id="skills" className="border-b border-[#222226] bg-[#070708]">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <Reveal className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-medium text-[#787882]">Skills</p>
            <h2 className="mt-4 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-[1.15] tracking-[-0.025em] text-[#F4F4F5] [text-wrap:balance]">
              Core tools &amp; areas of focus.
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
              An honest overview of the technologies and practices I work with across AI coding, web development, and product research.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="flex flex-wrap items-center gap-1 rounded-lg border border-[#222226] bg-[#0F0F11] p-1"
          >
            {CATEGORY_FILTERS.map((option) => {
              const isActive = categoryFilter === option;
              return (
                <button
                  key={option}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setCategoryFilter(option)}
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

        <Reveal delayMs={80} className="mt-14 divide-y divide-[#222226] border-y border-[#222226]">
          {filteredSkills.map((skill) => (
            <div
              key={skill.id}
              className="grid grid-cols-1 gap-3 py-6 transition-colors duration-150 hover:bg-[#0B0B0D] sm:grid-cols-12 sm:items-baseline sm:gap-6 sm:px-2"
            >
              <div className="sm:col-span-4">
                <h3 className="font-display text-lg font-medium text-[#F4F4F5]">
                  {skill.name}
                </h3>
              </div>

              <p className="text-sm leading-relaxed text-[#A1A1AA] sm:col-span-6">
                {skill.description}
              </p>

              <div className="text-xs text-[#787882] sm:col-span-2 sm:text-right">
                {skill.category}
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
