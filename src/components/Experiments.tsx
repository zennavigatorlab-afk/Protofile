import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import {
  PORTFOLIO_CONFIG,
  type ExperimentCategory,
} from '../config/portfolio';
import { Reveal } from './Reveal';

const EXPERIMENT_FILTERS: Array<'All' | ExperimentCategory> = [
  'All',
  'Prototypes',
  'Electronics',
  'AI Research',
  'Creative Technology',
];

export function Experiments() {
  const [filter, setFilter] = useState<'All' | ExperimentCategory>('All');
  const [expandedId, setExpandedId] = useState<string | null>(
    PORTFOLIO_CONFIG.experiments[0]?.id ?? null
  );

  const visibleExperiments =
    filter === 'All'
      ? PORTFOLIO_CONFIG.experiments
      : PORTFOLIO_CONFIG.experiments.filter((item) => item.category === filter);

  return (
    <section id="experiments" className="border-b border-[#222226] bg-[#070708]">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <Reveal className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-medium text-[#787882]">Experiments</p>
            <h2 className="mt-4 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-[1.15] tracking-[-0.025em] text-[#F4F4F5] [text-wrap:balance]">
              Prototypes, hardware curiosity &amp; research notes.
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
              A quiet log of ongoing explorations across software prototypes, electronics basics, AI workflows, and creative technology.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter experiments by area"
            className="flex flex-wrap items-center gap-1 rounded-lg border border-[#222226] bg-[#0F0F11] p-1"
          >
            {EXPERIMENT_FILTERS.map((option) => {
              const isActive = filter === option;
              return (
                <button
                  key={option}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setFilter(option)}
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
          {visibleExperiments.map((item) => {
            const isExpanded = expandedId === item.id;
            return (
              <div key={item.id} className="py-6 sm:py-7">
                <button
                  type="button"
                  onClick={() => setExpandedId(isExpanded ? null : item.id)}
                  aria-expanded={isExpanded}
                  className="flex w-full items-start justify-between gap-6 text-left group"
                >
                  <div className="grid flex-1 grid-cols-1 gap-3 md:grid-cols-12 md:items-baseline md:gap-6">
                    <div className="flex items-center gap-2 text-xs text-[#787882] md:col-span-3">
                      <span className="font-mono tabular-nums">{item.index}.</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.category}</span>
                    </div>

                    <div className="md:col-span-7">
                      <h3 className="font-display text-xl font-medium tracking-[-0.015em] text-[#F4F4F5] transition-colors duration-150 group-hover:text-white">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                        {item.summary}
                      </p>
                    </div>

                    <div className="text-xs text-[#787882] md:col-span-2 md:text-right">
                      {item.status}
                    </div>
                  </div>

                  <span
                    className="mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-[#787882] transition-colors duration-150 group-hover:text-[#F4F4F5]"
                    aria-hidden="true"
                  >
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-200 ${
                        isExpanded ? 'rotate-180' : ''
                      }`}
                    />
                  </span>
                </button>

                {isExpanded && (
                  <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-6">
                    <div className="hidden md:block md:col-span-3" />
                    <div className="md:col-span-7 space-y-3 border-t border-[#1D1D21] pt-4">
                      <p className="text-sm leading-relaxed text-[#D4D4D8]">
                        {item.notes}
                      </p>
                      <p className="text-xs text-[#787882]">
                        {item.focus.join(' · ')}
                      </p>
                    </div>
                    <div className="hidden md:block md:col-span-2" />
                  </div>
                )}
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
