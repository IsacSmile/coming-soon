import React from 'react';
import { Search, Compass, Wrench, Rocket, TrendingUp } from 'lucide-react';

export default function Process() {
  const steps = [
    {
      num: '01',
      title: 'Audit',
      desc: 'We identify repetitive and inefficient processes in your business operations.',
      icon: Search
    },
    {
      num: '02',
      title: 'Design',
      desc: 'We map the workflow and determine where automation and AI add genuine value.',
      icon: Compass
    },
    {
      num: '03',
      title: 'Build',
      desc: 'We connect your existing tools and build the custom automation pipeline.',
      icon: Wrench
    },
    {
      num: '04',
      title: 'Launch',
      desc: 'We thoroughly test, deploy live, and document the entire system for your team.',
      icon: Rocket
    },
    {
      num: '05',
      title: 'Optimize',
      desc: 'We monitor execution health and continuously improve the workflow over time.',
      icon: TrendingUp
    }
  ];

  return (
    <section 
      id="how-it-works" 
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
            ENGINEERING METHODOLOGY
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
            From Repetitive Process to <span className="gradient-text-crimson">Automated Workflow.</span>
          </h2>

          <p style={{ fontSize: '1.05rem', color: '#94A3B8', lineHeight: 1.6, maxWidth: '720px', margin: '0 auto' }}>
            Our structured 5-step engineering process designed for speed, clarity, and zero disruption.
          </p>
        </div>

        {/* 5 Steps Timeline Grid */}
        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '1.25rem',
            maxWidth: '1200px',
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
                  backgroundColor: 'rgba(18, 18, 22, 0.85)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.15rem' }}>
                  <span style={{ fontSize: '1.5rem', fontWeight: 900, color: '#F87171', fontFamily: 'var(--font-mono)' }}>
                    {step.num}
                  </span>
                  <div style={{ width: '34px', height: '34px', borderRadius: '10px', backgroundColor: 'rgba(141, 7, 7, 0.15)', color: '#F87171', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <StepIcon size={16} />
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#FFFFFF', marginBottom: '0.45rem' }}>
                  {step.title}
                </h3>

                <p style={{ fontSize: '0.86rem', color: '#94A3B8', lineHeight: 1.55, margin: 0 }}>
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
