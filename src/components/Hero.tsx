import { useEffect, useState } from 'react';
import { ArrowDownRight, Mail, Maximize2, X } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../config/portfolio';
import { ResilientImage } from './ResilientImage';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';

export function Hero() {
  const { identity, socials, contact } = PORTFOLIO_CONFIG;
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
      className="relative overflow-hidden border-b border-[#222226] bg-[#070708]"
    >
      {/* Minimal ambient background layer (no neon, compositor-only subtle drift) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="bg-subtle-grid absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_80%)]" />
        <div className="animate-ambient-drift absolute -top-32 right-[8%] h-[420px] w-[420px] rounded-full bg-white/[0.025] blur-3xl" />
        <div className="animate-float-slow absolute bottom-8 left-[6%] hidden h-24 w-24 rounded-full border border-[#222226]/70 lg:block" />
        <div className="animate-float-slow absolute top-14 right-[10%] hidden h-16 w-16 rounded-lg border border-[#222226]/60 lg:block" />
      </div>

      <div className="relative mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20 lg:py-28">
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-12 lg:gap-16">
          {/* Left column: Actual uploaded portrait photograph */}
          <div className="animate-portrait-reveal md:col-span-5">
            <div className="relative mx-auto max-w-[380px] md:mx-0 md:max-w-none">
              <button
                type="button"
                onClick={() => setPortraitOpen(true)}
                aria-label="Open full portrait photograph of Prasanna"
                className="group relative block w-full overflow-hidden rounded-2xl border border-[#26262C] bg-[#0F0F11] text-left transition-[border-color,transform] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-[#42424C]"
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

              <p className="mt-3 flex items-center justify-between text-xs text-[#787882]">
                <span>{identity.brand}</span>
                <span>{identity.role}</span>
              </p>
            </div>
          </div>

          {/* Right column: Identity, headline, description, CTAs, and social links */}
          <div className="flex flex-col justify-center md:col-span-7">
            <div className="animate-hero-1 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm">
              <span className="font-display font-semibold tracking-[0.14em] text-[#F4F4F5]">
                {identity.brand}
              </span>
              <span className="text-[#52525B]" aria-hidden="true">
                ·
              </span>
              <span className="font-medium text-[#A1A1AA]">
                {identity.role}
              </span>
            </div>

            <h1 className="animate-hero-2 mt-5 font-display text-[clamp(2.5rem,5.4vw,4.5rem)] font-bold leading-[1.02] tracking-[-0.03em] text-[#F4F4F5] [text-wrap:balance]">
              {identity.heroHeadline}
            </h1>

            <p className="animate-hero-3 mt-6 max-w-xl text-base leading-[1.7] text-[#A1A1AA] sm:text-lg">
              {identity.heroDescription}
            </p>

            {/* Primary & secondary CTAs */}
            <div className="animate-hero-4 mt-9 flex flex-wrap items-center gap-4">
              <a
                href={identity.primaryCta.href}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-[#F4F4F5] px-6 py-3 text-sm font-medium text-[#070708] whitespace-nowrap shrink-0 transition-[background-color,transform] duration-150 hover:bg-white hover:-translate-y-0.5 active:translate-y-0"
              >
                <span>{identity.primaryCta.label}</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={identity.secondaryCta.href}
                className="inline-flex min-h-11 items-center justify-center rounded-md border border-[#2C2C32] px-6 py-3 text-sm font-medium text-[#F4F4F5] whitespace-nowrap shrink-0 transition-[border-color,background-color,transform] duration-150 hover:border-[#4A4A54] hover:bg-[#121215] hover:-translate-y-0.5 active:translate-y-0"
              >
                {identity.secondaryCta.label}
              </a>
            </div>

            {/* Social & direct email profiles below introduction */}
            <div className="animate-hero-5 mt-10 border-t border-[#222226] pt-6">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={socials.github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Prasanna on GitHub (opens in a new tab)"
                  className="inline-flex min-h-10 items-center gap-2.5 rounded-md border border-[#222226] bg-[#0F0F11] px-4 py-2 text-sm font-medium text-[#A1A1AA] transition-[border-color,color,background-color,transform] duration-200 hover:-translate-y-0.5 hover:border-[#3E3E46] hover:bg-[#151518] hover:text-[#F4F4F5]"
                >
                  <GitHubIcon className="h-4 w-4 shrink-0" />
                  <span>GitHub</span>
                </a>

                <a
                  href={socials.linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Prasanna on LinkedIn (opens in a new tab)"
                  className="inline-flex min-h-10 items-center gap-2.5 rounded-md border border-[#222226] bg-[#0F0F11] px-4 py-2 text-sm font-medium text-[#A1A1AA] transition-[border-color,color,background-color,transform] duration-200 hover:-translate-y-0.5 hover:border-[#3E3E46] hover:bg-[#151518] hover:text-[#F4F4F5]"
                >
                  <LinkedInIcon className="h-4 w-4 shrink-0" />
                  <span>LinkedIn</span>
                </a>

                {contact.email && (
                  <a
                    href={`mailto:${contact.email}`}
                    aria-label={`Email Prasanna at ${contact.email}`}
                    className="inline-flex min-h-10 items-center gap-2.5 rounded-md border border-[#222226] bg-[#0F0F11] px-4 py-2 text-sm font-medium text-[#A1A1AA] transition-[border-color,color,background-color,transform] duration-200 hover:-translate-y-0.5 hover:border-[#3E3E46] hover:bg-[#151518] hover:text-[#F4F4F5]"
                  >
                    <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span className="truncate max-w-[220px] sm:max-w-none">{contact.email}</span>
                  </a>
                )}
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
