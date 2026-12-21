import { ArrowRight, ArrowUpRight, MessageCircle } from 'lucide-react';
import {
  BUSINESS,
  GALLERY_ITEMS,
  IMAGES,
  PROJECTS,
  SERVICES,
  buildWhatsAppUrl,
  type PageId,
} from '../data/business';
import { ArchitecturalImage } from '../components/ArchitecturalImage';

interface HomePageProps {
  onNavigate: (page: PageId, preselectedService?: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const featuredProjects = PROJECTS.slice(0, 3);
  const previewGallery = GALLERY_ITEMS.slice(0, 4);

  return (
    <div className="bg-[#f8fafc] text-slate-900">
      {/* 1. Hero Section — Single Dominant Architectural Visual */}
      <section className="relative bg-[#0b1628] overflow-hidden">
        <div className="absolute inset-0">
          <ArchitecturalImage
            src={IMAGES.heroBuilding}
            alt="Modern residential and commercial building illuminated at twilight"
            className="w-full h-full object-cover object-center"
            loading="eager"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#07101f]/95 via-[#0b1628]/80 to-[#0b1628]/35"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#07101f]/85 via-transparent to-[#07101f]/30"
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 pt-20 pb-20 sm:pt-28 sm:pb-28 lg:pt-32 lg:pb-32">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#f5b727] tracking-wide mb-4">
              {BUSINESS.tagline} <span className="text-slate-400 mx-1.5" aria-hidden="true">·</span>{' '}
              <span className="text-slate-200">{BUSINESS.cityRegion}</span>
            </p>

            <h1
              className="font-display font-bold text-white tracking-tight text-balance leading-[1.08]"
              style={{ fontSize: 'clamp(2.35rem, 4.4vw, 3.85rem)' }}
            >
              Building your dreams into strong, lasting structures
            </h1>

            <p className="mt-6 text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl">
              {BUSINESS.name} is a government-registered civil contractor led by
              Civil Engineer {BUSINESS.owner}. From foundation engineering to
              complete residential and commercial delivery.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => onNavigate('quote')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md bg-[#f5b727] text-[#0b1628] text-sm font-semibold hover:bg-[#f9d46b] transition-colors whitespace-nowrap cursor-pointer"
              >
                Get a Quote
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="inline-flex items-center gap-1.5 py-2 text-sm font-medium text-white border-b border-white/40 hover:border-[#f5b727] hover:text-[#f5b727] transition-colors whitespace-nowrap cursor-pointer"
              >
                Explore Services
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Verified Credential Strip — Full-Width Row Below Hero */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200">
            <div className="py-6 sm:pr-6">
              <p className="text-xs font-medium text-[#8a5e00] mb-1">Registration</p>
              <p className="font-display text-sm sm:text-base font-semibold text-[#0b1628]">
                Government Registered Contractor
              </p>
            </div>
            <div className="py-6 sm:px-6">
              <p className="text-xs font-medium text-[#8a5e00] mb-1">Leadership</p>
              <p className="font-display text-sm sm:text-base font-semibold text-[#0b1628]">
                {BUSINESS.owner}, {BUSINESS.profession}
              </p>
            </div>
            <div className="py-6 sm:pr-6 lg:px-6">
              <p className="text-xs font-medium text-[#8a5e00] mb-1">Head Office</p>
              <p className="font-display text-sm sm:text-base font-semibold text-[#0b1628]">
                {BUSINESS.cityRegion}, Maharashtra
              </p>
            </div>
            <div className="py-6 sm:pl-6">
              <p className="text-xs font-medium text-[#8a5e00] mb-1">Direct Line</p>
              <a
                href={`tel:+91${BUSINESS.mobileRaw}`}
                className="font-display text-sm sm:text-base font-semibold text-[#0b1628] hover:text-[#b87e00] transition-colors tabular-nums"
              >
                {BUSINESS.mobileDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. About & Leadership Split */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-sm font-medium text-[#8a5e00] mb-3">
              About {BUSINESS.name}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0b1628] tracking-tight text-balance leading-[1.15]">
              Dependable civil engineering grounded in practical execution
            </h2>
            <p className="mt-5 text-base text-slate-600 leading-relaxed">
              Led by {BUSINESS.owner}, a civil engineer and government-registered civil
              contractor based in Digha, Navi Mumbai, {BUSINESS.name} turns client
              plans into well-engineered spaces through disciplined planning, honest
              material standards, and attentive site supervision.
            </p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6 pt-8 border-t border-slate-200">
              <div>
                <h3 className="font-display text-base font-semibold text-[#0b1628] mb-2">
                  Our Mission
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {BUSINESS.mission}
                </p>
              </div>
              <div>
                <h3 className="font-display text-base font-semibold text-[#0b1628] mb-2">
                  Our Vision
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {BUSINESS.vision}
                </p>
              </div>
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#0b1628] border-b-2 border-[#f5b727] pb-1 hover:text-[#8a5e00] transition-colors cursor-pointer"
              >
                Read More About Us
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full min-h-[340px] rounded-xl overflow-hidden bg-[#0b1628]">
              <ArchitecturalImage
                src={IMAGES.civilSite}
                alt="Indian civil engineer and site team reviewing RCC reinforcement and blueprints"
                className="w-full h-full object-cover"
                objectPosition="object-center"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Core Services — Asymmetric Bento Grid */}
      <section className="bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#8a5e00] mb-3">
                Core Capabilities
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0b1628] tracking-tight text-balance">
                Civil construction services under one roof
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0b1628] hover:text-[#8a5e00] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              View All Services
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Marquee Card 1 */}
            <div
              role="button"
              tabIndex={0}
              onClick={() => onNavigate('quote', SERVICES[0].title)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onNavigate('quote', SERVICES[0].title);
                }
              }}
              className="group md:col-span-7 rounded-xl overflow-hidden border border-slate-200 bg-[#f8fafc] flex flex-col cursor-pointer hover:border-[#e09f10] transition-colors"
            >
              <div className="h-60 sm:h-72 overflow-hidden bg-[#0b1628]">
                <ArchitecturalImage
                  src={SERVICES[0].image!}
                  alt={SERVICES[0].imageAlt!}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </div>
              <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between">
                <div>
                  <p className="font-mono text-xs text-[#8a5e00] mb-2 tabular-nums">
                    {SERVICES[0].index}. Residential
                  </p>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0b1628]">
                    {SERVICES[0].title}
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
                    {SERVICES[0].description}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0b1628] group-hover:text-[#8a5e00] transition-colors">
                  Inquire for Residential
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>
            </div>

            {/* Marquee Card 2 */}
            <div
              role="button"
              tabIndex={0}
              onClick={() => onNavigate('quote', SERVICES[1].title)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onNavigate('quote', SERVICES[1].title);
                }
              }}
              className="group md:col-span-5 rounded-xl overflow-hidden border border-slate-200 bg-[#f8fafc] flex flex-col cursor-pointer hover:border-[#e09f10] transition-colors"
            >
              <div className="h-60 sm:h-72 overflow-hidden bg-[#0b1628]">
                <ArchitecturalImage
                  src={SERVICES[1].image!}
                  alt={SERVICES[1].imageAlt!}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </div>
              <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between">
                <div>
                  <p className="font-mono text-xs text-[#8a5e00] mb-2 tabular-nums">
                    {SERVICES[1].index}. Commercial
                  </p>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0b1628]">
                    {SERVICES[1].title}
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                    {SERVICES[1].summary} Built around efficient floor plates, durable
                    finishes, and steady schedules.
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0b1628] group-hover:text-[#8a5e00] transition-colors">
                  Inquire for Commercial
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>
            </div>

            {/* Remaining 4 Services — Clean Editorial Row */}
            {SERVICES.slice(2).map((service) => (
              <div
                key={service.id}
                role="button"
                tabIndex={0}
                onClick={() => onNavigate('services')}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onNavigate('services');
                  }
                }}
                className="group md:col-span-6 lg:col-span-3 p-6 rounded-xl border border-slate-200 bg-white flex flex-col justify-between cursor-pointer hover:border-[#e09f10] transition-colors"
              >
                <div>
                  <p className="font-mono text-xs text-[#8a5e00] mb-3 tabular-nums">
                    {service.index}
                  </p>
                  <h3 className="font-display text-lg font-bold text-[#0b1628]">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {service.summary}
                  </p>
                </div>
                <span className="mt-6 inline-flex items-center gap-1 text-xs font-semibold text-[#0b1628] group-hover:text-[#8a5e00] transition-colors">
                  Learn more
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Featured Project Scopes */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#8a5e00] mb-3">
              Project Showcase
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0b1628] tracking-tight text-balance">
              Representative residential, commercial, and structural scopes
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('projects')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0b1628] hover:text-[#8a5e00] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Browse All Projects
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {featuredProjects.map((project) => (
            <article
              key={project.id}
              onClick={() => onNavigate('projects')}
              className="group cursor-pointer flex flex-col"
            >
              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[#0b1628]">
                <ArchitecturalImage
                  src={project.image}
                  alt={project.imageAlt}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  objectPosition={project.imagePosition}
                />
              </div>
              <div className="mt-4 flex items-center gap-2 text-xs text-slate-600">
                <span className="font-medium text-[#8a5e00]">{project.category}</span>
                <span aria-hidden="true">·</span>
                <span>{project.status}</span>
                <span aria-hidden="true">·</span>
                <span>{project.location}</span>
              </div>
              <h3 className="mt-1.5 font-display text-lg font-bold text-[#0b1628] group-hover:text-[#8a5e00] transition-colors">
                {project.title}
              </h3>
              <p className="mt-1.5 text-sm text-slate-600 leading-relaxed line-clamp-2">
                {project.scopeSummary}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* 5. Gallery Preview Strip */}
      <section className="bg-[#0b1628] text-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-sm font-medium text-[#f5b727] mb-2">
                Site &amp; Finish Gallery
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Craftsmanship from framing to final facade
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('gallery')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#f5b727] hover:text-[#f9d46b] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Open Full Gallery
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {previewGallery.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate('gallery')}
                className="group text-left cursor-pointer focus-visible:outline-[#f5b727]"
              >
                <div className="aspect-[4/3] rounded-lg overflow-hidden bg-[#11223d]">
                  <ArchitecturalImage
                    src={item.image}
                    alt={item.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                    objectPosition={item.imagePosition}
                  />
                </div>
                <p className="mt-3 text-xs text-slate-400">{item.category}</p>
                <p className="mt-0.5 text-sm font-medium text-slate-100 group-hover:text-[#f5b727] transition-colors">
                  {item.title}
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Direct Inquiry CTA Band */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-24">
        <div className="rounded-2xl bg-white border border-slate-200 px-6 py-12 sm:px-12 sm:py-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-[#8a5e00] mb-2">
              Start a Conversation
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0b1628] tracking-tight text-balance">
              Planning a new build, repair, or renovation in Navi Mumbai?
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              Share your plot location, approximate area, and requirements with{' '}
              {BUSINESS.owner} for a straightforward site visit and estimate.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('quote')}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md bg-[#0b1628] text-white text-sm font-semibold hover:bg-[#1c3254] transition-colors whitespace-nowrap cursor-pointer"
            >
              Request a Quote
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-md border border-slate-300 text-[#0b1628] text-sm font-semibold hover:border-[#0b1628] hover:bg-slate-50 transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 text-[#15803d]" />
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
