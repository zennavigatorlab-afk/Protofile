import { PORTFOLIO_CONFIG } from '../config/portfolio';
import { ResilientImage } from './ResilientImage';
import { Reveal } from './Reveal';

export function About() {
  const { about, identity } = PORTFOLIO_CONFIG;

  return (
    <section id="about" className="border-b border-[#202025] bg-[#060607]">
      <div className="chapter-space mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left visual: Monochrome studio desk (real portrait lives in Hero) */}
          <Reveal className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-[#202025] bg-[#0D0D10]">
              <ResilientImage
                src={identity.workspaceImage}
                alt={identity.workspaceImageAlt}
                fallbackTitle={identity.studioBrand}
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
            <p className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#767680]">
              <span>{identity.studioBrand} workspace study</span>
              <a
                href="#home"
                className="text-[#A1A1AA] underline decoration-[#34343C] underline-offset-4 transition-colors duration-150 hover:text-[#F4F4F5]"
              >
                View portrait in Hero
              </a>
            </p>
          </Reveal>

          {/* Right editorial biography & factual profile metadata */}
          <Reveal delayMs={80} className="lg:col-span-7">
            <p className="text-sm font-medium text-[#767680]">About</p>
            <h2 className="mt-4 font-display text-[clamp(1.9rem,3.4vw,2.9rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-[#F4F4F5] [text-wrap:balance]">
              {about.heading}
            </h2>

            <div className="mt-7 space-y-5 text-[15px] leading-[1.78] text-[#A1A1AA] sm:text-base">
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <dl className="mt-12 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-[#202025] pt-8 sm:grid-cols-4">
              {about.details.map((item) => (
                <div key={item.label}>
                  <dt className="text-xs font-medium text-[#767680]">
                    {item.label}
                  </dt>
                  <dd className="mt-1.5 font-display text-sm font-medium text-[#F4F4F5] sm:text-base">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
