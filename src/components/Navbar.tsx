import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  ChevronDown,
  ClipboardList,
  Download,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  X,
} from 'lucide-react';
import Logo from './Logo';
import { CONTACT, waLink } from '../data/contact';
import { useEnquiry } from '../lib/enquiry';

const NAV = [
  { to: '/', label: 'Home' },
  { to: '/products', label: 'Products' },
  { to: '/tools', label: 'Tools' },
  { to: '/industries', label: 'Industries' },
  { to: '/customers', label: 'Customers' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'RFQ / Contact' },
];

export const TOOL_LINKS = [
  { to: '/tools?tab=finder', label: 'Size Finder' },
  { to: '/tools?tab=material', label: 'Material Selector' },
  { to: '/tools?tab=cutaways', label: 'Animated Cut-Aways' },
];

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `px-2 xl:px-3 py-2 text-sm font-semibold whitespace-nowrap rounded-lg transition ${
    isActive ? 'text-accent bg-blue-50' : 'text-slate-700 hover:text-navy hover:bg-slate-100'
  }`;

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { items } = useEnquiry();
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname, location.search]);

  const count = items.reduce((n, i) => n + i.qty, 0);

  return (
    <header className="no-print sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-slate-200">
      {/* Utility strip */}
      <div className="hidden lg:block bg-navy text-slate-200 text-xs">
        <div className="mx-auto max-w-7xl px-6 flex items-center justify-between py-1.5">
          <p className="flex items-center gap-2 whitespace-nowrap">
            <span className="font-semibold text-white">Since 1970</span>
            <span className="text-slate-400">·</span>
            <span>
              Industrial rubber products &amp; seals
              <span className="hidden xl:inline"> · Manufacturing unit: Bhavna Polymers (1995)</span>
            </span>
          </p>
          <div className="flex items-center gap-5 whitespace-nowrap">
            <a href={CONTACT.tel} className="flex items-center gap-1.5 hover:text-white">
              <Phone className="h-3.5 w-3.5 text-blue-400" />
              {CONTACT.phoneDisplay}
            </a>
            <a href={`mailto:${CONTACT.email}`} className="flex items-center gap-1.5 hover:text-white">
              <Mail className="h-3.5 w-3.5 text-blue-400" />
              {CONTACT.email}
            </a>
            <span className="flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-blue-400" />
              Dudheshwar, Ahmedabad
            </span>
          </div>
        </div>
      </div>

      {/* Main bar */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex h-16 items-center justify-between gap-3">
          <Link to="/" className="flex shrink-0 items-center gap-2 sm:gap-2.5">
            <Logo size={54} className="shrink-0 max-[379px]:h-11 max-[379px]:w-11" />
            <div className="leading-tight">
              <span className="block text-base sm:text-lg font-extrabold tracking-tight text-navy">
                Bhavna Group
              </span>
              <span className="block text-[11px] font-medium text-slate-500 max-[359px]:hidden">
                Bhavna Enterprises · Est. 1970
              </span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-0.5" aria-label="Main">
            {NAV.map((item) =>
              item.to === '/tools' ? (
                <div key={item.to} className="relative group">
                  <NavLink to={item.to} className={navLinkClass}>
                    <span className="inline-flex items-center gap-1">
                      Tools
                      <ChevronDown className="h-3.5 w-3.5" />
                    </span>
                  </NavLink>
                  <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 transition absolute left-0 top-full pt-1 w-56">
                    <div className="rounded-xl border border-slate-200 bg-white p-1.5 shadow-xl">
                      {TOOL_LINKS.map((t) => (
                        <Link
                          key={t.to}
                          to={t.to}
                          className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-blue-50 hover:text-accent"
                        >
                          {t.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <NavLink key={item.to} to={item.to} end={item.to === '/'} className={navLinkClass}>
                  {item.label}
                </NavLink>
              ),
            )}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              to="/catalogue?print=1"
              className="hidden xl:inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-navy hover:border-accent hover:text-accent transition"
            >
              <Download className="h-4 w-4" />
              PDF Catalogue
            </Link>
            <Link
              to="/contact"
              aria-label="Enquiry list"
              className="relative inline-flex items-center justify-center rounded-lg border border-slate-200 p-2 pointer-coarse:p-2.5 text-slate-700 hover:border-accent hover:text-accent"
            >
              <ClipboardList className="h-5 w-5" />
              {items.length > 0 && (
                <span className="absolute -right-1.5 -top-1.5 min-w-5 rounded-full bg-accent px-1 text-[11px] font-bold leading-5 text-white text-center">
                  {items.length}
                </span>
              )}
              <span className="sr-only">Enquiry list ({count} pieces)</span>
            </Link>
            <a
              href={waLink('Hello Bhavna Group, I would like a quote for rubber seals.')}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-accent px-3 py-2 text-sm font-semibold text-white hover:bg-blue-700 transition"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </a>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-label="Toggle menu"
              className="lg:hidden inline-flex items-center justify-center rounded-lg border border-slate-200 p-2 pointer-coarse:p-2.5 text-navy"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden border-t border-slate-200 bg-white max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain">
          <div className="px-4 py-3 space-y-1">
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `block rounded-lg px-3 py-2.5 text-base font-semibold ${
                    isActive ? 'bg-blue-50 text-accent' : 'text-navy hover:bg-slate-100'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <div className="pt-1 pl-3">
              <p className="px-3 pb-1 text-xs font-semibold uppercase tracking-wide text-slate-400">
                Tools
              </p>
              {TOOL_LINKS.map((t) => (
                <Link
                  key={t.to}
                  to={t.to}
                  className="block rounded-lg px-3 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-100"
                >
                  {t.label}
                </Link>
              ))}
            </div>
            <div className="pt-3 grid grid-cols-1 gap-2">
              <Link
                to="/catalogue?print=1"
                className="flex items-center justify-center gap-2 rounded-xl border border-slate-300 px-4 py-3 text-sm font-semibold text-navy"
              >
                <Download className="h-4 w-4" />
                Download PDF Catalogue
              </Link>
              <a
                href={waLink('Hello Bhavna Group, I would like a quote for rubber seals.')}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl bg-accent px-4 py-3 text-sm font-semibold text-white"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp {CONTACT.phoneDisplay}
              </a>
              <a
                href={CONTACT.tel}
                className="flex items-center justify-center gap-2 rounded-xl bg-slate-100 px-4 py-3 text-sm font-semibold text-navy"
              >
                <Phone className="h-4 w-4" />
                Call {CONTACT.phoneDisplay}
              </a>
            </div>
            <p className="px-3 pt-2 text-xs text-slate-500">{CONTACT.address}</p>
          </div>
        </div>
      )}
    </header>
  );
}