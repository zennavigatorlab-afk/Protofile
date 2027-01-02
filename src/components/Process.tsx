import { useState } from 'react';
import { PORTFOLIO_CONFIG } from '../config/portfolio';
import { Reveal } from './Reveal';

export function Process() {
  const { process } = PORTFOLIO_CONFIG;
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStep = process[activeIndex] ?? process[0];

  return (
    <section
      id="process"
      className="border-b border-[#202025] bg-[#060607]"
    >
      <div className="chapter-space mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-medium text-[#767680]">Process</p>
            <h2 className="mt-4 font-display text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-[#F4F4F5] [text-wrap:balance]">
              How ideas become working systems.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#A1A1AA]">
            A four-stage cycle applied across software platforms, AI research, and electronics prototypes. Select any chapter to read more.
          </p>
        </Reveal>

        {/* Interactive 4-chapter storyboard grid */}
        <Reveal delayMs={80} className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {process.map((step, idx) => {
            const isActive = activeIndex === idx;
            return (
              <button
                key={step.number}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-pressed={isActive}
                className={`group flex flex-col justify-between rounded-xl border p-6 text-left transition-[border-color,background-color,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 ${
                  isActive
                    ? 'border-[#F4F4F5]/45 bg-[#121216]'
                    : 'border-[#202025] bg-[#0D0D10] hover:border-[#34343C]'
                }`}
              >
                <div>
                  <span
                    className={`font-mono text-xs tabular-nums transition-colors duration-150 ${
                      isActive ? 'text-[#F4F4F5]' : 'text-[#767680]'
                    }`}
                  >
                    {step.number}
                  </span>
                  <h3 className="mt-6 font-display text-2xl font-semibold tracking-[-0.02em] text-[#F4F4F5]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                    {step.summary}
                  </p>
                </div>

                <span
                  aria-hidden="true"
                  className={`mt-8 block h-px w-full origin-left transition-colors duration-200 ${
                    isActive ? 'bg-[#F4F4F5]' : 'bg-[#202025] group-hover:bg-[#3A3A44]'
                  }`}
                />
              </button>
            );
          })}
        </Reveal>

        {/* Spotlight detail panel for selected chapter */}
        <Reveal delayMs={120} className="mt-8 border-t border-[#202025] pt-8">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-baseline">
            <div className="md:col-span-4">
              <p className="font-mono text-xs tabular-nums text-[#767680]">
                Chapter {activeStep.number} of 04
              </p>
              <p className="mt-1 font-display text-xl font-medium text-[#F4F4F5]">
                {activeStep.title} — {activeStep.summary}
              </p>
            </div>
            <p className="text-[15px] leading-[1.72] text-[#A1A1AA] md:col-span-8">
              {activeStep.detail}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
