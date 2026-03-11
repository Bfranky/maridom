'use client';

import { useState } from 'react';

const services = [
  { icon: '💒', title: 'Weddings & Receptions',  desc: 'Begin your forever in a space that matches the grandeur of your love story.' },
  { icon: '🎂', title: 'Birthday Parties',        desc: 'Celebrate milestones big and small with family, friends, and great memories.' },
  { icon: '💼', title: 'Corporate Events',        desc: 'Professional settings for seminars, product launches, and team gatherings.' },
  { icon: '⛪', title: 'Religious Gatherings',    desc: 'A peaceful, spacious hall for church programs, thanksgiving, and fellowships.' },
  { icon: '👶', title: 'Naming Ceremonies',       desc: 'Welcome your newest family member in warmth, joy, and celebration.' },
  { icon: '🎉', title: 'Social Events',           desc: 'Reunions, anniversaries, graduations — every occasion deserves a great venue.' },
];

export default function Services() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section id="services" style={{ padding: '100px 24px', background: '#4A0E2B', position: 'relative', overflow: 'hidden' }}>
      <div className="dot-pattern" style={{ position: 'absolute', inset: 0 }} />

      <div style={{ maxWidth: 1100, margin: '0 auto', position: 'relative' }}>

        {/* Heading */}
        <div style={{ textAlign: 'center', marginBottom: 64 }}>
          <div className="section-divider" />
          <p style={{ color: '#C9A84C', fontSize: 12, letterSpacing: 4, textTransform: 'uppercase', fontWeight: 600, marginBottom: 12 }}>What We Host</p>
          <h2 className="display-font" style={{ fontSize: 'clamp(34px,5vw,54px)', color: '#FAF7F2', fontWeight: 500, lineHeight: 1.2 }}>
            Every Event,<br />Perfectly Hosted
          </h2>
        </div>

        {/* Cards grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24 }}>
          {services.map((s, i) => (
            <div
              key={i}
              className="card-hover"
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              style={{
                background:   hovered === i ? 'rgba(201,168,76,0.1)' : 'rgba(250,247,242,0.05)',
                border:       `1px solid ${hovered === i ? '#C9A84C' : 'rgba(201,168,76,0.25)'}`,
                padding:      '36px 28px',
                borderRadius: 2,
                cursor:       'default',
                transition:   'all 0.3s ease',
              }}
            >
              <div style={{ fontSize: 42, marginBottom: 16 }}>{s.icon}</div>
              <h3 className="display-font" style={{ color: '#C9A84C', fontSize: 22, fontWeight: 600, marginBottom: 12 }}>{s.title}</h3>
              <p style={{ color: 'rgba(250,247,242,0.65)', fontSize: 14, lineHeight: 1.8 }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}