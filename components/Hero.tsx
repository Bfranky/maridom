'use client';

import { useState, useEffect } from 'react';

interface HeroProps {
  onBook: () => void;
}

export default function Hero({ onBook }: HeroProps) {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <section
      id="home"
      style={{
        minHeight: '100vh',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        background: 'linear-gradient(135deg, #4A0E2B 0%, #2a0718 40%, #1a0510 100%)',
      }}
    >
      {/* Rotating rings */}
      {[...Array(6)].map((_, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            borderRadius: '50%',
            border: `1px solid rgba(201,168,76,${0.05 + i * 0.03})`,
            width:  200 + i * 120,
            height: 200 + i * 120,
            top: '50%', left: '50%',
            transform: 'translate(-50%, -50%)',
            animation: `spin ${20 + i * 5}s linear infinite ${i % 2 === 0 ? '' : 'reverse'}`,
          }}
        />
      ))}

      {/* Glow orbs */}
      <div style={{ position: 'absolute', top: '15%', right: '10%', width: 300, height: 300, borderRadius: '50%', background: 'radial-gradient(circle, rgba(201,168,76,0.15) 0%, transparent 70%)' }} />
      <div style={{ position: 'absolute', bottom: '10%', left: '5%',  width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(201,168,76,0.08) 0%, transparent 70%)' }} />

      {/* Dot pattern */}
      <div className="dot-pattern" style={{ position: 'absolute', inset: 0 }} />

      {/* Content */}
      <div style={{ position: 'relative', zIndex: 2, textAlign: 'center', padding: '120px 24px 80px', maxWidth: 800, margin: '0 auto' }}>

        {/* Rating badge */}
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 8,
          background: 'rgba(201,168,76,0.15)', border: '1px solid rgba(201,168,76,0.4)',
          padding: '8px 20px', borderRadius: 40, marginBottom: 32,
          opacity: loaded ? 1 : 0,
          animation: loaded ? 'fadeUp 0.6s ease forwards' : 'none',
        }}>
          <span style={{ color: '#C9A84C', fontSize: 14 }}>★★★★☆</span>
          <span style={{ color: '#E8D5A3', fontSize: 13, fontWeight: 500 }}>4.3 · 26 Reviews</span>
          <span style={{ color: 'rgba(201,168,76,0.5)', fontSize: 13 }}>· Google</span>
        </div>

        {/* Headline */}
        <h1 className="display-font" style={{ fontSize: 'clamp(42px,7vw,80px)', color: '#FAF7F2', lineHeight: 1.1, fontWeight: 300, marginBottom: 8, opacity: loaded ? 1 : 0, animation: loaded ? 'fadeUp 0.8s 0.2s ease both' : 'none' }}>
          Your Perfect
        </h1>
        <h1 className="display-font gold-shimmer" style={{ fontSize: 'clamp(42px,7vw,80px)', lineHeight: 1.1, fontWeight: 600, marginBottom: 8, opacity: loaded ? 1 : 0, animation: loaded ? 'fadeUp 0.8s 0.35s ease both' : 'none' }}>
          Celebration
        </h1>
        <h1 className="display-font" style={{ fontSize: 'clamp(42px,7vw,80px)', color: '#FAF7F2', lineHeight: 1.1, fontWeight: 300, marginBottom: 28, opacity: loaded ? 1 : 0, animation: loaded ? 'fadeUp 0.8s 0.5s ease both' : 'none' }}>
          Starts Here
        </h1>

        <p style={{ color: 'rgba(250,247,242,0.7)', fontSize: 'clamp(14px,2vw,17px)', letterSpacing: 2, textTransform: 'uppercase', fontWeight: 300, marginBottom: 48, opacity: loaded ? 1 : 0, animation: loaded ? 'fadeUp 0.8s 0.65s ease both' : 'none' }}>
          Ota, Ogun State · Nigeria
        </p>

        {/* CTA buttons */}
        <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap', opacity: loaded ? 1 : 0, animation: loaded ? 'fadeUp 0.8s 0.8s ease both' : 'none' }}>
          <button className="btn-primary" onClick={onBook}>Book a Tour</button>
          <a href="#contact">
            <button className="btn-outline">Contact Us</button>
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{ position: 'absolute', bottom: 32, left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, opacity: 0.6, animation: 'float 2s ease-in-out infinite' }}>
        <div style={{ width: 1, height: 40, background: 'linear-gradient(to bottom, transparent, #C9A84C)' }} />
        <span style={{ color: '#C9A84C', fontSize: 10, letterSpacing: 3, textTransform: 'uppercase' }}>Scroll</span>
      </div>

      <style>{`
        @keyframes spin   { to { transform: translate(-50%,-50%) rotate(360deg); } }
        @keyframes float  { 0%,100%{transform:translateX(-50%) translateY(0)} 50%{transform:translateX(-50%) translateY(-8px)} }
        @keyframes fadeUp { from{opacity:0;transform:translateY(40px)} to{opacity:1;transform:translateY(0)} }
        @keyframes shimmer{ 0%{background-position:-200% center} 100%{background-position:200% center} }
        .gold-shimmer {
          background: linear-gradient(90deg,#C9A84C,#f0d88a,#C9A84C);
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: shimmer 3s linear infinite;
        }
      `}</style>
    </section>
  );
}