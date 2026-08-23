import React from 'react';
import { ArrowRight, CheckCircle2, HelpCircle, ShieldCheck, Sparkles } from 'lucide-react';

export default function AuditOfferSection({ onOpenDemoModal }) {
  const auditDeliverables = [
    'Identify repetitive processes wasting team time each week',
    'Find realistic opportunities where AI + n8n automation add value',
    'Map out your current workflow step-by-step from input to outcome',
    'Evaluate your existing software stack (CRM, Slack, Email, APIs)',
    'Understand implementation complexity and expected deployment timeline',
    'Determine whether automation is worth pursuing financially before spending budget'
  ];

  return (
    <section 
      id="audit-offer" 
      style={{
        padding: '5.5rem 0',
        backgroundColor: '#0C0C0F',
        borderBottom: '1px solid rgba(255, 255, 255, 0.08)'
      }}
    >
      <div className="container">
        
        <div 
          style={{
            backgroundColor: '#121216',
            borderRadius: '24px',
            border: '2px solid rgba(141, 7, 7, 0.35)',
            padding: '3rem 2.5rem',
            maxWidth: '1080px',
            margin: '0 auto',
            boxShadow: '0 25px 50px rgba(0,0,0,0.5)'
          }}
        >
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2.5rem', alignItems: 'center' }}>
            
            {/* Left Copy */}
            <div>
              <span className="badge-pill" style={{ marginBottom: '1rem' }}>
                <HelpCircle size={13} /> LOW-RISK FIRST STEP
              </span>

              <h2 style={{ fontSize: '2.1rem', fontWeight: 900, color: '#FFFFFF', marginBottom: '1rem', lineHeight: 1.2 }}>
                Not Sure What <br />
                <span className="gradient-text-crimson">To Automate?</span>
              </h2>

              <p style={{ fontSize: '1rem', color: '#CBD5E1', lineHeight: 1.65, marginBottom: '1.5rem' }}>
                You don't need to arrive with a technical specification or workflow architecture diagram. 
                Bring us one repetitive process in your business, and we'll help identify whether automation makes financial and operational sense.
              </p>

              <button onClick={onOpenDemoModal} className="btn-crimson" style={{ padding: '0.9rem 2rem', borderRadius: '12px', fontSize: '0.95rem' }}>
                Book a Free Automation Audit <ArrowRight size={16} />
              </button>

              <div style={{ marginTop: '1.25rem', fontSize: '0.8rem', color: '#64748B', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <ShieldCheck size={15} style={{ color: '#10B981' }} /> 30-Minute Call • Zero Obligation • No Sales Pressure
              </div>
            </div>

            {/* Right Audit Deliverables Box */}
            <div style={{ backgroundColor: '#09090B', border: '1px solid rgba(255, 255, 255, 0.08)', borderRadius: '18px', padding: '1.75rem' }}>
              <span style={{ fontSize: '0.75rem', fontWeight: 800, color: '#F87171', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', display: 'block', marginBottom: '1.1rem' }}>
                WHAT YOU GET FROM THE AUDIT
              </span>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                {auditDeliverables.map((item, idx) => (
                  <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.65rem', fontSize: '0.88rem', color: '#CBD5E1', lineHeight: 1.5 }}>
                    <CheckCircle2 size={16} style={{ color: '#10B981', flexShrink: 0, marginTop: '0.15rem' }} />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
