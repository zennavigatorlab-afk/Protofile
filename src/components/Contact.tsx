import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../config/portfolio';
import { Reveal } from './Reveal';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';

export function Contact() {
  const { contact, socials } = PORTFOLIO_CONFIG;
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    if (!contact.email) return;
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="bg-[#070708]">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-6">
            <p className="text-sm font-medium text-[#787882]">Contact</p>
            <h2 className="mt-4 font-display text-[clamp(1.75rem,3.4vw,2.75rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-[#F4F4F5] [text-wrap:balance]">
              {contact.heading}
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
              {contact.message}
            </p>
          </Reveal>

          <Reveal delayMs={80} className="lg:col-span-6">
            <div className="divide-y divide-[#222226] border-y border-[#222226]">
              {/* GitHub row */}
              <div className="flex flex-col justify-between gap-4 py-6 sm:flex-row sm:items-center">
                <div className="flex items-center gap-3.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#222226] bg-[#0F0F11] text-[#F4F4F5]">
                    <GitHubIcon className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-medium text-[#787882]">
                      {socials.github.label}
                    </p>
                    <p className="mt-0.5 font-display text-base font-medium text-[#F4F4F5]">
                      github.com/{socials.github.handle}
                    </p>
                  </div>
                </div>

                <a
                  href={socials.github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit Prasanna on GitHub (opens in a new tab)"
                  className="inline-flex min-h-10 items-center gap-2 self-start rounded-md border border-[#2C2C32] bg-[#0F0F11] px-4 py-2 text-xs font-medium text-[#F4F4F5] transition-[border-color,background-color,transform] duration-150 hover:-translate-y-0.5 hover:border-[#4A4A54] hover:bg-[#151518] sm:self-auto"
                >
                  <span>Open profile</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>

              {/* LinkedIn row */}
              <div className="flex flex-col justify-between gap-4 py-6 sm:flex-row sm:items-center">
                <div className="flex items-center gap-3.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#222226] bg-[#0F0F11] text-[#F4F4F5]">
                    <LinkedInIcon className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-medium text-[#787882]">
                      {socials.linkedin.label}
                    </p>
                    <p className="mt-0.5 font-display text-base font-medium text-[#F4F4F5]">
                      linkedin.com/in/{socials.linkedin.handle}
                    </p>
                  </div>
                </div>

                <a
                  href={socials.linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit Prasanna on LinkedIn (opens in a new tab)"
                  className="inline-flex min-h-10 items-center gap-2 self-start rounded-md border border-[#2C2C32] bg-[#0F0F11] px-4 py-2 text-xs font-medium text-[#F4F4F5] transition-[border-color,background-color,transform] duration-150 hover:-translate-y-0.5 hover:border-[#4A4A54] hover:bg-[#151518] sm:self-auto"
                >
                  <span>Open profile</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>

              {/* Editable Email row */}
              <div className="flex flex-col justify-between gap-4 py-6 sm:flex-row sm:items-center">
                <div className="flex items-center gap-3.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#222226] bg-[#0F0F11] text-[#A1A1AA]">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-medium text-[#787882]">Email</p>
                    {contact.email ? (
                      <a
                        href={`mailto:${contact.email}`}
                        className="mt-0.5 inline-block font-display text-base font-medium text-[#F4F4F5] underline decoration-[#3F3F46] underline-offset-4 transition-colors duration-150 hover:decoration-[#F4F4F5]"
                      >
                        {contact.email}
                      </a>
                    ) : (
                      <p className="mt-0.5 text-sm text-[#787882]">
                        Editable in src/config/portfolio.ts
                      </p>
                    )}
                  </div>
                </div>

                {contact.email ? (
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex min-h-10 items-center gap-2 self-start rounded-md border border-[#2C2C32] bg-[#0F0F11] px-4 py-2 text-xs font-medium text-[#F4F4F5] transition-[border-color,background-color,transform] duration-150 hover:-translate-y-0.5 hover:border-[#4A4A54] hover:bg-[#151518] sm:self-auto"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy email</span>
                      </>
                    )}
                  </button>
                ) : (
                  <span className="text-xs text-[#787882]">Not published yet</span>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
