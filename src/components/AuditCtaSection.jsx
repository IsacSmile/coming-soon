import React from 'react';
import { ArrowRight, Sparkles, ShieldCheck, CheckCircle2 } from 'lucide-react';

export default function AuditCtaSection({ onOpenDemoModal }) {
  return (
    <section 
      id="audit-cta" 
      style={{
        padding: '6rem 0',
        backgroundColor: '#0C0C0F',
        position: 'relative',
        overflow: 'hidden',
        borderBottom: '1px solid rgba(255, 255, 255, 0.08)'
      }}
    >
      <div 
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '850px',
          height: '450px',
          background: 'radial-gradient(circle, rgba(141, 7, 7, 0.2) 0%, rgba(9, 9, 11, 0) 70%)',
          pointerEvents: 'none'
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div 
          style={{
            backgroundColor: '#121216',
            borderRadius: '28px',
            border: '2px solid rgba(141, 7, 7, 0.4)',
            padding: '4rem 2rem',
            textAlign: 'center',
            maxWidth: '980px',
            margin: '0 auto',
            boxShadow: '0 25px 70px rgba(141, 7, 7, 0.3)'
          }}
        >
          <span className="badge-pill" style={{ marginBottom: '1.25rem' }}>
            <Sparkles size={13} /> NO-OBLIGATION AUDIT SESSION
          </span>

          {/* Exact Prompt Headline */}
          <h2 style={{ fontSize: 'clamp(2rem, 3.8vw, 2.8rem)', fontWeight: 900, color: '#FFFFFF', marginBottom: '1rem', letterSpacing: '-0.03em', lineHeight: 1.15 }}>
            Find Out What You <span className="gradient-text-crimson">Can Automate.</span>
          </h2>

          {/* Exact Prompt Copy */}
          <p style={{ fontSize: '1.08rem', color: '#94A3B8', maxWidth: '700px', margin: '0 auto 2.25rem auto', lineHeight: 1.6 }}>
            Bring us one repetitive process in your business. We'll help identify where automation can reduce manual work and improve the workflow.
          </p>

          {/* Exact Prompt Dual CTAs */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap', marginBottom: '1.75rem' }}>
            <button 
              onClick={onOpenDemoModal}
              className="btn-crimson"
              style={{ padding: '1rem 2.25rem', fontSize: '1rem', borderRadius: '12px' }}
            >
              Book a Free Automation Audit <ArrowRight size={18} />
            </button>

            <a 
              href="#workflows"
              className="btn-secondary"
              style={{ padding: '1rem 2rem', fontSize: '1rem', borderRadius: '12px' }}
            >
              See Automation Examples
            </a>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1.5rem', flexWrap: 'wrap', fontSize: '0.84rem', color: '#64748B', fontWeight: 600 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <CheckCircle2 size={16} style={{ color: '#10B981' }} /> 30-Minute Audit Session
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <ShieldCheck size={16} style={{ color: '#3B82F6' }} /> Zero Sales Pressure
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
