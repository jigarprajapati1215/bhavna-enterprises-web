import { useEffect } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import Navbar from './Navbar';
import Footer from './Footer';
import VoiceAssistant from './VoiceAssistant';
import StickyContactBar from './StickyContactBar';
import BackToTop from './BackToTop';
import ChatBot from './ChatBot';
import { useEnquiry } from '../lib/enquiry';

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname, hash]);
  return null;
}

function EnquiryToast() {
  const { toast, items } = useEnquiry();
  if (!toast) return null;
  return (
    <div className="no-print fixed bottom-44 md:bottom-28 right-4 z-50 max-w-xs rounded-xl bg-navy px-4 py-3 text-white shadow-xl ring-1 ring-white/10">
      <div className="flex items-start gap-2.5">
        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
        <div className="text-sm">
          <p className="font-semibold">{toast}</p>
          <Link to="/contact" className="text-xs text-blue-300 underline">
            View enquiry list ({items.length}) and send
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function Layout() {
  const { pathname } = useLocation();
  return (
    <div className="min-h-screen flex flex-col bg-page text-navy">
      <ScrollToTop />
      <Navbar />
      <main className="flex-1">
        <div key={pathname} className="anim-fade">
          <Outlet />
        </div>
      </main>
      <Footer />
      <StickyContactBar />
      <BackToTop />
      <ChatBot />
      <EnquiryToast />
      <VoiceAssistant />
    </div>
  );
}