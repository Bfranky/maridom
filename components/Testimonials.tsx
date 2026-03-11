'use client';

import { useState, useEffect } from 'react';

interface Review {
  name:  string;
  role:  string;
  stars: number;
  text:  string;
  time:  string;
}

const reviews: Review[] = [
  {
    name:  'Abubakr Salau',
    role:  'Local Guide · 224 reviews',
    stars: 5,
    text:  'An event center owned by Maridom Palace Hotel at toll gate Ota. It is very spacious and has good parking space. A great place for your event!',
    time:  '2 years ago',
  },
  {
    name:  'Francisca Nome',
    role:  'Local Guide · 25 reviews',
    stars: 4,
    text:  "It's a moderate sized hall for small parties — about 100 to 150 capacity. Easy to locate as well. Would recommend for intimate celebrations.",
    time:  '10 months ago',
  },
  {
    name:  'Prince Macus',
    role:  'Local Guide · 101 reviews',
    stars: 5,
    text:  'Very good and calm environment. The setting is lovely and the atmosphere is great for events. Definitely worth visiting.',
    time:  '1 year ago',
  },
];

function Stars({ count }: { count: number }) {
  return (
    <span style={{ color: '#C9A84C', fontSize: 16 }}>
      {'★'.repeat(count)}{'☆'.repeat(5 - count)}
    </span>
  );
}

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setCurrent((c) => (c + 1) % reviews.length), 5000);
    return () => clearInterval(timer);
  }, []);

  const r = reviews[current];

  return (
    <section id="testimonials" style={{ padding: '100px 24px', background: 'linear-gradient(135deg, #fdf6ee, #FAF7F2)' }}>
      <div style={{ maxWidth: 900, margin: '0 auto' }}>

        {/* Heading */}
        <div style={{ textAlign: 'center', marginBottom: 64 }}>
          <div className="section-divider" />
          <p style={{ color: '#C9A84C', fontSize: 12, letterSpacing: 4, textTransform: 'uppercase', fontWeight: 600, marginBottom: 12 }}>What People Say</p>
          <h2 className="display-font" style={{ fontSize: 'clamp(34px,5vw,54px)', color: '#4A0E2B', fontWeight: 500 }}>
            Voices of Our Guests
          </h2>
        </div>

        {/* Overall rating badge */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 56 }}>
          <div style={{ background: '#4A0E2B', padding: '24px 48px', textAlign: 'center', borderRadius: 2 }}>
            <div className="display-font" style={{ color: '#C9A84C', fontSize: 64, fontWeight: 300, lineHeight: 1 }}>4.3</div>
            <div style={{ color: '#C9A84C', fontSize: 22, margin: '8px 0' }}>★★★★☆</div>
            <div style={{ color: 'rgba(250,247,242,0.6)', fontSize: 12, letterSpacing: 2 }}>BASED ON 26 GOOGLE REVIEWS</div>
          </div>
        </div>

        {/* Active review card */}
        <div style={{
          background: '#fff',
          padding: '48px',
          boxShadow: '0 20px 60px rgba(74,14,43,0.1)',
          position: 'relative',
          borderLeft: '4px solid #C9A84C',
          minHeight: 200,
          transition: 'all 0.4s ease',
        }}>
          {/* Opening quote */}
          <div style={{ fontSize: 64, color: '#C9A84C', opacity: 0.2, fontFamily: 'Georgia, serif', position: 'absolute', top: 16, left: 24, lineHeight: 1 }}>"</div>

          <p className="display-font" style={{ fontSize: 'clamp(18px,3vw,24px)', color: '#1A1A1A', lineHeight: 1.7, fontStyle: 'italic', marginBottom: 28, position: 'relative', zIndex: 1 }}>
            "{r.text}"
          </p>

          <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
            {/* Avatar */}
            <div style={{ width: 44, height: 44, borderRadius: '50%', background: '#4A0E2B', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#C9A84C', fontWeight: 700, fontSize: 18, fontFamily: 'Cormorant Garamond, serif', flexShrink: 0 }}>
              {r.name[0]}
            </div>
            <div>
              <div style={{ fontWeight: 600, color: '#4A0E2B', fontSize: 15 }}>{r.name}</div>
              <div style={{ color: '#888', fontSize: 12 }}>{r.role} · {r.time}</div>
            </div>
            <div style={{ marginLeft: 'auto' }}>
              <Stars count={r.stars} />
            </div>
          </div>
        </div>

        {/* Navigation dots */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 10, marginTop: 28 }}>
          {reviews.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              aria-label={`Review ${i + 1}`}
              style={{
                width:        i === current ? 28 : 10,
                height:       10,
                borderRadius: 5,
                border:       'none',
                cursor:       'pointer',
                background:   i === current ? '#C9A84C' : 'rgba(201,168,76,0.3)',
                transition:   'all 0.3s ease',
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}