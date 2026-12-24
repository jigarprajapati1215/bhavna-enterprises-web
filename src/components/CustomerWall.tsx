import { Info } from 'lucide-react';
import { CUSTOMER_GROUPS, initials, type Customer, type CustomerGroup } from '../data/customers';

export function CustomerBadge({ name, city, since }: Customer) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-3">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-navy text-sm font-extrabold text-white ring-2 ring-blue-100">
        {initials(name)}
      </div>
      <div className="min-w-0">
        <p className="text-sm font-bold leading-snug text-navy">{name}</p>
        <p className="text-xs text-slate-500">
          {city} · Since {since}
        </p>
      </div>
    </div>
  );
}

export function CustomerDisclaimer() {
  return (
    <div className="flex items-start gap-2.5 rounded-xl border border-amber-300 bg-amber-50 p-3 text-xs leading-relaxed text-amber-900">
      <Info className="mt-0.5 h-4 w-4 shrink-0" />
      <p>
        <strong>Illustrative example names.</strong> The companies listed here are fictional
        examples written for this demo to show how a customer wall can look by industry. They are
        not verified customer relationships of Bhavna Enterprises. Ask us for real references.
      </p>
    </div>
  );
}

interface CustomerWallProps {
  perGroup?: number;
  groupKeys?: string[];
}

export default function CustomerWall({ perGroup, groupKeys }: CustomerWallProps) {
  const groups: CustomerGroup[] = groupKeys
    ? CUSTOMER_GROUPS.filter((g) => groupKeys.includes(g.key))
    : CUSTOMER_GROUPS;

  return (
    <div className="space-y-6">
      {groups.map((group) => {
        const list = perGroup ? group.customers.slice(0, perGroup) : group.customers;
        return (
          <div key={group.key}>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-base font-extrabold text-navy">{group.industry}</h3>
              <span className="text-xs font-semibold text-slate-400">
                {group.customers.length} illustrative names
              </span>
            </div>
            <p className="mt-0.5 text-sm text-slate-600">{group.note}</p>
            <div
              className={
                perGroup
                  ? 'swipe-row mt-3 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3'
                  : 'mt-3 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3'
              }
            >
              {list.map((c) => (
                <CustomerBadge key={c.name} {...c} />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}