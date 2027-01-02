import { ArrowUp, Mail } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../config/portfolio';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';

export function Footer() {
  const { identity, footerNavigation, socials, contact } = PORTFOLIO_CONFIG;
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#222226] bg-[#070708]">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          {/* Identity, direct email link & automatic year */}
          <div className="space-y-1.5">
            <p className="font-display text-sm font-semibold tracking-[0.06em] text-[#F4F4F5]">
              {identity.brand} — {identity.role}
            </p>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#787882]">
              <span>
                © {currentYear} {identity.fullName}. All rights reserved.
              </span>
              {contact.email && (
                <>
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
                </>
              )}
            </div>
          </div>

          {/* Navigation + Social & Email Icons + Back to top */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
            <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-y-2 text-xs text-[#A1A1AA]">
              {footerNavigation.map((item, idx) => (
                <span key={item.href} className="inline-flex items-center">
                  {idx > 0 && (
                    <span aria-hidden="true" className="mx-2.5 text-[#3F3F46]">
                      |
                    </span>
                  )}
                  <a
                    href={item.href}
                    className="whitespace-nowrap transition-colors duration-150 hover:text-[#F4F4F5]"
                  >
                    {item.label}
                  </a>
                </span>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              {contact.email && (
                <a
                  href={`mailto:${contact.email}`}
                  aria-label={`Email Prasanna at ${contact.email}`}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#222226] bg-[#0F0F11] text-[#A1A1AA] transition-[border-color,color,background-color,transform] duration-150 hover:-translate-y-0.5 hover:border-[#3E3E46] hover:bg-[#151518] hover:text-[#F4F4F5]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </a>
              )}

              <a
                href={socials.github.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Prasanna on GitHub (opens in a new tab)"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#222226] bg-[#0F0F11] text-[#A1A1AA] transition-[border-color,color,background-color,transform] duration-150 hover:-translate-y-0.5 hover:border-[#3E3E46] hover:bg-[#151518] hover:text-[#F4F4F5]"
              >
                <GitHubIcon className="h-4 w-4" />
              </a>

              <a
                href={socials.linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Prasanna on LinkedIn (opens in a new tab)"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#222226] bg-[#0F0F11] text-[#A1A1AA] transition-[border-color,color,background-color,transform] duration-150 hover:-translate-y-0.5 hover:border-[#3E3E46] hover:bg-[#151518] hover:text-[#F4F4F5]"
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={scrollToTop}
                aria-label="Back to top"
                className="inline-flex h-9 items-center gap-1.5 rounded-md border border-[#222226] bg-[#0F0F11] px-3 text-xs font-medium text-[#A1A1AA] transition-[border-color,color,background-color,transform] duration-150 hover:-translate-y-0.5 hover:border-[#3E3E46] hover:bg-[#151518] hover:text-[#F4F4F5]"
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
