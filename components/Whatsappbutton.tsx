'use client';

export default function WhatsAppButton() {
  return (
    <>
      <a
        href="https://wa.me/2349033000949"
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-btn"
        title="Chat with us on WhatsApp"
        aria-label="Chat on WhatsApp"
        style={{
          position:      'fixed',
          bottom:        28,
          right:         28,
          zIndex:        1500,
          width:         58,
          height:        58,
          borderRadius:  '50%',
          background:    '#25D366',
          display:       'flex',
          alignItems:    'center',
          justifyContent:'center',
          textDecoration:'none',
          fontSize:      26,
          boxShadow:     '0 4px 20px rgba(37,211,102,0.4)',
        }}
      >
        💬
      </a>

      <style>{`
        .whatsapp-btn {
          animation: waFloat 3s ease-in-out infinite, waPulse 2s ease infinite;
        }
        @keyframes waFloat {
          0%, 100% { transform: translateY(0); }
          50%       { transform: translateY(-8px); }
        }
        @keyframes waPulse {
          0%, 100% { box-shadow: 0 0 0 0   rgba(37,211,102,0.4); }
          50%       { box-shadow: 0 0 0 12px rgba(37,211,102,0);   }
        }
      `}</style>
    </>
  );
}