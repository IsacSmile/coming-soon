import React from 'react';
import { Search, Compass, Wrench, Rocket, TrendingUp } from 'lucide-react';

export default function Process() {
  const steps = [
    {
      num: '01',
      title: 'Discover',
      desc: 'We identify repetitive and inefficient processes in your business through a comprehensive workflow audit.',
      icon: Search
    },
    {
      num: '02',
      title: 'Design',
      desc: 'We map the workflow architecture and identify where AI and n8n automation can create the most value.',
      icon: Compass
    },
    {
      num: '03',
      title: 'Build',
      desc: 'We build the custom workflow nodes, configure AI models, and integrate with your existing tools.',
      icon: Wrench
    },
    {
      num: '04',
      title: 'Deploy',
      desc: 'We rigorously test, launch live, and document the entire system with zero disruption to your daily operations.',
      icon: Rocket
    },
    {
      num: '05',
      title: 'Optimize',
      desc: 'We monitor execution performance, handle updates, and continuously refine the automation for long-term scale.',
      icon: TrendingUp
    }
  ];

  return (
    <section 
      id="how-it-works" 
      style={{
        padding: '5.5rem 0',
        backgroundColor: '#09090B',
        borderBottom: '1px solid rgba(255, 255, 255, 0.08)'
      }}
    >
      <div className="container">
        
        {/* Title */}
        <div style={{ textAlign: 'center', maxWidth: '820px', margin: '0 auto 3.5rem auto' }}>
          <span className="badge-pill" style={{ marginBottom: '0.85rem' }}>
            METHODOLOGY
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
            How It <span className="gradient-text-crimson">Works</span>
          </h2>

          <p style={{ fontSize: '1.05rem', color: '#94A3B8', lineHeight: 1.6, maxWidth: '720px', margin: '0 auto' }}>
            A structured, 5-step engineering process designed for reliability, clarity, and rapid deployment.
          </p>
        </div>

        {/* 5 Steps Timeline Grid */}
        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
            gap: '1.25rem',
            maxWidth: '1220px',
            margin: '0 auto'
          }}
        >
          {steps.map((step) => {
            const StepIcon = step.icon;
            return (
              <div 
                key={step.num}
                className="glass-card"
                style={{
                  padding: '1.5rem',
                  borderRadius: '18px',
                  backgroundColor: 'rgba(18, 18, 22, 0.85)',
                  position: 'relative'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
                  <span style={{ fontSize: '1.6rem', fontWeight: 900, color: '#F87171', fontFamily: 'var(--font-mono)' }}>
                    {step.num}
                  </span>
                  <div style={{ width: '36px', height: '36px', borderRadius: '10px', backgroundColor: 'rgba(141, 7, 7, 0.15)', color: '#F87171', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <StepIcon size={18} />
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#FFFFFF', marginBottom: '0.5rem' }}>
                  {step.title}
                </h3>

                <p style={{ fontSize: '0.88rem', color: '#94A3B8', lineHeight: 1.55, margin: 0 }}>
                  {step.desc}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
