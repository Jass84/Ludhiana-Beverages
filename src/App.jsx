import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import PartnerModal from './components/PartnerModal';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import OperationsPage from './pages/OperationsPage';
import QsePage from './pages/QsePage';
import CsrPage from './pages/CsrPage';
import WorkWithUsPage from './pages/WorkWithUsPage';
import { ContactPage, GalleryPage, PolicyPage } from './pages/GalleryContactPolicyPages';

const HASH_TO_PAGE = {
  '': 'home',
  '#/': 'home',
  '#/about-us': 'about',
  '#/operations': 'operations',
  '#/work-with-us': 'work',
  '#/csr': 'csr',
  '#/qse': 'qse',
  '#/gallery': 'gallery',
  '#/contact-us': 'contact',
  '#/grievance-resolution-policy': 'grievance',
  '#/csr-policy': 'csr-policy',
  '#/privacy-policy': 'privacy',
};

const PAGE_TO_HASH = Object.fromEntries(
  Object.entries(HASH_TO_PAGE).filter(([h]) => h !== '').map(([h, p]) => [p, h])
);

export default function App() {
  const [page, setPage] = useState(() => HASH_TO_PAGE[window.location.hash] || 'home');
  const [partnerOpen, setPartnerOpen] = useState(false);

  useEffect(() => {
    const onHash = () => {
      setPage(HASH_TO_PAGE[window.location.hash] || 'home');
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const navigate = (nextPage) => {
    setPage(nextPage);
    window.location.hash = PAGE_TO_HASH[nextPage] || '#/';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Navbar
        activePage={page}
        onNavigate={navigate}
        onOpenPartner={() => setPartnerOpen(true)}
      />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={page}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
          >
            {page === 'home' && <HomePage onNavigate={navigate} />}
            {page === 'about' && <AboutPage />}
            {page === 'operations' && <OperationsPage />}
            {page === 'qse' && <QsePage />}
            {page === 'csr' && <CsrPage />}
            {page === 'work' && <WorkWithUsPage />}
            {page === 'gallery' && <GalleryPage />}
            {page === 'contact' && <ContactPage />}
            {(page === 'grievance' || page === 'csr-policy' || page === 'privacy') && (
              <PolicyPage initialTab={page} onNavigate={navigate} />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer onNavigate={navigate} onOpenPartner={() => setPartnerOpen(true)} />
      <PartnerModal open={partnerOpen} onClose={() => setPartnerOpen(false)} />
    </div>
  );
}
