import { ArrowRight, Check } from 'lucide-react';
import {
  BUSINESS,
  PROCESS_STEPS,
  SERVICES,
  type PageId,
} from '../data/business';
import { ArchitecturalImage } from '../components/ArchitecturalImage';

interface ServicesPageProps {
  onNavigate: (page: PageId, preselectedService?: string) => void;
}

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  return (
    <div className="bg-[#f8fafc] text-slate-900">
      {/* Header Band */}
      <section className="bg-[#0b1628] text-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <p className="text-sm font-medium text-[#f5b727] mb-3">Our Services</p>
          <h1
            className="font-display font-bold tracking-tight text-balance max-w-3xl leading-[1.1]"
            style={{ fontSize: 'clamp(2rem, 4vw, 3.25rem)' }}
          >
            Civil construction and engineering services tailored to your site
          </h1>
          <p className="mt-5 text-base sm:text-lg text-slate-200 max-w-2xl leading-relaxed">
            From structural planning and new residential or commercial builds to
            repairs, renovations, and turnkey interior fit-outs across Navi Mumbai.
          </p>
        </div>
      </section>

      {/* Detailed Service Rows */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-20">
        <div className="space-y-10">
          {SERVICES.map((service, idx) => {
            const hasImage = Boolean(service.image);
            const reverse = idx % 2 === 1;

            return (
              <article
                key={service.id}
                className="rounded-xl bg-white border border-slate-200 overflow-hidden"
              >
                <div
                  className={`grid grid-cols-1 ${
                    hasImage ? 'lg:grid-cols-12' : ''
                  } items-stretch`}
                >
                  {hasImage && (
                    <div
                      className={`lg:col-span-5 min-h-[260px] bg-[#0b1628] ${
                        reverse ? 'lg:order-2' : 'lg:order-1'
                      }`}
                    >
                      <ArchitecturalImage
                        src={service.image!}
                        alt={service.imageAlt || service.title}
                        className="w-full h-full object-cover"
                        objectPosition={service.imagePosition}
                      />
                    </div>
                  )}

                  <div
                    className={`${
                      hasImage ? 'lg:col-span-7' : ''
                    } p-7 sm:p-9 lg:p-10 flex flex-col justify-between ${
                      reverse ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <div>
                      <p className="font-mono text-xs text-[#8a5e00] mb-2 tabular-nums">
                        {service.index}. Civil Construction Scope
                      </p>
                      <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0b1628] tracking-tight">
                        {service.title}
                      </h2>
                      <p className="mt-3 text-base text-slate-600 leading-relaxed max-w-2xl">
                        {service.description}
                      </p>

                      <div className="mt-6 pt-6 border-t border-slate-200">
                        <p className="text-xs font-semibold text-[#0b1628] mb-3">
                          Typical Scope of Work
                        </p>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {service.deliverables.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 text-sm text-slate-700"
                            >
                              <Check className="w-4 h-4 text-[#b87e00] shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-7 pt-5 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <p className="text-xs text-slate-500">
                        Ideal for:{' '}
                        <span className="text-slate-700 font-medium">
                          {service.idealFor}
                        </span>
                      </p>
                      <button
                        type="button"
                        onClick={() => onNavigate('quote', service.title)}
                        className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-[#0b1628] text-white text-sm font-semibold hover:bg-[#1c3254] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Request Quote
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Execution Process */}
      <section className="bg-[#0b1628] text-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-medium text-[#f5b727] mb-2">
              Project Workflow
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
              From initial site visit to completed handover
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {PROCESS_STEPS.map((item) => (
              <div key={item.step} className="pt-5 border-t border-white/15">
                <p className="font-mono text-xs text-[#f5b727] mb-2 tabular-nums">
                  {item.step}
                </p>
                <h3 className="font-display text-lg font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-sm text-slate-300">
              Speak directly with {BUSINESS.owner} to discuss scope and site feasibility.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('quote')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-[#f5b727] text-[#0b1628] text-sm font-semibold hover:bg-[#f9d46b] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Schedule Site Consultation
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
