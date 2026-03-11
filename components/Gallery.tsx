'use client';

import { useState } from 'react';

interface GalleryItem {
  label: string;
  desc:  string;
  tall?: boolean;
  image: string;
  thumb: string;
}

const categories: GalleryItem[] = [
  {
    label: 'Stage & Setup',
    desc:  'Beautifully decorated stage ready for your ceremony or performance.',
    tall:  true,
    image: 'https://images.unsplash.com/photo-1478147427282-58a87a433b95?w=900&q=80',
    thumb: 'https://images.unsplash.com/photo-1478147427282-58a87a433b95?w=400&q=60',
  },
  {
    label: 'Hall Interior',
    desc:  'Elegantly arranged seating for up to 150 guests in style.',
    image: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=900&q=80',
    thumb: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=400&q=60',
  },
  {
    label: 'Wedding Reception',
    desc:  'Romantic reception setups tailored to your love story.',
    image: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=900&q=80',
    thumb: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=400&q=60',
  },
  {
    label: 'Grand Exterior',
    desc:  'A welcoming entrance that sets the tone for your celebration.',
    tall:  true,
    image: 'https://images.unsplash.com/photo-1561489413-985b06da5bee?w=900&q=80',
    thumb: 'https://images.unsplash.com/photo-1561489413-985b06da5bee?w=400&q=60',
  },
  {
    label: 'Event Décor',
    desc:  'Stunning décor setups crafted for every theme and colour palette.',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=900&q=80',
    thumb: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&q=60',
  },
  {
    label: 'Dining & Banquet',
    desc:  'Banquet-style tables set beautifully for an elegant feast.',
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=900&q=80',
    thumb: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&q=60',
  },
];

export default function Gallery() {
  const [hovered,  setHovered]  = useState<number | null>(null);
  const [lightbox, setLightbox] = useState<number | null>(null);

  const closeLightbox = () => setLightbox(null);
  const prevImage     = () => setLightbox((l) => l !== null ? (l - 1 + categories.length) % categories.length : null);
  const nextImage     = () => setLightbox((l) => l !== null ? (l + 1) % categories.length : null);

  return (
    <>
      <section id="gallery" style={{ padding: '100px 24px', background: '#FAF7F2' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>

          {/* Heading */}
          <div style={{ textAlign: 'center', marginBottom: 64 }}>
            <div className="section-divider" />
            <p style={{ color: '#C9A84C', fontSize: 12, letterSpacing: 4, textTransform: 'uppercase', fontWeight: 600, marginBottom: 12 }}>Our Space</p>
            <h2 className="display-font" style={{ fontSize: 'clamp(34px,5vw,54px)', color: '#4A0E2B', fontWeight: 500 }}>
              A Glimpse of Maridom
            </h2>
            <p style={{ color: '#888', fontSize: 14, marginTop: 12 }}>Hover to preview &nbsp;·&nbsp; Click to expand</p>
          </div>

          {/* Masonry grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gridAutoRows: '220px', gap: 16 }}>
            {categories.map((cat, i) => (
              <div
                key={i}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                onClick={() => setLightbox(i)}
                style={{
                  position:    'relative',
                  overflow:    'hidden',
                  borderRadius: 6,
                  cursor:      'pointer',
                  gridRow:     cat.tall ? 'span 2' : 'span 1',
                  border:      hovered === i ? '2.5px solid #C9A84C' : '2.5px solid transparent',
                  transition:  'border-color 0.3s ease',
                  background:  '#1a0510',
                }}
              >
                {/* Photo */}
                <img
                  src={cat.thumb}
                  alt={cat.label}
                  style={{
                    width:      '100%',
                    height:     '100%',
                    objectFit:  'cover',
                    display:    'block',
                    transition: 'transform 0.5s ease, filter 0.4s ease',
                    transform:  hovered === i ? 'scale(1.08)' : 'scale(1)',
                    filter:     hovered === i ? 'brightness(0.45)' : 'brightness(0.72)',
                  }}
                />

                {/* Resting label (bottom gradient) */}
                <div style={{
                  position:   'absolute',
                  bottom: 0, left: 0, right: 0,
                  background: 'linear-gradient(to top, rgba(10,2,8,0.85) 0%, transparent 100%)',
                  padding:    '40px 18px 16px',
                  opacity:    hovered === i ? 0 : 1,
                  transition: 'opacity 0.3s ease',
                }}>
                  <p style={{ color: '#C9A84C', fontSize: 11, letterSpacing: 2, textTransform: 'uppercase', fontWeight: 700 }}>{cat.label}</p>
                </div>

                {/* Hover overlay */}
                <div style={{
                  position:       'absolute',
                  inset:          0,
                  display:        'flex',
                  flexDirection:  'column',
                  alignItems:     'center',
                  justifyContent: 'center',
                  padding:        24,
                  textAlign:      'center',
                  opacity:        hovered === i ? 1 : 0,
                  transition:     'opacity 0.35s ease',
                  background:     'rgba(74,14,43,0.5)',
                }}>
                  {/* Expand icon ring */}
                  <div style={{
                    width: 50, height: 50,
                    border: '2px solid #C9A84C',
                    borderRadius: '50%',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    marginBottom: 14, color: '#C9A84C', fontSize: 22,
                  }}>⤢</div>
                  <p style={{ color: '#C9A84C', fontSize: 12, letterSpacing: 2, textTransform: 'uppercase', fontWeight: 700, marginBottom: 8 }}>{cat.label}</p>
                  <p style={{ color: 'rgba(250,247,242,0.85)', fontSize: 13, lineHeight: 1.6 }}>{cat.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <p style={{ textAlign: 'center', color: '#aaa', fontSize: 13, marginTop: 32, fontStyle: 'italic' }}>
            More photos available on request · Contact us to schedule a venue tour
          </p>
        </div>
      </section>

      {/* ── Lightbox ── */}
      {lightbox !== null && (
        <div
          onClick={closeLightbox}
          style={{
            position:       'fixed',
            inset:          0,
            background:     'rgba(10,2,8,0.96)',
            zIndex:         3000,
            display:        'flex',
            alignItems:     'center',
            justifyContent: 'center',
            backdropFilter: 'blur(8px)',
            animation:      'lbFadeIn 0.3s ease',
            padding:        16,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              position:     'relative',
              maxWidth:     880,
              width:        '100%',
              background:   '#0e0208',
              borderRadius: 8,
              overflow:     'hidden',
              border:       '1px solid rgba(201,168,76,0.3)',
              animation:    'lbSlideUp 0.35s ease',
            }}
          >
            {/* Full image */}
            <img
              src={categories[lightbox].image}
              alt={categories[lightbox].label}
              style={{ width: '100%', maxHeight: '68vh', objectFit: 'cover', display: 'block' }}
            />

            {/* Caption bar */}
            <div style={{ padding: '18px 28px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
              <div>
                <p style={{ color: '#C9A84C', fontSize: 11, letterSpacing: 3, textTransform: 'uppercase', marginBottom: 5 }}>{categories[lightbox].label}</p>
                <p style={{ color: 'rgba(250,247,242,0.6)', fontSize: 14 }}>{categories[lightbox].desc}</p>
              </div>
              <span style={{ color: 'rgba(250,247,242,0.3)', fontSize: 13 }}>{lightbox + 1} / {categories.length}</span>
            </div>

            {/* Dot navigation */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: 8, paddingBottom: 20 }}>
              {categories.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setLightbox(i)}
                  style={{
                    width: i === lightbox ? 24 : 8, height: 8,
                    borderRadius: 4, border: 'none', cursor: 'pointer',
                    background: i === lightbox ? '#C9A84C' : 'rgba(201,168,76,0.25)',
                    transition: 'all 0.3s ease',
                  }}
                />
              ))}
            </div>

            {/* Prev button */}
            <button
              onClick={prevImage}
              style={{
                position: 'absolute', left: 12, top: '42%', transform: 'translateY(-50%)',
                background: 'rgba(201,168,76,0.15)', border: '1px solid rgba(201,168,76,0.4)',
                color: '#C9A84C', fontSize: 22, width: 44, height: 44,
                borderRadius: '50%', cursor: 'pointer', display: 'flex',
                alignItems: 'center', justifyContent: 'center', lineHeight: 1,
              }}
            >‹</button>

            {/* Next button */}
            <button
              onClick={nextImage}
              style={{
                position: 'absolute', right: 12, top: '42%', transform: 'translateY(-50%)',
                background: 'rgba(201,168,76,0.15)', border: '1px solid rgba(201,168,76,0.4)',
                color: '#C9A84C', fontSize: 22, width: 44, height: 44,
                borderRadius: '50%', cursor: 'pointer', display: 'flex',
                alignItems: 'center', justifyContent: 'center', lineHeight: 1,
              }}
            >›</button>

            {/* Close button */}
            <button
              onClick={closeLightbox}
              style={{
                position: 'absolute', top: 12, right: 12,
                background: 'rgba(10,2,8,0.75)', border: '1px solid rgba(201,168,76,0.3)',
                color: '#C9A84C', fontSize: 17, width: 36, height: 36,
                borderRadius: '50%', cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}
            >✕</button>
          </div>
        </div>
      )}

      <style>{`
        @keyframes lbFadeIn  { from { opacity: 0 } to { opacity: 1 } }
        @keyframes lbSlideUp { from { opacity: 0; transform: translateY(30px) } to { opacity: 1; transform: translateY(0) } }

        @media (max-width: 900px) {
          #gallery div[style*="repeat(3"] { grid-template-columns: repeat(2,1fr) !important; }
        }
        @media (max-width: 520px) {
          #gallery div[style*="repeat(3"] { grid-template-columns: 1fr !important; }
          #gallery div[style*="span 2"]   { grid-row: span 1 !important; }
        }
      `}</style>
    </>
  );
}