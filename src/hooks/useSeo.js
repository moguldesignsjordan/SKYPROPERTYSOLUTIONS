import { useEffect } from 'react';
import { company, services } from '../data/company';

const TITLE = `${company.name} | Detroit Kitchen, Bath & Full-Home Remodeling`;
const DESCRIPTION =
  'Licensed and insured remodeling contractor serving Metro Detroit. Custom tile showers, kitchen and bathroom remodels, basement build-outs and full renovations. Call 313-350-4077 for a free quote.';
const HERO_IMAGE = '/work/master-bath-hex-shower.jpeg';

const setMeta = (attr, key, content) => {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
};

export default function useSeo() {
  useEffect(() => {
    document.title = TITLE;

    const origin = window.location.origin;
    setMeta('name', 'description', DESCRIPTION);
    setMeta('property', 'og:title', TITLE);
    setMeta('property', 'og:description', DESCRIPTION);
    setMeta('property', 'og:type', 'website');
    setMeta('property', 'og:image', origin + HERO_IMAGE);
    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:title', TITLE);
    setMeta('name', 'twitter:description', DESCRIPTION);
    setMeta('name', 'twitter:image', origin + HERO_IMAGE);

    const ld = document.createElement('script');
    ld.type = 'application/ld+json';
    ld.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'GeneralContractor',
      name: company.name,
      description: DESCRIPTION,
      telephone: company.phone,
      email: company.email,
      image: origin + HERO_IMAGE,
      areaServed: { '@type': 'Place', name: company.areaServed },
      address: { '@type': 'PostalAddress', addressRegion: 'MI', addressCountry: 'US' },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Remodeling Services',
        itemListElement: services.map((s) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: s },
        })),
      },
    });
    document.head.appendChild(ld);

    return () => ld.remove();
  }, []);
}
