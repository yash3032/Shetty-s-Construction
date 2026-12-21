import { useState } from 'react';
import { Check, Copy, ExternalLink, MapPin } from 'lucide-react';
import { BUSINESS } from '../data/business';

export function LocationMap() {
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(BUSINESS.fullAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="rounded-xl overflow-hidden border border-slate-200 bg-white">
      <div className="relative h-72 sm:h-80 w-full bg-[#0b1628]">
        <iframe
          title="Shetty's Construction Office Location in Digha, Navi Mumbai"
          src={BUSINESS.mapsEmbedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="w-full h-full border-0"
          allowFullScreen
        />
      </div>

      <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-slate-200 bg-white">
        <div className="flex items-start gap-3">
          <MapPin className="w-5 h-5 text-[#b87e00] shrink-0 mt-0.5" />
          <div>
            <p className="font-display text-sm font-semibold text-[#0b1628]">
              {BUSINESS.name} — Digha Office
            </p>
            <p className="text-sm text-slate-600 mt-0.5">
              {BUSINESS.addressLine1}, {BUSINESS.addressLine2}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleCopyAddress}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-slate-300 text-slate-700 text-xs font-semibold hover:bg-slate-50 transition-colors whitespace-nowrap cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-700" />
                Copied
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                Copy Address
              </>
            )}
          </button>
          <a
            href={BUSINESS.mapsSearchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#0b1628] text-white text-xs font-semibold hover:bg-[#1c3254] transition-colors whitespace-nowrap"
          >
            Directions
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
