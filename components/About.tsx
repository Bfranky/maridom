'use client';

const highlights = [
  { icon: '🏛️', title: 'Spacious Hall',     desc: 'A grand, open hall designed to host your celebration with room to breathe and dance.' },
  { icon: '🚗', title: 'Ample Parking',     desc: 'Generous, secure parking space for all your guests — no stress, just celebration.' },
  { icon: '📍', title: 'Easy to Locate',    desc: 'Situated off Ilo Awela Road at Toll Gate, Ota — simple to find for every guest.' },
  { icon: '👥', title: '100–150 Capacity',  desc: 'Perfect for intimate weddings, milestone birthdays, and close-knit corporate events.' },
];

export default function About() {
  return (
    <section id="about" style={{ padding: '100px 24px', background: '#FAF7F2' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>

        {/* Heading */}
        <div style={{ textAlign: 'center', marginBottom: 64 }}>
          <div className="section-divider" />
          <p style={{ color: '#C9A84C', fontSize: 12, letterSpacing: 4, textTransform: 'uppercase', fontWeight: 600, marginBottom: 12 }}>Who We Are</p>
          <h2 className="display-font" style={{ fontSize: 'clamp(34px,5vw,54px)', color: '#4A0E2B', fontWeight: 500, lineHeight: 1.2 }}>
            Where Every Moment<br />Becomes a Memory
          </h2>
        </div>

        {/* Two-column layout */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'center', marginBottom: 72 }}>

          {/* Text + stats */}
          <div>
            <p style={{ fontSize: 17, lineHeight: 1.9, color: '#444', fontWeight: 300, marginBottom: 20 }}>
              Maridom Event Center is Ota's premier celebration destination, proudly affiliated with the esteemed{' '}
              <strong style={{ color: '#4A0E2B' }}>Maridom Palace Hotel</strong>. Nestled in the heart of Ogun State,
              we have created a sanctuary where families, friends, and communities gather to mark life's most beautiful chapters.
            </p>
            <p style={{ fontSize: 17, lineHeight: 1.9, color: '#444', fontWeight: 300, marginBottom: 32 }}>
              From intimate naming ceremonies to elegant wedding receptions, our venue blends warmth, comfort, and style
              to give every event the setting it deserves. We understand that your celebration is unique — and we are
              here to make it unforgettable.
            </p>

            {/* Stats row */}
            <div style={{ display: 'flex', gap: 32 }}>
              {[
                { value: '4.3', label: 'Google Rating', sub: '★★★★☆' },
                { value: '150', label: 'Guest Capacity' },
                { value: '6+',  label: 'Event Types' },
              ].map((s, i) => (
                <div key={i} style={{ textAlign: 'center', flex: 1 }}>
                  {i > 0 && <div style={{ position: 'absolute' }} />}
                  <div className="display-font" style={{ fontSize: 44, color: '#4A0E2B', fontWeight: 600, lineHeight: 1 }}>{s.value}</div>
                  {s.sub && <div style={{ color: '#C9A84C', fontSize: 14, marginTop: 4 }}>{s.sub}</div>}
                  <div style={{ fontSize: 11, color: '#888', letterSpacing: 1, marginTop: 6, textTransform: 'uppercase' }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Decorative panel */}
          <div style={{ position: 'relative' }}>
            <div style={{
              background: 'linear-gradient(135deg, #4A0E2B, #7A1E4B)',
              borderRadius: 4, height: 380,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              position: 'relative', overflow: 'hidden',
            }}>
              <div className="dot-pattern" style={{ position: 'absolute', inset: 0 }} />
              <div style={{ textAlign: 'center', position: 'relative', zIndex: 1 }}>
                <div style={{ fontSize: 60, marginBottom: 12 }}>🎊</div>
                <p className="display-font" style={{ color: '#C9A84C', fontSize: 22, fontStyle: 'italic' }}>Maridom Event Center</p>
                <p style={{ color: 'rgba(250,247,242,0.6)', fontSize: 12, letterSpacing: 2, marginTop: 8 }}>OTA, OGUN STATE</p>
              </div>
            </div>
            {/* Gold accent border offset */}
            <div style={{ position: 'absolute', top: -12, right: -12, bottom: 12, left: 12, border: '2px solid #C9A84C', borderRadius: 4, opacity: 0.4, zIndex: -1 }} />
          </div>
        </div>

        {/* Highlight cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 24 }}>
          {highlights.map((h, i) => (
            <div
              key={i}
              className="card-hover"
              style={{
                background: '#fff',
                border: '1px solid rgba(201,168,76,0.2)',
                borderTop: '3px solid #C9A84C',
                padding: '28px 24px',
                textAlign: 'center',
                borderRadius: 2,
              }}
            >
              <div style={{ fontSize: 36, marginBottom: 16 }}>{h.icon}</div>
              <h3 className="display-font" style={{ color: '#4A0E2B', fontSize: 20, fontWeight: 600, marginBottom: 10 }}>{h.title}</h3>
              <p style={{ color: '#666', fontSize: 14, lineHeight: 1.7 }}>{h.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #about > div > div:nth-child(2) { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}