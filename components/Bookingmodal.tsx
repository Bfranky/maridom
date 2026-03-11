'use client';

import { useState } from 'react';

interface BookingModalProps {
  open:    boolean;
  onClose: () => void;
}

interface BookingData {
  eventType: string;
  date:      string;
  guests:    string;
  name:      string;
  phone:     string;
}

const inputStyle: React.CSSProperties = {
  width:        '100%',
  padding:      '13px 14px',
  border:       '1px solid rgba(74,14,43,0.25)',
  fontSize:     14,
  fontFamily:   'Jost, sans-serif',
  borderRadius: 2,
  outline:      'none',
  background:   '#fff',
  color:        '#1A1A1A',
};

const labelStyle: React.CSSProperties = {
  fontSize:      11,
  color:         '#4A0E2B',
  letterSpacing: 2,
  textTransform: 'uppercase',
  display:       'block',
  marginBottom:  8,
};

export default function BookingModal({ open, onClose }: BookingModalProps) {
  const [step, setStep] = useState(1);
  const [data, setData] = useState<BookingData>({ eventType: '', date: '', guests: '', name: '', phone: '' });
  const [done, setDone] = useState(false);

  if (!open) return null;

  const reset = () => {
    setDone(false);
    setStep(1);
    setData({ eventType: '', date: '', guests: '', name: '', phone: '' });
    onClose();
  };

  const handleSubmit = () => {
    if (!data.name.trim() || !data.phone.trim()) return;
    setDone(true);
    setTimeout(reset, 3500);
  };

  const set = (key: keyof BookingData) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
      setData((d) => ({ ...d, [key]: e.target.value }));

  return (
    <div
      onClick={(e) => e.target === e.currentTarget && reset()}
      style={{ position: 'fixed', inset: 0, background: 'rgba(10,2,8,0.85)', zIndex: 2000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24, backdropFilter: 'blur(4px)' }}
    >
      <div style={{ background: '#FAF7F2', width: '100%', maxWidth: 520, borderRadius: 4, overflow: 'hidden', animation: 'fadeUp 0.4s ease' }}>

        {/* Header */}
        <div style={{ background: '#4A0E2B', padding: '24px 32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h3 className="display-font" style={{ color: '#C9A84C', fontSize: 24 }}>Book Your Event</h3>
            <p style={{ color: 'rgba(250,247,242,0.6)', fontSize: 12, marginTop: 4 }}>Maridom Event Center · Ota, Ogun State</p>
          </div>
          <button onClick={reset} style={{ background: 'none', border: 'none', color: '#FAF7F2', fontSize: 22, cursor: 'pointer', opacity: 0.6, lineHeight: 1 }} aria-label="Close">✕</button>
        </div>

        {/* Step progress bar */}
        <div style={{ padding: '16px 32px 0', display: 'flex', gap: 8 }}>
          {[1, 2].map((s) => (
            <div key={s} style={{ flex: 1, height: 3, borderRadius: 2, background: step >= s ? '#C9A84C' : 'rgba(74,14,43,0.15)', transition: 'background 0.3s' }} />
          ))}
        </div>

        <div style={{ padding: '28px 32px 32px' }}>
          {done ? (
            /* Success */
            <div style={{ textAlign: 'center', padding: '20px 0' }}>
              <div style={{ fontSize: 52, marginBottom: 12 }}>🎊</div>
              <h3 className="display-font" style={{ color: '#4A0E2B', fontSize: 26, marginBottom: 8 }}>Booking Received!</h3>
              <p style={{ color: '#555', fontSize: 14, lineHeight: 1.7 }}>
                We'll call you on <strong>{data.phone}</strong> shortly to confirm your event details.
              </p>
            </div>
          ) : step === 1 ? (
            /* Step 1 – Event details */
            <>
              <p style={{ color: '#888', fontSize: 13, marginBottom: 24 }}>Step 1 of 2 — Event Details</p>

              <div style={{ marginBottom: 16 }}>
                <label style={labelStyle}>Event Type</label>
                <select style={inputStyle} value={data.eventType} onChange={set('eventType')}>
                  <option value="">Select your event type</option>
                  <option>Wedding &amp; Reception</option>
                  <option>Birthday Party</option>
                  <option>Corporate Event</option>
                  <option>Religious Gathering</option>
                  <option>Naming Ceremony</option>
                  <option>Other</option>
                </select>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 24 }}>
                <div>
                  <label style={labelStyle}>Preferred Date</label>
                  <input type="date" style={inputStyle} value={data.date} onChange={set('date')} />
                </div>
                <div>
                  <label style={labelStyle}>Est. Guests</label>
                  <select style={inputStyle} value={data.guests} onChange={set('guests')}>
                    <option value="">Number of guests</option>
                    <option>Under 50</option>
                    <option>50 – 100</option>
                    <option>100 – 150</option>
                  </select>
                </div>
              </div>

              <button className="btn-primary" onClick={() => setStep(2)} style={{ width: '100%', padding: 16 }}>
                Continue →
              </button>
            </>
          ) : (
            /* Step 2 – Contact details */
            <>
              <p style={{ color: '#888', fontSize: 13, marginBottom: 24 }}>Step 2 of 2 — Your Contact Details</p>

              <div style={{ marginBottom: 16 }}>
                <label style={labelStyle}>Full Name *</label>
                <input style={inputStyle} placeholder="Your full name" value={data.name} onChange={set('name')} />
              </div>

              <div style={{ marginBottom: 24 }}>
                <label style={labelStyle}>Phone Number *</label>
                <input style={inputStyle} placeholder="0803 000 0000" value={data.phone} onChange={set('phone')} />
              </div>

              <div style={{ display: 'flex', gap: 12 }}>
                <button
                  className="btn-outline"
                  onClick={() => setStep(1)}
                  style={{ color: '#4A0E2B', borderColor: '#4A0E2B', flexShrink: 0, padding: '14px 20px' }}
                >
                  ← Back
                </button>
                <button className="btn-primary" onClick={handleSubmit} style={{ flex: 1, padding: 14 }}>
                  Confirm Booking 🎊
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      <style>{`
        @keyframes fadeUp { from{opacity:0;transform:translateY(40px)} to{opacity:1;transform:translateY(0)} }
        @media (max-width: 480px) {
          div[style*="grid-template-columns: 1fr 1fr"] { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}