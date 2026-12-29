import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { STUDIO_CONTACT } from '../data/salonData';

interface HeaderProps {
  selectedCount: number;
  onOpenBooking: () => void;
}

const NAV_LINKS = [
  { href: '#collections', label: 'Collections' },
  { href: '#packages', label: 'Packages' },
  { href: '#prices', label: 'Prices' },
  { href: '#contact', label: 'Contact' },
];

export function Header({ selectedCount, onOpenBooking }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-canvas/95 backdrop-blur-sm border-b border-hairline">
      <div className="max-w-[1240px] mx-auto px-6 md:px-10 h-16 md:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element display wordmark */}
        <a
          href="#top"
          className="font-display text-2xl md:text-[26px] font-medium tracking-tight text-obsidian whitespace-nowrap shrink-0"
        >
          {STUDIO_CONTACT.brandName}
        </a>

        {/* Zone 2: 4 concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-[13px] font-medium tracking-wide text-espresso"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-obsidian hover:text-obsidian transition-colors duration-150"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenBooking}
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 text-[13px] font-medium text-surface bg-obsidian hover:bg-espresso transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Book Visit</span>
            {selectedCount > 0 && (
              <span className="tabular-nums text-bronze-light">({selectedCount})</span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-obsidian hover:bg-stone transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation sheet */}
      {mobileOpen && (
        <div className="md:hidden border-t border-hairline bg-canvas px-6 py-5 space-y-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block py-3 text-[15px] font-medium text-espresso border-b border-hairline/70 last:border-b-0"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenBooking();
            }}
            className="mt-4 w-full py-3.5 text-[14px] font-medium text-surface bg-obsidian cursor-pointer"
          >
            Book Visit{selectedCount > 0 ? ` (${selectedCount})` : ''}
          </button>
        </div>
      )}
    </header>
  );
}
