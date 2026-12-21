import { ArrowRight, MessageCircle } from 'lucide-react';
import {
  BUSINESS,
  CORE_VALUES,
  IMAGES,
  buildWhatsAppUrl,
  type PageId,
} from '../data/business';
import { ArchitecturalImage } from '../components/ArchitecturalImage';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
}

const COMPANY_FACTS = [
  { label: 'Company Name', value: BUSINESS.name },
  { label: 'Owner / Contact Person', value: BUSINESS.owner },
  { label: 'Profession', value: BUSINESS.profession },
  { label: 'Business Type', value: BUSINESS.registrationType },
  { label: 'Industry', value: BUSINESS.industry },
  { label: 'Location', value: `${BUSINESS.cityRegion}, Maharashtra` },
  { label: 'Office Address', value: BUSINESS.fullAddress },
  { label: 'Mobile', value: BUSINESS.mobileDisplay },
  { label: 'Email', value: BUSINESS.email },
];

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="bg-[#f8fafc] text-slate-900">
      {/* Header Band */}
      <section className="bg-[#0b1628] text-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <p className="text-sm font-medium text-[#f5b727] mb-3">About Us</p>
          <h1
            className="font-display font-bold tracking-tight text-balance max-w-3xl leading-[1.1]"
            style={{ fontSize: 'clamp(2rem, 4vw, 3.25rem)' }}
          >
            {BUSINESS.name} — {BUSINESS.tagline}
          </h1>
          <p className="mt-5 text-base sm:text-lg text-slate-200 max-w-2xl leading-relaxed">
            A civil construction company in Digha, Navi Mumbai focused on practical
            engineering, dependable workmanship, and clear client communication.
          </p>
        </div>
      </section>

      {/* Owner & Company Story */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center space-y-5">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0b1628] tracking-tight">
              Led directly by a civil engineer
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              {BUSINESS.name} is a civil construction business led by{' '}
              <strong className="text-[#0b1628] font-semibold">
                {BUSINESS.owner}
              </strong>
              , a civil engineer and government-registered civil contractor based in
              Digha, Navi Mumbai, Maharashtra.
            </p>
            <p className="text-base text-slate-600 leading-relaxed">
              The company aims to turn customers&apos; construction ideas into reality
              through quality construction, professional planning, and reliable
              services. Whether building a family residence, fitting out a commercial
              space, or restoring an existing building, every project receives direct
              technical oversight from site layout through handover.
            </p>
            <p className="text-base text-slate-600 leading-relaxed">
              With a clear focus on customer satisfaction, quality workmanship, and
              timely project coordination, {BUSINESS.name} works closely with
              homeowners, plot owners, and businesses throughout Navi Mumbai.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="h-full min-h-[300px] rounded-xl overflow-hidden bg-[#0b1628]">
              <ArchitecturalImage
                src={IMAGES.archDetail}
                alt="Architectural concrete and louver detail against deep navy sky"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Mission & Vision */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-8 rounded-xl bg-white border border-slate-200">
            <p className="text-xs font-medium text-[#8a5e00] mb-2">Purpose</p>
            <h3 className="font-display text-2xl font-bold text-[#0b1628] mb-3">
              Our Mission
            </h3>
            <p className="text-base text-slate-600 leading-relaxed">
              {BUSINESS.mission}
            </p>
          </div>

          <div className="p-8 rounded-xl bg-[#0b1628] text-white">
            <p className="text-xs font-medium text-[#f5b727] mb-2">Direction</p>
            <h3 className="font-display text-2xl font-bold text-white mb-3">
              Our Vision
            </h3>
            <p className="text-base text-slate-200 leading-relaxed">
              {BUSINESS.vision}
            </p>
          </div>
        </div>
      </section>

      {/* Core Working Principles */}
      <section className="bg-white border-y border-slate-200 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-medium text-[#8a5e00] mb-2">How We Work</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0b1628] tracking-tight">
              Standards carried onto every site
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {CORE_VALUES.map((val) => (
              <div key={val.index} className="pt-5 border-t border-slate-200">
                <p className="font-mono text-xs text-[#8a5e00] mb-2 tabular-nums">
                  {val.index}
                </p>
                <h3 className="font-display text-lg font-bold text-[#0b1628]">
                  {val.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Verified Company Profile Table */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4">
            <p className="text-sm font-medium text-[#8a5e00] mb-2">
              Company Profile
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0b1628] tracking-tight">
              Key business details
            </h2>
            <p className="mt-3 text-sm text-slate-600 leading-relaxed">
              Verified registration and office contact details for{' '}
              {BUSINESS.name}.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('quote')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#0b1628] text-white text-sm font-semibold hover:bg-[#1c3254] transition-colors whitespace-nowrap cursor-pointer"
              >
                Get a Quote
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md border border-slate-300 text-[#0b1628] text-sm font-semibold hover:bg-white transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 text-[#15803d]" />
                WhatsApp
              </a>
            </div>
          </div>

          <div className="lg:col-span-8 bg-white rounded-xl border border-slate-200 overflow-hidden">
            <dl className="divide-y divide-slate-200">
              {COMPANY_FACTS.map((row) => (
                <div
                  key={row.label}
                  className="px-6 py-4 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4"
                >
                  <dt className="text-sm font-medium text-slate-500">
                    {row.label}
                  </dt>
                  <dd className="sm:col-span-2 text-sm font-medium text-[#0b1628] tabular-nums">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
    </div>
  );
}
