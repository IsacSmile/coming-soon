import React from 'react';
import { CheckCircle2, ArrowRight } from 'lucide-react';

export default function WhyUsSection({ onOpenDemoModal }) {
  const differentiators = [
    {
      title: 'Custom Workflows, Not Zapier Templates',
      desc: 'We build tailored n8n and AI pipelines designed around your business rules and edge cases.'
    },
    {
      title: 'Business-Specific Processes',
      desc: 'Every automation is aligned with your team\'s operational goals, not generic industry assumptions.'
    },
    {
      title: 'Existing Software Integrations',
      desc: 'No expensive platform migrations. We connect directly to your current CRM, email, and messaging tools.'
    },
    {
      title: 'AI Only Where It Provides Real Value',
      desc: 'We use AI for reasoning, intent detection, and document RAG—never for unnecessary gimmick bots.'
    },
    {
      title: 'Maintainable & Documented Systems',
      desc: 'Clean architecture with robust error handling, automated retry logic, and clear documentation.'
    },
    {
      title: 'Human Approval Where Appropriate',
      desc: 'Critical customer messages and financial actions include 1-click human verification in Slack.'
    },
    {
      title: 'Long-Term Workflow Optimization',
      desc: 'We continuously monitor node execution health and refine performance as your business grows.'
    }
  ];

  return (
    <section 
      id="why-us" 
      style={{
        padding: '5.5rem 0',
        backgroundColor: '#09090B',
        borderBottom: '1px solid rgba(255, 255, 255, 0.08)'
      }}
    >
      <div className="container">
        
        {/* Title */}
        <div style={{ textAlign: 'center', maxWidth: '840px', margin: '0 auto 3.5rem auto' }}>
          <span className="badge-pill" style={{ marginBottom: '0.85rem' }}>
            ENGINEERING POSITIONING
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
            Why growing B2B companies choose Thrine Media for practical, maintainable automation engineering.
          </p>
        </div>

        {/* Grid Cards */}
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
                <h3 style={{ fontSize: '1.08rem', fontWeight: 800, color: '#FFFFFF', margin: 0 }}>
                  {item.title}
                </h3>
              </div>

              <p style={{ fontSize: '0.88rem', color: '#94A3B8', lineHeight: 1.6, margin: 0 }}>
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
