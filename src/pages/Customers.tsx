import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import CustomerWall, { CustomerDisclaimer } from '../components/CustomerWall';
import { CUSTOMER_COUNT, CUSTOMER_GROUPS } from '../data/customers';
import { waLink } from '../data/contact';

export default function Customers() {
  const oldest = Math.min(
    ...CUSTOMER_GROUPS.flatMap((g) => g.customers.map((c) => c.since)),
  );

  return (
    <>
      <section className="hero-light border-b border-slate-200 py-8 lg:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-wide text-accent">
            Our Esteemed Customers
          </p>
          <h1 className="heading mt-1 text-4xl text-navy sm:text-5xl lg:text-6xl">
            Long-term industrial buyers, grouped by industry
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
            A wall of the kinds of companies that buy seals, gaskets and moulded rubber parts from
            Bhavna Group — earthmoving, pumps, dairy and food, pharma, sugar, steel and automobile.
          </p>
          <div className="mt-6 grid grid-cols-3 gap-3 sm:max-w-xl">
            <div className="rounded-xl border border-slate-200 bg-white p-3">
              <p className="heading text-3xl text-navy sm:text-4xl">{CUSTOMER_GROUPS.length}</p>
              <p className="text-xs text-slate-600">Industry groups</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-3">
              <p className="heading text-3xl text-navy sm:text-4xl">{CUSTOMER_COUNT}</p>
              <p className="text-xs text-slate-600">Illustrative names</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-3">
              <p className="heading text-3xl text-navy sm:text-4xl">{oldest}</p>
              <p className="text-xs text-slate-600">Earliest “since” year</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        <CustomerDisclaimer />
        <div className="mt-6">
          <CustomerWall />
        </div>

        <div className="mt-10 rounded-2xl bg-navy p-6 text-white sm:p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="heading text-3xl sm:text-4xl">Become a customer</h2>
              <p className="mt-1 max-w-xl text-sm text-slate-300">
                Send us your size list, a drawing or a photo of the old part. We quote quickly and
                keep your moulds for repeat orders.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <a
                href={waLink('Hello Bhavna Group, I would like to enquire about rubber parts.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-4 py-3 text-sm font-bold text-slate-900 hover:bg-[#20bd5a]"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp us
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-bold text-navy hover:bg-blue-50"
              >
                Open RFQ / Contact
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}