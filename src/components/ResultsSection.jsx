import React from 'react';
import { Clock, ShieldCheck, Zap, Layers, ArrowRight } from 'lucide-react';

export default function ResultsSection({ onOpenDemoModal }) {
  const outcomes = [
    {
      title: 'Hours Saved Every Week',
      icon: Clock,
      desc: 'Eliminate 15-20 hours of routine data copy-pasting, lead research, and weekly manual reporting per team member.'
    },
    {
      title: 'Fewer Repetitive Tasks',
      icon: ShieldCheck,
      desc: 'Free up high-value employees to focus on revenue-generating strategy and high-touch customer relationships.'
    },
    {
      title: 'Faster Lead Response',
      icon: Zap,
      desc: 'Respond to new inbound prospects in under 60 seconds, drastically outperforming competitors who take hours.'
    },
    {
      title: 'Connected Systems',
      icon: Layers,
      desc: 'Seamlessly link your CRM, email provider, messaging channels, and internal databases into one coherent ecosystem.'
    }
  ];

  return (
    <section 
      id="results" 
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
            MEASURABLE ROI & VALUE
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
            Automation Should Create <span className="gradient-text-crimson">Business Value.</span>
          </h2>

          <p style={{ fontSize: '1.05rem', color: '#94A3B8', lineHeight: 1.6, maxWidth: '720px', margin: '0 auto' }}>
            We measure success not by how complex a workflow is, but by how much time, friction, and cost it eliminates from your daily operations.
          </p>
        </div>

        {/* 4 Outcome Cards Grid */}
        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '1.5rem',
            maxWidth: '1180px',
            margin: '0 auto 3rem auto'
          }}
        >
          {outcomes.map((item, idx) => {
            const IconComponent = item.icon;
            return (
              <div 
                key={idx}
                className="glass-card"
                style={{
                  padding: '1.75rem',
                  borderRadius: '18px',
                  backgroundColor: 'rgba(18, 18, 22, 0.85)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1rem'
                }}
              >
                <div 
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '12px',
                    backgroundColor: 'rgba(141, 7, 7, 0.15)',
                    color: '#F87171',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  <IconComponent size={22} />
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#FFFFFF', margin: 0 }}>
                  {item.title}
                </h3>

                <p style={{ fontSize: '0.9rem', color: '#94A3B8', lineHeight: 1.6, margin: 0 }}>
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div style={{ textAlign: 'center' }}>
          <button onClick={onOpenDemoModal} className="btn-crimson" style={{ padding: '0.9rem 2rem', borderRadius: '12px' }}>
            Calculate Potential Time Saved <ArrowRight size={16} />
          </button>
        </div>

      </div>
    </section>
  );
}
