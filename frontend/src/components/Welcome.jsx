import { useState } from 'react';
import { wa } from '../services/api.js';

// [place, distance from Kolhapur, what the trip is like]. Edit freely.
const stops = [
  ['Mahalaxmi Temple', 'In city', 'Darshan with pickup and drop, at your family’s pace.'],
  ['Jyotiba', '18 km', 'A short hill drive for morning darshan.'],
  ['Panhala', '20 km', 'Fort walls, cool air and an easy day out.'],
  ['Ganpatipule', '140 km', 'Temple and beach, as a day trip or overnight.'],
  ['Goa', '210 km', 'A relaxed coastal holiday, door to door.'],
  ['Pune Airport', '230 km', 'Tell us your flight time and we plan the pickup.'],
];

export default function Welcome() {
  const [i, setI] = useState(0);
  const [place, km, note] = stops[i];
  const hour = Number(new Intl.DateTimeFormat('en-GB', { hour: 'numeric', hourCycle: 'h23', timeZone: 'Asia/Kolkata' }).format(new Date()));
  const greet = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

  return (
    <section className="wl">
      <div className="wrap wl-top">
        <div>
          <p className="wl-hello"><span lang="mr">नमस्कार</span>, {greet.toLowerCase()}.</p>
          <h1>Where shall we take you?</h1>
          <p>Safe, comfortable travel from Kolhapur. Pick a place below and talk to us about your trip.</p>
          <div className="wl-actions">
            <a className="btn gold" href="#booking">Book your journey</a>
            <a className="btn glass" href="tel:+919822444209">Call us</a>
          </div>
        </div>
        <img src="/images/ertiga-celebration.jpg" alt="Decorated Shourya Travels Ertiga" />
      </div>
      <div className="wrap">
        <div className="wl-road">
          {stops.map(([name, d], n) => (
            <button key={name} className="wl-stone" aria-pressed={n === i} onClick={() => setI(n)}>
              <small>{d}</small><b>{name}</b>
            </button>
          ))}
        </div>
        <div className="wl-pick" aria-live="polite">
          <p><b>{place}</b>{km !== 'In city' && `, about ${km}`}. {note}</p>
          <a className="btn gold" target="_blank" rel="noreferrer" href={wa(`Hello Shourya Travels! I would like to plan a trip to ${place}. Please share vehicle options and price.`)}>Ask on WhatsApp</a>
        </div>
      </div>
    </section>
  );
}
