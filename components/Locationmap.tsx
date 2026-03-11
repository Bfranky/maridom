'use client';

const contactInfo = [
  { icon: '📍', label: 'Address',        val: 'Maridom Close, off Ilo Awela Road, Toll Gate, Ota 112104, Ogun State' },
  { icon: '📞', label: 'Phone',          val: '0903 300 0949' },
  { icon: '🕐', label: 'Hours',          val: 'Open Daily · Closes 6:00 PM' },
  { icon: '🏨', label: 'Affiliated With',val: 'Maridom Palace Hotel' },
];

export default function LocationMap() {
  return (
    <div>
      <h3 className="display-font" style={{ color: '#C9A84C', fontSize: 26, marginBottom: 32 }}>Find Us</h3>

      {/* Contact info list */}
      {contactInfo.map((item, i) => (
        <div key={i} style={{ display: 'flex', gap: 16, marginBottom: 24 }}>
          <div style={{ fontSize: 22, minWidth: 32 }}>{item.icon}</div>
          <div>
            <div style={{ color: '#C9A84C', fontSize: 11, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 4 }}>
              {item.label}
            </div>
            <div style={{ color: 'rgba(250,247,242,0.8)', fontSize: 15, lineHeight: 1.6 }}>
              {item.val}
            </div>
          </div>
        </div>
      ))}

      {/* Embedded Google Map */}
      <div style={{ marginTop: 32, borderRadius: 4, overflow: 'hidden', border: '1px solid rgba(201,168,76,0.2)' }}>
        <iframe
          title="Maridom Event Center Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3963.2!2d3.218!3d6.698!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sMaridom+Event+Center%2C+Ota%2C+Ogun+State!5e0!3m2!1sen!2sng!4v1"
          width="100%"
          height="220"
          style={{ border: 0, display: 'block' }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>

      {/* Direct link fallback */}
      <a
        href="https://maps.google.com/?q=Maridom+Event+Center+Ota+Ogun+State+Nigeria"
        target="_blank"
        rel="noopener noreferrer"
        style={{ display: 'inline-block', marginTop: 12, color: '#C9A84C', fontSize: 13, letterSpacing: 1, textDecoration: 'none' }}
      >
        → Open in Google Maps
      </a>
    </div>
  );
}