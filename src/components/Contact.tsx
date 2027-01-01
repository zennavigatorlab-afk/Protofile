import { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../config/portfolio';
import { Reveal } from './Reveal';

export function Contact() {
  const { contact } = PORTFOLIO_CONFIG;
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
            <p className="mt-5 max-w-md text-sm leading-relaxed text-[#A1A1AA]">
              {contact.note}
            </p>
          </Reveal>

          <Reveal delayMs={80} className="lg:col-span-6">
            <div className="divide-y divide-[#222226] border-y border-[#222226]">
              {/* Email row */}
              <div className="flex flex-col justify-between gap-3 py-6 sm:flex-row sm:items-center">
                <div>
                  <p className="text-xs font-medium text-[#787882]">Email</p>
                  {contact.email ? (
                    <a
                      href={`mailto:${contact.email}`}
                      className="mt-1 inline-block font-display text-lg font-medium text-[#F4F4F5] underline decoration-[#3F3F46] underline-offset-4 transition-colors duration-150 hover:decoration-[#F4F4F5]"
                    >
                      {contact.email}
                    </a>
                  ) : (
                    <p className="mt-1 font-display text-lg text-[#787882]">
                      Not configured yet
                    </p>
                  )}
                </div>

                {contact.email ? (
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex min-h-10 items-center gap-2 self-start rounded-md border border-[#2C2C32] px-4 py-2 text-xs font-medium text-[#F4F4F5] transition-colors duration-150 hover:border-[#4A4A54] hover:bg-[#151518] sm:self-auto"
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
                  <span className="text-xs text-[#787882]">
                    Edit email in portfolio.ts
                  </span>
                )}
              </div>

              {/* GitHub row */}
              <div className="flex flex-col justify-between gap-3 py-6 sm:flex-row sm:items-center">
                <div>
                  <p className="text-xs font-medium text-[#787882]">GitHub</p>
                  {contact.githubUrl ? (
                    <a
                      href={contact.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex items-center gap-1.5 font-display text-lg font-medium text-[#F4F4F5] underline decoration-[#3F3F46] underline-offset-4 transition-colors duration-150 hover:decoration-[#F4F4F5]"
                    >
                      <span>View GitHub profile</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ) : (
                    <p className="mt-1 font-display text-lg text-[#787882]">
                      Profile link pending
                    </p>
                  )}
                </div>
                {!contact.githubUrl && (
                  <span className="text-xs text-[#787882]">
                    Edit githubUrl in portfolio.ts
                  </span>
                )}
              </div>

              {/* LinkedIn row */}
              <div className="flex flex-col justify-between gap-3 py-6 sm:flex-row sm:items-center">
                <div>
                  <p className="text-xs font-medium text-[#787882]">LinkedIn</p>
                  {contact.linkedinUrl ? (
                    <a
                      href={contact.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex items-center gap-1.5 font-display text-lg font-medium text-[#F4F4F5] underline decoration-[#3F3F46] underline-offset-4 transition-colors duration-150 hover:decoration-[#F4F4F5]"
                    >
                      <span>View LinkedIn profile</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ) : (
                    <p className="mt-1 font-display text-lg text-[#787882]">
                      Profile link pending
                    </p>
                  )}
                </div>
                {!contact.linkedinUrl && (
                  <span className="text-xs text-[#787882]">
                    Edit linkedinUrl in portfolio.ts
                  </span>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
