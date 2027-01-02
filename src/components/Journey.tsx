import { PORTFOLIO_CONFIG } from '../config/portfolio';
import { Reveal } from './Reveal';

export function Journey() {
  const { journey } = PORTFOLIO_CONFIG;

  return (
    <section id="journey" className="border-b border-[#202025] bg-[#060607]">
      <div className="chapter-space mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-medium text-[#767680]">Journey</p>
            <h2 className="mt-4 font-display text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-[#F4F4F5] [text-wrap:balance]">
              Learning through building.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#A1A1AA]">
            A stage-based overview of real projects, experiments, and areas of
            curiosity under ZEN LAB. No fabricated titles or dates.
          </p>
        </Reveal>

        <ol className="mt-14 divide-y divide-[#202025] border-y border-[#202025]">
          {journey.map((item, idx) => (
            <li key={item.id}>
              <Reveal
                delayMs={idx * 45}
                className="grid grid-cols-1 gap-4 py-8 md:grid-cols-12 md:gap-8 md:py-10"
              >
                <div className="md:col-span-3">
                  <p className="font-mono text-xs tabular-nums text-[#767680]">
                    {item.stage}
                  </p>
                </div>

                <div className="md:col-span-9">
                  <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-[#F4F4F5] sm:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-3 max-w-2xl text-[15px] leading-[1.72] text-[#A1A1AA]">
                    {item.summary}
                  </p>
                  {item.related.length > 0 && (
                    <p className="mt-4 text-xs text-[#767680]">
                      {item.related.map((entry, rIdx) => (
                        <span key={entry}>
                          {rIdx > 0 && (
                            <span aria-hidden="true" className="mx-2 text-[#3F3F46]">
                              ·
                            </span>
                          )}
                          <span className="text-[#A1A1AA]">{entry}</span>
                        </span>
                      ))}
                    </p>
                  )}
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
