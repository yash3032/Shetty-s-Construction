import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS, buildWhatsAppUrl, type PageId } from '../data/business';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

const FOOTER_PAGES: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'services', label: 'Services' },
  { id: 'projects', label: 'Projects' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'contact', label: 'Contact Us' },
  { id: 'quote', label: 'Get a Quote' },
];

export function Footer({ onNavigate }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#07101f] text-slate-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <div>
              <h2 className="font-display text-xl font-bold text-white tracking-tight">
                {BUSINESS.name}
              </h2>
              <p className="text-sm text-[#f5b727] font-medium mt-1">
                {BUSINESS.tagline}
              </p>
            </div>
            <p className="text-sm leading-relaxed text-slate-300 max-w-sm">
              {BUSINESS.registrationType} led by {BUSINESS.owner} ({BUSINESS.profession}).
              Delivering residential, commercial, civil engineering, renovation, and
              interior construction across Digha, Navi Mumbai.
            </p>
            <div className="pt-2">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[#f5b727] text-[#0b1628] text-sm font-semibold hover:bg-[#f9d46b] transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" />
                Chat on WhatsApp
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Pages Mirror */}
          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white tracking-wide mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5">
              {FOOTER_PAGES.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.id);
                    }}
                    className="text-sm text-slate-300 hover:text-[#f5b727] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="md:col-span-4 space-y-4">
            <h3 className="font-display text-sm font-semibold text-white tracking-wide">
              Office &amp; Contact
            </h3>
            <div className="space-y-3 text-sm">
              <p className="text-slate-200 font-medium">
                {BUSINESS.owner}{' '}
                <span className="text-slate-400 font-normal">· {BUSINESS.profession}</span>
              </p>
              <a
                href={`tel:+91${BUSINESS.mobileRaw}`}
                className="flex items-start gap-2.5 text-slate-300 hover:text-[#f5b727] transition-colors"
              >
                <Phone className="w-4 h-4 mt-0.5 shrink-0 text-[#f5b727]" />
                <span className="tabular-nums">{BUSINESS.mobileDisplay}</span>
              </a>
              <a
                href={`mailto:${BUSINESS.email}`}
                className="flex items-start gap-2.5 text-slate-300 hover:text-[#f5b727] transition-colors break-all"
              >
                <Mail className="w-4 h-4 mt-0.5 shrink-0 text-[#f5b727]" />
                <span>{BUSINESS.email}</span>
              </a>
              <div className="flex items-start gap-2.5 text-slate-300">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-[#f5b727]" />
                <span>
                  {BUSINESS.addressLine1}, {BUSINESS.addressLine2}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-400">
          <p>
            &copy; {year} {BUSINESS.name}. All rights reserved.
          </p>
          <p>
            {BUSINESS.registrationType} · {BUSINESS.cityRegion}
          </p>
        </div>
      </div>
    </footer>
  );
}
