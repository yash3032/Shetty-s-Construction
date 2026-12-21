import { useState } from 'react';
import {
  ArrowRight,
  Check,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  User,
} from 'lucide-react';
import { BUSINESS, buildWhatsAppUrl, type PageId } from '../data/business';
import { LocationMap } from '../components/LocationMap';

interface ContactPageProps {
  onNavigate: (page: PageId) => void;
}

export function ContactPage({ onNavigate }: ContactPageProps) {
  const [copiedField, setCopiedField] = useState<'phone' | 'email' | null>(null);

  const handleCopy = async (text: string, field: 'phone' | 'email') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2200);
    } catch {
      setCopiedField(null);
    }
  };

  return (
    <div className="bg-[#f8fafc] text-slate-900">
      {/* Header */}
      <section className="bg-[#0b1628] text-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <p className="text-sm font-medium text-[#f5b727] mb-3">Contact Us</p>
          <h1
            className="font-display font-bold tracking-tight text-balance max-w-3xl leading-[1.1]"
            style={{ fontSize: 'clamp(2rem, 4vw, 3.25rem)' }}
          >
            Connect with {BUSINESS.name}
          </h1>
          <p className="mt-5 text-base sm:text-lg text-slate-200 max-w-2xl leading-relaxed">
            Reach out directly to {BUSINESS.owner} by phone, WhatsApp, or email, or
            visit our office in Digha, Navi Mumbai to discuss your upcoming project.
          </p>
        </div>
      </section>

      {/* Details + Map */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Contact Cards Column */}
          <div className="lg:col-span-5 space-y-5">
            {/* Owner */}
            <div className="p-6 rounded-xl bg-white border border-slate-200">
              <div className="flex items-start gap-3.5">
                <User className="w-5 h-5 text-[#b87e00] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-medium text-slate-500">
                    Contact Person
                  </p>
                  <p className="font-display text-lg font-bold text-[#0b1628] mt-0.5">
                    {BUSINESS.owner}
                  </p>
                  <p className="text-sm text-slate-600 mt-0.5">
                    {BUSINESS.profession} · {BUSINESS.registrationType}
                  </p>
                </div>
              </div>
            </div>

            {/* Phone */}
            <div className="p-6 rounded-xl bg-white border border-slate-200 flex items-start justify-between gap-4">
              <div className="flex items-start gap-3.5">
                <Phone className="w-5 h-5 text-[#b87e00] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-medium text-slate-500">Mobile</p>
                  <a
                    href={`tel:+91${BUSINESS.mobileRaw}`}
                    className="font-display text-lg font-bold text-[#0b1628] hover:text-[#8a5e00] transition-colors mt-0.5 block tabular-nums"
                  >
                    {BUSINESS.mobileDisplay}
                  </a>
                  <p className="text-xs text-slate-500 mt-1">
                    Tap to call directly
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(BUSINESS.mobileRaw, 'phone')}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors shrink-0 cursor-pointer"
              >
                {copiedField === 'phone' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-700" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    Copy
                  </>
                )}
              </button>
            </div>

            {/* Email */}
            <div className="p-6 rounded-xl bg-white border border-slate-200 flex items-start justify-between gap-4">
              <div className="flex items-start gap-3.5 min-w-0">
                <Mail className="w-5 h-5 text-[#b87e00] shrink-0 mt-0.5" />
                <div className="min-w-0">
                  <p className="text-xs font-medium text-slate-500">Email</p>
                  <a
                    href={`mailto:${BUSINESS.email}`}
                    className="font-display text-base font-bold text-[#0b1628] hover:text-[#8a5e00] transition-colors mt-0.5 block break-all"
                  >
                    {BUSINESS.email}
                  </a>
                  <p className="text-xs text-slate-500 mt-1">
                    For drawings, tenders &amp; written inquiries
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(BUSINESS.email, 'email')}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors shrink-0 cursor-pointer"
              >
                {copiedField === 'email' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-700" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    Copy
                  </>
                )}
              </button>
            </div>

            {/* Office Address */}
            <div className="p-6 rounded-xl bg-white border border-slate-200">
              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-[#b87e00] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-medium text-slate-500">
                    Office Address
                  </p>
                  <p className="text-sm sm:text-base font-semibold text-[#0b1628] mt-0.5 leading-snug">
                    {BUSINESS.addressLine1}
                  </p>
                  <p className="text-sm text-slate-600 mt-0.5">
                    {BUSINESS.addressLine2}
                  </p>
                </div>
              </div>
            </div>

            {/* Direct Actions */}
            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-[#15803d] text-white text-sm font-semibold hover:bg-[#166534] transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" />
                Chat on WhatsApp
              </a>
              <button
                type="button"
                onClick={() => onNavigate('quote')}
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-[#0b1628] text-white text-sm font-semibold hover:bg-[#1c3254] transition-colors whitespace-nowrap cursor-pointer"
              >
                Get a Quote
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Embedded Map */}
          <div className="lg:col-span-7">
            <h2 className="font-display text-xl font-bold text-[#0b1628] mb-4">
              Find us in Digha, Navi Mumbai
            </h2>
            <LocationMap />
          </div>
        </div>
      </section>
    </div>
  );
}
