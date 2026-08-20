import React from 'react';
import { PhoneCall, MapPin, Code2, Rocket, ArrowRight } from 'lucide-react';

export default function Process({ onOpenDemoModal }) {
  const steps = [
    {
      number: '01',
      title: 'Discovery Call',
      timeframe: 'Day 1',
      desc: '30-minute deep dive into your operational stack. We identify high-impact repetitive tasks, compute potential ROI, and select fast-win opportunities.',
      icon: PhoneCall,
      deliverable: 'Free Automation ROI Audit Report'
    },
    {
      number: '02',
      title: 'Automation Strategy',
      timeframe: 'Week 1',
      desc: 'We map out custom AI agent prompts, system triggers, data flow architecture, fallback rules, and data security protocols for your review.',
      icon: MapPin,
      deliverable: 'Technical System Blueprint & Spec'
    },
    {
      number: '03',
      title: 'Build & Deploy',
      timeframe: 'Weeks 2-3',
      desc: 'Our AI engineers build, connect, and rigorously test your autonomous workflows in a sandbox environment before seamless production launch.',
      icon: Code2,
      deliverable: 'Fully Functional AI Agents & Pipelines'
    },
    {
      number: '04',
      title: 'Optimize & Scale',
      timeframe: 'Ongoing',
      desc: 'We monitor execution logs, fine-tune model parameters, train your internal team, and roll out secondary automation phases as your business grows.',
      icon: Rocket,
      deliverable: '24/7 SLA Monitoring & Continuous Upgrades'
    }
  ];

  return (
    <section style={{ padding: '6rem 0', backgroundColor: '#FFFFFF' }}>
      <div className="container">
        
        {/* Header */}
        <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 4rem auto' }}>
          <span className="badge-pill" style={{ marginBottom: '1rem' }}>
            <Rocket size={15} /> Proven Methodology
          </span>
          <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.75rem)', fontWeight: 800, marginBottom: '1.25rem' }}>
            Our 4-Step Agency Execution Process
          </h2>
          <p style={{ fontSize: '1.1rem', color: '#64748B', lineHeight: 1.6 }}>
            From initial workflow audit to full production rollout, we handle 100% 
            of technical engineering so your team experiences zero friction.
          </p>
        </div>

        {/* 4 Steps Timeline Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '1.75rem',
          position: 'relative'
        }}>
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div 
                key={idx}
                className="card-hover"
                style={{
                  backgroundColor: '#F8FAFC',
                  borderRadius: '20px',
                  padding: '2rem',
                  border: '1px solid #E2E8F0',
                  display: 'flex',
                  flexDirection: 'column',
                  justify: 'space-between',
                  position: 'relative'
                }}
              >
                <div>
                  {/* Step Header */}
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                    <div style={{
                      width: '46px',
                      height: '46px',
                      borderRadius: '12px',
                      backgroundColor: '#EEF2FF',
                      color: '#4F46E5',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 800
                    }}>
                      <Icon size={22} />
                    </div>

                    <span style={{
                      fontSize: '0.8rem',
                      fontWeight: 800,
                      color: '#94A3B8',
                      backgroundColor: '#FFFFFF',
                      padding: '0.2rem 0.6rem',
                      borderRadius: '8px',
                      border: '1px solid #E2E8F0'
                    }}>
                      {step.timeframe}
                    </span>
                  </div>

                  <div style={{ fontSize: '0.75rem', fontWeight: 800, color: '#4F46E5', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.25rem' }}>
                    Step {step.number}
                  </div>

                  <h3 style={{ fontSize: '1.3rem', fontWeight: 800, color: '#0F172A', marginBottom: '0.75rem' }}>
                    {step.title}
                  </h3>

                  <p style={{ fontSize: '0.92rem', color: '#64748B', lineHeight: 1.5, marginBottom: '1.5rem' }}>
                    {step.desc}
                  </p>
                </div>

                <div style={{
                  paddingTop: '1rem',
                  borderTop: '1px solid #E2E8F0',
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  color: '#10B981',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem'
                }}>
                  <span>Key Output:</span> {step.deliverable}
                </div>

              </div>
            );
          })}
        </div>

        {/* CTA Banner */}
        <div style={{ textAlign: 'center', marginTop: '3.5rem' }}>
          <button 
            onClick={onOpenDemoModal}
            className="btn-primary" 
            style={{ padding: '0.85rem 2rem', fontSize: '1rem' }}
          >
            Start Step 1: Book Discovery Call <ArrowRight size={18} />
          </button>
        </div>

      </div>
    </section>
  );
}
