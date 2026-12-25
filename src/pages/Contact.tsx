import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  CheckCircle2,
  Clock,
  Copy,
  Info,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Trash2,
} from 'lucide-react';
import PhotoEnquiry from '../components/PhotoEnquiry';
import { CONTACT, mailLink, waLink } from '../data/contact';
import { useEnquiry } from '../lib/enquiry';

export default function Contact() {
  const { items, remove, setQty, clear } = useEnquiry();
  const [params] = useSearchParams();
  const product = params.get('product') ?? '';
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [contact, setContact] = useState('');
  const [city, setCity] = useState('');
  const [notes, setNotes] = useState(product ? `Product: ${product}` : '');
  const [ready, setReady] = useState(false);
  const [copied, setCopied] = useState(false);

  const itemLines = items.map(
    (i, idx) =>
      `${idx + 1}. ${i.name}${i.size ? ` ${i.size} mm` : ''}${i.material ? ` — ${i.material}` : ''} — ${i.qty} pcs`,
  );
  const buyerLines = [
    name.trim() && `Name: ${name.trim()}`,
    company.trim() && `Company: ${company.trim()}`,
    contact.trim() && `Phone / Email: ${contact.trim()}`,
    city.trim() && `City: ${city.trim()}`,
    notes.trim() && `Notes: ${notes.trim()}`,
  ].filter(Boolean) as string[];

  const message = [
    'Hello Bhavna Group, I need a quote for:',
    ...(itemLines.length ? itemLines : [`${product || 'Rubber parts'} — details below`]),
    ...buyerLines,
  ].join('\n');

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <section className="hero-light border-b border-slate-200 py-8 lg:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-wide text-accent">RFQ / Contact</p>
          <h1 className="heading mt-1 text-4xl text-navy sm:text-5xl lg:text-6xl">
            Request a quote or send a photo
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
            Call, WhatsApp or email us directly — or build an enquiry list and prepare the message
            here. Nothing is sent until you press send.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        {/* Direct contact */}
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <a
            href={CONTACT.tel}
            className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4 hover:border-accent"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-accent">
              <Phone className="h-5 w-5" />
            </span>
            <span>
              <span className="block text-xs font-bold uppercase tracking-wide text-slate-400">
                Call
              </span>
              <span className="block text-sm font-bold text-navy">{CONTACT.phoneDisplay}</span>
              <span className="block text-xs text-slate-500">{CONTACT.hours}</span>
            </span>
          </a>
          <a
            href={waLink('Hello Bhavna Group, I need a quote for rubber seals.')}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4 hover:border-accent"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-[#128C7E]">
              <MessageCircle className="h-5 w-5" />
            </span>
            <span>
              <span className="block text-xs font-bold uppercase tracking-wide text-slate-400">
                WhatsApp Business
              </span>
              <span className="block text-sm font-bold text-navy">{CONTACT.phoneDisplay}</span>
              <span className="block text-xs text-slate-500">Fastest reply</span>
            </span>
          </a>
          <a
            href={`mailto:${CONTACT.email}`}
            className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4 hover:border-accent"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-accent">
              <Mail className="h-5 w-5" />
            </span>
            <span className="min-w-0">
              <span className="block text-xs font-bold uppercase tracking-wide text-slate-400">
                Email
              </span>
              <span className="block break-words text-sm font-bold text-navy">{CONTACT.email}</span>
              <span className="block text-xs text-slate-500">Drawings, size lists, RFQs</span>
            </span>
          </a>
          <a
            href={CONTACT.maps}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4 hover:border-accent"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-accent">
              <MapPin className="h-5 w-5" />
            </span>
            <span>
              <span className="block text-xs font-bold uppercase tracking-wide text-slate-400">
                Visit
              </span>
              <span className="block text-sm font-bold text-navy">Dudheshwar, Ahmedabad</span>
              <span className="block text-xs text-slate-500">Open in Google Maps</span>
            </span>
          </a>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          {/* Enquiry list */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-lg font-extrabold text-navy sm:text-xl">
                  Your enquiry list ({items.length})
                </h2>
                {items.length > 0 && (
                  <button
                    type="button"
                    onClick={clear}
                    className="text-xs font-semibold text-slate-500 hover:text-red-600"
                  >
                    Clear list
                  </button>
                )}
              </div>

              {items.length === 0 ? (
                <div className="mt-3 rounded-xl bg-slate-50 p-4 text-sm text-slate-600">
                  <p>Your list is empty. Add products from the Size Finder or any product page.</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <Link
                      to="/products"
                      className="rounded-lg bg-navy px-3 py-2 pointer-coarse:py-3 text-xs font-bold text-white hover:bg-iblue"
                    >
                      Browse products
                    </Link>
                    <Link
                      to="/tools?tab=finder"
                      className="rounded-lg border border-slate-300 bg-white px-3 py-2 pointer-coarse:py-3 text-xs font-bold text-navy hover:border-accent hover:text-accent"
                    >
                      Open Size Finder
                    </Link>
                  </div>
                </div>
              ) : (
                <ul className="mt-3 divide-y divide-slate-100">
                  {items.map((item) => (
                    <li
                      key={item.key}
                      className="flex flex-wrap items-center justify-between gap-3 py-3"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-navy">
                          {item.name}
                          {item.size && ` — ${item.size} mm`}
                        </p>
                        <p className="text-xs text-slate-500">
                          {item.material || 'Material to be confirmed'} ·{' '}
                          <Link
                            to={`/products/${item.slug}`}
                            className="font-semibold text-accent hover:underline"
                          >
                            view
                          </Link>
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <label className="flex items-center gap-1.5 text-xs text-slate-600">
                          Qty
                          <input
                            type="number"
                            min={1}
                            value={item.qty}
                            onChange={(e) => setQty(item.key, Number(e.target.value) || 1)}
                            className="w-20 rounded-lg border border-slate-300 px-2 py-1.5 text-sm text-navy focus:border-accent focus:outline-none"
                          />
                        </label>
                        <button
                          type="button"
                          onClick={() => remove(item.key)}
                          aria-label={`Remove ${item.name} ${item.size}`}
                          className="rounded-lg border border-slate-200 p-2 text-slate-400 hover:border-red-300 hover:text-red-600"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <label className="block">
                  <span className="text-sm font-semibold text-slate-700">Your name</span>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm text-navy focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                  />
                </label>
                <label className="block">
                  <span className="text-sm font-semibold text-slate-700">Company</span>
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm text-navy focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                  />
                </label>
                <label className="block">
                  <span className="text-sm font-semibold text-slate-700">Phone or email</span>
                  <input
                    type="text"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm text-navy focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                  />
                </label>
                <label className="block">
                  <span className="text-sm font-semibold text-slate-700">City</span>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm text-navy focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                  />
                </label>
                <label className="block sm:col-span-2">
                  <span className="text-sm font-semibold text-slate-700">Notes</span>
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Application, fluid, temperature, delivery city…"
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm text-navy placeholder:text-slate-400 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                  />
                </label>
              </div>

              <button
                type="button"
                onClick={() => setReady(true)}
                className="mt-4 w-full rounded-xl bg-accent px-5 py-3.5 text-base font-bold text-white hover:bg-blue-700 sm:w-auto"
              >
                Prepare quote request
              </button>

              {ready && (
                <div className="mt-4 rounded-2xl border border-emerald-200 bg-emerald-50/60 p-4">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                    <p className="text-sm text-slate-700">
                      Your quote request is ready. Open WhatsApp or email — the message is filled in
                      for you. <strong>Nothing has been sent yet.</strong>
                    </p>
                  </div>
                  <div className="mt-3 grid gap-2 sm:grid-cols-2">
                    <a
                      href={waLink(message)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 rounded-xl bg-[#128C7E] px-4 py-3 text-sm font-bold text-white hover:bg-[#0f7a6e]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Send on WhatsApp
                    </a>
                    <a
                      href={mailLink('Quote request — rubber parts', message)}
                      className="flex items-center justify-center gap-2 rounded-xl bg-navy px-4 py-3 text-sm font-bold text-white hover:bg-iblue"
                    >
                      <Mail className="h-4 w-4" />
                      Send by email
                    </a>
                  </div>
                  <div className="mt-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wide text-slate-500">
                        Message text
                      </span>
                      <button
                        type="button"
                        onClick={copy}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-accent hover:underline"
                      >
                        <Copy className="h-3.5 w-3.5" />
                        {copied ? 'Copied' : 'Copy text'}
                      </button>
                    </div>
                    <pre className="mt-1.5 whitespace-pre-wrap rounded-xl border border-slate-200 bg-white p-3 font-sans text-xs leading-relaxed text-slate-700">
                      {message}
                    </pre>
                  </div>
                </div>
              )}
            </div>

            {/* Photo enquiry */}
            <div id="photo" className="mt-8 scroll-mt-24">
              <PhotoEnquiry />
            </div>
          </div>

          {/* Address & info */}
          <aside className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <h2 className="text-base font-extrabold text-navy">{CONTACT.legal}</h2>
              <p className="mt-1 text-xs text-slate-500">
                Established {CONTACT.est} · Manufacturing unit: {CONTACT.unit} (est.{' '}
                {CONTACT.unitEst})
              </p>
              <div className="mt-4 space-y-3 text-sm text-slate-700">
                <p className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  <span>{CONTACT.address}</span>
                </p>
                <p className="flex items-start gap-2.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  <span>{CONTACT.hours}</span>
                </p>
                <p className="flex items-start gap-2.5">
                  <Instagram className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  <a
                    href={CONTACT.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-accent hover:underline"
                  >
                    {CONTACT.instagramHandle}
                  </a>
                </p>
              </div>
              <a
                href={CONTACT.maps}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-bold text-navy hover:border-accent hover:text-accent"
              >
                <MapPin className="h-4 w-4" />
                Open in Google Maps
              </a>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-surface p-5">
              <h2 className="text-base font-extrabold text-navy">What helps us quote faster</h2>
              <ul className="mt-3 space-y-2 text-sm text-slate-700">
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  The size: ID × OD × width / thickness, in mm
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  A photo of the old part, next to a scale if possible
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  The fluid and temperature it works with
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  Quantity and delivery city
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  A drawing or the machine make and model
                </li>
              </ul>
            </div>

            <div className="flex items-start gap-2.5 rounded-2xl border border-amber-300 bg-amber-50 p-4 text-xs leading-relaxed text-amber-900">
              <Info className="mt-0.5 h-4 w-4 shrink-0" />
              <p>
                <strong>How this form works:</strong> this website only prepares the message text on
                your device. WhatsApp and email are opened with the details pre-filled, and you
                press send. Photos must be attached manually in WhatsApp or your email app.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}