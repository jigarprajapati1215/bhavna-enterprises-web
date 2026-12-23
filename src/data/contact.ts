// Demo contact details for Bhavna Enterprises (Bhavna Group), Ahmedabad.
export const CONTACT = {
  company: 'Bhavna Enterprises',
  group: 'Bhavna Group',
  legal: 'Bhavna Enterprises (Bhavna Group)',
  unit: 'Bhavna Polymers',
  est: 1970,
  unitEst: 1995,
  phoneRaw: '918238560014',
  phoneDisplay: '+91 8238560014',
  tel: 'tel:+918238560014',
  whatsappBase: 'https://wa.me/918238560014',
  email: 'jigarsantilal33@gmail.com',
  instagramHandle: '@bhavnagrp',
  instagram: 'https://www.instagram.com/bhavnagrp/',
  address:
    'Block-G, Shed No. 17, Ravi Estate, Opp. Gurudwara, BRTS Bus Stand, Rustam Mill Compound, Dudheshwar, Ahmedabad 380004, Gujarat, India',
  addressLines: [
    'Block-G, Shed No. 17, Ravi Estate,',
    'Opp. Gurudwara, BRTS Bus Stand,',
    'Rustam Mill Compound, Dudheshwar,',
    'Ahmedabad 380004, Gujarat, India',
  ],
  maps:
    'https://www.google.com/maps/search/?api=1&query=Ravi+Estate+Dudheshwar+Ahmedabad+380004',
  hours: 'Mon – Sat, 9:30 AM – 7:00 PM IST',
  city: 'Ahmedabad, Gujarat, India',
};

export const waLink = (text: string): string =>
  `${CONTACT.whatsappBase}?text=${encodeURIComponent(text)}`;

export const mailLink = (subject: string, body: string): string =>
  `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

export const quoteMessage = (product: string, size?: string, material?: string): string => {
  const parts = ['Hello Bhavna Group, I need a quote for:', product];
  if (size) parts.push(`Size: ${size} mm`);
  if (material) parts.push(`Material: ${material}`);
  parts.push('Please share price and availability.');
  return parts.join('\n');
};