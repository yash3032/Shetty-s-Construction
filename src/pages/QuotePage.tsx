import { useEffect, useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  Mail,
  MessageCircle,
  Phone,
  Trash2,
} from 'lucide-react';
import {
  BUSINESS,
  SERVICES,
  buildWhatsAppUrl,
} from '../data/business';

interface QuotePageProps {
  preselectedService?: string;
}

interface QuoteInquiry {
  refId: string;
  name: string;
  phone: string;
  email: string;
  service: string;
  location: string;
  areaSqFt: string;
  timeline: string;
  message: string;
  submittedAt: string;
}

const STORAGE_KEY = 'shettys_construction_inquiries_v1';

const TIMELINES = [
  'Immediate (within 1 month)',
  '1 to 3 months',
  '3 to 6 months',
  'Planning stage / exploratory',
];

function loadSavedInquiries(): QuoteInquiry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function QuotePage({ preselectedService }: QuotePageProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState(
    preselectedService || SERVICES[0].title
  );
  const [location, setLocation] = useState('');
  const [areaSqFt, setAreaSqFt] = useState('');
  const [timeline, setTimeline] = useState(TIMELINES[1]);
  const [message, setMessage] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState<QuoteInquiry | null>(null);
  const [savedInquiries, setSavedInquiries] = useState<QuoteInquiry[]>(() =>
    loadSavedInquiries()
  );

  useEffect(() => {
    if (preselectedService) {
      setService(preselectedService);
    }
  }, [preselectedService]);

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length < 10 || digitsOnly.length > 12) {
      nextErrors.phone = 'Please enter a valid 10-digit mobile number.';
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (location.trim().length < 2) {
      nextErrors.location = 'Please mention the site location or area.';
    }
    if (message.trim().length < 10) {
      nextErrors.message = 'Please share a brief note about your project (at least 10 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const refId = `SC-${Date.now().toString().slice(-6)}`;
    const inquiry: QuoteInquiry = {
      refId,
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      service,
      location: location.trim(),
      areaSqFt: areaSqFt.trim(),
      timeline,
      message: message.trim(),
      submittedAt: new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
    };

    const nextList = [inquiry, ...savedInquiries].slice(0, 5);
    setSavedInquiries(nextList);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextList));
    } catch {
      // Ignore storage quota errors
    }

    setSubmitted(inquiry);
    setName('');
    setPhone('');
    setEmail('');
    setLocation('');
    setAreaSqFt('');
    setMessage('');
    setErrors({});
  };

  const formatWhatsAppText = (inq: QuoteInquiry) => {
    const lines = [
      `Hello Shetty's Construction (${inq.refId}),`,
      `Name: ${inq.name}`,
      `Mobile: ${inq.phone}`,
      inq.email ? `Email: ${inq.email}` : '',
      `Service: ${inq.service}`,
      `Site Location: ${inq.location}`,
      inq.areaSqFt ? `Approx Area: ${inq.areaSqFt} sq. ft.` : '',
      `Target Timeline: ${inq.timeline}`,
      `Details: ${inq.message}`,
    ].filter(Boolean);
    return lines.join('\n');
  };

  const buildMailtoHref = (inq: QuoteInquiry) => {
    const subject = encodeURIComponent(`Construction Quote Inquiry — ${inq.service} (${inq.refId})`);
    const body = encodeURIComponent(formatWhatsAppText(inq));
    return `mailto:${BUSINESS.email}?subject=${subject}&body=${body}`;
  };

  const clearHistory = () => {
    setSavedInquiries([]);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  return (
    <div className="bg-[#f8fafc] text-slate-900">
      {/* Header */}
      <section className="bg-[#0b1628] text-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <p className="text-sm font-medium text-[#f5b727] mb-3">Get a Quote</p>
          <h1
            className="font-display font-bold tracking-tight text-balance max-w-3xl leading-[1.1]"
            style={{ fontSize: 'clamp(2rem, 4vw, 3.25rem)' }}
          >
            Request a construction estimate
          </h1>
          <p className="mt-5 text-base sm:text-lg text-slate-200 max-w-2xl leading-relaxed">
            Tell us about your residential, commercial, renovation, or interior
            project. After submitting, you can send your formatted brief directly to{' '}
            {BUSINESS.owner} on WhatsApp or email.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Form or Confirmation */}
          <div className="lg:col-span-8">
            {submitted ? (
              <div className="rounded-xl bg-white border border-slate-200 p-7 sm:p-10">
                <div className="flex items-start gap-3.5">
                  <CheckCircle2 className="w-7 h-7 text-emerald-700 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-mono text-slate-500 tabular-nums">
                      Reference: {submitted.refId}
                    </p>
                    <h2 className="font-display text-2xl font-bold text-[#0b1628] mt-1">
                      Inquiry ready to send
                    </h2>
                    <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
                      Thank you, {submitted.name}. Your project details have been
                      saved below. Send them straight to {BUSINESS.owner} on WhatsApp
                      or by email for a prompt response and site visit schedule.
                    </p>
                  </div>
                </div>

                <dl className="mt-6 rounded-lg bg-[#f8fafc] border border-slate-200 divide-y divide-slate-200 text-sm">
                  <div className="px-4 py-3 grid grid-cols-1 sm:grid-cols-3 gap-1">
                    <dt className="text-slate-500">Service</dt>
                    <dd className="sm:col-span-2 font-medium text-[#0b1628]">
                      {submitted.service}
                    </dd>
                  </div>
                  <div className="px-4 py-3 grid grid-cols-1 sm:grid-cols-3 gap-1">
                    <dt className="text-slate-500">Location</dt>
                    <dd className="sm:col-span-2 font-medium text-[#0b1628]">
                      {submitted.location}
                    </dd>
                  </div>
                  <div className="px-4 py-3 grid grid-cols-1 sm:grid-cols-3 gap-1">
                    <dt className="text-slate-500">Contact</dt>
                    <dd className="sm:col-span-2 font-medium text-[#0b1628] tabular-nums">
                      {submitted.phone}
                      {submitted.email ? ` · ${submitted.email}` : ''}
                    </dd>
                  </div>
                  <div className="px-4 py-3 grid grid-cols-1 sm:grid-cols-3 gap-1">
                    <dt className="text-slate-500">Project Brief</dt>
                    <dd className="sm:col-span-2 text-slate-700">
                      {submitted.message}
                    </dd>
                  </div>
                </dl>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href={buildWhatsAppUrl(formatWhatsAppText(submitted))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-[#15803d] text-white text-sm font-semibold hover:bg-[#166534] transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Send on WhatsApp
                  </a>
                  <a
                    href={buildMailtoHref(submitted)}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-[#0b1628] text-white text-sm font-semibold hover:bg-[#1c3254] transition-colors whitespace-nowrap"
                  >
                    <Mail className="w-4 h-4" />
                    Send via Email
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmitted(null)}
                    className="px-4 py-3 rounded-md border border-slate-300 text-slate-700 text-sm font-medium hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-xl bg-white border border-slate-200 p-6 sm:p-9 space-y-6"
              >
                <div>
                  <h2 className="font-display text-xl font-bold text-[#0b1628]">
                    Project Inquiry Form
                  </h2>
                  <p className="text-sm text-slate-600 mt-1">
                    Fields marked with <span className="text-red-700">*</span> are required.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="quote-name"
                      className="block text-sm font-medium text-[#0b1628] mb-1.5"
                    >
                      Full Name <span className="text-red-700">*</span>
                    </label>
                    <input
                      id="quote-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className={`w-full px-3.5 py-2.5 rounded-md border text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#e09f10] ${
                        errors.name ? 'border-red-600' : 'border-slate-300'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-red-700">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="quote-phone"
                      className="block text-sm font-medium text-[#0b1628] mb-1.5"
                    >
                      Mobile Number <span className="text-red-700">*</span>
                    </label>
                    <input
                      id="quote-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="10-digit mobile number"
                      className={`w-full px-3.5 py-2.5 rounded-md border text-sm bg-white tabular-nums focus:outline-none focus:ring-2 focus:ring-[#e09f10] ${
                        errors.phone ? 'border-red-600' : 'border-slate-300'
                      }`}
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-red-700">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="quote-email"
                      className="block text-sm font-medium text-[#0b1628] mb-1.5"
                    >
                      Email Address (optional)
                    </label>
                    <input
                      id="quote-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className={`w-full px-3.5 py-2.5 rounded-md border text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#e09f10] ${
                        errors.email ? 'border-red-600' : 'border-slate-300'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-red-700">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="quote-service"
                      className="block text-sm font-medium text-[#0b1628] mb-1.5"
                    >
                      Service Required
                    </label>
                    <select
                      id="quote-service"
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-md border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#e09f10]"
                    >
                      {SERVICES.map((svc) => (
                        <option key={svc.id} value={svc.title}>
                          {svc.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="quote-location"
                      className="block text-sm font-medium text-[#0b1628] mb-1.5"
                    >
                      Site Location <span className="text-red-700">*</span>
                    </label>
                    <input
                      id="quote-location"
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="e.g., Digha, Airoli, Rabale, Navi Mumbai"
                      className={`w-full px-3.5 py-2.5 rounded-md border text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#e09f10] ${
                        errors.location ? 'border-red-600' : 'border-slate-300'
                      }`}
                    />
                    {errors.location && (
                      <p className="mt-1 text-xs text-red-700">{errors.location}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="quote-area"
                      className="block text-sm font-medium text-[#0b1628] mb-1.5"
                    >
                      Approx. Area (sq. ft.)
                    </label>
                    <input
                      id="quote-area"
                      type="text"
                      value={areaSqFt}
                      onChange={(e) => setAreaSqFt(e.target.value)}
                      placeholder="e.g., 1,200"
                      className="w-full px-3.5 py-2.5 rounded-md border border-slate-300 text-sm bg-white tabular-nums focus:outline-none focus:ring-2 focus:ring-[#e09f10]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="quote-timeline"
                    className="block text-sm font-medium text-[#0b1628] mb-1.5"
                  >
                    Expected Start Timeline
                  </label>
                  <select
                    id="quote-timeline"
                    value={timeline}
                    onChange={(e) => setTimeline(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-md border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#e09f10]"
                  >
                    {TIMELINES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="quote-message"
                    className="block text-sm font-medium text-[#0b1628] mb-1.5"
                  >
                    Project Details <span className="text-red-700">*</span>
                  </label>
                  <textarea
                    id="quote-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Briefly describe the work required—number of floors, repair scope, renovation rooms, or commercial layout."
                    className={`w-full px-3.5 py-2.5 rounded-md border text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#e09f10] ${
                      errors.message ? 'border-red-600' : 'border-slate-300'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-red-700">{errors.message}</p>
                  )}
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center px-6 py-3 rounded-md bg-[#f5b727] text-[#0b1628] text-sm font-semibold hover:bg-[#f9d46b] transition-colors cursor-pointer"
                  >
                    Prepare Quote Inquiry
                  </button>
                  <span className="text-xs text-slate-500">
                    Review &amp; send instantly via WhatsApp or Email.
                  </span>
                </div>
              </form>
            )}

            {/* Saved Inquiry History (localStorage) */}
            {savedInquiries.length > 0 && (
              <div className="mt-8 rounded-xl bg-white border border-slate-200 p-6">
                <div className="flex items-center justify-between gap-4 mb-4">
                  <h3 className="font-display text-base font-bold text-[#0b1628]">
                    Your Recent Saved Inquiries
                  </h3>
                  <button
                    type="button"
                    onClick={clearHistory}
                    className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-red-700 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Clear
                  </button>
                </div>
                <div className="divide-y divide-slate-200">
                  {savedInquiries.map((inq) => (
                    <div
                      key={inq.refId}
                      className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div>
                        <p className="text-sm font-semibold text-[#0b1628]">
                          {inq.service}{' '}
                          <span className="font-normal text-slate-500">
                            · {inq.location}
                          </span>
                        </p>
                        <p className="text-xs text-slate-500 font-mono tabular-nums mt-0.5">
                          {inq.refId} · {inq.submittedAt}
                        </p>
                      </div>
                      <a
                        href={buildWhatsAppUrl(formatWhatsAppText(inq))}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#15803d] hover:text-[#166534] whitespace-nowrap"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        Send on WhatsApp
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar Direct Contact */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="rounded-xl bg-[#0b1628] text-white p-7 space-y-5">
              <div>
                <p className="text-xs font-medium text-[#f5b727]">Direct Desk</p>
                <h2 className="font-display text-xl font-bold mt-1">
                  Prefer to speak directly?
                </h2>
                <p className="text-sm text-slate-300 mt-2 leading-relaxed">
                  Call or message {BUSINESS.owner} for site visits, quick scope
                  questions, or repair assessments around Digha and Navi Mumbai.
                </p>
              </div>

              <div className="space-y-3 pt-4 border-t border-white/15 text-sm">
                <a
                  href={`tel:+91${BUSINESS.mobileRaw}`}
                  className="flex items-center gap-3 text-slate-100 hover:text-[#f5b727] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#f5b727] shrink-0" />
                  <span className="tabular-nums font-medium">
                    {BUSINESS.mobileDisplay}
                  </span>
                </a>
                <a
                  href={`mailto:${BUSINESS.email}`}
                  className="flex items-center gap-3 text-slate-100 hover:text-[#f5b727] transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-[#f5b727] shrink-0" />
                  <span>{BUSINESS.email}</span>
                </a>
              </div>

              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-[#f5b727] text-[#0b1628] text-sm font-semibold hover:bg-[#f9d46b] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Quick WhatsApp Chat
              </a>
            </div>

            <div className="rounded-xl bg-white border border-slate-200 p-6">
              <h3 className="font-display text-sm font-bold text-[#0b1628] mb-2">
                Helpful details for faster estimates
              </h3>
              <ul className="space-y-2 text-sm text-slate-600 list-disc pl-4">
                <li>Exact site location in Navi Mumbai or nearby areas</li>
                <li>Approximate plot or carpet area in square feet</li>
                <li>New construction vs. repair, renovation, or interior work</li>
                <li>Available architectural drawings or site photos (share on WhatsApp)</li>
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
