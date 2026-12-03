import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { MusicPlayer } from './MusicPlayer';
import { ShareButton } from './ShareButton';

const NAV_LINKS = [
  { label: 'Invitation', href: '#invitation-message' },
  { label: 'Date', href: '#event-countdown' },
  { label: 'Ceremony', href: '#church-ceremony' },
  { label: 'Reception', href: '#reception' },
  { label: 'RSVP', href: '#rsvp' },
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-[#D8C49D]/40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Monogram */}
        <a
          href="#hero"
          className="font-heading text-lg sm:text-xl font-semibold tracking-[0.18em] text-[#493A2A] hover:text-[#C5A46D] transition-colors whitespace-nowrap"
        >
          R <span className="text-[#C5A46D] font-script text-2xl mx-0.5">&amp;</span> E
        </a>

        {/* Desktop Nav Links */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs font-medium tracking-[0.18em] uppercase text-[#493A2A]/80 hover:text-[#493A2A] transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-[#C5A46D] hover:after:w-full after:transition-all after:duration-300"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          <MusicPlayer compact />
          <div className="hidden sm:block">
            <ShareButton variant="minimal" />
          </div>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden p-2 rounded-md text-[#493A2A] hover:bg-[#FAFAFA] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A46D] cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-[#D8C49D]/30 px-6 py-5 space-y-4">
          <nav aria-label="Mobile Navigation" className="flex flex-col space-y-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="text-xs tracking-[0.2em] uppercase text-[#493A2A] py-1.5 border-b border-[#FAFAFA] hover:text-[#C5A46D] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="pt-2">
            <ShareButton variant="minimal" className="w-full justify-center py-2.5" />
          </div>
        </div>
      )}
    </header>
  );
};
