import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { WHATSAPP_URL } from '../data/siteData';

export default function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 260);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={shouldReduceMotion ? undefined : { opacity: 0, y: 12 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="fixed right-5 bottom-5 z-40 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-[#0B1F3A] px-4 py-2.5 text-sm font-semibold text-white shadow-lg transition-colors hover:bg-[#1D63ED]"
        >
          <MessageCircle className="h-4 w-4 text-emerald-400" />
          Talk to Us
        </motion.a>
      )}
    </AnimatePresence>
  );
}
