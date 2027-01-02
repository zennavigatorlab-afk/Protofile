import { useMemo, useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../config/portfolio';
import { Reveal } from './Reveal';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';

export function Contact() {
  const { contact, socials } = PORTFOLIO_CONFIG;
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [draftedNote, setDraftedNote] = useState(false);

  const mailtoHref = useMemo(() => {
    const trimmedSubject = subject.trim() || 'Hello Prasanna';
    const bodyLines = [
      message.trim() || 'Hi Prasanna,',
      '',
      senderName.trim() ? `— ${senderName.trim()}` : '',
    ].filter((line, idx, arr) => line !== '' || idx < arr.length - 1);

    const params = new URLSearchParams();
    params.set('subject', trimmedSubject);
    params.set('body', bodyLines.join('\n'));
    return `mailto:${contact.email}?${params.toString()}`;
  }, [contact.email, senderName, subject, message]);

  const handleCopyEmail = async () => {
    if (!contact.email) return;

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(contact.email);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = contact.email;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleComposeSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    window.location.href = mailtoHref;
    setDraftedNote(true);
  };

  return (
    <section id="contact" className="bg-[#060607]">
      <div className="chapter-space mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left column: Heading, quick email CTAs & direct channels */}
          <Reveal className="lg:col-span-6">
            <p className="text-sm font-medium text-[#767680]">Contact</p>
            <h2 className="mt-4 font-display text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-[#F4F4F5] [text-wrap:balance]">
              {contact.heading}
            </h2>
            <p className="mt-5 max-w-md text-sm leading-[1.72] text-[#A1A1AA] sm:text-base">
              {contact.message}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${contact.email}`}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-[#F4F4F5] px-5 py-2.5 text-sm font-medium text-[#060607] whitespace-nowrap shrink-0 transition-[background-color,transform] duration-150 hover:-translate-y-0.5 hover:bg-white active:translate-y-0"
              >
                <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Send Me an Email</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label={`Copy email address ${contact.email}`}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-[#2C2C34] bg-[#0D0D10] px-4 py-2.5 text-sm font-medium text-[#F4F4F5] whitespace-nowrap shrink-0 transition-[border-color,background-color,transform] duration-150 hover:-translate-y-0.5 hover:border-[#4A4A54] hover:bg-[#141418]"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>

            <div className="mt-10 divide-y divide-[#202025] border-y border-[#202025]">
              {/* Email row */}
              <div className="flex flex-col justify-between gap-3 py-5 sm:flex-row sm:items-center">
                <div className="flex min-w-0 items-center gap-3.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#202025] bg-[#0D0D10] text-[#F4F4F5]">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#767680]">Email</p>
                    <a
                      href={`mailto:${contact.email}`}
                      className="mt-0.5 block break-all font-display text-sm font-medium text-[#F4F4F5] underline decoration-[#3F3F46] underline-offset-4 transition-colors duration-150 hover:decoration-[#F4F4F5] sm:text-base"
                    >
                      {contact.email}
                    </a>
                  </div>
                </div>

                <a
                  href={`mailto:${contact.email}`}
                  className="inline-flex min-h-9 shrink-0 items-center gap-1.5 self-start text-xs font-medium text-[#A1A1AA] transition-colors duration-150 hover:text-[#F4F4F5] sm:self-auto"
                >
                  <span>Open mail</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>

              {/* GitHub row */}
              <div className="flex flex-col justify-between gap-3 py-5 sm:flex-row sm:items-center">
                <div className="flex min-w-0 items-center gap-3.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#202025] bg-[#0D0D10] text-[#F4F4F5]">
                    <GitHubIcon className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#767680]">
                      {socials.github.label}
                    </p>
                    <p className="mt-0.5 truncate font-display text-sm font-medium text-[#F4F4F5] sm:text-base">
                      github.com/{socials.github.handle}
                    </p>
                  </div>
                </div>

                <a
                  href={socials.github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit Prasanna on GitHub (opens in a new tab)"
                  className="inline-flex min-h-9 shrink-0 items-center gap-1.5 self-start text-xs font-medium text-[#A1A1AA] transition-colors duration-150 hover:text-[#F4F4F5] sm:self-auto"
                >
                  <span>Open profile</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>

              {/* LinkedIn row */}
              <div className="flex flex-col justify-between gap-3 py-5 sm:flex-row sm:items-center">
                <div className="flex min-w-0 items-center gap-3.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#202025] bg-[#0D0D10] text-[#F4F4F5]">
                    <LinkedInIcon className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#767680]">
                      {socials.linkedin.label}
                    </p>
                    <p className="mt-0.5 truncate font-display text-sm font-medium text-[#F4F4F5] sm:text-base">
                      linkedin.com/in/{socials.linkedin.handle}
                    </p>
                  </div>
                </div>

                <a
                  href={socials.linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit Prasanna on LinkedIn (opens in a new tab)"
                  className="inline-flex min-h-9 shrink-0 items-center gap-1.5 self-start text-xs font-medium text-[#A1A1AA] transition-colors duration-150 hover:text-[#F4F4F5] sm:self-auto"
                >
                  <span>Open profile</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </Reveal>

          {/* Right column: Transparent mailto: email composer (no fake backend) */}
          <Reveal delayMs={80} className="lg:col-span-6">
            <form
              onSubmit={handleComposeSubmit}
              className="rounded-2xl border border-[#202025] bg-[#0D0D10] p-6 sm:p-8"
            >
              <div className="border-b border-[#202025] pb-5">
                <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-[#F4F4F5]">
                  Draft a message
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#767680]">
                  Opens directly in your default email app addressed to{' '}
                  <span className="text-[#A1A1AA]">{contact.email}</span>. No
                  data is sent to a hidden server.
                </p>
              </div>

              <div className="mt-6 space-y-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-[#A1A1AA]"
                  >
                    Your name (optional)
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={senderName}
                    onChange={(event) => {
                      setSenderName(event.target.value);
                      setDraftedNote(false);
                    }}
                    placeholder="Alex"
                    className="mt-2 min-h-11 w-full rounded-md border border-[#26262E] bg-[#060607] px-3.5 text-sm text-[#F4F4F5] placeholder:text-[#52525B] transition-colors duration-150 focus:border-[#4A4A54] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-medium text-[#A1A1AA]"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(event) => {
                      setSubject(event.target.value);
                      setDraftedNote(false);
                    }}
                    placeholder="Collaboration, project question, or feedback"
                    className="mt-2 min-h-11 w-full rounded-md border border-[#26262E] bg-[#060607] px-3.5 text-sm text-[#F4F4F5] placeholder:text-[#52525B] transition-colors duration-150 focus:border-[#4A4A54] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-[#A1A1AA]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={message}
                    onChange={(event) => {
                      setMessage(event.target.value);
                      setDraftedNote(false);
                    }}
                    placeholder="Share a quick note about your idea or question…"
                    className="mt-2 w-full resize-y rounded-md border border-[#26262E] bg-[#060607] px-3.5 py-3 text-sm leading-relaxed text-[#F4F4F5] placeholder:text-[#52525B] transition-colors duration-150 focus:border-[#4A4A54] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-[#F4F4F5] px-5 py-2.5 text-sm font-medium text-[#060607] transition-[background-color,transform] duration-150 hover:-translate-y-0.5 hover:bg-white active:translate-y-0"
                >
                  <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Open in Email App</span>
                </button>

                {draftedNote && (
                  <p className="text-xs text-[#A1A1AA]">
                    Ready in your email app — or copy the address directly.
                  </p>
                )}
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
