import { ArrowUp } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../config/portfolio';

export function Footer() {
  const { identity, navigation } = PORTFOLIO_CONFIG;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#222226] bg-[#070708]">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#A1A1AA]">
          <span className="font-display font-semibold tracking-[0.12em] text-[#F4F4F5]">
            {identity.brand}
          </span>
          <span aria-hidden="true" className="text-[#52525B]">
            ·
          </span>
          <span>
            © {identity.copyrightYear} {identity.fullName}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-xs text-[#787882] transition-colors duration-150 hover:text-[#F4F4F5]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex min-h-9 items-center gap-1.5 text-xs font-medium text-[#A1A1AA] transition-colors duration-150 hover:text-[#F4F4F5]"
          >
            <span>Top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
