import { PORTFOLIO_CONFIG } from '../config/portfolio';
import { Reveal } from './Reveal';

export function About() {
  const { about } = PORTFOLIO_CONFIG;

  return (
    <section id="about" className="border-b border-[#222226] bg-[#070708]">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Section label & concise intro heading */}
          <Reveal className="lg:col-span-5">
            <p className="text-sm font-medium text-[#787882]">About</p>
            <h2 className="mt-4 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-[1.15] tracking-[-0.025em] text-[#F4F4F5] [text-wrap:balance]">
              {about.heading}
            </h2>
          </Reveal>

          {/* Editable biography prose */}
          <Reveal delayMs={80} className="lg:col-span-7">
            <div className="max-w-[65ch] space-y-5 text-[15px] leading-[1.72] text-[#A1A1AA] sm:text-base">
              {about.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Clean hairline-divided focus areas grid */}
        <div className="mt-16 border-t border-[#222226] pt-12">
          <div className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {about.focusAreas.map((area, idx) => (
              <Reveal key={area.title} delayMs={idx * 50}>
                <div className="space-y-2.5">
                  <p className="font-mono text-xs tabular-nums text-[#787882]">
                    {String(idx + 1).padStart(2, '0')}.
                  </p>
                  <h3 className="font-display text-base font-medium text-[#F4F4F5]">
                    {area.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#A1A1AA]">
                    {area.detail}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
