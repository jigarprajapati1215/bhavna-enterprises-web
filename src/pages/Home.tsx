import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Camera,
  CheckCircle2,
  Download,
  Factory,
  FlaskConical,
  Instagram,
  Layers,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Ruler,
  Search,
  ShieldCheck,
  Truck,
  Wrench,
} from 'lucide-react';
import SizeFinder from '../components/SizeFinder';
import ProductCard from '../components/ProductCard';
import MaterialSelector from '../components/MaterialSelector';
import Cutaways from '../components/Cutaways';
import IndustryTabs from '../components/IndustryTabs';
import ReelsSection from '../components/ReelsSection';
import CustomerWall, { CustomerDisclaimer } from '../components/CustomerWall';
import { CATEGORIES } from '../data/categories';
import { CONTACT, waLink } from '../data/contact';

const TRUST = [
  { icon: ShieldCheck, title: 'Since 1970', text: 'Over five decades in industrial rubber' },
  { icon: Factory, title: 'Own manufacturing', text: 'Bhavna Polymers unit, est. 1995' },
  { icon: Wrench, title: 'Custom sizes', text: 'Made from your sample, drawing or size' },
  { icon: Truck, title: '21 categories', text: 'Seals, gaskets, couplings and mouldings' },
];

const TOOLS = [
  {
    to: '/tools?tab=finder',
    icon: Search,
    title: 'Size Finder',
    text: 'Type 35 x 52 x 7 or ID 45 CS 3.5 and see matching products, materials and sizes.',
  },
  {
    to: '/tools?tab=material',
    icon: FlaskConical,
    title: 'Material Selector',
    text: 'Pick the fluid and temperature — get NBR, EPDM, Viton, Silicone or PU with a reason.',
  },
  {
    to: '/tools?tab=cutaways',
    icon: Layers,
    title: 'Animated Cut-Aways',
    text: 'Watch how an O-ring, oil seal, U seal and wiper actually seal.',
  },
  {
    to: '/tools?tab=measure',
    icon: Ruler,
    title: 'Measure Guides',
    text: 'Step-by-step illustrated guides: O-ring, oil seal, U seal, flat ring and hose.',
  },
];

const STEPS = [
  {
    title: 'Find or measure the size',
    text: 'Use the Size Finder, or measure your old part with the illustrated guides.',
  },
  {
    title: 'Send the size or a photo',
    text: 'Message us on WhatsApp, email us, or prepare a photo enquiry in one step.',
  },
  {
    title: 'Get a quote and dispatch',
    text: 'We confirm the material, price and lead time, then mould or dispatch from Ahmedabad.',
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy text-white">
        <div className="absolute inset-0 bg-blueprint" />
        <img
          src="/images/hero-seals.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover opacity-15 lg:hidden"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/92 to-navy/60" />
        <div className="relative mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-14">
          <div className="grid gap-6 lg:grid-cols-12 lg:gap-y-10">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-blue-200 ring-1 ring-white/15">
                Since {CONTACT.est} · {CONTACT.city}
              </span>
              <h1 className="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
                Industrial rubber seals and moulded parts,{' '}
                <span className="text-blue-400">made to your size.</span>
              </h1>
            </div>

            <div className="order-3 lg:order-none lg:col-span-7">
              <p className="max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                Bhavna Enterprises (Bhavna Group) supplies O rings, oil seals, hydraulic seals,
                gaskets, couplings, bellows and custom rubber parts to industries across India.
                Type a size, send a photo or share a drawing — we quote fast.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/catalogue?print=1"
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-navy hover:bg-blue-50"
                >
                  <Download className="h-4 w-4" />
                  Download PDF Catalogue
                </Link>
                <Link
                  to="/contact#photo"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-5 py-3 text-sm font-bold text-white hover:bg-white/10"
                >
                  <Camera className="h-4 w-4" />
                  Send a photo enquiry
                </Link>
                <a
                  href={waLink('Hello Bhavna Group, I need a quote for rubber seals.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 text-sm font-bold text-slate-900 hover:bg-[#20bd5a]"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp us
                </a>
              </div>
            </div>

            <div className="hidden lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-1 lg:block lg:self-center">
              <img
                src="/images/hero-seals.jpg"
                alt="Assortment of rubber O rings, oil seals, gaskets and rubber sheet"
                className="w-full rounded-2xl shadow-2xl ring-1 ring-white/20"
              />
            </div>

            <div className="order-2 lg:order-none lg:col-span-12 lg:row-start-3">
              <SizeFinder variant="hero" />
            </div>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="border-b border-slate-200 bg-surface">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 py-6 sm:px-6 lg:grid-cols-4 lg:px-8">
          {TRUST.map((t) => (
            <div key={t.title} className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-accent ring-1 ring-slate-200">
                <t.icon className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-bold text-navy">{t.title}</p>
                <p className="text-xs leading-snug text-slate-600">{t.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-accent">Products</p>
            <h2 className="mt-1 text-2xl font-extrabold text-navy sm:text-3xl">
              21 product categories, one supplier
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
              Every card opens a full size list, technical specifications and materials — with a
              WhatsApp quote button on each product.
            </p>
          </div>
          <Link
            to="/products"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-accent hover:underline"
          >
            View all 21 categories
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.slice(0, 8).map((c) => (
            <ProductCard key={c.slug} category={c} />
          ))}
        </div>
        <div className="mt-6 text-center">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 rounded-xl bg-navy px-6 py-3.5 text-sm font-bold text-white hover:bg-iblue"
          >
            Browse all 21 categories
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Tools */}
      <section className="bg-surface py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-wide text-accent">Sales tools</p>
          <h2 className="mt-1 text-2xl font-extrabold text-navy sm:text-3xl">
            Find the right part without a catalogue
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {TOOLS.map((t) => (
              <Link
                key={t.to}
                to={t.to}
                className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-accent hover:shadow-md"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-accent">
                  <t.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-base font-bold text-navy group-hover:text-accent">
                  {t.title}
                </h3>
                <p className="mt-1 flex-1 text-sm text-slate-600">{t.text}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-accent">
                  Open tool
                  <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Material selector */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="mb-6 max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-wide text-accent">Material Selector</p>
          <h2 className="mt-1 text-2xl font-extrabold text-navy sm:text-3xl">
            Not sure which rubber? Pick the fluid and temperature
          </h2>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            Get an instant recommendation — NBR, EPDM, Viton, Silicone or PU — with the technical
            reason in one line.
          </p>
        </div>
        <MaterialSelector />
      </section>

      {/* How to order */}
      <section className="bg-navy py-12 text-white lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-wide text-blue-300">How to order</p>
              <h2 className="mt-1 text-2xl font-extrabold sm:text-3xl">
                Three steps from size to dispatch
              </h2>
              <ol className="mt-6 space-y-4">
                {STEPS.map((s, i) => (
                  <li key={s.title} className="flex items-start gap-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent text-xs font-bold">
                      {i + 1}
                    </span>
                    <div>
                      <p className="font-bold">{s.title}</p>
                      <p className="text-sm text-slate-300">{s.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/contact#photo"
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-bold text-navy hover:bg-blue-50"
                >
                  <Camera className="h-4 w-4" />
                  Start a photo enquiry
                </Link>
                <a
                  href={waLink('Hello Bhavna Group, I need a quote for rubber seals.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-4 py-3 text-sm font-bold text-white hover:bg-white/10"
                >
                  <MessageCircle className="h-4 w-4" />
                  {CONTACT.phoneDisplay}
                </a>
              </div>
            </div>
            <div className="lg:col-span-7">
              <img
                src="/images/moulding-shop.jpg"
                alt="Rubber moulding press with steel moulds and trays of moulded rubber parts"
                className="w-full rounded-2xl ring-1 ring-white/15"
                loading="lazy"
              />
              <p className="mt-2 text-xs text-slate-400">
                Illustrative image of a rubber moulding shop. Manufacturing unit: {CONTACT.unit},{' '}
                {CONTACT.city}.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Cutaways */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="mb-6 max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-wide text-accent">Animated Cut-Aways</p>
          <h2 className="mt-1 text-2xl font-extrabold text-navy sm:text-3xl">
            See how a seal actually works
          </h2>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            Four animated cross-sections — O-ring, oil seal, U seal and wiper — to share with your
            maintenance or purchase team.
          </p>
        </div>
        <Cutaways />
      </section>

      {/* Industries */}
      <section className="bg-surface py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-wide text-accent">Industries</p>
              <h2 className="mt-1 text-2xl font-extrabold text-navy sm:text-3xl">
                What each industry buys from us
              </h2>
              <p className="mt-2 text-sm text-slate-600 sm:text-base">
                Pick an industry to see the specific rubber parts, typical sizes and materials.
              </p>
            </div>
            <Link
              to="/industries"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-accent hover:underline"
            >
              Open the full industry view
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <IndustryTabs />
        </div>
      </section>

      {/* Reels */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-accent">Instagram Reels</p>
            <h2 className="mt-1 text-2xl font-extrabold text-navy sm:text-3xl">
              Watch {CONTACT.instagramHandle}
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              Product reels, shop-floor clips and quick measuring tips.
            </p>
          </div>
          <a
            href={CONTACT.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-accent hover:underline"
          >
            <Instagram className="h-4 w-4" />
            Open Instagram
          </a>
        </div>
        <ReelsSection />
      </section>

      {/* Customers */}
      <section className="bg-surface py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-wide text-accent">
                Our Esteemed Customers
              </p>
              <h2 className="mt-1 text-2xl font-extrabold text-navy sm:text-3xl">
                Long-term industrial buyers, by industry
              </h2>
            </div>
            <Link
              to="/customers"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-accent hover:underline"
            >
              See the full customer wall
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <CustomerDisclaimer />
          <div className="mt-5">
            <CustomerWall perGroup={3} />
          </div>
        </div>
      </section>

      {/* Catalogue CTA */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="overflow-hidden rounded-2xl bg-navy text-white">
          <div className="grid lg:grid-cols-12 lg:items-center">
            <div className="p-6 sm:p-8 lg:col-span-7 lg:p-10">
              <p className="text-xs font-bold uppercase tracking-wide text-blue-300">
                PDF Catalogue
              </p>
              <h2 className="mt-1 text-2xl font-extrabold sm:text-3xl">
                Download the complete catalogue
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                All 21 categories with sizes, technical specifications and materials — no prices,
                ready to forward to your purchase or maintenance team. Opens a clean print view;
                choose “Save as PDF”.
              </p>
              <ul className="mt-4 space-y-1.5 text-sm text-slate-300">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-blue-400" />
                  21 categories, sizes and materials
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-blue-400" />
                  Contact details on the cover and back page
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-blue-400" />
                  No prices — share it freely
                </li>
              </ul>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/catalogue?print=1"
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-navy hover:bg-blue-50"
                >
                  <Download className="h-4 w-4" />
                  Download PDF Catalogue
                </Link>
                <Link
                  to="/catalogue"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-5 py-3 text-sm font-bold text-white hover:bg-white/10"
                >
                  Preview the catalogue
                </Link>
              </div>
            </div>
            <div className="lg:col-span-5">
              <img
                src="/images/about.jpg"
                alt="Engineer inspecting parts in an industrial plant"
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="border-t border-slate-200 bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <h2 className="text-2xl font-extrabold text-navy sm:text-3xl">
                Send us your size, photo or drawing
              </h2>
              <p className="mt-2 text-sm text-slate-600 sm:text-base">
                We reply with material options, price and lead time. Custom moulding from samples
                and drawings is our everyday work.
              </p>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <a
                  href={CONTACT.tel}
                  className="flex items-start gap-3 rounded-xl border border-slate-200 p-4 hover:border-accent"
                >
                  <Phone className="mt-0.5 h-5 w-5 text-accent" />
                  <span>
                    <span className="block text-sm font-bold text-navy">{CONTACT.phoneDisplay}</span>
                    <span className="block text-xs text-slate-500">Call · {CONTACT.hours}</span>
                  </span>
                </a>
                <a
                  href={waLink('Hello Bhavna Group, I need a quote for rubber seals.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 rounded-xl border border-slate-200 p-4 hover:border-accent"
                >
                  <MessageCircle className="mt-0.5 h-5 w-5 text-[#128C7E]" />
                  <span>
                    <span className="block text-sm font-bold text-navy">WhatsApp Business</span>
                    <span className="block text-xs text-slate-500">{CONTACT.phoneDisplay}</span>
                  </span>
                </a>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="flex items-start gap-3 rounded-xl border border-slate-200 p-4 hover:border-accent"
                >
                  <Mail className="mt-0.5 h-5 w-5 text-accent" />
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-bold text-navy">{CONTACT.email}</span>
                    <span className="block text-xs text-slate-500">Email drawings or size lists</span>
                  </span>
                </a>
                <a
                  href={CONTACT.maps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 rounded-xl border border-slate-200 p-4 hover:border-accent"
                >
                  <MapPin className="mt-0.5 h-5 w-5 text-accent" />
                  <span>
                    <span className="block text-sm font-bold text-navy">Visit our office</span>
                    <span className="block text-xs text-slate-500">Dudheshwar, Ahmedabad 380004</span>
                  </span>
                </a>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-slate-200 bg-surface p-5">
                <p className="text-sm font-bold text-navy">{CONTACT.legal}</p>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{CONTACT.address}</p>
                <p className="mt-3 text-xs text-slate-500">
                  Manufacturing unit: {CONTACT.unit} (est. {CONTACT.unitEst})
                </p>
                <Link
                  to="/contact"
                  className="mt-4 inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-bold text-white hover:bg-blue-700"
                >
                  Open RFQ / Contact
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}