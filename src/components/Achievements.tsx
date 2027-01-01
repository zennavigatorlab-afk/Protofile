import { ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../config/portfolio';
import { Reveal } from './Reveal';

export function Achievements() {
  const { achievements } = PORTFOLIO_CONFIG;

  return (
    <section id="achievements" className="border-b border-[#222226] bg-[#070708]">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <p className="text-sm font-medium text-[#787882]">Achievements</p>
            <h2 className="mt-4 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-[1.15] tracking-[-0.025em] text-[#F4F4F5] [text-wrap:balance]">
              Verified milestones &amp; recognition.
            </h2>
          </Reveal>

          <Reveal delayMs={80} className="lg:col-span-7">
            {achievements.length > 0 ? (
              <div className="divide-y divide-[#222226] border-y border-[#222226]">
                {achievements.map((item) => (
                  <article key={item.id} className="py-6">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#787882]">
                      <span>{item.issuer}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.date}</span>
                    </div>
                    <h3 className="mt-2 font-display text-xl font-medium text-[#F4F4F5]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                      {item.description}
                    </p>
                    {item.url && (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-[#F4F4F5] underline decoration-[#3F3F46] underline-offset-4 hover:decoration-[#F4F4F5]"
                      >
                        <span>View credential</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    )}
                  </article>
                ))}
              </div>
            ) : (
              <div className="rounded-xl border border-[#222226] bg-[#0F0F11] p-6 sm:p-8">
                <p className="font-display text-lg font-medium text-[#F4F4F5]">
                  No entries published yet
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                  This section is intentionally kept free of placeholder awards, certificates, or fabricated scores. Whenever you have a verified milestone to share, add it directly inside the{' '}
                  <code className="font-mono text-xs text-[#F4F4F5]">
                    achievements
                  </code>{' '}
                  array in{' '}
                  <code className="font-mono text-xs text-[#F4F4F5]">
                    src/config/portfolio.ts
                  </code>
                  .
                </p>
              </div>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
