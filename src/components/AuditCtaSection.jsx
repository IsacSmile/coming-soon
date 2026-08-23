import React from 'react';
import { ArrowRight, CheckCircle2, ShieldCheck, Sparkles } from 'lucide-react';

export default function AuditCtaSection({ onOpenDemoModal }) {
  return (
    <section 
      id="audit-cta" 
      style={{
        padding: '6rem 0',
        backgroundColor: '#09090B',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      {/* Background Radial Orb */}
      <div 
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '850px',
          height: '450px',
          background: 'radial-gradient(circle, rgba(141, 7, 7, 0.22) 0%, rgba(9, 9, 11, 0) 70%)',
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
            maxWidth: '1000px',
            margin: '0 auto',
            boxShadow: '0 25px 70px rgba(141, 7, 7, 0.3)'
          }}
        >
          <span className="badge-pill" style={{ marginBottom: '1.25rem' }}>
            <Sparkles size={13} /> NO-OBLIGATION CONSULTATION
          </span>

          {/* Master Prompt Headline */}
          <h2 style={{ fontSize: 'clamp(2rem, 3.8vw, 2.8rem)', fontWeight: 900, color: '#FFFFFF', marginBottom: '1rem', letterSpacing: '-0.03em', lineHeight: 1.15 }}>
            Find Out What You <span className="gradient-text-crimson">Can Automate.</span>
          </h2>

          {/* Master Prompt Supporting Text */}
          <p style={{ fontSize: '1.08rem', color: '#94A3B8', maxWidth: '680px', margin: '0 auto 2.25rem auto', lineHeight: 1.6 }}>
            Bring us one repetitive process in your business. We'll help you identify where automation can save time, reduce manual work, or improve your workflow.
          </p>

          {/* CTA Button */}
          <button 
            onClick={onOpenDemoModal}
            className="btn-crimson"
            style={{ padding: '1rem 2.25rem', fontSize: '1.05rem', borderRadius: '12px' }}
          >
            Book Your Free Automation Audit <ArrowRight size={18} />
          </button>

          {/* Guarantees */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1.5rem', flexWrap: 'wrap', fontSize: '0.84rem', color: '#64748B', fontWeight: 600, marginTop: '2rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <CheckCircle2 size={16} style={{ color: '#10B981' }} /> 30-Minute 1-on-1 Session
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <ShieldCheck size={16} style={{ color: '#3B82F6' }} /> Zero High-Pressure Pitch
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <CheckCircle2 size={16} style={{ color: '#10B981' }} /> Actionable Workflow Diagram Provided
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
