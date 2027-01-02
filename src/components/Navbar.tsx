import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../config/portfolio';

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState('#home');

  const centerLinks = PORTFOLIO_CONFIG.navigation.slice(0, 6);
  const contactLink = PORTFOLIO_CONFIG.navigation[6];

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = PORTFOLIO_CONFIG.navigation.map((item) => item.href.replace('#', ''));
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (!elements.length || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveHref(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const handleNavClick = (href: string) => {
    setActiveHref(href);
    setMenuOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled || menuOpen
          ? 'bg-[#060607]/92 backdrop-blur-md border-b border-[#202025]'
          : 'bg-[#060607]/80 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Single-element brand wordmark */}
        <a
          href="#home"
          onClick={() => handleNavClick('#home')}
          className="font-display text-base sm:text-lg font-semibold tracking-[0.14em] text-[#F4F4F5] whitespace-nowrap shrink-0 transition-opacity duration-150 hover:opacity-80"
        >
          {PORTFOLIO_CONFIG.identity.brand}
        </a>

        {/* Zone 2: Desktop primary navigation */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-6">
          {centerLinks.map((item) => {
            const isActive = activeHref === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={() => handleNavClick(item.href)}
                aria-current={isActive ? 'location' : undefined}
                className={`relative py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive
                    ? 'text-[#F4F4F5]'
                    : 'text-[#A1A1AA] hover:text-[#F4F4F5]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-px bg-[#F4F4F5] origin-left transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action on desktop + mobile toggle */}
        <div className="flex items-center shrink-0">
          <a
            href={contactLink.href}
            onClick={() => handleNavClick(contactLink.href)}
            className="hidden lg:inline-flex items-center justify-center rounded-md bg-[#F4F4F5] px-4 py-2 text-sm font-medium text-[#060607] whitespace-nowrap shrink-0 transition-[background-color,transform] duration-150 hover:bg-white active:scale-[0.98]"
          >
            {contactLink.label}
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#202025] text-[#F4F4F5] transition-colors duration-150 hover:border-[#34343C] hover:bg-[#0D0D10] lg:hidden"
          >
            <span className="relative h-5 w-5">
              <Menu
                className={`absolute inset-0 h-5 w-5 transition-[opacity,transform] duration-200 ${
                  menuOpen ? 'opacity-0 rotate-45 scale-75' : 'opacity-100 rotate-0 scale-100'
                }`}
              />
              <X
                className={`absolute inset-0 h-5 w-5 transition-[opacity,transform] duration-200 ${
                  menuOpen ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-45 scale-75'
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Smoothly animated mobile / tablet navigation drawer */}
      <div
        id="mobile-navigation"
        aria-hidden={!menuOpen}
        className={`grid overflow-hidden transition-[grid-template-rows,opacity] duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] lg:hidden ${
          menuOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0 pointer-events-none'
        }`}
      >
        <nav
          aria-label="Mobile navigation"
          className="min-h-0 border-t border-[#202025] bg-[#060607] px-5"
        >
          <div
            className={`flex flex-col divide-y divide-[#18181C] py-3 transition-transform duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              menuOpen ? 'translate-y-0' : '-translate-y-2'
            }`}
          >
            {PORTFOLIO_CONFIG.navigation.map((item) => {
              const isActive = activeHref === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  tabIndex={menuOpen ? 0 : -1}
                  onClick={() => handleNavClick(item.href)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`flex min-h-12 items-center justify-between py-2 text-base font-medium transition-colors duration-150 ${
                    isActive
                      ? 'text-[#F4F4F5]'
                      : 'text-[#A1A1AA] hover:text-[#F4F4F5]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="text-xs text-[#767680]">Current</span>
                  )}
                </a>
              );
            })}
          </div>
        </nav>
      </div>
    </header>
  );
}
