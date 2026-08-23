import React from 'react';
import { CheckCircle2, XCircle, ShieldCheck, ArrowRight } from 'lucide-react';

export default function QualificationSection({ onOpenDemoModal }) {
  const goodFitPoints = [
    'Your team repeats the same digital tasks every day.',
    'Information moves manually between disconnected software systems.',
    'Employees spend valuable time copying and organizing spreadsheet data.',
    'Inbound leads require repetitive domain research before rep follow-up.',
    'Customer support inquiries follow predictable, recurring patterns.',
    'Weekly executive reports are assembled manually by team leads.',
    'Your existing tools don\'t talk to each other automatically.',
    'You already have fragile Zapier/Make workflows that break constantly.'
  ];

  const notFitPoints = [
    'There is zero repetitive digital work in your business operations.',
    'The task requires 100% subjective human judgment with no predictable rules.',
    'Automation would introduce more overhead complexity than actual time saved.'
  ];

  return (
    <section 
      id="qualification" 
      style={{
        padding: '5.5rem 0',
        backgroundColor: '#0C0C0F',
        borderBottom: '1px solid rgba(255, 255, 255, 0.08)'
      }}
    >
      <div className="container">
        
        {/* Title */}
        <div style={{ textAlign: 'center', maxWidth: '840px', margin: '0 auto 3.5rem auto' }}>
          <span className="badge-pill" style={{ marginBottom: '0.85rem' }}>
            QUALIFICATION & RELEVANCE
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
            Built for Businesses With <span className="gradient-text-crimson">Repetitive Work.</span>
          </h2>

          <p style={{ fontSize: '1.05rem', color: '#94A3B8', lineHeight: 1.6, maxWidth: '720px', margin: '0 auto' }}>
            "If your team does the same digital task repeatedly, there's a good chance we can help automate part of it."
          </p>
        </div>

        {/* Side-by-Side Qualification Grid */}
        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '2rem',
            maxWidth: '1100px',
            margin: '0 auto 3rem auto'
          }}
        >
          {/* GOOD FIT */}
          <div 
            style={{
              backgroundColor: '#121216',
              border: '2px solid rgba(16, 185, 129, 0.4)',
              borderRadius: '20px',
              padding: '2.25rem',
              boxShadow: '0 15px 40px rgba(0,0,0,0.5)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.5rem', borderBottom: '1px solid rgba(255, 255, 255, 0.08)', paddingBottom: '1rem' }}>
              <CheckCircle2 size={22} style={{ color: '#34D399' }} />
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#FFFFFF', margin: 0 }}>
                This Is a Good Fit If...
              </h3>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              {goodFitPoints.map((point, idx) => (
                <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.65rem', fontSize: '0.9rem', color: '#CBD5E1', lineHeight: 1.5 }}>
                  <CheckCircle2 size={16} style={{ color: '#10B981', flexShrink: 0, marginTop: '0.15rem' }} />
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </div>

          {/* NOT A FIT */}
          <div 
            style={{
              backgroundColor: '#121216',
              border: '1px solid rgba(239, 68, 68, 0.3)',
              borderRadius: '20px',
              padding: '2.25rem',
              boxShadow: '0 15px 40px rgba(0,0,0,0.5)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.5rem', borderBottom: '1px solid rgba(255, 255, 255, 0.08)', paddingBottom: '1rem' }}>
              <XCircle size={22} style={{ color: '#F87171' }} />
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#FFFFFF', margin: 0 }}>
                Probably Not a Fit If...
              </h3>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {notFitPoints.map((point, idx) => (
                <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.65rem', fontSize: '0.9rem', color: '#94A3B8', lineHeight: 1.55 }}>
                  <XCircle size={16} style={{ color: '#EF4444', flexShrink: 0, marginTop: '0.15rem' }} />
                  <span>{point}</span>
                </div>
              ))}
            </div>

            <div style={{ marginTop: '2rem', padding: '1.1rem', backgroundColor: '#09090B', borderRadius: '12px', border: '1px solid rgba(255, 255, 255, 0.08)', fontSize: '0.84rem', color: '#64748B', lineHeight: 1.5 }}>
              💡 We would rather turn down a project than build an unnecessary automation system that creates more friction than value.
            </div>
          </div>

        </div>

        {/* CTA */}
        <div style={{ textAlign: 'center' }}>
          <button onClick={onOpenDemoModal} className="btn-crimson" style={{ padding: '0.9rem 2rem', borderRadius: '12px' }}>
            Check If Your Workflow Can Be Automating <ArrowRight size={16} />
          </button>
        </div>

      </div>
    </section>
  );
}
