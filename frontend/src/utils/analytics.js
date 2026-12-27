/**
 * analytics.js — Google Analytics 4 event tracking helpers
 *
 * Usage:
 *   import { trackPageView, trackEvent } from '../utils/analytics.js';
 *   trackPageView('/about', 'About Us | Shourya Travels');
 *   trackEvent('booking_form_submit', { vehicle: 'Ertiga' });
 */

/** GA4 Measurement ID — replace after setting up Google Analytics */
export const GA_ID = 'G-XXXXXXXXXX';

/**
 * Check if gtag is available (loaded in index.html)
 */
function gtag(...args) {
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag(...args);
  }
}

/**
 * Track a page view — called on every React Router navigation.
 * @param {string} path   - e.g. '/about'
 * @param {string} title  - page title
 */
export function trackPageView(path, title) {
  gtag('event', 'page_view', {
    page_title:    title || document.title,
    page_location: `https://shourya-travels0933.web.app${path}`,
    page_path:     path,
  });
}

/**
 * Track a custom event.
 * @param {string} eventName  - GA4 event name (snake_case)
 * @param {Object} params     - additional event parameters
 */
export function trackEvent(eventName, params = {}) {
  gtag('event', eventName, params);
}

/* ─── Pre-defined Event Helpers ──────────────────────────────────────────── */

/**
 * Track booking form submission
 * @param {Object} booking - { vehicleName, journeyType, pickup, destination }
 */
export function trackBookingSubmit(booking) {
  trackEvent('booking_form_submit', {
    event_category:  'Booking',
    event_label:     `${booking.pickup} → ${booking.destination}`,
    vehicle_name:    booking.vehicleName || 'Not specified',
    journey_type:    booking.journeyType || 'Not specified',
  });
}

/**
 * Track WhatsApp button click
 * @param {string} context - e.g. 'vehicle_card', 'hero', 'contact_page'
 */
export function trackWhatsAppClick(context) {
  trackEvent('whatsapp_click', {
    event_category: 'Contact',
    event_label:    context,
  });
}

/**
 * Track contact form submission
 */
export function trackContactSubmit() {
  trackEvent('contact_form_submit', {
    event_category: 'Contact',
    event_label:    'Contact Page Form',
  });
}

/**
 * Track phone call click
 */
export function trackPhoneClick() {
  trackEvent('phone_call_click', {
    event_category: 'Contact',
    event_label:    '+91 98224 44209',
  });
}

/**
 * Track vehicle card view (when user scrolls to a vehicle)
 * @param {string} vehicleName
 */
export function trackVehicleView(vehicleName) {
  trackEvent('vehicle_viewed', {
    event_category: 'Vehicles',
    event_label:    vehicleName,
  });
}

/**
 * Track service enquiry click
 * @param {string} serviceName
 */
export function trackServiceEnquiry(serviceName) {
  trackEvent('service_enquiry_click', {
    event_category: 'Services',
    event_label:    serviceName,
  });
}

/**
 * Track PDF download on booking success page
 * @param {string} reference - booking reference number
 */
export function trackPDFDownload(reference) {
  trackEvent('booking_pdf_download', {
    event_category: 'Booking',
    event_label:    reference,
  });
}
