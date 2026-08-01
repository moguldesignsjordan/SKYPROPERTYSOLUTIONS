// Single source of truth for company details used across sections and JSON-LD.
export const company = {
  name: 'Sky Property Solutions Inc',
  shortName: 'Sky Property Solutions',
  phone: '313-350-4077',
  phoneHref: 'tel:3133504077',
  smsHref: 'sms:3133504077',
  // Set VITE_CONTACT_EMAIL in .env (and in the Vercel project settings) once the
  // client's domain is live. The placeholder below is only a fallback.
  email: import.meta.env.VITE_CONTACT_EMAIL || 'info@hisdomainname.com',
  areaServed: 'Metro Detroit, Michigan',
  tagline: 'Residential & Commercial Remodeling Done Right',
};

export const services = [
  'Kitchens & Full Remodels',
  'Bathroom Remodels',
  'Basement Build-outs',
  'Framing & Drywall',
  'Windows & Doors',
  'Carpet & Flooring',
  'Painting (Interior/Exterior)',
  'Decks & Fences',
  'Granite Countertops',
  'Plumbing (Minor & Major)',
  'Electrical Work',
  'Commercial Renovations',
];
