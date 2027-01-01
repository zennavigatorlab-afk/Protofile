import { useEffect, useState } from 'react';
import { ArrowDownRight, Maximize2, X } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../config/portfolio';
import { ResilientImage } from './ResilientImage';

export function Hero() {
  const { identity, projects } = PORTFOLIO_CONFIG;
  const [portraitOpen, setPortraitOpen] = useState(false);

  useEffect(() => {
    if (!portraitOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setPortraitOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [portraitOpen]);

  return (
    <section
      id="home"
      className="relative border-b border-[#222226] bg-[#070708]"
    >
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20 lg:py-28">
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-12 lg:gap-16">
          {/* Left column: Actual uploaded portrait photograph */}
          <div className="animate-hero-1 md:col-span-5">
            <div className="mx-auto max-w-[380px] md:mx-0 md:max-w-none">
              <button
                type="button"
                onClick={() => setPortraitOpen(true)}
                aria-label="Open full portrait photograph of Prasanna"
                className="group relative block w-full overflow-hidden rounded-2xl border border-[#26262C] bg-[#0F0F11] text-left transition-colors duration-200 hover:border-[#3E3E46]"
              >
                <ResilientImage
                  src={identity.heroImage}
                  alt={identity.heroImageAlt}
                  fallbackTitle={identity.fullName}
                  priority
                  className="aspect-[4/5] w-full object-cover object-[50%_68%] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-3 bottom-3 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-black/55 text-[#F4F4F5] opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
                >
                  <Maximize2 className="h-4 w-4" />
                </span>
              </button>

              <p className="mt-3 flex items-center justify-between text-xs text-[#787882]">
                <span>{identity.fullName}</span>
                <span>{identity.profileLabel}</span>
              </p>
            </div>
          </div>

          {/* Right column: Founder name, role, tagline, and introduction */}
          <div className="flex flex-col justify-center md:col-span-7">
            <p className="animate-hero-1 text-sm font-medium text-[#A1A1AA]">
              {identity.profileLabel}
              <span className="mx-2.5 text-[#52525B]" aria-hidden="true">
                ·
              </span>
              {identity.role}
            </p>

            <h1 className="animate-hero-2 mt-4 font-display text-[clamp(2.75rem,6vw,5rem)] font-bold leading-[0.98] tracking-[-0.035em] text-[#F4F4F5]">
              {identity.heroHeadline}
            </h1>

            <p className="animate-hero-2 mt-5 font-display text-[clamp(1.25rem,2.4vw,1.875rem)] font-medium leading-[1.25] tracking-[-0.02em] text-[#D4D4D8] [text-wrap:balance]">
              {identity.heroTagline}
            </p>

            <p className="animate-hero-3 mt-6 max-w-xl text-[15px] leading-[1.72] text-[#A1A1AA] sm:text-base">
              {identity.heroSubtitle}
            </p>

            <div className="animate-hero-3 mt-9 flex flex-wrap items-center gap-4">
              <a
                href={identity.primaryCta.href}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-[#F4F4F5] px-6 py-3 text-sm font-medium text-[#070708] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-white"
              >
                <span>{identity.primaryCta.label}</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={identity.secondaryCta.href}
                className="inline-flex min-h-11 items-center justify-center rounded-md border border-[#2C2C32] px-6 py-3 text-sm font-medium text-[#F4F4F5] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#4A4A54] hover:bg-[#121215]"
              >
                {identity.secondaryCta.label}
              </a>
            </div>

            {/* Quiet hairline index of active initiatives */}
            <div className="animate-hero-4 mt-12 border-t border-[#222226] pt-6">
              <p className="text-xs font-medium text-[#787882]">
                Initiatives &amp; Work
              </p>
              <div className="mt-2.5 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-sm text-[#A1A1AA]">
                {projects.map((project, idx) => (
                  <span key={project.id} className="inline-flex items-center gap-2.5">
                    {idx > 0 && (
                      <span aria-hidden="true" className="text-[#3F3F46]">
                        ·
                      </span>
                    )}
                    <a
                      href="#projects"
                      className="transition-colors duration-150 hover:text-[#F4F4F5]"
                    >
                      {project.name}
                    </a>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Uncropped full-resolution portrait lightbox */}
      {portraitOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Full portrait of Prasanna"
          className="animate-modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm sm:p-6"
          onClick={() => setPortraitOpen(false)}
        >
          <button
            type="button"
            onClick={() => setPortraitOpen(false)}
            aria-label="Close full portrait view"
            className="fixed top-5 right-5 z-10 inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#323238] bg-[#0B0B0D]/90 text-[#F4F4F5] transition-colors duration-150 hover:bg-[#18181C]"
          >
            <X className="h-5 w-5" />
          </button>

          <div
            className="animate-modal-panel max-h-[90vh] max-w-[90vw] overflow-hidden rounded-xl border border-[#27272D] bg-[#0B0B0D]"
            onClick={(event) => event.stopPropagation()}
          >
            <ResilientImage
              src={identity.heroImage}
              alt={identity.heroImageAlt}
              fallbackTitle={identity.fullName}
              priority
              className="max-h-[88vh] w-auto max-w-full object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
}
