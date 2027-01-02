import { useEffect, useState } from 'react';
import { ArrowDown, ArrowUpRight, Maximize2, X } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../config/portfolio';
import { ResilientImage } from './ResilientImage';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';

export function Hero() {
  const { identity, socials } = PORTFOLIO_CONFIG;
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
      className="relative overflow-hidden border-b border-[#202025] bg-[#060607]"
    >
      {/* Subtle cinematic ambient layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="bg-cinematic-grid absolute inset-0 opacity-65 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_78%)]" />
        <div className="animate-ambient-drift absolute -top-40 left-[18%] h-[480px] w-[480px] rounded-full bg-white/[0.025] blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-6xl px-5 pt-14 pb-12 sm:px-8 sm:pt-20 sm:pb-16 lg:pt-28 lg:pb-20">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left column: Cinematic editorial opening */}
          <div className="lg:col-span-7">
            <p className="animate-hero-1 text-xs font-medium tracking-[0.04em] text-[#A1A1AA] sm:text-sm">
              <span className="font-display font-semibold tracking-[0.14em] text-[#F4F4F5]">
                {identity.brand}
              </span>
              <span className="mx-2.5 text-[#52525B]" aria-hidden="true">
                ·
              </span>
              <span>{identity.studioBrand}</span>
              <span className="mx-2.5 text-[#52525B]" aria-hidden="true">
                ·
              </span>
              <span>{identity.role}</span>
            </p>

            <h1 className="animate-hero-2 mt-6 font-display text-[clamp(2.5rem,5.6vw,4.75rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-[#F4F4F5] [text-wrap:balance]">
              <span className="block">{identity.heroGreeting}</span>
              <span className="mt-2 block font-normal text-[#A1A1AA]">
                {identity.heroLine}
              </span>
            </h1>

            <p className="animate-hero-3 mt-7 max-w-xl text-base leading-[1.72] text-[#A1A1AA] sm:text-lg">
              {identity.heroDescription}
            </p>

            {/* Primary CTA pair */}
            <div className="animate-hero-4 mt-10 flex flex-wrap items-center gap-4">
              <a
                href={identity.primaryCta.href}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-[#F4F4F5] px-6 py-3 text-sm font-medium text-[#060607] whitespace-nowrap shrink-0 transition-[background-color,transform] duration-150 hover:-translate-y-0.5 hover:bg-white active:translate-y-0"
              >
                <span>{identity.primaryCta.label}</span>
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={identity.secondaryCta.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View Prasanna's GitHub profile (opens in a new tab)"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-[#2C2C34] bg-[#0D0D10] px-6 py-3 text-sm font-medium text-[#F4F4F5] whitespace-nowrap shrink-0 transition-[border-color,background-color,transform] duration-150 hover:-translate-y-0.5 hover:border-[#4A4A54] hover:bg-[#121216] active:translate-y-0"
              >
                <GitHubIcon className="h-4 w-4 shrink-0" />
                <span>{identity.secondaryCta.label}</span>
                <ArrowUpRight className="h-4 w-4 text-[#A1A1AA]" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right column: Actual uploaded portrait photograph (unchanged face) */}
          <div className="animate-portrait-reveal lg:col-span-5">
            <div className="mx-auto max-w-[390px] lg:mx-0 lg:ml-auto">
              <button
                type="button"
                onClick={() => setPortraitOpen(true)}
                aria-label="Open full portrait photograph of Prasanna"
                className="group relative block w-full overflow-hidden rounded-2xl border border-[#24242A] bg-[#0D0D10] text-left transition-[border-color,transform] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-[#40404A]"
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
                  className="pointer-events-none absolute right-3 bottom-3 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-black/60 text-[#F4F4F5] opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
                >
                  <Maximize2 className="h-4 w-4" />
                </span>
              </button>

              <p className="mt-3 flex items-center justify-between text-xs text-[#767680]">
                <span>{identity.fullName}</span>
                <span>{identity.location}</span>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom quiet bar: social links and scroll cue */}
        <div className="animate-hero-5 mt-14 flex flex-wrap items-center justify-between gap-5 border-t border-[#202025] pt-6">
          <div className="flex flex-wrap items-center gap-5 text-xs text-[#A1A1AA]">
            <a
              href={socials.github.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Prasanna on GitHub (opens in a new tab)"
              className="inline-flex items-center gap-1.5 transition-colors duration-150 hover:text-[#F4F4F5]"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </a>

            <a
              href={socials.linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Prasanna on LinkedIn (opens in a new tab)"
              className="inline-flex items-center gap-1.5 transition-colors duration-150 hover:text-[#F4F4F5]"
            >
              <LinkedInIcon className="h-3.5 w-3.5" />
              <span>LinkedIn</span>
            </a>
          </div>

          <a
            href="#process"
            className="inline-flex items-center gap-1.5 text-xs text-[#767680] transition-colors duration-150 hover:text-[#F4F4F5]"
          >
            <span className="animate-scroll-cue inline-block">↓</span>
            <span>Scroll to Process</span>
          </a>
        </div>
      </div>

      {/* Uncropped full-resolution portrait lightbox */}
      {portraitOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Full portrait of Prasanna"
          className="animate-modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-black/92 p-4 backdrop-blur-sm sm:p-6"
          onClick={() => setPortraitOpen(false)}
        >
          <button
            type="button"
            onClick={() => setPortraitOpen(false)}
            aria-label="Close full portrait view"
            className="fixed top-5 right-5 z-10 inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#34343C] bg-[#0B0B0E]/90 text-[#F4F4F5] transition-colors duration-150 hover:bg-[#17171C]"
          >
            <X className="h-5 w-5" />
          </button>

          <div
            className="animate-modal-panel max-h-[90vh] max-w-[90vw] overflow-hidden rounded-xl border border-[#282830] bg-[#0B0B0E]"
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
