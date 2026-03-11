'use client';

import { useState } from 'react';

interface FormState {
  name:      string;
  phone:     string;
  email:     string;
  eventType: string;
  date:      string;
  message:   string;
}

const inputStyle: React.CSSProperties = {
  width:       '100%',
  padding:     '14px 16px',
  border:      '1px solid rgba(74,14,43,0.2)',
  background:  '#fff',
  fontSize:    14,
  fontFamily:  'Jost, sans-serif',
  color:       '#1A1A1A',
  outline:     'none',
  borderRadius: 2,
  transition:  'border-color 0.2s',
};

const labelStyle: React.CSSProperties = {
  color:         '#C9A84C',
  fontSize:      11,
  letterSpacing: 2,
  textTransform: 'uppercase',
  display:       'block',
  marginBottom:  8,
};

export default function ContactForm() {
  const [form, setForm]           = useState<FormState>({ name: '', phone: '', email: '', eventType: '', date: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors]       = useState<Partial<FormState>>({});

  const validate = () => {
    const e: Partial<FormState> = {};
    if (!form.name.trim())  e.name  = 'Name is required';
    if (!form.phone.trim()) e.phone = 'Phone is required';
    return e;
  };

  const handleSubmit = () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setSubmitted(true);
    setTimeout(() => { setSubmitted(false); setForm({ name: '', phone: '', email: '', eventType: '', date: '', message: '' }); }, 4000);
  };

  const field = (key: keyof FormState) => ({
    value:    form[key],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [key]: e.target.value })),
    onFocus:  (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      (e.target.style.borderColor = '#C9A84C'),
    onBlur:   (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      (e.target.style.borderColor = 'rgba(74,14,43,0.2)'),
    style: inputStyle,
  });

  if (submitted) {
    return (
      <div style={{ textAlign: 'center', padding: '40px 0' }}>
        <div style={{ fontSize: 48, marginBottom: 16 }}>🎊</div>
        <h3 className="display-font" style={{ color: '#C9A84C', fontSize: 28, marginBottom: 12 }}>Message Received!</h3>
        <p style={{ color: 'rgba(250,247,242,0.7)', fontSize: 15 }}>
          We'll be in touch soon to discuss your event. Thank you for choosing Maridom!
        </p>
      </div>
    );
  }

  return (
    <>
      {/* Row 1 */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
        <div>
          <label style={labelStyle}>Full Name *</label>
          <input placeholder="Your name" {...field('name')} />
          {errors.name && <p style={{ color: '#e55', fontSize: 12, marginTop: 4 }}>{errors.name}</p>}
        </div>
        <div>
          <label style={labelStyle}>Phone *</label>
          <input placeholder="0803 000 0000" {...field('phone')} />
          {errors.phone && <p style={{ color: '#e55', fontSize: 12, marginTop: 4 }}>{errors.phone}</p>}
        </div>
      </div>

      {/* Email */}
      <div style={{ marginBottom: 16 }}>
        <label style={labelStyle}>Email</label>
        <input type="email" placeholder="your@email.com" {...field('email')} />
      </div>

      {/* Event type + date */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
        <div>
          <label style={labelStyle}>Event Type</label>
          <select {...field('eventType')}>
            <option value="">Select type</option>
            <option>Wedding &amp; Reception</option>
            <option>Birthday Party</option>
            <option>Corporate Event</option>
            <option>Religious Gathering</option>
            <option>Naming Ceremony</option>
            <option>Other</option>
          </select>
        </div>
        <div>
          <label style={labelStyle}>Preferred Date</label>
          <input type="date" {...field('date')} />
        </div>
      </div>

      {/* Message */}
      <div style={{ marginBottom: 28 }}>
        <label style={labelStyle}>Message</label>
        <textarea
          placeholder="Tell us about your event..."
          rows={4}
          style={{ ...inputStyle, resize: 'vertical' }}
          value={form.message}
          onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
          onFocus={(e) => (e.target.style.borderColor = '#C9A84C')}
          onBlur={(e)  => (e.target.style.borderColor = 'rgba(74,14,43,0.2)')}
        />
      </div>

      <button className="btn-primary" onClick={handleSubmit} style={{ width: '100%', padding: '16px', fontSize: 13 }}>
        Send Enquiry →
      </button>

      <style>{`
        @media (max-width: 600px) {
          div[style*="grid-template-columns: 1fr 1fr"] { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </>
  );
}