import { useState } from 'react';
import { Download, ExternalLink } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../config/portfolio';
import { ResilientImage } from './ResilientImage';
import { Reveal } from './Reveal';

type NoticeKey = 'apk' | 'web' | null;

export function ZenCam() {
  const { zenCam } = PORTFOLIO_CONFIG;
  const [notice, setNotice] = useState<NoticeKey>(null);

  return (
    <section
      id="zen-cam"
      aria-labelledby="zen-cam-heading"
      className="border-b border-[#222226] bg-[#070708]"
    >
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
        <Reveal>
          <div className="group overflow-hidden rounded-2xl border border-[#222226] bg-[#0F0F11] transition-colors duration-200 hover:border-[#3A3A42]">
            <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
              {/* Visual frame */}
              <div className="overflow-hidden border-b border-[#222226] bg-[#0A0A0C] lg:col-span-5 lg:border-r lg:border-b-0">
                <ResilientImage
                  src={zenCam.image}
                  alt={zenCam.imageAlt}
                  fallbackTitle={zenCam.name}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03] lg:h-full lg:aspect-auto"
                />
              </div>

              {/* Project info & actions */}
              <div className="flex flex-col justify-center p-7 sm:p-10 lg:col-span-7 lg:p-12">
                <p className="text-xs font-medium text-[#787882]">
                  <span>Featured Project</span>
                  <span className="mx-2 text-[#3F3F46]" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-[#A1A1AA]">{zenCam.category}</span>
                </p>

                <h2
                  id="zen-cam-heading"
                  className="mt-4 font-display text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-[#F4F4F5]"
                >
                  {zenCam.name}
                </h2>

                <p className="mt-4 max-w-xl text-base leading-[1.7] text-[#A1A1AA] sm:text-lg">
                  {zenCam.description}
                </p>

                <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                  {/* 1. Download APK button */}
                  {zenCam.apkUrl ? (
                    <a
                      href={zenCam.apkUrl}
                      download
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-md bg-[#F4F4F5] px-6 py-3 text-sm font-medium text-[#070708] whitespace-nowrap shrink-0 transition-[background-color,transform] duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:bg-white active:translate-y-0 active:scale-[0.98]"
                    >
                      <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Download APK</span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() =>
                        setNotice((prev) => (prev === 'apk' ? null : 'apk'))
                      }
                      aria-expanded={notice === 'apk'}
                      className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-md bg-[#F4F4F5] px-6 py-3 text-sm font-medium text-[#070708] whitespace-nowrap shrink-0 transition-[background-color,transform] duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:bg-white active:translate-y-0 active:scale-[0.98]"
                    >
                      <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Download APK</span>
                    </button>
                  )}

                  {/* 2. Open Web App button */}
                  {zenCam.webAppUrl ? (
                    <a
                      href={zenCam.webAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-md border border-[#2C2C32] bg-[#0B0B0D] px-6 py-3 text-sm font-medium text-[#F4F4F5] whitespace-nowrap shrink-0 transition-[border-color,background-color,transform] duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-[#4A4A54] hover:bg-[#151518] active:translate-y-0 active:scale-[0.98]"
                    >
                      <span>Open Web App</span>
                      <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() =>
                        setNotice((prev) => (prev === 'web' ? null : 'web'))
                      }
                      aria-expanded={notice === 'web'}
                      className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-md border border-[#2C2C32] bg-[#0B0B0D] px-6 py-3 text-sm font-medium text-[#F4F4F5] whitespace-nowrap shrink-0 transition-[border-color,background-color,transform] duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-[#4A4A54] hover:bg-[#151518] active:translate-y-0 active:scale-[0.98]"
                    >
                      <span>Open Web App</span>
                      <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </button>
                  )}
                </div>

                {/* Honest inline notice when URL placeholders have not been configured yet */}
                {notice && (
                  <p
                    role="status"
                    className="mt-5 text-sm leading-relaxed text-[#A1A1AA]"
                  >
                    {notice === 'apk' ? (
                      <>
                        APK download URL not added yet. Paste your real APK link into{' '}
                        <code className="font-mono text-xs text-[#F4F4F5]">
                          zenCam.apkUrl
                        </code>{' '}
                        inside{' '}
                        <code className="font-mono text-xs text-[#F4F4F5]">
                          src/config/portfolio.ts
                        </code>
                        .
                      </>
                    ) : (
                      <>
                        Web app URL not added yet. Paste your live ZEN CAM link into{' '}
                        <code className="font-mono text-xs text-[#F4F4F5]">
                          zenCam.webAppUrl
                        </code>{' '}
                        inside{' '}
                        <code className="font-mono text-xs text-[#F4F4F5]">
                          src/config/portfolio.ts
                        </code>
                        .
                      </>
                    )}
                  </p>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
