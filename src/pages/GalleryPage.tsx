import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GALLERY_ITEMS, type GalleryCategory } from '../data/business';
import { ArchitecturalImage } from '../components/ArchitecturalImage';

const GALLERY_FILTERS: GalleryCategory[] = [
  'All',
  'Exterior',
  'Residential',
  'Commercial',
  'Site Work',
  'Interiors',
];

export function GalleryPage() {
  const [category, setCategory] = useState<GalleryCategory>('All');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const filtered =
    category === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === category);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveIndex(null);
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % filtered.length
        );
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + filtered.length) % filtered.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, filtered.length]);

  const activeItem = activeIndex !== null ? filtered[activeIndex] : null;

  return (
    <div className="bg-[#f8fafc] text-slate-900">
      {/* Header */}
      <section className="bg-[#0b1628] text-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <p className="text-sm font-medium text-[#f5b727] mb-3">Gallery</p>
          <h1
            className="font-display font-bold tracking-tight text-balance max-w-3xl leading-[1.1]"
            style={{ fontSize: 'clamp(2rem, 4vw, 3.25rem)' }}
          >
            Architecture, site engineering, and interior finishing
          </h1>
          <p className="mt-5 text-base sm:text-lg text-slate-200 max-w-2xl leading-relaxed">
            Select any image to inspect full-frame architectural and construction
            details.
          </p>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-5">
          <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg w-fit">
            {GALLERY_FILTERS.map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => {
                  setCategory(opt);
                  setActiveIndex(null);
                }}
                className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  category === opt
                    ? 'bg-[#0b1628] text-white shadow-sm'
                    : 'text-slate-600 hover:text-[#0b1628]'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className="group text-left cursor-pointer rounded-xl overflow-hidden bg-white border border-slate-200 hover:border-[#e09f10] transition-colors flex flex-col"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#0b1628]">
                <ArchitecturalImage
                  src={item.image}
                  alt={item.imageAlt}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  objectPosition={item.imagePosition}
                />
              </div>
              <div className="p-5">
                <p className="text-xs font-medium text-[#8a5e00]">
                  {item.category}
                </p>
                <h2 className="mt-1 font-display text-base font-bold text-[#0b1628]">
                  {item.title}
                </h2>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                  {item.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 bg-[#07101f]/95 flex items-center justify-center p-4 sm:p-8"
          onClick={() => setActiveIndex(null)}
        >
          <button
            type="button"
            onClick={() => setActiveIndex(null)}
            aria-label="Close lightbox"
            className="absolute top-4 right-4 w-11 h-11 rounded-full bg-white/10 text-white hover:bg-white/20 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {filtered.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveIndex(
                    (activeIndex - 1 + filtered.length) % filtered.length
                  );
                }}
                aria-label="Previous image"
                className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 text-white hover:bg-white/20 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveIndex((activeIndex + 1) % filtered.length);
                }}
                aria-label="Next image"
                className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 text-white hover:bg-white/20 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </>
          )}

          <div
            className="max-w-4xl w-full flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full max-h-[70vh] rounded-lg overflow-hidden bg-[#0b1628]">
              <ArchitecturalImage
                src={activeItem.image}
                alt={activeItem.imageAlt}
                className="w-full max-h-[70vh] object-contain mx-auto"
              />
            </div>
            <div className="mt-4 text-center max-w-2xl">
              <p className="text-xs font-medium text-[#f5b727]">
                {activeItem.category}
                <span className="text-slate-500 mx-1.5" aria-hidden="true">·</span>
                <span className="tabular-nums text-slate-400">
                  {activeIndex + 1} / {filtered.length}
                </span>
              </p>
              <h3 className="mt-1 font-display text-lg font-bold text-white">
                {activeItem.title}
              </h3>
              <p className="mt-1 text-sm text-slate-300">{activeItem.caption}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
