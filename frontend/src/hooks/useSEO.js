/**
 * useSEO — Dynamic per-page SEO meta tag manager
 *
 * Sets page <title>, <meta name="description">, <link rel="canonical">,
 * and Open Graph / Twitter Card tags dynamically for each route.
 *
 * Usage:
 *   useSEO({ title: 'Page Title', description: 'Page description', path: '/about' })
 */

import { useEffect } from 'react';

const SITE_NAME   = 'Shourya Travels';
const BASE_URL    = 'https://shourya-travels0933.web.app';
const DEFAULT_IMG = `${BASE_URL}/logo.jpeg`;

/**
 * @param {Object} options
 * @param {string} options.title        - Full page <title> (without site name suffix)
 * @param {string} options.description  - Meta description (max ~160 chars)
 * @param {string} [options.path]       - URL path, e.g. '/about' (defaults to current)
 * @param {string} [options.image]      - OG image URL (defaults to logo)
 * @param {string} [options.type]       - OG type (defaults to 'website')
 */
export function useSEO({ title, description, path, image, type = 'website', noIndex = false }) {
  useEffect(() => {
    const fullTitle = title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`;
    const url       = path ? `${BASE_URL}${path}` : window.location.href;
    const imgUrl    = image || DEFAULT_IMG;

    // Page title
    document.title = fullTitle;

    // Helper: get or create a <meta> tag
    const setMeta = (selector, attr, value) => {
      let el = document.querySelector(selector);
      if (!el) {
        el = document.createElement('meta');
        const [attrName, attrVal] = selector.match(/\[(.+?)="(.+?)"\]/).slice(1);
        el.setAttribute(attrName, attrVal);
        document.head.appendChild(el);
      }
      el.setAttribute(attr, value);
    };

    // Helper: get or create a <link> tag
    const setLink = (rel, href) => {
      let el = document.querySelector(`link[rel="${rel}"]`);
      if (!el) {
        el = document.createElement('link');
        el.setAttribute('rel', rel);
        document.head.appendChild(el);
      }
      el.setAttribute('href', href);
    };

    // Standard meta
    setMeta('meta[name="description"]',         'content', description);
    setMeta('meta[name="robots"]',              'content', noIndex ? 'noindex, nofollow' : 'index, follow, max-snippet:-1, max-image-preview:large');

    // Canonical
    setLink('canonical', url);

    // Open Graph
    setMeta('meta[property="og:title"]',        'content', fullTitle);
    setMeta('meta[property="og:description"]',  'content', description);
    setMeta('meta[property="og:url"]',          'content', url);
    setMeta('meta[property="og:image"]',        'content', imgUrl);
    setMeta('meta[property="og:type"]',         'content', type);

    // Twitter Card
    setMeta('meta[name="twitter:title"]',       'content', fullTitle);
    setMeta('meta[name="twitter:description"]', 'content', description);
    setMeta('meta[name="twitter:image"]',       'content', imgUrl);

  }, [title, description, path, image, type]);
}

/**
 * Pre-defined SEO configs for each page — ready to use.
 */
export const PAGE_SEO = {
  home: {
    title:       'Shourya Travels | Taxi & Travel Service in Kolhapur',
    description: 'Book safe, comfortable and reliable taxi and travel services in Kolhapur. Airport transfers, Kolhapur Darshan, outstation trips. Call +91 98224 44209.',
    path:        '/',
  },
  about: {
    title:       'About Us | Shourya Travels Kolhapur',
    description: 'Learn about Shourya Travels — a trusted local taxi and travel service in Kolhapur led by proprietor Mr. Prasad Kadam. Safe, comfortable and reliable journeys.',
    path:        '/about',
  },
  vehicles: {
    title:       'Our Vehicles | Shourya Travels Kolhapur',
    description: 'Browse our fleet of AC and Non-AC vehicles for hire in Kolhapur — Ertiga, Innova, Mahindra and more. Comfortable rides for every kind of journey.',
    path:        '/vehicles',
  },
  services: {
    title:       'Travel Services | Shourya Travels Kolhapur',
    description: 'Kolhapur Darshan, airport transfers, outstation travel, events & weddings — planned with care by Shourya Travels. Call +91 98224 44209.',
    path:        '/services',
  },
  gallery: {
    title:       'Photo Gallery | Shourya Travels Kolhapur',
    description: 'Explore photos of our vehicles and Kolhapur landmarks — Mahalaxmi Temple, Rankala Lake, Panhala and more from Shourya Travels.',
    path:        '/gallery',
  },
  contact: {
    title:       'Contact Shourya Travels | +91 98224 44209 Kolhapur',
    description: 'Get in touch with Shourya Travels for bookings and enquiries. Call or WhatsApp +91 98224 44209. Based in Kolhapur, Maharashtra.',
    path:        '/contact',
  },
  bookingSuccess: {
    title:       'Booking Request Received | Shourya Travels',
    description: 'Your travel booking request with Shourya Travels has been received. Our team will confirm availability and pricing shortly.',
    path:        '/booking-success',
  },
};
