import React from 'react';
import { MessageSquare, MapPin, Compass, Wrench, RefreshCw } from 'lucide-react';

export default function Process() {
  const steps = [
    {
      num: '01',
      title: 'Tell Us About the Process',
      desc: 'You show us one repetitive workflow or operational bottleneck in your business.',
      icon: MessageSquare
    },
    {
      num: '02',
      title: 'We Map the Opportunity',
      desc: 'We analyze where n8n nodes or AI models can realistically eliminate manual friction.',
      icon: MapPin
    },
    {
      num: '03',
      title: 'We Recommend a Solution',
      desc: 'You receive a clear proposal explaining what can be automated, how, and estimated ROI.',
      icon: Compass
    },
    {
      num: '04',
      title: 'We Build',
      desc: 'If you move forward, we design, rigorously test, and deploy the workflow system.',
      icon: Wrench
    },
    {
      num: '05',
      title: 'We Improve',
      desc: 'After launch, the workflow is monitored and continuously optimized as your business grows.',
      icon: RefreshCw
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
            TRANSPARENT CLIENT JOURNEY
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
            Zero high-pressure sales calls. Here is our straightforward 5-step engagement process.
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

                <h3 style={{ fontSize: '1.08rem', fontWeight: 800, color: '#FFFFFF', marginBottom: '0.45rem' }}>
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
