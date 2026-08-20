import React from 'react';
import { ArrowRight, PhoneCall, ShieldCheck, Zap, Calendar, Sparkles } from 'lucide-react';

export default function FinalCta({ onOpenDemoModal }) {
  return (
    <section style={{
      padding: '6rem 0',
      backgroundColor: '#09090B',
      color: '#FFFFFF',
      position: 'relative',
      overflow: 'hidden',
      borderBottom: '1px solid #1E293B'
    }}>
      {/* Crimson Ambient Glow */}
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '700px',
        height: '350px',
        background: 'radial-gradient(circle, rgba(141, 7, 7, 0.2) 0%, rgba(0,0,0,0) 70%)',
        pointerEvents: 'none'
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div style={{ 
          textAlign: 'center', 
          maxWidth: '850px', 
          margin: '0 auto',
          backgroundColor: 'rgba(18, 18, 21, 0.75)',
          backdropFilter: 'blur(24px)',
          WebkitBackdropFilter: 'blur(24px)',
          borderRadius: '24px',
          padding: '3.5rem 2rem',
          border: '1px solid rgba(141, 7, 7, 0.35)',
          boxShadow: '0 0 50px rgba(141, 7, 7, 0.2)'
        }}>
          
          <div style={{ display: 'inline-block', marginBottom: '1.25rem' }}>
            <span style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.4rem 1.1rem',
              borderRadius: '999px',
              backgroundColor: 'rgba(141, 7, 7, 0.15)',
              color: '#F87171',
              fontSize: '0.82rem',
              fontWeight: 800,
              border: '1px solid rgba(141, 7, 7, 0.35)',
              textTransform: 'uppercase',
              letterSpacing: '0.06em'
            }}>
              <Sparkles size={13} /> TRANSFORM YOUR B2B OPERATIONS TODAY
            </span>
          </div>

          <h2 style={{
            fontSize: 'clamp(2rem, 3.8vw, 3.2rem)',
            fontWeight: 800,
            lineHeight: 1.15,
            marginBottom: '1.15rem',
            color: '#FFFFFF'
          }}>
            Ready to Automate Your Business?
          </h2>

          <p style={{
            fontSize: '1.05rem',
            color: '#A1A1AA',
            lineHeight: 1.6,
            maxWidth: '620px',
            margin: '0 auto 2.5rem auto'
          }}>
            Discover how custom AI automation can save hundreds of team hours, eliminate manual data entry, and scale B2B revenue.
          </p>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap', marginBottom: '3rem' }}>
            <button 
              onClick={onOpenDemoModal}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.85rem 2rem',
                fontSize: '0.88rem',
                fontWeight: 700,
                borderRadius: '12px',
                backgroundColor: '#8D0707',
                backgroundImage: 'linear-gradient(135deg, #A80909 0%, #750505 100%)',
                color: '#FFFFFF',
                border: '1px solid rgba(248, 113, 113, 0.25)',
                boxShadow: '0 0 25px rgba(141, 7, 7, 0.45)',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
            >
              <PhoneCall size={16} /> Book Automation Audit
            </button>

            <button 
              onClick={onOpenDemoModal}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.85rem 2rem',
                fontSize: '0.88rem',
                fontWeight: 600,
                borderRadius: '12px',
                backgroundColor: 'rgba(24, 24, 27, 0.9)',
                color: '#E4E4E7',
                border: '1px solid #27272A',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
            >
              Contact Us <ArrowRight size={16} />
            </button>
          </div>

          {/* Trust Guarantees */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '2rem',
            flexWrap: 'wrap',
            fontSize: '0.82rem',
            color: '#A1A1AA',
            borderTop: '1px solid rgba(255, 255, 255, 0.08)',
            paddingTop: '1.5rem'
          }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <ShieldCheck size={15} style={{ color: '#34D399' }} /> SOC2 & GDPR Compliant Security
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <Zap size={15} style={{ color: '#F87171' }} /> Fast 2-Week Deployment Velocity
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <Calendar size={15} style={{ color: '#38BDF8' }} /> Integrated Calendly Booking
            </span>
          </div>

        </div>
      </div>
    </section>
  );
}
