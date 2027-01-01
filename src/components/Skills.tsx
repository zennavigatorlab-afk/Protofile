import { useState } from 'react';
import { PORTFOLIO_CONFIG, type SkillLevel } from '../config/portfolio';
import { Reveal } from './Reveal';

const LEVEL_FILTERS: Array<'All' | SkillLevel> = ['All', 'Confirmed', 'Developing'];

export function Skills() {
  const [levelFilter, setLevelFilter] = useState<'All' | SkillLevel>('All');

  const filteredSkills =
    levelFilter === 'All'
      ? PORTFOLIO_CONFIG.skills
      : PORTFOLIO_CONFIG.skills.filter((skill) => skill.level === levelFilter);

  return (
    <section id="skills" className="border-b border-[#222226] bg-[#070708]">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <Reveal className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-medium text-[#787882]">Skills</p>
            <h2 className="mt-4 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-[1.15] tracking-[-0.025em] text-[#F4F4F5] [text-wrap:balance]">
              Capabilities, honestly assessed.
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
              Listed strictly as confirmed or developing—no inflated proficiency scores or arbitrary bars.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter skills by readiness"
            className="flex flex-wrap items-center gap-1 rounded-lg border border-[#222226] bg-[#0F0F11] p-1"
          >
            {LEVEL_FILTERS.map((option) => {
              const isActive = levelFilter === option;
              return (
                <button
                  key={option}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setLevelFilter(option)}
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
              className="grid grid-cols-1 gap-3 py-6 sm:grid-cols-12 sm:items-baseline sm:gap-6"
            >
              <div className="sm:col-span-4">
                <h3 className="font-display text-lg font-medium text-[#F4F4F5]">
                  {skill.name}
                </h3>
                <p className="mt-1 text-xs text-[#787882]">{skill.category}</p>
              </div>

              <p className="text-sm leading-relaxed text-[#A1A1AA] sm:col-span-6">
                {skill.description}
              </p>

              <div className="text-sm sm:col-span-2 sm:text-right">
                <span
                  className={
                    skill.level === 'Confirmed'
                      ? 'font-medium text-[#F4F4F5]'
                      : 'text-[#A1A1AA]'
                  }
                >
                  {skill.level}
                </span>
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
