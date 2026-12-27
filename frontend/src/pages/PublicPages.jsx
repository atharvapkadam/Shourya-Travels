import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight, ArrowUpRight,
  ShieldCheck, HeartHandshake,
  MapPin, Phone, MessageCircle, Mail,
  LoaderCircle, X,
} from 'lucide-react';
import api, { errMsg, imageSrc, wa } from '../services/api.js';
import { useRows } from '../hooks/useRows.js';
import galleryDefaults from '../utils/galleryDefaults.js';
import { Intro } from '../components/Public.jsx';
import { VehicleCard, ServiceCard } from '../components/Cards.jsx';
import { useSEO, PAGE_SEO } from '../hooks/useSEO.js';
import StructuredData, {
  breadcrumbSchema,
  webPageSchema,
  serviceSchema,
  vehicleListSchema,
} from '../components/StructuredData.jsx';
import {
  trackContactSubmit,
  trackPhoneClick,
  trackWhatsAppClick,
  trackServiceEnquiry,
} from '../utils/analytics.js';

/* ─── Shared data-fetching hook ─────────────────────────────────────────── */

/* ─── Vehicles Page ─────────────────────────────────────────────────────── */
export function Vehicles() {
  const { d, loading, error } = useRows('/vehicles');

  useSEO(PAGE_SEO.vehicles);

  const breadcrumbs = breadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Our Vehicles', path: '/vehicles' },
  ]);

  return (
    <>
      <StructuredData schema={breadcrumbs} id="breadcrumb-vehicles" />
      {!loading && d.length > 0 && (
        <StructuredData schema={vehicleListSchema(d)} id="vehicle-list-schema" />
      )}

      <Intro
        label="Our fleet"
        title={<>A comfortable ride<br/>for <em>every kind of journey.</em></>}
        desc="Choose a vehicle that fits your plans. We'll help you find the right option and confirm availability and pricing personally."
      />
      <section className="section wrap">
        <div className="notice">
          <b>01</b>
          <p>Availability and pricing are confirmed for every enquiry. No rates are assumed unless configured by our team.</p>
        </div>
        {loading
          ? <div className="loading">Loading vehicles…</div>
          : error
            ? <div className="errorbox">{error}</div>
            : d.length
              ? <div className="vehicle-grid">{d.map((v, i) => <VehicleCard key={v._id} v={v} i={i}/>)}</div>
              : <div className="emptybox">
                  <h3>We're refreshing the fleet.</h3>
                  <p>Contact us and we'll match a vehicle to your trip.</p>
                  <Link className="btn navy" to="/contact">Contact us <ArrowRight size={15}/></Link>
                </div>
        }
      </section>
    </>
  );
}

/* ─── Services Page ─────────────────────────────────────────────────────── */
const kolhapur = [
  'Mahalaxmi Temple', 'Jyotiba', 'Panhala',
  'Narasobawadi', 'Kopeshwar Mandir, Khidrapur',
  'Rankala Lake', 'Mini Goa – Kagal',
];

export function Services() {
  const { d, loading, error } = useRows('/services');

  useSEO(PAGE_SEO.services);

  const breadcrumbs = breadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Travel Services', path: '/services' },
  ]);

  return (
    <>
      <StructuredData schema={breadcrumbs} id="breadcrumb-services" />
      {!loading && d.length > 0 && (
        <StructuredData
          schema={d.map((s, i) => serviceSchema(s, i))}
          id="services-schema"
        />
      )}

      <Intro
        label="Thoughtfully planned travel"
        title={<>Wherever life takes you,<br/><em>we'll help you get there.</em></>}
        desc="Local discovery, long-distance travel and special occasions — the right journey starts with the right people."
      />

      <section className="darshan">
        <div className="wrap darshan-grid">
          <div>
            <p className="eyebrow"><i/>Discover the hometown</p>
            <h2>Kolhapur <em>Darshan</em></h2>
            <p>Explore temples, hilltop views and local favourites at a pace that feels right.</p>
          </div>
          <div className="darshan-list">
            {kolhapur.map((d, i) => (
              <span key={d}><b>0{i + 1}</b><MapPin size={13}/>{d}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="section wrap">
        <div className="section-head split">
          <div>
            <p className="eyebrow dark"><i/>Made around your plans</p>
            <h2>Ways to <em>travel.</em></h2>
          </div>
          <Link className="text-link" to="/#booking">Request a quotation <ArrowRight size={14}/></Link>
        </div>
        {loading
          ? <div className="loading">Loading services…</div>
          : error
            ? <div className="errorbox">{error}</div>
            : d.length
              ? <div className="service-grid">
                  {d.map((s, i) => (
                    <div
                      key={s._id}
                      onClick={() => trackServiceEnquiry(s.title)}
                    >
                      <ServiceCard s={s} i={i}/>
                    </div>
                  ))}
                </div>
              : <div className="emptybox">
                  <h3>Tell us what you're planning.</h3>
                  <Link className="btn navy" to="/contact">Talk to us <ArrowRight size={15}/></Link>
                </div>
        }
      </section>
    </>
  );
}

/* ─── About Page ────────────────────────────────────────────────────────── */
export function About() {
  useSEO(PAGE_SEO.about);

  const aboutSchema = webPageSchema({
    name:        'About Shourya Travels Kolhapur',
    description: 'Learn about Shourya Travels, a trusted local taxi and travel service in Kolhapur led by proprietor Mr. Prasad Kadam.',
    path:        '/about',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'About Us', path: '/about' },
    ],
  });

  return (
    <>
      <StructuredData schema={aboutSchema} id="about-schema" />

      <Intro
        label="The people behind your journey"
        title={<>A local promise.<br/><em>A journey you can trust.</em></>}
        desc="Shourya Travels brings people, places and plans together with a personal touch rooted in Kolhapur."
      />

      <section className="section wrap about-grid">
        <div className="about-mark">
          <img src="/logo.jpeg" alt="Shourya Travels logo — Kolhapur travel service" />
          <span>शौर्य ट्रॅव्हल्स</span>
        </div>
        <div>
          <p className="eyebrow dark"><i/>A note from our proprietor</p>
          <h2>Travel with the<br/><em>comfort of care.</em></h2>
          <p>
            At Shourya Travels, a good journey is about more than getting from one place
            to another. It's about feeling comfortable, knowing your plans are in
            thoughtful hands, and arriving with peace of mind.
          </p>
          <p>
            Led by proprietor <strong>Mr. Prasad Kadam</strong>, our Kolhapur-based service
            is built around personal attention, reliable coordination and respect for every
            traveller's time.
          </p>
          <p>
            Whether you're exploring local landmarks, travelling to an airport, visiting
            family or planning a special occasion, our team is here to make the journey
            feel simpler.
          </p>
          <Link className="text-link" to="/contact">Plan with us <ArrowUpRight size={14}/></Link>
        </div>
      </section>

      <section className="values">
        <div className="wrap values-grid">
          {[
            [ShieldCheck,    'Safety-minded',       'Thoughtful planning and clear communication are part of every trip.'],
            [HeartHandshake, 'People-first',         'Friendly, personal support for moments that matter.'],
            [MapPin,         'Rooted in Kolhapur',  'Local knowledge to help you make the most of your time.'],
          ].map(([I, t, p]) => (
            <div key={t}><I/><h3>{t}</h3><p>{p}</p></div>
          ))}
        </div>
      </section>

      <section className="quote-band">
        <div className="wrap">
          <span>"</span>
          <blockquote>Safe. Comfortable. Reliable.<br/><em>That's the Shourya way.</em></blockquote>
          <p>Shourya Travels · Kolhapur</p>
        </div>
      </section>
    </>
  );
}

/* ─── Gallery Page ──────────────────────────────────────────────────────── */
export function Gallery() {
  const { d, loading } = useRows('/gallery', galleryDefaults);
  const [filter, F]    = useState('All');
  const [active, A]    = useState(null);

  useSEO(PAGE_SEO.gallery);

  const rows    = d.map(x => ({ ...x, src: imageSrc(x.image), label: x.title }));
  const cats    = ['All', ...new Set(rows.map(x => x.category))];
  const visible = filter === 'All' ? rows : rows.filter(x => x.category === filter);

  const breadcrumbs = breadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Gallery', path: '/gallery' },
  ]);

  return (
    <>
      <StructuredData schema={breadcrumbs} id="breadcrumb-gallery" />

      <Intro
        label="A little inspiration"
        title={<>Places, roads &amp; moments<br/><em>along the way.</em></>}
        desc="Explore Shourya vehicles and real Kolhapur landmarks, including Mahalaxmi Temple and Rankala Lake. Choose a category to browse."
      />

      <section className="section wrap">
        <div className="gallery-toolbar">
          <div>
            {cats.map(c => (
              <button key={c} className={filter === c ? 'chip active' : 'chip'} onClick={() => F(c)}>
                {c}
              </button>
            ))}
          </div>
          <small>{visible.length} photographs</small>
        </div>

        {loading
          ? <div className="loading">Loading gallery…</div>
          : (
            <div className="gallery-grid">
              {visible.map((x, i) => (
                <motion.button
                  className={`gallery-tile tile${i % 6}`}
                  key={x._id || x.id}
                  layout
                  initial={{ opacity: 0, scale: .97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  whileHover={{ y: -4 }}
                  transition={{ duration: .24, delay: i * .025 }}
                  onClick={() => A(x)}
                  aria-label={`View ${x.label}`}
                >
                  <img src={x.src} alt={x.alt || x.label} loading="lazy" decoding="async" onError={e => { e.currentTarget.closest('button').style.display = 'none'; }}/>
                  <span><b>{x.label}</b><ArrowUpRight size={17}/></span>
                </motion.button>
              ))}
            </div>
          )
        }
      </section>

      {active && (
        <motion.div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => A(null)}
        >
          <button aria-label="Close" onClick={() => A(null)}><X/></button>
          <motion.figure
            initial={{ scale: .96, y: 12 }}
            animate={{ scale: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 180, damping: 22 }}
            onClick={e => e.stopPropagation()}
          >
            <img src={active.src} alt={active.label}/>
            <figcaption>
              <b>{active.label}</b>
              {active.credit && (
                <small>
                  Photo: {active.credit}
                  {active.sourceUrl && <> · <a href={active.sourceUrl} target="_blank" rel="noreferrer">Source</a></>}
                </small>
              )}
            </figcaption>
          </motion.figure>
        </motion.div>
      )}
    </>
  );
}

/* ─── Contact Page ──────────────────────────────────────────────────────── */
export function Contact() {
  const [f, F]      = useState({});
  const [busy, B]   = useState(false);
  const [msg, M]    = useState(null);

  useSEO(PAGE_SEO.contact);

  const contactSchema = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: 'Contact Shourya Travels',
    description: 'Get in touch with Shourya Travels for travel bookings and enquiries in Kolhapur.',
    url: 'https://shourya-travels0933.web.app/contact',
    mainEntity: {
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
  };

  const breadcrumbs = breadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Contact', path: '/contact' },
  ]);

  async function submit(e) {
    e.preventDefault();
    B(true);
    M(null);
    try {
      const { data } = await api.post('/contact', f);
      M({ ok: true, text: data.message });
      F({});
      trackContactSubmit(); // GA4 event
    } catch (e) {
      M({ ok: false, text: errMsg(e) });
    } finally {
      B(false);
    }
  }

  const map = 'https://www.google.com/maps/search/?api=1&query=Kolhapur%2C+Maharashtra';

  return (
    <>
      <StructuredData schema={contactSchema} id="contact-schema" />
      <StructuredData schema={breadcrumbs} id="breadcrumb-contact" />

      <Intro
        label="We're easy to reach"
        title={<>Let's talk about<br/><em>where you're going.</em></>}
        desc="A quick question, a detailed itinerary, a special request — we're here to help you plan."
      />

      <section className="section wrap contact-grid">
        <div>
          <p className="eyebrow dark"><i/>Your local travel team</p>
          <h2>Let's make it<br/><em>happen.</em></h2>
          <p>Reach out by phone or WhatsApp, or leave a note. We'll be glad to hear about your plans.</p>

          <div className="contact-items">
            <a
              href="tel:+919822444209"
              onClick={() => trackPhoneClick()}
            >
              <span><Phone/></span>
              <div><small>CALL US</small><b>+91 98224 44209</b></div>
              <ArrowUpRight/>
            </a>

            <a
              href={wa('Hello Shourya Travels! I have a question about your travel services.')}
              target="_blank"
              rel="noreferrer"
              onClick={() => trackWhatsAppClick('contact_page')}
            >
              <span><MessageCircle/></span>
              <div><small>WHATSAPP</small><b>Chat with our team</b></div>
              <ArrowUpRight/>
            </a>

            <div>
              <span><MapPin/></span>
              <div><small>BASED IN</small><b>Kolhapur, Maharashtra</b></div>
              <a href={map} target="_blank" rel="noreferrer" aria-label="Open map"><ArrowUpRight/></a>
            </div>

            <div>
              <span><Mail/></span>
              <div><small>PROPRIETOR</small><b>Mr. Prasad Kadam</b></div>
            </div>
          </div>

          <a className="map-card" href={map} target="_blank" rel="noreferrer">
            <div><MapPin size={34}/><b>Kolhapur</b><i/></div>
            <span>Open location in Google Maps <ArrowUpRight size={14}/></span>
          </a>
        </div>

        <div className="contact-form">
          <p className="eyebrow dark"><i/>Send us a message</p>
          <h3>How can we help?</h3>
          <form onSubmit={submit}>
            <label className="field">
              <span>Your name *</span>
              <input
                required
                maxLength="100"
                value={f.name || ''}
                onChange={e => F({ ...f, name: e.target.value })}
                placeholder="Full name"
              />
            </label>
            <label className="field">
              <span>Mobile number *</span>
              <input
                required
                minLength="10"
                type="tel"
                value={f.phone || ''}
                onChange={e => F({ ...f, phone: e.target.value })}
                placeholder="Contact number"
              />
            </label>
            <label className="field">
              <span>Email address</span>
              <input
                type="email"
                value={f.email || ''}
                onChange={e => F({ ...f, email: e.target.value })}
                placeholder="Optional"
              />
            </label>
            <label className="field">
              <span>Your message *</span>
              <textarea
                required
                minLength="5"
                rows="5"
                value={f.message || ''}
                onChange={e => F({ ...f, message: e.target.value })}
                placeholder="Tell us a little about your plans…"
              />
            </label>
            {msg && <p className={msg.ok ? 'form-ok' : 'alert'}>{msg.text}</p>}
            <button className="btn navy full" disabled={busy}>
              {busy
                ? <><LoaderCircle className="spin"/> Sending…</>
                : <>Send your enquiry <ArrowUpRight size={15}/></>
              }
            </button>
            <small className="privacy">Your enquiry is stored so our team can follow up.</small>
          </form>
        </div>
      </section>
    </>
  );
}
