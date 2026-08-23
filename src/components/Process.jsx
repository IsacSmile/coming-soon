import React from 'react';
import { Search, Compass, Wrench, Rocket, TrendingUp } from 'lucide-react';

export default function Process() {
  const steps = [
    {
      num: '01',
      title: 'DISCOVER',
      sub: 'Process Audit',
      desc: 'You show us one repetitive workflow or business problem. We analyze inputs, data sources, and bottlenecks.',
      icon: Search
    },
    {
      num: '02',
      title: 'DESIGN',
      sub: 'Architecture Blueprint',
      desc: 'We map the end-to-end workflow architecture and determine where n8n nodes or AI models add value.',
      icon: Compass
    },
    {
      num: '03',
      title: 'BUILD',
      sub: 'Workflow Engineering',
      desc: 'We connect your existing tools, build custom API connectors, and program error handling logic.',
      icon: Wrench
    },
    {
      num: '04',
      title: 'DEPLOY',
      sub: 'Testing & Launch',
      desc: 'We rigorously test edge cases, deploy the workflow live, and document the entire system for your team.',
      icon: Rocket
    },
    {
      num: '05',
      title: 'OPTIMIZE',
      sub: 'Continuous Health Check',
      desc: 'After launch, we monitor execution health, handle API updates, and optimize performance over time.',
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
            PROJECT STAGES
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
            What Happens <span className="gradient-text-crimson">After You Contact Us?</span>
          </h2>

          <p style={{ fontSize: '1.05rem', color: '#94A3B8', lineHeight: 1.6, maxWidth: '720px', margin: '0 auto' }}>
            DISCOVER ➔ DESIGN ➔ BUILD ➔ DEPLOY ➔ OPTIMIZE
          </p>
        </div>

        {/* 5 Steps Grid */}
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
                  backgroundColor: 'rgba(18, 18, 22, 0.85)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between'
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.15rem' }}>
                    <span style={{ fontSize: '1.5rem', fontWeight: 900, color: '#F87171', fontFamily: 'var(--font-mono)' }}>
                      {step.num}
                    </span>
                    <div style={{ width: '34px', height: '34px', borderRadius: '10px', backgroundColor: 'rgba(141, 7, 7, 0.15)', color: '#F87171', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <StepIcon size={16} />
                    </div>
                  </div>

                  <h3 style={{ fontSize: '1.1rem', fontWeight: 900, color: '#FFFFFF', marginBottom: '0.2rem', letterSpacing: '0.02em' }}>
                    {step.title}
                  </h3>
                  <div style={{ fontSize: '0.72rem', color: '#F87171', fontFamily: 'var(--font-mono)', fontWeight: 700, marginBottom: '0.75rem' }}>
                    {step.sub}
                  </div>

                  <p style={{ fontSize: '0.86rem', color: '#94A3B8', lineHeight: 1.55, margin: 0 }}>
                    {step.desc}
                  </p>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
