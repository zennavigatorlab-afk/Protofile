import { ArrowUp, Mail } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../config/portfolio';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';

export function Footer() {
  const { identity, navigation, socials, contact } = PORTFOLIO_CONFIG;
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#202025] bg-[#060607]">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-12 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          {/* Identity, domain, direct email link & automatic year */}
          <div className="space-y-2">
            <p className="font-display text-sm font-semibold tracking-[0.06em] text-[#F4F4F5]">
              {identity.brand} — {identity.role}
              <span className="mx-2 font-normal text-[#3F3F46]" aria-hidden="true">
                ·
              </span>
              <span className="font-medium text-[#A1A1AA]">
                {identity.studioBrand}
              </span>
            </p>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-[#767680]">
              <span>
                © {currentYear} {identity.fullName}. All rights reserved.
              </span>
              <span aria-hidden="true" className="text-[#3F3F46]">
                ·
              </span>
              <a
                href={identity.websiteUrl}
                className="text-[#A1A1AA] transition-colors duration-150 hover:text-[#F4F4F5]"
              >
                zenlabdev.vercel.app
              </a>
              <span aria-hidden="true" className="text-[#3F3F46]">
                ·
              </span>
              <a
                href={`mailto:${contact.email}`}
                className="inline-flex items-center gap-1.5 text-[#A1A1AA] transition-colors duration-150 hover:text-[#F4F4F5]"
              >
                <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span className="break-all">{contact.email}</span>
              </a>
            </div>
          </div>

          {/* All 7 navigation links + Social & Email Icons + Back to top */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#A1A1AA]"
            >
              {navigation.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="whitespace-nowrap transition-colors duration-150 hover:text-[#F4F4F5]"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <a
                href={`mailto:${contact.email}`}
                aria-label={`Email Prasanna at ${contact.email}`}
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#202025] bg-[#0D0D10] text-[#A1A1AA] transition-[border-color,color,background-color,transform] duration-150 hover:-translate-y-0.5 hover:border-[#3A3A44] hover:bg-[#141418] hover:text-[#F4F4F5]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={socials.github.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Prasanna on GitHub (opens in a new tab)"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#202025] bg-[#0D0D10] text-[#A1A1AA] transition-[border-color,color,background-color,transform] duration-150 hover:-translate-y-0.5 hover:border-[#3A3A44] hover:bg-[#141418] hover:text-[#F4F4F5]"
              >
                <GitHubIcon className="h-4 w-4" />
              </a>

              <a
                href={socials.linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Prasanna on LinkedIn (opens in a new tab)"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#202025] bg-[#0D0D10] text-[#A1A1AA] transition-[border-color,color,background-color,transform] duration-150 hover:-translate-y-0.5 hover:border-[#3A3A44] hover:bg-[#141418] hover:text-[#F4F4F5]"
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={scrollToTop}
                aria-label="Back to top"
                className="inline-flex h-9 items-center gap-1.5 rounded-md border border-[#202025] bg-[#0D0D10] px-3 text-xs font-medium text-[#A1A1AA] transition-[border-color,color,background-color,transform] duration-150 hover:-translate-y-0.5 hover:border-[#3A3A44] hover:bg-[#141418] hover:text-[#F4F4F5]"
              >
                <span>Top</span>
                <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
