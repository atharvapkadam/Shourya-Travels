import { useEffect, useState } from 'react';
import { useLocation, useParams, Link } from 'react-router-dom';
import { jsPDF } from 'jspdf';
import { CheckCircle2, MessageCircle, Download, ArrowRight, LoaderCircle } from 'lucide-react';
import api, { errMsg, wa } from '../services/api.js';
import { useSEO, PAGE_SEO } from '../hooks/useSEO.js';
import { trackPDFDownload } from '../utils/analytics.js';

const fmt = v => v
  ? new Date(v).toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' })
  : '—';

export default function BookingSuccess() {
  const { id }             = useParams();
  const loc                = useLocation();
  const [b, B]             = useState(loc.state?.booking || null);
  const [phone, P]         = useState('');
  const [error, E]         = useState('');
  const [busy, S]          = useState(false);

  // SEO: booking pages should not be indexed (private per-user pages)
  useSEO({
    ...PAGE_SEO.bookingSuccess,
    // Override robots so these personal pages aren't indexed
    noIndex: true,
  });

  useEffect(() => {
    if (!b) {
      try {
        const x = JSON.parse(localStorage.getItem('st_last_booking'));
        if (x?._id === id) B(x);
      } catch {}
    }
  }, [b, id]);

  async function lookup(e) {
    e.preventDefault();
    S(true);
    E('');
    try {
      const { data } = await api.get(`/bookings/${id}`, { params: { phone } });
      B(data);
    } catch (e) {
      E(errMsg(e));
    } finally {
      S(false);
    }
  }

  function pdf() {
    const d = new jsPDF();
    d.setFillColor(7, 19, 38);
    d.rect(0, 0, 210, 45, 'F');
    d.setTextColor(218, 180, 105);
    d.setFontSize(18);
    d.text('SHOURYA TRAVELS', 18, 21);
    d.setTextColor(255, 255, 255);
    d.setFontSize(10);
    d.text('Safe • Comfortable • Reliable Journey', 18, 31);
    d.setTextColor(18, 29, 45);
    d.setFontSize(16);
    d.text('Booking request details', 18, 61);

    [
      ['Reference',     b.reference],
      ['Customer',      b.customerName],
      ['Phone',         b.phone],
      ['Pickup',        b.pickup],
      ['Destination',   b.destination],
      ['Journey date',  fmt(b.journeyDate)],
      ['Return date',   fmt(b.returnDate)],
      ['Passengers',    String(b.passengers)],
      ['Vehicle',       b.vehicle?.name || b.vehicleName],
      ['Status',        b.status || 'Pending'],
    ].forEach(([k, v], i) => {
      let y = 78 + i * 12;
      d.setFontSize(9);
      d.setTextColor(110, 118, 128);
      d.text(k.toUpperCase(), 18, y);
      d.setFontSize(11);
      d.setTextColor(20, 30, 45);
      d.text(String(v || '—'), 75, y);
    });

    d.setFontSize(8);
    d.text('Request only — reservation is not confirmed until Shourya Travels confirms.', 18, 220);
    d.save(`Shourya-${b.reference}.pdf`);

    // GA4: track PDF download
    trackPDFDownload(b.reference);
  }

  if (!b) {
    return (
      <section className="section wrap lookup">
        <div>
          <p className="eyebrow dark"><i/>Private booking lookup</p>
          <h1>View your request</h1>
          <p>Enter the mobile number used when submitting this booking.</p>
          <form onSubmit={lookup}>
            <label className="field">
              <span>Mobile number</span>
              <input
                required
                type="tel"
                minLength="10"
                value={phone}
                onChange={e => P(e.target.value)}
                placeholder="+91 98224 44209"
              />
            </label>
            {error && <p className="alert">{error}</p>}
            <button className="btn navy" disabled={busy}>
              {busy ? <><LoaderCircle className="spin"/> Looking up…</> : 'View booking'}
            </button>
          </form>
        </div>
      </section>
    );
  }

  const message = `Hello Shourya Travels! I'm following up on booking request ${b.reference}. Name: ${b.customerName}. Pickup: ${b.pickup}. Destination: ${b.destination}. Journey date: ${fmt(b.journeyDate)}. Please confirm availability and pricing.`;

  return (
    <section className="section wrap success">
      <div className="success-card">
        <span className="success-icon"><CheckCircle2/></span>
        <p className="eyebrow dark"><i/>Request received</p>
        <h1>Thank you, {b.customerName?.split(' ')[0]}.</h1>
        <p className="success-lead">
          Your journey request is with our team. We'll reach out to confirm availability and share a quotation.
        </p>
        <span className="status-pill">● {b.status || 'Pending'} · awaiting confirmation</span>

        <div className="success-details">
          {[
            ['REFERENCE', b.reference],
            ['JOURNEY',   `${b.pickup} → ${b.destination}`],
            ['DATE',      `${fmt(b.journeyDate)}${b.returnDate ? ` · Return ${fmt(b.returnDate)}` : ''}`],
            ['VEHICLE',   b.vehicle?.name || b.vehicleName || 'Any suitable vehicle'],
            ['TRAVELLERS',`${b.passengers} passengers · ${b.journeyType}`],
          ].map(([x, y]) => (
            <div key={x}><small>{x}</small><b>{y}</b></div>
          ))}
        </div>

        <div className="success-actions">
          <a className="btn green" href={wa(message)} target="_blank" rel="noreferrer">
            <MessageCircle size={16}/> Follow up on WhatsApp
          </a>
          <button className="btn outline darkoutline" onClick={pdf}>
            <Download size={15}/> Download details
          </button>
        </div>

        <p className="pending-note">
          This is a request, not a confirmed reservation. Our team will confirm with you directly.
        </p>
        <Link className="text-link" to="/">Back to home <ArrowRight size={14}/></Link>
      </div>
    </section>
  );
}