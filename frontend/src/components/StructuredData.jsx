/**
 * StructuredData — JSON-LD Schema injection component
 *
 * Injects structured data into <head> for AEO (Answer Engine Optimization)
 * and GEO (Generative Engine Optimization). Schemas help Google show rich
 * results, power voice search answers, and allow AI engines (ChatGPT,
 * Perplexity, Google AI Overviews) to cite and understand your business.
 *
 * Usage:
 *   <StructuredData schema={mySchemaObject} />
 *   <StructuredData schema={[schema1, schema2]} />  — multiple schemas
 */

import { useEffect } from 'react';

export default function StructuredData({ schema, id = 'structured-data' }) {
  useEffect(() => {
    // Remove any existing tag with this id to avoid duplicates
    const existing = document.getElementById(id);
    if (existing) existing.remove();

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id   = id;

    // Support single schema object or array of schemas
    const data = Array.isArray(schema)
      ? { '@context': 'https://schema.org', '@graph': schema }
      : schema;

    script.textContent = JSON.stringify(data, null, 2);
    document.head.appendChild(script);

    return () => {
      const s = document.getElementById(id);
      if (s) s.remove();
    };
  }, [schema, id]);

  return null;
}

/* ─── Pre-built Schema Factories ─────────────────────────────────────────── */

const BASE_URL = 'https://shourya-travels0933.web.app';

/**
 * BreadcrumbList — adds breadcrumb navigation to Google search results.
 * @param {Array<{name: string, path: string}>} items
 */
export function breadcrumbSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${BASE_URL}${item.path}`,
    })),
  };
}

/**
 * FAQPage schema — powers Google's "People Also Ask" section (huge for AEO).
 * Used on the Home page.
 */
export const homeFAQSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What travel services does Shourya Travels offer in Kolhapur?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Shourya Travels offers a range of travel services including Kolhapur Darshan (sightseeing tours), airport transfers, outstation travel, wedding and event travel, and temple visits to places like Mahalaxmi Temple, Jyotiba, and Panhala.',
      },
    },
    {
      '@type': 'Question',
      name: 'How do I book a taxi with Shourya Travels in Kolhapur?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'You can book a taxi with Shourya Travels by filling out the booking form on our website, calling us at +91 98224 44209, or messaging us on WhatsApp. Our team will confirm availability and share pricing personally.',
      },
    },
    {
      '@type': 'Question',
      name: 'What vehicles are available at Shourya Travels?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Shourya Travels has a fleet of AC and Non-AC vehicles including Ertiga, Mahindra, Innova and more — suitable for 4 to 7+ passengers. All vehicles are well-maintained and comfortable.',
      },
    },
    {
      '@type': 'Question',
      name: 'Does Shourya Travels offer airport transfer service from Kolhapur?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes, Shourya Travels provides reliable airport transfer services from Kolhapur to Kolhapur Airport and nearby airports including Pune, Goa, and Mumbai. Book in advance for guaranteed availability.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is the contact number for Shourya Travels Kolhapur?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'You can contact Shourya Travels at +91 98224 44209 (call or WhatsApp). The service is led by proprietor Mr. Prasad Kadam and is based in Kolhapur, Maharashtra.',
      },
    },
    {
      '@type': 'Question',
      name: 'Does Shourya Travels operate 24 hours?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Shourya Travels is available 7 days a week for bookings and enquiries. For early morning or late night travel, we recommend booking in advance by calling or WhatsApp messaging us.',
      },
    },
  ],
};

/**
 * WebPage schema — describes a specific page for search engines.
 * @param {Object} options
 */
export function webPageSchema({ name, description, path, breadcrumbs }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${BASE_URL}${path}#webpage`,
    url: `${BASE_URL}${path}`,
    name,
    description,
    isPartOf: {
      '@id': `${BASE_URL}/#website`,
    },
    breadcrumb: breadcrumbs ? breadcrumbSchema(breadcrumbs) : undefined,
    inLanguage: 'en-IN',
    publisher: {
      '@type': 'Organization',
      name: 'Shourya Travels',
      url: BASE_URL,
      logo: `${BASE_URL}/logo.jpeg`,
    },
  };
}

/**
 * Service schema — describes a specific travel service for search engines.
 * @param {Object} service  - service object from API
 * @param {number} index    - position in list
 */
export function serviceSchema(service, index) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    description: service.description,
    provider: {
      '@type': 'LocalBusiness',
      name: 'Shourya Travels',
      telephone: '+919822444209',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Kolhapur',
        addressRegion: 'Maharashtra',
        addressCountry: 'IN',
      },
    },
    areaServed: {
      '@type': 'State',
      name: 'Maharashtra',
    },
    serviceType: 'Transportation',
    ...(service.destinations?.length > 0 && {
      serviceArea: service.destinations.map(d => ({
        '@type': 'Place',
        name: d,
      })),
    }),
  };
}

/**
 * ItemList schema — lists vehicles as a product/item list for search engines.
 * @param {Array} vehicles - vehicles array from API
 */
export function vehicleListSchema(vehicles) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Shourya Travels Vehicle Fleet',
    description: 'Fleet of AC and Non-AC vehicles available for hire in Kolhapur',
    numberOfItems: vehicles.length,
    itemListElement: vehicles.map((v, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'Product',
        name: v.name,
        description: v.description,
        offers: {
          '@type': 'Offer',
          priceCurrency: 'INR',
          price: v.pricingMode === 'fixed' && v.price != null ? v.price : undefined,
          priceSpecification: v.pricingMode !== 'fixed' ? {
            '@type': 'UnitPriceSpecification',
            description: 'Pricing shared on enquiry',
          } : undefined,
          availability: 'https://schema.org/InStock',
          seller: {
            '@type': 'Organization',
            name: 'Shourya Travels',
          },
        },
      },
    })),
  };
}
