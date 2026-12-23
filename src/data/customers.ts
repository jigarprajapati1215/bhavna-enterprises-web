// IMPORTANT: every name below is a FICTIONAL example written for this demo.
// They are not verified customer relationships of Bhavna Enterprises.
export interface Customer {
  name: string;
  city: string;
  since: number;
}

export interface CustomerGroup {
  key: string;
  industry: string;
  note: string;
  customers: Customer[];
}

export const CUSTOMER_GROUPS: CustomerGroup[] = [
  {
    key: 'earthmoving',
    industry: 'Earthmoving & Construction Equipment',
    note: 'Cylinder seals, wipers, bushes and mounts for excavators and loaders.',
    customers: [
      { name: 'Shreeji Earthmovers Pvt. Ltd.', city: 'Ahmedabad', since: 1989 },
      { name: 'Rajpath Infra Equipment', city: 'Rajkot', since: 1994 },
      { name: 'Saurashtra Heavy Movers', city: 'Jamnagar', since: 2001 },
      { name: 'Kutch Excavation Services', city: 'Bhuj', since: 2006 },
      { name: 'Narmada Construction Machinery', city: 'Bharuch', since: 1998 },
      { name: 'Girnar Mining & Infra', city: 'Junagadh', since: 2011 },
      { name: 'Aravalli Earthmoving Co.', city: 'Udaipur', since: 2014 },
      { name: 'Sabarmati Equipment Rentals', city: 'Gandhinagar', since: 2017 },
    ],
  },
  {
    key: 'pumps',
    industry: 'Pumps & Water Treatment',
    note: 'Mechanical seals, O rings, bellows and pads for pump makers and EPC contractors.',
    customers: [
      { name: 'Narmada Pump Industries', city: 'Ahmedabad', since: 1986 },
      { name: 'Jalaram Water Tech', city: 'Surat', since: 1997 },
      { name: 'Sabarmati Flow Systems', city: 'Ahmedabad', since: 2003 },
      { name: 'Shivalik Dosing Pumps', city: 'Vapi', since: 2008 },
      { name: 'Khodiyar Water Treatment', city: 'Mehsana', since: 2012 },
      { name: 'Kalp Infra Water Solutions', city: 'Vadodara', since: 2015 },
      { name: 'Vishwa Pumps & Spares', city: 'Rajkot', since: 2005 },
      { name: 'Anavil Filtration Systems', city: 'Anand', since: 2018 },
    ],
  },
  {
    key: 'dairy',
    industry: 'Dairy & Food Processing',
    note: 'Food-grade O rings, diaphragms, gaskets and hoses for processing lines.',
    customers: [
      { name: 'Gokul Dairy & Food Products', city: 'Anand', since: 1992 },
      { name: 'Kaveri Agro Foods', city: 'Mehsana', since: 2002 },
      { name: 'Madhur Milk Co-operative Society', city: 'Palanpur', since: 1999 },
      { name: 'Shreeji Food Processing', city: 'Ahmedabad', since: 2009 },
      { name: 'Panchmahal Dairy Equipment', city: 'Godhra', since: 2013 },
      { name: 'Anand Valley Beverages', city: 'Anand', since: 2016 },
      { name: 'Toran Foods Pvt. Ltd.', city: 'Surat', since: 2019 },
    ],
  },
  {
    key: 'pharma',
    industry: 'Pharma & Healthcare',
    note: 'PTFE parts, silicone seals and sterile diaphragms for machinery and utilities.',
    customers: [
      { name: 'Aarav Pharma Formulations', city: 'Ahmedabad', since: 2004 },
      { name: 'Vedant Lifesciences', city: 'Vapi', since: 2010 },
      { name: 'Prana Healthcare Labs', city: 'Gandhinagar', since: 2014 },
      { name: 'Maitri Pharma Machinery', city: 'Ahmedabad', since: 2007 },
      { name: 'Siddharth Sterile Systems', city: 'Vadodara', since: 2016 },
      { name: 'Navkar Bio Labs', city: 'Surat', since: 2018 },
      { name: 'Rudra Pharma Pack', city: 'Rajkot', since: 2020 },
    ],
  },
  {
    key: 'sugar',
    industry: 'Sugar & Distillery',
    note: 'Gearbox seals, coupling elements, steam bellows and wear liners.',
    customers: [
      { name: 'Sahyadri Sugar & Allied', city: 'Kolhapur', since: 1991 },
      { name: 'Godavari Sugar Works', city: 'Nanded', since: 1996 },
      { name: 'Narmada Distillery & Chemicals', city: 'Bharuch', since: 2005 },
      { name: 'Mahi Sugar Mills', city: 'Kheda', since: 2000 },
      { name: 'Purna Valley Sugars', city: 'Parbhani', since: 2012 },
      { name: 'Dwarika Agro Sugars', city: 'Bhavnagar', since: 2015 },
    ],
  },
  {
    key: 'steel',
    industry: 'Steel & Metal',
    note: 'Protection bellows, large oil seals, buffers and liner sheets.',
    customers: [
      { name: 'Deccan Steel Strips Pvt. Ltd.', city: 'Pune', since: 1995 },
      { name: 'Saurashtra Rolling Mills', city: 'Rajkot', since: 1990 },
      { name: 'Kutch Metalcast Industries', city: 'Bhuj', since: 2007 },
      { name: 'Girnar Alloys & Castings', city: 'Junagadh', since: 2011 },
      { name: 'Himatnagar Metal Works', city: 'Himatnagar', since: 2003 },
      { name: 'Viramgam Steel Tubes', city: 'Ahmedabad', since: 2014 },
      { name: 'Zalod Foundries', city: 'Dahod', since: 2017 },
    ],
  },
  {
    key: 'auto',
    industry: 'Automobile & Auto Components',
    note: 'O rings, oil seals, bushes, mounts and bonded parts for production and workshops.',
    customers: [
      { name: 'Shreeji Auto Components', city: 'Rajkot', since: 1993 },
      { name: 'Rajkot Engine Parts Co.', city: 'Rajkot', since: 2000 },
      { name: 'Aarohi Auto Systems', city: 'Pune', since: 2008 },
      { name: 'Kiran Auto Rubber Products', city: 'Ahmedabad', since: 2004 },
      { name: 'Nova Auto Assemblies', city: 'Sanand', since: 2015 },
      { name: 'Precision Gears & Axles', city: 'Rajkot', since: 2012 },
      { name: 'Sahyadri Auto Ancillaries', city: 'Nashik', since: 2016 },
      { name: 'Tirth Auto Industries', city: 'Surat', since: 2019 },
    ],
  },
];

export const CUSTOMER_COUNT = CUSTOMER_GROUPS.reduce((n, g) => n + g.customers.length, 0);

export const initials = (name: string): string => {
  const words = name
    .replace(/[.,]/g, '')
    .split(/\s+/)
    .filter((w) => !/^(pvt|ltd|co|and|&)$/i.test(w));
  return ((words[0]?.[0] ?? 'B') + (words[1]?.[0] ?? '')).toUpperCase();
};