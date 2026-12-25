import { useCallback, useRef, useState } from 'react';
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
  Search,
  ShieldCheck,
  Truck,
  Wrench,
} from 'lucide-react';
import SizeFinder from '../components/SizeFinder';
import HomeProductCard from '../components/HomeProductCard';
import CategoryMarquee from '../components/CategoryMarquee';
import PartsBackground from '../components/PartsBackground';
import QualitySteps from '../components/QualitySteps';
import Reveal from '../components/Reveal';
import MaterialSelector from '../components/MaterialSelector';
import Cutaways from '../components/Cutaways';
import IndustryTabs from '../components/IndustryTabs';
import ReelsSection from '../components/ReelsSection';
import CustomerWall, { CustomerDisclaimer } from '../components/CustomerWall';
import { STORY } from '../data/about';
import { CATEGORIES } from '../data/categories';
import { PRODUCT_COUNT } from '../data/productTypes';
import { CONTACT, waLink } from '../data/contact';
import { prefersReducedMotion } from '../lib/motion';

const TRUST = [
  { icon: ShieldCheck, title: 'Since 1970', text: 'Over five decades in industrial rubber' },
  { icon: Factory, title: 'Own manufacturing', text: 'Bhavna Polymers unit, est. 1995' },
  { icon: Wrench, title: 'Custom sizes', text: 'Made from your sample, drawing or size' },
  { icon: Truck, title: `${PRODUCT_COUNT} products`, text: 'Seals, gaskets, couplings and mouldings' },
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
    text: 'Watch an O-ring, oil seal, U seal, wiper and star coupling at work in 3D.',
  },
];

const STEPS = [
  {
    title: 'Find or measure the size',
    text: 'Use the Size Finder, or measure your old part with a vernier caliper.',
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

const FEATURED_COUNT = 8;

export default function Home() {
  const [show3d, setShow3d] = useState(() => !prefersReducedMotion());
  const slot = useRef<HTMLDivElement>(null);
  const fallBackToPhoto = useCallback(() => setShow3d(false), []);

  return (
    <div className="parts-backdrop">
      {/* Hero */}
      <section className="hero-light relative overflow-hidden border-b border-slate-200">
        <div className="absolute inset-0 bg-blueprint" />
        <div className="relative mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-14">
          <div className="grid gap-6 lg:grid-cols-12 lg:gap-y-10">
            <div className="anim-rise lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-bold text-accent ring-1 ring-slate-200">
                Since {CONTACT.est} · {CONTACT.city}
              </span>
              <h1 className="heading mt-4 text-5xl text-navy sm:text-6xl lg:text-7xl">
                Industrial rubber seals and moulded parts,{' '}
                <em>made to your size.</em>
              </h1>
            </div>

            <div
              className="anim-rise order-3 lg:order-none lg:col-span-7"
              style={{ animationDelay: '120ms' }}
            >
              <p className="max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
                Bhavna Enterprises (Bhavna Group) supplies O rings, oil seals, hydraulic seals,
                gaskets, couplings, bellows and custom rubber parts to industries across India. Type
                a size, send a photo or share a drawing — we quote fast.
              </p>
              <div className="mt-6 grid gap-3 sm:flex sm:flex-wrap">
                <Link
                  to="/catalogue?print=1"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-bold text-white hover:bg-blue-700"
                >
                  <Download className="h-4 w-4" />
                  Download PDF Catalogue
                </Link>
                <Link
                  to="/contact#photo"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-blue-100 bg-white px-5 py-3 text-sm font-bold text-navy hover:border-accent"
                >
                  <Camera className="h-4 w-4" />
                  Send a photo enquiry
                </Link>
                <a
                  href={waLink('Hello Bhavna Group, I need a quote for rubber seals.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 text-sm font-bold text-slate-900 hover:bg-[#20bd5a]"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp us
                </a>
              </div>
            </div>

            <div
              ref={slot}
              className="order-1 h-52 sm:h-72 lg:order-none lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-1 lg:h-auto lg:min-h-[420px] lg:content-center"
            >
              {!show3d && (
                <img
                  src="/images/hero-seals.jpg"
                  alt="Assortment of rubber O rings, oil seals, gaskets and rubber sheet"
                  className="anim-fade h-full w-full rounded-2xl object-cover shadow-2xl ring-1 ring-slate-200 lg:h-auto"
                />
              )}
            </div>

            <div
              className="anim-rise order-2 lg:order-none lg:col-span-12 lg:row-start-3"
              style={{ animationDelay: '200ms' }}
            >
              <SizeFinder variant="hero" />
            </div>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="border-b border-slate-200 bg-surface">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 py-6 sm:px-6 lg:grid-cols-4 lg:px-8">
          {TRUST.map((t, i) => (
            <Reveal
              key={t.title}
              delay={i * 80}
              className="flex items-start gap-3 max-[379px]:flex-col max-[379px]:gap-2"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-accent ring-1 ring-slate-200">
                <t.icon className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-bold text-navy">{t.title}</p>
                <p className="text-xs leading-snug text-slate-600">{t.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-accent">Products</p>
            <h2 className="mt-1 heading text-4xl text-navy sm:text-5xl lg:text-6xl">
              {PRODUCT_COUNT} products, <em>one supplier</em>
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
              Pick a product to see every type we supply, with sizes, materials and a WhatsApp quote
              button on each one.
            </p>
          </div>
          <Link
            to="/products"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-accent hover:underline"
          >
            View all {CATEGORIES.length} categories
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {CATEGORIES.slice(0, FEATURED_COUNT).map((c, i) => (
            <Reveal key={c.slug} delay={(i % 4) * 80}>
              <HomeProductCard category={c} />
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-8">
          <p className="mb-2 text-sm font-bold text-navy">Also in our range</p>
          <CategoryMarquee categories={CATEGORIES.slice(FEATURED_COUNT)} />
        </Reveal>
        <div className="mt-6 text-center">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 rounded-xl bg-navy px-6 py-3.5 text-sm font-bold text-white hover:bg-iblue"
          >
            Browse all {CATEGORIES.length} categories
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Tools */}
      <section className="bg-surface py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-wide text-accent">Sales tools</p>
          <h2 className="mt-1 heading text-4xl text-navy sm:text-5xl lg:text-6xl">
            Find the right part <em>without a catalogue</em>
          </h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {TOOLS.map((t, i) => (
              <Reveal key={t.to} delay={i * 80} className="grid">
                <Link
                  to={t.to}
                  className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-lg"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-accent transition duration-300 group-hover:scale-110 group-hover:bg-accent group-hover:text-white">
                    <t.icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-base font-bold text-navy group-hover:text-accent">
                    {t.title}
                  </h3>
                  <p className="mt-1 flex-1 text-sm text-slate-600">{t.text}</p>
                  <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-accent">
                    Open tool
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Material selector */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="mb-6 max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-wide text-accent">Material Selector</p>
          <h2 className="mt-1 heading text-4xl text-navy sm:text-5xl lg:text-6xl">
            Not sure which rubber? <em>Pick the fluid and temperature</em>
          </h2>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            Get an instant recommendation — NBR, EPDM, Viton, Silicone or PU — with the technical
            reason in one line.
          </p>
        </div>
        <Reveal>
          <MaterialSelector />
        </Reveal>
      </section>

      {/* How to order */}
      <section className="bg-navy py-12 text-white lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-wide text-blue-400">
                How to order
              </p>
              <h2 className="mt-1 heading text-4xl sm:text-5xl lg:text-6xl [&_em]:text-blue-400">
                Three steps from <em>size to dispatch</em>
              </h2>
              <ol className="mt-6 space-y-4">
                {STEPS.map((s, i) => (
                  <li key={s.title}>
                    <Reveal delay={i * 140} className="flex items-start gap-3">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent text-xs font-bold">
                        {i + 1}
                      </span>
                      <div>
                        <p className="font-bold">{s.title}</p>
                        <p className="text-sm text-slate-300">{s.text}</p>
                      </div>
                    </Reveal>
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
            <Reveal className="lg:col-span-7">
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
            </Reveal>
          </div>
        </div>
      </section>

      {/* Cutaways */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="mb-6 max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-wide text-accent">
            Animated Cut-Aways
          </p>
          <h2 className="mt-1 heading text-4xl text-navy sm:text-5xl lg:text-6xl">
            See how each part <em>actually works</em>
          </h2>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            Five 3D animations — O-ring, oil seal, U seal, wiper and star coupling — to share with
            your maintenance or purchase team.
          </p>
        </div>
        <Reveal>
          <Cutaways />
        </Reveal>
      </section>

      {/* Industries */}
      <section className="bg-surface py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-wide text-accent">Industries</p>
              <h2 className="mt-1 heading text-4xl text-navy sm:text-5xl lg:text-6xl">
                What each industry <em>buys from us</em>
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
          <Reveal>
            <IndustryTabs />
          </Reveal>
        </div>
      </section>

      {/* Reels */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-accent">Instagram Reels</p>
            <h2 className="mt-1 heading text-4xl text-navy sm:text-5xl lg:text-6xl">
              Watch <em>{CONTACT.instagramHandle}</em>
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
        <Reveal>
          <ReelsSection />
        </Reveal>
      </section>

      {/* About */}
      <section className="border-t border-slate-200 bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 grid gap-4 lg:grid-cols-2 lg:items-end lg:gap-12">
            <div>
              <p className="text-xs font-bold uppercase tracking-wide text-accent">Our story</p>
              <h2 className="heading mt-1 text-4xl text-navy sm:text-5xl lg:text-6xl">
                A trading desk in 1970. A <em>manufacturer</em> today.
              </h2>
            </div>
            <div>
              <p className="text-sm text-slate-600 sm:text-base">{STORY}</p>
              <Link
                to="/about"
                className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-accent hover:underline"
              >
                Our story, owners and quality
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
          <QualitySteps />
        </div>
      </section>

      {/* Customers */}
      <section className="bg-surface py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-wide text-accent">
                Our Esteemed Customers
              </p>
              <h2 className="mt-1 heading text-4xl text-navy sm:text-5xl lg:text-6xl">
                Long-term industrial buyers, <em>by industry</em>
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
          <Reveal className="mt-5">
            <CustomerWall perGroup={3} />
          </Reveal>
        </div>
      </section>

      {/* Catalogue CTA */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <Reveal className="overflow-hidden rounded-2xl bg-navy text-white">
          <div className="grid lg:grid-cols-12 lg:items-center">
            <div className="p-6 sm:p-8 lg:col-span-7 lg:p-10">
              <p className="text-xs font-bold uppercase tracking-wide text-blue-400">
                PDF Catalogue
              </p>
              <h2 className="mt-1 heading text-4xl sm:text-5xl lg:text-6xl [&_em]:text-blue-400">
                Download the <em>complete catalogue</em>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                All {CATEGORIES.length} categories with sizes, technical specifications and materials — no prices,
                ready to forward to your purchase or maintenance team. Opens a clean print view;
                choose “Save as PDF”.
              </p>
              <ul className="mt-4 space-y-1.5 text-sm text-slate-300">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-blue-400" />
                  {CATEGORIES.length} categories, sizes and materials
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
            <div className="lg:col-span-5 lg:self-stretch">
              <img
                src="/images/about.jpg"
                alt="Engineer inspecting parts in an industrial plant"
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </Reveal>
      </section>

      {/* Contact CTA */}
      <section className="border-t border-slate-200 bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <h2 className="heading text-4xl text-navy sm:text-5xl lg:text-6xl">
                Send us your <em>size, photo or drawing</em>
              </h2>
              <p className="mt-2 text-sm text-slate-600 sm:text-base">
                We reply with material options, price and lead time. Custom moulding from samples
                and drawings is our everyday work.
              </p>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <a
                  href={CONTACT.tel}
                  className="flex items-start gap-3 rounded-xl border border-slate-200 bg-page p-4 hover:border-accent"
                >
                  <Phone className="mt-0.5 h-5 w-5 text-accent" />
                  <span>
                    <span className="block text-sm font-bold text-navy">
                      {CONTACT.phoneDisplay}
                    </span>
                    <span className="block text-xs text-slate-500">Call · {CONTACT.hours}</span>
                  </span>
                </a>
                <a
                  href={waLink('Hello Bhavna Group, I need a quote for rubber seals.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 rounded-xl border border-slate-200 bg-page p-4 hover:border-accent"
                >
                  <MessageCircle className="mt-0.5 h-5 w-5 text-[#128C7E]" />
                  <span>
                    <span className="block text-sm font-bold text-navy">WhatsApp Business</span>
                    <span className="block text-xs text-slate-500">{CONTACT.phoneDisplay}</span>
                  </span>
                </a>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="flex items-start gap-3 rounded-xl border border-slate-200 bg-page p-4 hover:border-accent"
                >
                  <Mail className="mt-0.5 h-5 w-5 text-accent" />
                  <span className="min-w-0">
                    <span className="block break-words text-sm font-bold text-navy">
                      {CONTACT.email}
                    </span>
                    <span className="block text-xs text-slate-500">
                      Email drawings or size lists
                    </span>
                  </span>
                </a>
                <a
                  href={CONTACT.maps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 rounded-xl border border-slate-200 bg-page p-4 hover:border-accent"
                >
                  <MapPin className="mt-0.5 h-5 w-5 text-accent" />
                  <span>
                    <span className="block text-sm font-bold text-navy">Visit our office</span>
                    <span className="block text-xs text-slate-500">
                      Dudheshwar, Ahmedabad 380004
                    </span>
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
      {show3d && <PartsBackground slot={slot} onFail={fallBackToPhoto} />}
    </div>
  );
}
