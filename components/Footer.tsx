'use client';

import { useState } from 'react';

const navLinks  = ['About', 'Services', 'Gallery', 'Testimonials', 'Contact'];
const socials   = [
  { label: 'FB', href: '#' },
  { label: 'IG', href: '#' },
  { label: 'WA', href: 'https://wa.me/2349033000949' },
];

export default function Footer() {
  const [hoveredSocial, setHoveredSocial] = useState<number | null>(null);
  const [hoveredLink,   setHoveredLink]   = useState<string | null>(null);

  return (
    <footer style={{ background: '#0e0208', padding: '60px 24px 32px', borderTop: '1px solid rgba(201,168,76,0.2)' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>

        {/* Top row */}
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: 48, marginBottom: 48 }}>

          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
              <div style={{ width: 40, height: 40, background: '#C9A84C', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ color: '#4A0E2B', fontSize: 18, fontFamily: 'Cormorant Garamond, serif', fontWeight: 700 }}>M</span>
              </div>
              <div>
                <div style={{ fontFamily: 'Cormorant Garamond, serif', color: '#FAF7F2', fontSize: 20, fontWeight: 600, lineHeight: 1 }}>Maridom</div>
                <div style={{ color: '#C9A84C', fontSize: 9, letterSpacing: 3, textTransform: 'uppercase' }}>Event Center</div>
              </div>
            </div>

            <p style={{ color: 'rgba(250,247,242,0.5)', fontSize: 14, lineHeight: 1.8, maxWidth: 280 }}>
              Your perfect celebration starts at Maridom. Where warmth, elegance, and community come together in Ota, Ogun State.
            </p>

            {/* Socials */}
            <div style={{ display: 'flex', gap: 12, marginTop: 24 }}>
              {socials.map((s, i) => (
                <a
                  key={i}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => setHoveredSocial(i)}
                  onMouseLeave={() => setHoveredSocial(null)}
                  style={{
                    width: 38, height: 38, borderRadius: '50%',
                    border: '1px solid rgba(201,168,76,0.3)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color:       hoveredSocial === i ? '#4A0E2B' : '#C9A84C',
                    background:  hoveredSocial === i ? '#C9A84C' : 'transparent',
                    fontSize: 12, textDecoration: 'none',
                    transition: 'all 0.2s',
                    fontWeight: 600,
                  }}
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 style={{ color: '#C9A84C', fontSize: 11, letterSpacing: 3, textTransform: 'uppercase', marginBottom: 20 }}>Quick Links</h4>
            {navLinks.map((l) => (
              <a
                key={l}
                href={`#${l.toLowerCase()}`}
                onMouseEnter={() => setHoveredLink(l)}
                onMouseLeave={() => setHoveredLink(null)}
                style={{
                  display: 'block',
                  color: hoveredLink === l ? '#C9A84C' : 'rgba(250,247,242,0.5)',
                  fontSize: 14, textDecoration: 'none',
                  marginBottom: 10, transition: 'color 0.2s',
                }}
              >
                {l}
              </a>
            ))}
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ color: '#C9A84C', fontSize: 11, letterSpacing: 3, textTransform: 'uppercase', marginBottom: 20 }}>Contact</h4>
            <p style={{ color: 'rgba(250,247,242,0.5)', fontSize: 14, lineHeight: 2 }}>
              0903 300 0949<br />
              Toll Gate, Ota<br />
              Ogun State, Nigeria<br />
              <span style={{ color: 'rgba(250,247,242,0.3)', fontSize: 12 }}>Open · Closes 6 PM</span>
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{ borderTop: '1px solid rgba(201,168,76,0.1)', paddingTop: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <p style={{ color: 'rgba(250,247,242,0.3)', fontSize: 13 }}>© 2025 Maridom Event Center · All rights reserved</p>
          <p style={{ color: 'rgba(250,247,242,0.3)', fontSize: 13 }}>Affiliated with Maridom Palace Hotel, Ota</p>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          footer > div > div:first-child { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </footer>
  );
}