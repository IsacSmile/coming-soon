import React from 'react';
import { ArrowRight, AlertTriangle, CheckCircle2, Clock, Zap, ShieldCheck } from 'lucide-react';

export default function BeforeAfterSection({ onOpenDemoModal }) {
  const beforeSteps = [
    'Manual research',
    'Copy / paste',
    'Spreadsheet update',
    'CRM record update',
    'Manual email drafting',
    'Internal message notification'
  ];

  const afterSteps = [
    'Inbound Lead',
    'AI Intelligence',
    'n8n Workflow Engine',
    'Automated CRM Sync',
    'Personalized Communication',
    'Human Review When Needed'
  ];

  return (
    <section 
      id="before-after" 
      style={{
        padding: '5.5rem 0',
        backgroundColor: '#0C0C0F',
        borderBottom: '1px solid rgba(255, 255, 255, 0.08)'
      }}
    >
      <div className="container">
        
        {/* Title */}
        <div style={{ textAlign: 'center', maxWidth: '820px', margin: '0 auto 3.5rem auto' }}>
          <span className="badge-pill" style={{ marginBottom: '0.85rem' }}>
            OPERATIONAL TRANSFORMATION
          </span>

          <h2 
            style={{
              fontSize: 'clamp(1.8rem, 3.2vw, 2.5rem)',
              fontWeight: 800,
              color: '#FFFFFF',
              marginBottom: '0.85rem',
              letterSpacing: '-0.03em'
            }}
          >
            From Manual Work to <span className="gradient-text-crimson">Automated Systems.</span>
          </h2>

          <p style={{ fontSize: '1.05rem', color: '#94A3B8', lineHeight: 1.6, maxWidth: '720px', margin: '0 auto' }}>
            Compare the friction of legacy manual processes with the speed and reliability of custom n8n automation.
          </p>
        </div>

        {/* Side-by-Side Comparison Container */}
        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))',
            gap: '2rem',
            maxWidth: '1080px',
            margin: '0 auto 3rem auto'
          }}
        >
          {/* LEFT: BEFORE */}
          <div 
            style={{
              backgroundColor: '#121216',
              border: '1px solid rgba(239, 68, 68, 0.3)',
              borderRadius: '20px',
              padding: '2.25rem',
              boxShadow: '0 15px 40px rgba(0, 0, 0, 0.5)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem', borderBottom: '1px solid rgba(255, 255, 255, 0.08)', paddingBottom: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.15rem', fontWeight: 800, color: '#F87171' }}>
                <AlertTriangle size={20} /> BEFORE
              </div>
              <span style={{ fontSize: '0.72rem', color: '#EF4444', fontFamily: 'var(--font-mono)', backgroundColor: 'rgba(239, 68, 68, 0.15)', padding: '0.25rem 0.6rem', borderRadius: '6px' }}>
                Manual Friction
              </span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              {beforeSteps.map((step, idx) => (
                <div 
                  key={idx}
                  style={{
                    backgroundColor: '#09090B',
                    border: '1px solid rgba(255, 255, 255, 0.06)',
                    borderRadius: '12px',
                    padding: '0.9rem 1.1rem',
                    fontSize: '0.9rem',
                    color: '#94A3B8',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.65rem'
                  }}
                >
                  <span style={{ fontSize: '0.72rem', color: '#64748B', fontFamily: 'var(--font-mono)', fontWeight: 700 }}>
                    0{idx + 1}
                  </span>
                  <span>{step}</span>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT: AFTER */}
          <div 
            style={{
              backgroundColor: '#121216',
              border: '2px solid #8D0707',
              borderRadius: '20px',
              padding: '2.25rem',
              boxShadow: '0 15px 40px rgba(141, 7, 7, 0.35)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem', borderBottom: '1px solid rgba(255, 255, 255, 0.08)', paddingBottom: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.15rem', fontWeight: 800, color: '#34D399' }}>
                <CheckCircle2 size={20} /> AFTER
              </div>
              <span style={{ fontSize: '0.72rem', color: '#34D399', fontFamily: 'var(--font-mono)', backgroundColor: 'rgba(16, 185, 129, 0.15)', padding: '0.25rem 0.6rem', borderRadius: '6px' }}>
                Automated System
              </span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              {afterSteps.map((step, idx) => (
                <div 
                  key={idx}
                  style={{
                    backgroundColor: '#09090B',
                    border: '1px solid rgba(141, 7, 7, 0.3)',
                    borderRadius: '12px',
                    padding: '0.9rem 1.1rem',
                    fontSize: '0.9rem',
                    color: '#FFFFFF',
                    fontWeight: 600,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.65rem'
                  }}
                >
                  <span style={{ fontSize: '0.72rem', color: '#F87171', fontFamily: 'var(--font-mono)', fontWeight: 700 }}>
                    0{idx + 1}
                  </span>
                  <span>{step}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* CTA */}
        <div style={{ textAlign: 'center' }}>
          <button onClick={onOpenDemoModal} className="btn-crimson" style={{ padding: '0.9rem 2rem', borderRadius: '12px' }}>
            Transform Your Manual Workflows <ArrowRight size={16} />
          </button>
        </div>

      </div>
    </section>
  );
}
