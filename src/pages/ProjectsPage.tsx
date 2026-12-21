import { useEffect, useState } from 'react';
import { ArrowRight, Check, X } from 'lucide-react';
import {
  PROJECTS,
  type PageId,
  type ProjectCategory,
  type ProjectItem,
  type ProjectStatus,
} from '../data/business';
import { ArchitecturalImage } from '../components/ArchitecturalImage';

interface ProjectsPageProps {
  onNavigate: (page: PageId, preselectedService?: string) => void;
}

const FILTER_OPTIONS: ('All' | ProjectCategory)[] = [
  'All',
  'Residential',
  'Commercial',
  'Civil & Structural',
  'Renovation & Interior',
];

const STATUS_OPTIONS: ('All' | ProjectStatus)[] = ['All', 'Completed', 'Ongoing'];

export function ProjectsPage({ onNavigate }: ProjectsPageProps) {
  const [category, setCategory] = useState<'All' | ProjectCategory>('All');
  const [status, setStatus] = useState<'All' | ProjectStatus>('All');
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selected]);

  const filtered = PROJECTS.filter((item) => {
    const catMatch = category === 'All' || item.category === category;
    const statusMatch = status === 'All' || item.status === status;
    return catMatch && statusMatch;
  });

  const mapCategoryToService = (cat: ProjectCategory): string => {
    if (cat === 'Residential') return 'Residential Construction';
    if (cat === 'Commercial') return 'Commercial Construction';
    if (cat === 'Civil & Structural') return 'Civil Engineering';
    return 'Renovation Work';
  };

  return (
    <div className="bg-[#f8fafc] text-slate-900">
      {/* Header */}
      <section className="bg-[#0b1628] text-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <p className="text-sm font-medium text-[#f5b727] mb-3">Projects</p>
          <h1
            className="font-display font-bold tracking-tight text-balance max-w-3xl leading-[1.1]"
            style={{ fontSize: 'clamp(2rem, 4vw, 3.25rem)' }}
          >
            Completed and ongoing construction scopes
          </h1>
          <p className="mt-5 text-base sm:text-lg text-slate-200 max-w-2xl leading-relaxed">
            Explore representative residential, commercial, civil engineering, and
            renovation work types handled across Digha and Navi Mumbai.
          </p>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg">
            {FILTER_OPTIONS.map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => setCategory(opt)}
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

          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg self-start lg:self-auto">
            {STATUS_OPTIONS.map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => setStatus(opt)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  status === opt
                    ? 'bg-white text-[#0b1628] shadow-sm'
                    : 'text-slate-600 hover:text-[#0b1628]'
                }`}
              >
                {opt === 'All' ? 'All Stages' : opt}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-16">
        {filtered.length === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-white p-12 text-center">
            <p className="font-display text-lg font-semibold text-[#0b1628]">
              No matching project scopes found
            </p>
            <p className="mt-2 text-sm text-slate-600">
              Try resetting your category or stage filter to browse all work types.
            </p>
            <button
              type="button"
              onClick={() => {
                setCategory('All');
                setStatus('All');
              }}
              className="mt-5 px-5 py-2.5 rounded-md bg-[#0b1628] text-white text-sm font-semibold hover:bg-[#1c3254] transition-colors cursor-pointer"
            >
              Show All Projects
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((project) => (
              <article
                key={project.id}
                onClick={() => setSelected(project)}
                className="group rounded-xl bg-white border border-slate-200 overflow-hidden flex flex-col cursor-pointer hover:border-[#e09f10] transition-colors"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#0b1628]">
                  <ArchitecturalImage
                    src={project.image}
                    alt={project.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    objectPosition={project.imagePosition}
                  />
                </div>
                <div className="p-6 flex flex-col flex-1 justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <span className="font-medium text-[#8a5e00]">
                        {project.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{project.status}</span>
                    </div>
                    <h2 className="mt-2 font-display text-lg font-bold text-[#0b1628] group-hover:text-[#8a5e00] transition-colors">
                      {project.title}
                    </h2>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      {project.scopeSummary}
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                    <span className="text-slate-500">{project.location}</span>
                    <span className="font-semibold text-[#0b1628] group-hover:text-[#8a5e00] inline-flex items-center gap-1">
                      View Details
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        <p className="mt-10 text-xs text-slate-500 max-w-2xl">
          Representative architectural visuals illustrate construction categories and
          typical scopes executed by Shetty&apos;s Construction. Contact Satish Shetty
          to review specific site references and project photographs during consultation.
        </p>
      </section>

      {/* Project Detail Modal */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 bg-[#07101f]/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={() => setSelected(null)}
        >
          <div
            className="bg-white rounded-xl max-w-2xl w-full overflow-hidden max-h-[90vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-56 sm:h-72 bg-[#0b1628] shrink-0">
              <ArchitecturalImage
                src={selected.image}
                alt={selected.imageAlt}
                className="w-full h-full object-cover"
                objectPosition={selected.imagePosition}
              />
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close project details"
                className="absolute top-3 right-3 w-10 h-10 rounded-full bg-[#0b1628]/80 text-white hover:bg-[#0b1628] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 overflow-y-auto">
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <span className="font-semibold text-[#8a5e00]">
                  {selected.category}
                </span>
                <span aria-hidden="true">·</span>
                <span>{selected.status}</span>
                <span aria-hidden="true">·</span>
                <span>{selected.location}</span>
              </div>
              <h2
                id="project-modal-title"
                className="mt-2 font-display text-2xl font-bold text-[#0b1628]"
              >
                {selected.title}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                {selected.scopeSummary}
              </p>

              <div className="mt-6 pt-5 border-t border-slate-200">
                <p className="text-xs font-semibold text-[#0b1628] mb-3">
                  Key Work Highlights
                </p>
                <ul className="space-y-2">
                  {selected.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-start gap-2.5 text-sm text-slate-700"
                    >
                      <Check className="w-4 h-4 text-[#b87e00] shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const svc = mapCategoryToService(selected.category);
                    setSelected(null);
                    onNavigate('quote', svc);
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#f5b727] text-[#0b1628] text-sm font-semibold hover:bg-[#f9d46b] transition-colors cursor-pointer"
                >
                  Discuss a Similar Project
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="px-4 py-2.5 rounded-md border border-slate-300 text-slate-700 text-sm font-medium hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
