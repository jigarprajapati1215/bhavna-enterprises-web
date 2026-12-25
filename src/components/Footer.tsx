import { Link } from 'react-router-dom';
import { Download, Instagram, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import Logo from './Logo';
import { CONTACT, waLink } from '../data/contact';
import { CATEGORIES } from '../data/categories';
import { TOOL_LINKS } from './Navbar';

export default function Footer() {
  return (
    <footer className="no-print bg-footer text-slate-300 pb-24 md:pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 pt-12">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Company */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <Logo size={72} className="shrink-0 ring-1 ring-white/15" />
              <div>
                <p className="text-lg font-extrabold text-white">Bhavna Group</p>
                <p className="text-xs text-slate-400">
                  Bhavna Enterprises · Est. {CONTACT.est} · Ahmedabad
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              Manufacturers and suppliers of industrial rubber products and seals — O rings, oil
              seals, hydraulic and pneumatic seals, gaskets, couplings, bellows and custom moulded
              parts. Manufacturing unit: {CONTACT.unit} (est. {CONTACT.unitEst}).
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <Link
                to="/catalogue?print=1"
                className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-2 text-sm font-semibold text-navy hover:bg-blue-50"
              >
                <Download className="h-4 w-4" />
                Download PDF Catalogue
              </Link>
              <a
                href={CONTACT.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-600 px-3 py-2 text-sm font-semibold text-white hover:border-blue-400"
              >
                <Instagram className="h-4 w-4" />
                {CONTACT.instagramHandle}
              </a>
            </div>
          </div>

          {/* Products */}
          <div className="lg:col-span-4">
            <h2 className="text-sm font-bold uppercase tracking-wide text-white">{CATEGORIES.length} Product Categories</h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-1.5 text-sm">
              {CATEGORIES.map((c) => (
                <li key={c.slug}>
                  <Link to={`/products/${c.slug}`} className="text-slate-400 hover:text-white">
                    {c.short}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-4">
            <h2 className="text-sm font-bold uppercase tracking-wide text-white">Contact</h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a href={CONTACT.tel} className="flex items-start gap-2.5 hover:text-white">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                  <span>
                    {CONTACT.phoneDisplay}
                    <span className="block text-xs text-slate-400">Call &amp; WhatsApp</span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={waLink('Hello Bhavna Group, I would like a quote for rubber seals.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2.5 hover:text-white"
                >
                  <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                  <span>WhatsApp Business — {CONTACT.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${CONTACT.email}`} className="flex items-start gap-2.5 hover:text-white">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                  <span className="break-all">{CONTACT.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                <span>{CONTACT.address}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Quick links */}
        <div className="mt-10 border-t border-slate-800 pt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
          <Link to="/" className="hover:text-white">Home</Link>
          <Link to="/products" className="hover:text-white">Products</Link>
          {TOOL_LINKS.map((t) => (
            <Link key={t.to} to={t.to} className="hover:text-white">
              {t.label}
            </Link>
          ))}
          <Link to="/industries" className="hover:text-white">Industries</Link>
          <Link to="/customers" className="hover:text-white">Customers</Link>
          <Link to="/about" className="hover:text-white">About</Link>
          <Link to="/contact" className="hover:text-white">RFQ / Contact</Link>
        </div>

        <div className="mt-6 rounded-xl border border-slate-800 bg-white/5 p-4 text-xs leading-relaxed text-slate-400">
          <strong className="text-slate-200">Demo catalogue notice:</strong> product sizes,
          technical specifications, materials and customer names shown on this website are
          illustrative examples created for demonstration. Customer names are fictional and do not
          represent verified customer relationships. Confirm actual sizes, materials and
          availability with Bhavna Enterprises before ordering.
        </div>

        <p className="mt-6 text-xs text-slate-400">
          © {new Date().getFullYear()} {CONTACT.legal}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}