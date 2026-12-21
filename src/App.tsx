import { useEffect, useState } from 'react';
import { type PageId } from './data/business';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { WhatsAppFab } from './components/WhatsAppFab';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { GalleryPage } from './pages/GalleryPage';
import { ContactPage } from './pages/ContactPage';
import { QuotePage } from './pages/QuotePage';

const VALID_PAGES: PageId[] = [
  'home',
  'about',
  'services',
  'projects',
  'gallery',
  'contact',
  'quote',
];

function getInitialPage(): PageId {
  const hash = window.location.hash.replace('#', '').toLowerCase() as PageId;
  return VALID_PAGES.includes(hash) ? hash : 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(() => getInitialPage());
  const [preselectedService, setPreselectedService] = useState<string | undefined>(
    undefined
  );

  useEffect(() => {
    const onHashChange = () => {
      const next = getInitialPage();
      setActivePage(next);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (page: PageId, service?: string) => {
    setPreselectedService(service);
    setActivePage(page);
    if (window.location.hash !== `#${page}`) {
      window.location.hash = page;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f8fafc] text-slate-900">
      <Navbar activePage={activePage} onNavigate={handleNavigate} />

      <main className="flex-1">
        {activePage === 'home' && <HomePage onNavigate={handleNavigate} />}
        {activePage === 'about' && <AboutPage onNavigate={handleNavigate} />}
        {activePage === 'services' && <ServicesPage onNavigate={handleNavigate} />}
        {activePage === 'projects' && <ProjectsPage onNavigate={handleNavigate} />}
        {activePage === 'gallery' && <GalleryPage />}
        {activePage === 'contact' && <ContactPage onNavigate={handleNavigate} />}
        {activePage === 'quote' && (
          <QuotePage preselectedService={preselectedService} />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />
      <WhatsAppFab />
    </div>
  );
}
