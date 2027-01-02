import { PORTFOLIO_CONFIG } from '../config/portfolio';
import { Reveal } from './Reveal';

export function Skills() {
  const { skills } = PORTFOLIO_CONFIG;

  return (
    <section id="skills" className="border-b border-[#202025] bg-[#060607]">
      <div className="chapter-space mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-medium text-[#767680]">Skills</p>
            <h2 className="mt-4 font-display text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-[#F4F4F5] [text-wrap:balance]">
              Technologies &amp; tools explored.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#A1A1AA]">
            Six practical areas representing the software, AI, database, and
            electronics tools actually used or studied across ZEN LAB projects.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-x-10 md:grid-cols-2 lg:grid-cols-3">
          {skills.map((group, idx) => (
            <Reveal
              key={group.id}
              delayMs={(idx % 3) * 50}
              className="border-t border-[#202025] py-8"
            >
              <p className="font-mono text-xs tabular-nums text-[#767680]">
                0{idx + 1}
              </p>
              <h3 className="mt-3 font-display text-xl font-semibold tracking-[-0.02em] text-[#F4F4F5]">
                {group.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                {group.description}
              </p>
              <ul className="mt-5 space-y-1.5 text-sm text-[#D4D4D8]">
                {group.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#52525B]"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
