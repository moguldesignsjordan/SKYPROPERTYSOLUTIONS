// Single source of truth for company details used across sections and JSON-LD.
export const company = {
  name: 'Sky Property Solutions Inc',
  shortName: 'Sky Property Solutions',
  phone: '313-350-4077',
  phoneHref: 'tel:3133504077',
  smsHref: 'sms:3133504077',
  // Override with VITE_CONTACT_EMAIL if the address ever changes.
  email: import.meta.env.VITE_CONTACT_EMAIL || 'info@skypropertysolutionsinc.com',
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
