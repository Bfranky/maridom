'use client';

import ContactForm  from '@/components/Contactform';
import LocationMap  from '@/components/Locationmap';

export default function Contact() {
  return (
    <section id="contact" style={{ padding: '100px 24px', background: '#4A0E2B', position: 'relative', overflow: 'hidden' }}>
      <div className="dot-pattern" style={{ position: 'absolute', inset: 0 }} />

      <div style={{ maxWidth: 1100, margin: '0 auto', position: 'relative' }}>

        {/* Heading */}
        <div style={{ textAlign: 'center', marginBottom: 64 }}>
          <div className="section-divider" />
          <p style={{ color: '#C9A84C', fontSize: 12, letterSpacing: 4, textTransform: 'uppercase', fontWeight: 600, marginBottom: 12 }}>Get in Touch</p>
          <h2 className="display-font" style={{ fontSize: 'clamp(34px,5vw,54px)', color: '#FAF7F2', fontWeight: 500 }}>
            Let's Plan Your Event
          </h2>
        </div>

        {/* Two-column layout */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: 60, alignItems: 'start' }}>

          {/* Left – map + contact info */}
          <LocationMap />

          {/* Right – enquiry form */}
          <div style={{ background: 'rgba(250,247,242,0.05)', border: '1px solid rgba(201,168,76,0.2)', padding: '40px', borderRadius: 2 }}>
            <ContactForm />
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #contact > div > div:last-child { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}