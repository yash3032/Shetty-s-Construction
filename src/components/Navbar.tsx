import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BUSINESS, type PageId } from '../data/business';

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

const NAV_LINKS: { id: PageId; label: string }[] = [
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'projects', label: 'Projects' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({ activePage, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSelect = (page: PageId) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 border-b ${
        scrolled
          ? 'bg-[#0b1628]/98 border-white/10 backdrop-blur-sm'
          : 'bg-[#0b1628] border-white/10'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleSelect('home');
          }}
          className="font-display text-lg font-bold tracking-tight text-white hover:text-[#f5b727] transition-colors whitespace-nowrap shrink-0"
        >
          {BUSINESS.name}
        </a>

        {/* Zone 2: 5 concise single-line text nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activePage === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleSelect(link.id);
                }}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                  isActive
                    ? 'text-[#f5b727]'
                    : 'text-slate-200 hover:text-white'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#f5b727] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleSelect('quote')}
            className="hidden md:inline-flex items-center justify-center px-5 py-2.5 rounded-md bg-[#f5b727] text-[#0b1628] text-sm font-semibold hover:bg-[#f9d46b] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Get a Quote
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md text-slate-100 hover:bg-white/10 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden bg-[#07101f] border-t border-white/10 px-5 py-4"
        >
          <div className="flex flex-col space-y-1">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                handleSelect('home');
              }}
              className={`px-3 py-3 rounded-md text-sm font-medium transition-colors ${
                activePage === 'home'
                  ? 'text-[#f5b727] bg-white/5'
                  : 'text-slate-200 hover:bg-white/5'
              }`}
            >
              Home
            </a>
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleSelect(link.id);
                }}
                className={`px-3 py-3 rounded-md text-sm font-medium transition-colors ${
                  activePage === link.id
                    ? 'text-[#f5b727] bg-white/5'
                    : 'text-slate-200 hover:bg-white/5'
                }`}
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => handleSelect('quote')}
              className="mt-2 w-full inline-flex items-center justify-center px-5 py-3 rounded-md bg-[#f5b727] text-[#0b1628] text-sm font-semibold hover:bg-[#f9d46b] transition-colors cursor-pointer"
            >
              Get a Quote
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
