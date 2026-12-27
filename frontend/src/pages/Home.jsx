import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, ShieldCheck, Clock, HeartHandshake, CarFront, Star } from 'lucide-react';
import api from '../services/api.js';
import BookingForm from '../components/BookingForm.jsx';
import { VehicleCard, ServiceCard } from '../components/Cards.jsx';
import { useSEO, PAGE_SEO } from '../hooks/useSEO.js';
import StructuredData, { homeFAQSchema, breadcrumbSchema } from '../components/StructuredData.jsx';
import { trackBookingSubmit } from '../utils/analytics.js';

export default function Home() {
  const [v, V] = useState([]);
  const [s, S] = useState([]);
  const [load, L] = useState(true);
  const loc = useLocation();

  // ── SEO: set page title, description, canonical, OG tags ──────────────────
  useSEO(PAGE_SEO.home);

  useEffect(() => {
    Promise.all([api.get('/vehicles'), api.get('/services')])
      .then(([a, b]) => { V(a.data); S(b.data); })
      .catch(() => {})
      .finally(() => L(false));
  }, []);

  useEffect(() => {
    if (loc.hash === '#booking')
      setTimeout(() => document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' }), 200);
  }, [loc]);

  const perks = [
    [ShieldCheck, 'Safety, always',       'Careful planning and clear communication, from first hello to safe arrival.'],
    [CarFront,    'Comfort that travels',  'Clean, thoughtfully maintained vehicles for a more relaxed ride.'],
    [Clock,       'Dependable by design',  'Reliable coordination and clear updates for your plans.'],
    [HeartHandshake, 'People-first service', 'Friendly support from a local team that cares about your experience.'],
  ];

  // Breadcrumb schema for Home
  const breadcrumbs = breadcrumbSchema([{ name: 'Home', path: '/' }]);

  return (
    <>
      {/* AEO/GEO: FAQ schema → powers "People Also Ask" in Google */}
      <StructuredData schema={homeFAQSchema} id="faq-schema" />
      {/* SEO: Breadcrumb schema */}
      <StructuredData schema={breadcrumbs} id="breadcrumb-home" />

      <section className="hero">
        <div className="hero-bg"/>
        <div className="hero-shade"/>
        <div className="wrap hero-inner">
          <motion.div
            className="hero-copy"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: .7 }}
          >
            <p className="eyebrow"><i/>Your trusted travel companion · Kolhapur</p>
            <h1>Your journey.<br/><em>Our responsibility.</em></h1>
            <p className="hero-desc">
              Experience safe, comfortable and reliable travel with Shourya Travels.
              Your next journey starts with a conversation.
            </p>
            <div className="hero-buttons">
              <a className="btn gold" href="#booking">Book your journey <ArrowRight size={17}/></a>
              <Link className="btn glass" to="/vehicles">Explore vehicles <ArrowUpRight size={16}/></Link>
            </div>
            <div className="hero-trust">
              <div className="stars"><Star/><Star/><Star/><Star/><Star/></div>
              <small>Local service. Personal care.</small>
            </div>
          </motion.div>
          <div className="hero-stamp">
            <span>EST. IN KOLHAPUR</span>
            <b>Ready when<br/>you are.</b>
            <small>01 / JOURNEY</small>
          </div>
        </div>
        <a
          className="hero-credit"
          href="https://commons.wikimedia.org/wiki/File:Kolhapur_at_night_from_Rankala.jpg"
          target="_blank"
          rel="noreferrer"
        >
          Kolhapur city from Rankala · Ajinkya A Shinde · CC BY-SA 4.0
        </a>
        <a className="scrollcue" href="#booking">Scroll to plan your journey <span>↓</span></a>
      </section>

      <section id="booking" className="wrap booking-wrap">
        <BookingForm vehicles={v} onSubmit={trackBookingSubmit} />
      </section>

      <section className="section welcome">
        <div className="wrap welcome-grid">
          <div className="welcome-photo">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/7/77/Rankala_Kolhapur.jpg/1280px-Rankala_Kolhapur.jpg"
              alt="Rankala Lake Kolhapur — scenic view"
              loading="lazy"
            />
            <div className="image-seal">ST <b>Travel<br/>well.</b></div>
          </div>
          <div>
            <p className="eyebrow dark"><i/>A better way to get there</p>
            <h2>Good journeys<br/>are <em>felt,</em> not rushed.</h2>
            <p>From an airport transfer to a day discovering Kolhapur, Shourya Travels brings thoughtful service and local care to every mile.</p>
            <p>Tell us what you have in mind. We'll help you find the right ride and make the details feel easy.</p>
            <span className="founder-line">— Shourya Travels · शौर्य ट्रॅव्हल्स</span>
            <Link className="text-link" to="/about">Get to know us <ArrowUpRight size={14}/></Link>
          </div>
        </div>
      </section>

      <section className="section why">
        <div className="wrap">
          <div className="section-head center">
            <p className="eyebrow dark"><i/>The Shourya difference</p>
            <h2>Care in every <em>kilometre.</em></h2>
            <p>Travel should feel reassuring from the moment you book.</p>
          </div>
          <div className="perks">
            {perks.map(([Icon, title, text], i) => (
              <motion.article
                key={title}
                className="perk"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * .07 }}
              >
                <span><Icon/></span>
                <small>0{i + 1}</small>
                <h3>{title}</h3>
                <p>{text}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="section fleet">
        <div className="wrap">
          <div className="section-head split">
            <div>
              <p className="eyebrow"><i/>Travel in comfort</p>
              <h2>Meet your <em>ride.</em></h2>
            </div>
            <Link className="btn outline" to="/vehicles">All vehicles <ArrowRight size={15}/></Link>
          </div>
          {load
            ? <div className="loading">Loading vehicles…</div>
            : v.length
              ? <div className="vehicle-grid">{v.slice(0, 2).map((x, i) => <VehicleCard key={x._id} v={x} i={i}/>)}</div>
              : <p className="empty">Vehicle details are being updated. Contact us to discuss your trip.</p>
          }
        </div>
      </section>

      <section className="section services-preview">
        <div className="wrap">
          <div className="section-head center">
            <p className="eyebrow"><i/>Go a little further</p>
            <h2>Made for the <em>way you travel.</em></h2>
            <p>From temple trails to long-distance journeys, we'll get you there.</p>
          </div>
          {load
            ? <div className="loading">Loading services…</div>
            : <div className="service-grid">{s.slice(0, 3).map((x, i) => <ServiceCard key={x._id} s={x} i={i}/>)}</div>
          }
          <div className="center-action">
            <Link className="btn gold" to="/services">Explore all services <ArrowRight size={15}/></Link>
          </div>
        </div>
      </section>

      {/* AEO: Inline FAQ section — answers common questions on the page itself */}
      <section className="section wrap" style={{ maxWidth: '760px' }}>
        <div className="section-head center">
          <p className="eyebrow dark"><i/>Frequently asked questions</p>
          <h2>Got a <em>question?</em></h2>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', marginTop: '2rem' }}>
          {[
            ['How do I book a taxi with Shourya Travels?',
             'Fill out the booking form on this page, call us at +91 98224 44209, or WhatsApp our team. We\'ll confirm availability and pricing personally.'],
            ['What areas does Shourya Travels serve?',
             'We are based in Kolhapur, Maharashtra, and serve local sightseeing, airport transfers, outstation travel across Maharashtra, and special event travel.'],
            ['Are your vehicles air-conditioned?',
             'Yes, we have both AC and Non-AC vehicles. You can choose based on your preference and budget when making a booking.'],
            ['How much does a Kolhapur Darshan tour cost?',
             'Pricing is shared personally based on your group size, vehicle preference and itinerary. Contact us to get a customised quote.'],
          ].map(([q, a]) => (
            <details key={q} style={{ borderBottom: '1px solid rgba(255,255,255,.08)', paddingBottom: '1rem' }}>
              <summary style={{ cursor: 'pointer', fontWeight: 600, listStyle: 'none', paddingRight: '1rem' }}>
                {q}
              </summary>
              <p style={{ marginTop: '.5rem', opacity: .75, lineHeight: 1.6 }}>{a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="cta">
        <div className="wrap cta-inner">
          <div>
            <p className="eyebrow"><i/>Your next trip starts here</p>
            <h2>Let's plan a journey<br/><em>worth remembering.</em></h2>
          </div>
          <Link className="btn gold" to="/contact">Talk to our team <ArrowUpRight size={15}/></Link>
        </div>
      </section>
    </>
  );
}
