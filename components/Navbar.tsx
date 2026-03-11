'use client';

import { useState, useEffect } from 'react';

interface NavbarProps {
  onBook: () => void;
}

const links = ['About', 'Services', 'Gallery', 'Testimonials', 'Contact'];

export default function Navbar({ onBook }: NavbarProps) {
  const [scrolled, setScrolled]   = useState(false);
  const [menuOpen, setMenuOpen]   = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <nav
        style={{
          position: 'fixed',
          top: 0, left: 0, right: 0,
          zIndex: 1000,
          padding: '0 32px',
          height: '70px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          transition: 'all 0.4s ease',
          background: scrolled ? '#4A0E2B' : 'transparent',
          boxShadow: scrolled ? '0 4px 30px rgba(0,0,0,0.3)' : 'none',
          backdropFilter: scrolled ? 'blur(10px)' : 'none',
        }}
      >
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 36, height: 36,
            background: '#C9A84C',
            borderRadius: '50%',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <span style={{ color: '#4A0E2B', fontSize: 16, fontFamily: 'Cormorant Garamond, serif', fontWeight: 700 }}>M</span>
          </div>
          <div>
            <div style={{ fontFamily: 'Cormorant Garamond, serif', color: '#FAF7F2', fontSize: 18, fontWeight: 600, lineHeight: 1 }}>Maridom</div>
            <div style={{ color: '#C9A84C', fontSize: 9, letterSpacing: 3, textTransform: 'uppercase', fontWeight: 500 }}>Event Center</div>
          </div>
        </div>

        {/* Desktop links */}
        <div className="nav-desktop" style={{ display: 'flex', gap: 32, alignItems: 'center' }}>
          {links.map((l) => (
            <a
              key={l}
              href={`#${l.toLowerCase()}`}
              style={{ color: '#FAF7F2', textDecoration: 'none', fontSize: 13, letterSpacing: 1.5, textTransform: 'uppercase', fontWeight: 500, opacity: 0.85, transition: 'opacity 0.2s' }}
              onMouseEnter={(e) => ((e.target as HTMLAnchorElement).style.opacity = '1')}
              onMouseLeave={(e) => ((e.target as HTMLAnchorElement).style.opacity = '0.85')}
            >
              {l}
            </a>
          ))}
          <button className="btn-primary" onClick={onBook} style={{ padding: '10px 22px', fontSize: 12 }}>
            Book Now
          </button>
        </div>

        {/* Hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="hamburger"
          style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'none', flexDirection: 'column', gap: 5, padding: 4 }}
          aria-label="Toggle menu"
        >
          {[0, 1, 2].map((i) => (
            <span key={i} style={{ display: 'block', width: 24, height: 2, background: '#C9A84C', transition: 'all 0.3s' }} />
          ))}
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{
          position: 'fixed', top: 70, left: 0, right: 0,
          background: '#4A0E2B',
          padding: '24px 32px',
          display: 'flex', flexDirection: 'column', gap: 20,
          zIndex: 999,
        }}>
          {links.map((l) => (
            <a
              key={l}
              href={`#${l.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
              style={{ color: '#FAF7F2', textDecoration: 'none', fontSize: 15, letterSpacing: 1.5, textTransform: 'uppercase', fontWeight: 500 }}
            >
              {l}
            </a>
          ))}
          <button
            className="btn-primary"
            onClick={() => { setMenuOpen(false); onBook(); }}
            style={{ width: 'fit-content' }}
          >
            Book Now
          </button>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .nav-desktop { display: none !important; }
          .hamburger   { display: flex !important; }
        }
      `}</style>
    </>
  );
}