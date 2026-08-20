import React, { useState } from 'react';
import { Play, Star, CheckCircle2, Quote, Building2, UserCheck } from 'lucide-react';

export default function VideoTestimonials({ onOpenDemoModal }) {
  const [activeVideo, setActiveVideo] = useState(null);

  const testimonials = [
    {
      id: 1,
      name: 'Marcus Vance',
      role: 'VP of Operations',
      company: 'Vanguard SaaS',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      thumbnail: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=600&auto=format&fit=crop&q=80',
      quote: '“Thrine Media transformed our lead processing with custom n8n workflows. We cut manual CRM tasks by 82% in 3 weeks.”',
      metric: '82% Manual Work Cut',
      videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4'
    },
    {
      id: 2,
      name: 'Elena Rostova',
      role: 'Chief Technology Officer',
      company: 'OmniFlow AI',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80',
      thumbnail: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&auto=format&fit=crop&q=80',
      quote: '“The custom B2B AI tool they built for our sales team automated proposal generation and added $140k in ARR within 60 days.”',
      metric: '+$140k New ARR',
      videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4'
    },
    {
      id: 3,
      name: 'David Chen',
      role: 'Head of Growth',
      company: 'AeroData Systems',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
      thumbnail: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=600&auto=format&fit=crop&q=80',
      quote: '“Their AI conversion audit revealed critical gaps in our onboarding flow. The new agent router quadrupled qualified bookings.”',
      metric: '4x Qualified Bookings',
      videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4'
    }
  ];

  return (
    <section 
      id="video-testimonials" 
      style={{
        padding: '6rem 0',
        backgroundColor: '#09090B',
        color: '#F8FAFC',
        borderBottom: '1px solid #1E293B',
        position: 'relative'
      }}
    >
      <div className="container">
        
        {/* Section Header */}
        <div style={{ textAlign: 'center', maxWidth: '820px', margin: '0 auto 3.5rem auto' }}>
          <span style={{
            fontSize: '0.82rem',
            fontWeight: 800,
            letterSpacing: '0.08em',
            padding: '0.4rem 1.1rem',
            borderRadius: '999px',
            backgroundColor: 'rgba(141, 7, 7, 0.15)',
            color: '#F87171',
            border: '1px solid rgba(141, 7, 7, 0.35)',
            textTransform: 'uppercase',
            display: 'inline-block',
            marginBottom: '1rem'
          }}>
            CLIENT REVIEWS & PROOF
          </span>

          <h2 style={{
            fontSize: 'clamp(1.6rem, 2.8vw, 2.25rem)',
            fontWeight: 800,
            lineHeight: 1.25,
            color: '#FFFFFF',
            letterSpacing: '-0.02em',
            marginBottom: '1rem'
          }}>
            Trusted by <span style={{ fontFamily: '"Playfair Display", "Caveat", serif', fontStyle: 'italic', fontWeight: 600, color: '#F87171' }}>Fast-Growing</span> B2B Leaders
          </h2>

          <p style={{ fontSize: '1.1rem', color: '#94A3B8', lineHeight: 1.6, maxWidth: '720px', margin: '0 auto' }}>
            Hear directly from founders and engineering leaders who scaled their operations with Thrine Media's custom AI tools and n8n pipelines.
          </p>
        </div>

        {/* Testimonials Video Cards Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '2rem',
          maxWidth: '1100px',
          margin: '0 auto'
        }}>
          {testimonials.map((item) => (
            <div
              key={item.id}
              style={{
                backgroundColor: '#121215',
                border: '1px solid #27272A',
                borderRadius: '20px',
                overflow: 'hidden',
                boxShadow: '0 15px 35px rgba(0, 0, 0, 0.4)',
                display: 'flex',
                flexDirection: 'column'
              }}
            >
              {/* Video Thumbnail Container */}
              <div 
                style={{
                  position: 'relative',
                  width: '100%',
                  height: '210px',
                  backgroundImage: `url(${item.thumbnail})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  cursor: 'pointer'
                }}
                onClick={() => setActiveVideo(item.videoUrl)}
              >
                {/* Dark Overlay Gradient */}
                <div style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(to top, rgba(9, 9, 11, 0.95) 0%, rgba(9, 9, 11, 0.3) 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  {/* Play Button */}
                  <div style={{
                    width: '56px',
                    height: '56px',
                    borderRadius: '50%',
                    backgroundColor: '#8D0707',
                    color: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 0 30px rgba(141, 7, 7, 0.6)',
                    transition: 'transform 0.2s ease'
                  }}>
                    <Play size={24} style={{ marginLeft: '4px' }} />
                  </div>
                </div>

                {/* Metric Badge */}
                <div style={{
                  position: 'absolute',
                  top: '1rem',
                  left: '1rem',
                  backgroundColor: 'rgba(16, 185, 129, 0.2)',
                  border: '1px solid rgba(16, 185, 129, 0.4)',
                  borderRadius: '999px',
                  padding: '0.3rem 0.85rem',
                  fontSize: '0.78rem',
                  fontWeight: 800,
                  color: '#10B981',
                  backdropFilter: 'blur(6px)'
                }}>
                  {item.metric}
                </div>
              </div>

              {/* Card Body & Quote */}
              <div style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <p style={{ fontSize: '0.95rem', color: '#E2E8F0', lineHeight: 1.6, fontStyle: 'italic', marginBottom: '1.25rem' }}>
                  {item.quote}
                </p>

                {/* Client Profile Header */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', borderTop: '1px solid #27272A', paddingTop: '1rem' }}>
                  <img 
                    src={item.avatar} 
                    alt={item.name} 
                    style={{ width: '42px', height: '42px', borderRadius: '50%', objectFit: 'cover', border: '2px solid #8D0707' }} 
                  />
                  <div>
                    <div style={{ fontSize: '0.95rem', fontWeight: 800, color: '#FFFFFF', lineHeight: 1.1 }}>
                      {item.name}
                    </div>
                    <div style={{ fontSize: '0.78rem', color: '#94A3B8', marginTop: '0.2rem' }}>
                      {item.role} • <strong style={{ color: '#F87171' }}>{item.company}</strong>
                    </div>
                  </div>
                </div>

              </div>

            </div>
          ))}
        </div>

        {/* VIDEO MODAL POPUP IF PLAY CLICKED */}
        {activeVideo && (
          <div 
            onClick={() => setActiveVideo(null)}
            style={{
              position: 'fixed',
              inset: 0,
              backgroundColor: 'rgba(0,0,0,0.85)',
              zIndex: 9999,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '1.5rem'
            }}
          >
            <div style={{ maxWidth: '800px', width: '100%', backgroundColor: '#000', borderRadius: '16px', overflow: 'hidden' }}>
              <video src={activeVideo} controls autoPlay style={{ width: '100%', height: 'auto', display: 'block' }} />
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
