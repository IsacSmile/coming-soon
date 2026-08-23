import React from 'react';
import { ShieldCheck, CheckCircle2, Cpu, Wrench, UserCheck, RefreshCw, ArrowRight } from 'lucide-react';

export default function WhyUsSection({ onOpenDemoModal }) {
  const differentiators = [
    {
      title: 'Custom Workflows, Not Templates',
      desc: 'We don\'t push generic Zapier templates. Every automation pipeline is custom-engineered around your specific business logic and edge cases.'
    },
    {
      title: 'Built on Your Existing Software',
      desc: 'No forced migrations. We integrate directly with your current CRM, email, accounting, and messaging infrastructure.'
    },
    {
      title: 'AI Where It Actually Adds Value',
      desc: 'We use AI for reasoning, intent extraction, and context retrieval—not for gimmick chatbots that hallucinate false answers.'
    },
    {
      title: 'Human-In-The-Loop Safety',
      desc: 'Critical customer messages and financial actions include 1-click human approval triggers in Slack or WhatsApp before dispatch.'
    },
    {
      title: 'Maintainable & Documented Architecture',
      desc: 'Full error handling, alert webhooks, and clear documentation ensure your team remains in complete control.'
    },
    {
      title: 'Long-Term Optimization & Support',
      desc: 'We continuously monitor workflow execution health, API updates, and performance tuning as your business scales.'
    }
  ];

  return (
    <section 
      id="why-us" 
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
            ENGINEERING DIFFERENTIATION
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
            Not Another Off-the-Shelf <span className="gradient-text-crimson">Automation Setup.</span>
          </h2>

          <p style={{ fontSize: '1.05rem', color: '#94A3B8', lineHeight: 1.6, maxWidth: '720px', margin: '0 auto' }}>
            Why leading B2B teams choose Thrine Media to build reliable, high-impact automation systems.
          </p>
        </div>

        {/* 6 Grid Cards */}
        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1.5rem',
            maxWidth: '1180px',
            margin: '0 auto 3rem auto'
          }}
        >
          {differentiators.map((item, idx) => (
            <div 
              key={idx}
              className="glass-card"
              style={{
                padding: '1.75rem',
                borderRadius: '18px',
                backgroundColor: 'rgba(18, 18, 22, 0.85)',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.75rem'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                <CheckCircle2 size={20} style={{ color: '#10B981', flexShrink: 0 }} />
                <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#FFFFFF', margin: 0 }}>
                  {item.title}
                </h3>
              </div>

              <p style={{ fontSize: '0.9rem', color: '#94A3B8', lineHeight: 1.6, margin: 0 }}>
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div style={{ textAlign: 'center' }}>
          <button onClick={onOpenDemoModal} className="btn-crimson" style={{ padding: '0.9rem 2rem', borderRadius: '12px' }}>
            Book Your Free Automation Audit <ArrowRight size={16} />
          </button>
        </div>

      </div>
    </section>
  );
}
