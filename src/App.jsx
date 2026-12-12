import { useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Info, X } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProofStrip from './components/ProofStrip';
import About from './components/About';
import RealProducts from './components/RealProducts';
import WhatWeDo from './components/WhatWeDo';
import HowItWorks from './components/HowItWorks';
import CertificationSection from './components/CertificationSection';
import CollegesSection from './components/CollegesSection';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import { SYLLABUS_URL } from './data/siteData';

export default function App() {
  const [contactTab, setContactTab] = useState('student');
  const [toastVisible, setToastVisible] = useState(false);
  const toastTimerRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const handleSyllabusClick = () => {
    if (SYLLABUS_URL.startsWith('http')) {
      window.open(SYLLABUS_URL, '_blank', 'noopener,noreferrer');
      return;
    }

    setToastVisible(true);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToastVisible(false);
    }, 3500);
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-white text-[#475569]">
      <Navbar
        onSyllabusClick={handleSyllabusClick}
        onApplyClick={() => setContactTab('student')}
      />

      <main>
        <Hero onSyllabusClick={handleSyllabusClick} />
        <ProofStrip />
        <About />
        <RealProducts />
        <WhatWeDo onSyllabusClick={handleSyllabusClick} />
        <HowItWorks />
        <CertificationSection />
        <CollegesSection onRequestCampusDemo={() => setContactTab('college')} />
        <FAQ />
        <Contact forcedTab={contactTab} />
      </main>

      <Footer onSyllabusClick={handleSyllabusClick} />
      <FloatingWhatsApp />

      {/* Subtle Inline Syllabus Toast */}
      <AnimatePresence>
        {toastVisible && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: 16 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="fixed bottom-5 left-1/2 z-50 flex -translate-x-1/2 items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-[#0F172A] shadow-lg"
          >
            <Info className="h-4 w-4 shrink-0 text-[#1D63ED]" />
            <span>Syllabus link will be updated shortly</span>
            <button
              type="button"
              onClick={() => setToastVisible(false)}
              aria-label="Dismiss notification"
              className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-[#0F172A]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
