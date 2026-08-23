import React, { useState, useEffect } from 'react';
import { ArrowRight, Zap, CheckCircle2, Bot, Send, Database, Sparkles, MessageSquare, Play, RefreshCw, ShieldCheck } from 'lucide-react';

export default function Hero({ onOpenDemoModal }) {
  const [activeStep, setActiveStep] = useState(1);

  // Auto-cycle through hero workflow visualization steps
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev % 5) + 1);
    }, 2400);
    return () => clearInterval(interval);
  }, []);

  const workflowNodes = [
    { id: 1, label: 'Inbound Lead', sub: 'Typeform / Webhook', icon: Send, status: 'Triggered' },
    { id: 2, label: 'AI Qualification', sub: 'Claude 3.5 Sonnet', icon: Sparkles, status: 'Scored 98/100' },
    { id: 3, label: 'CRM Sync', sub: 'HubSpot / Salesforce', icon: Database, status: 'Contact Created' },
    { id: 4, label: 'Personalized Email', sub: 'Resend / Gmail API', icon: MessageSquare, status: 'Sent Instant' },
    { id: 5, label: 'Sales Alert', sub: 'Slack #leads / WhatsApp', icon: Bot, status: 'Rep Notified' }
  ];

  return (
    <section 
      id="hero" 
      style={{
        paddingTop: '8rem',
        paddingBottom: '5.5rem',
        backgroundColor: '#09090B',
        position: 'relative',
        overflow: 'hidden',
        borderBottom: '1px solid rgba(255, 255, 255, 0.08)'
      }}
      className="subtle-cyber-grid"
    >
      {/* Subtle Background Glow Orbs */}
      <div 
        style={{
          position: 'absolute',
          top: '-10%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '900px',
          height: '500px',
          background: 'radial-gradient(circle, rgba(141, 7, 7, 0.18) 0%, rgba(9, 9, 11, 0) 70%)',
          pointerEvents: 'none',
          zIndex: 0
        }} 
      />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        
        {/* Top Hero Text Section */}
        <div style={{ textAlign: 'center', maxWidth: '880px', margin: '0 auto 3.5rem auto' }}>
          
          {/* AI Matrix Status Badge */}
          <div style={{ display: 'inline-block', marginBottom: '1.25rem' }}>
            <span className="badge-pill" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
              <span className="pulse-dot" />
              <span>CUSTOM AI & n8n AUTOMATION STUDIO</span>
            </span>
          </div>

          {/* Master Prompt Headline */}
          <h1 
            style={{
              fontSize: 'clamp(2.4rem, 4.8vw, 3.8rem)',
              fontWeight: 900,
              lineHeight: 1.12,
              letterSpacing: '-0.03em',
              color: '#FFFFFF',
              marginBottom: '1.25rem'
            }}
          >
            Automate the Work That <br />
            <span className="gradient-text-crimson">Slows Your Business Down.</span>
          </h1>

          {/* Master Prompt Supporting Copy */}
          <p 
            style={{
              fontSize: 'clamp(1.05rem, 1.8vw, 1.25rem)',
              color: '#94A3B8',
              lineHeight: 1.6,
              maxWidth: '760px',
              margin: '0 auto 2.25rem auto'
            }}
          >
            We build custom AI and n8n automation systems that eliminate repetitive work, 
            connect your tools, and help your team focus on what actually matters.
          </p>

          {/* CTAs */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap', marginBottom: '1.75rem' }}>
            <button 
              onClick={onOpenDemoModal}
              className="btn-crimson"
              style={{ padding: '0.95rem 2rem', fontSize: '1rem', borderRadius: '12px' }}
            >
              Book a Free Automation Audit <ArrowRight size={18} />
            </button>

            <a 
              href="#what-we-automate"
              className="btn-secondary"
              style={{ padding: '0.95rem 1.8rem', fontSize: '1rem', borderRadius: '12px' }}
            >
              See What We Can Automate
            </a>
          </div>

          {/* Trust Statement */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.6rem', fontSize: '0.85rem', color: '#64748B', fontWeight: 600, flexWrap: 'wrap' }}>
            <ShieldCheck size={16} style={{ color: '#10B981' }} />
            <span>AI + n8n automation</span>
            <span style={{ opacity: 0.4 }}>•</span>
            <span>Custom workflows</span>
            <span style={{ opacity: 0.4 }}>•</span>
            <span>Business process automation</span>
          </div>
        </div>

        {/* HERO WORKFLOW ANIMATION VISUALIZATION */}
        <div 
          style={{
            backgroundColor: '#121216',
            borderRadius: '24px',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            padding: '2.25rem',
            boxShadow: '0 25px 60px rgba(0, 0, 0, 0.7)',
            maxWidth: '1100px',
            margin: '0 auto'
          }}
        >
          {/* Header Bar */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem', borderBottom: '1px solid rgba(255, 255, 255, 0.08)', paddingBottom: '1.25rem', flexWrap: 'wrap', gap: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
              <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#10B981', boxShadow: '0 0 10px #10B981' }} />
              <span style={{ fontSize: '0.85rem', fontWeight: 800, fontFamily: 'var(--font-mono)', color: '#F8FAFC' }}>
                LIVE AUTOMATION PIPELINE • n8n ENGINE
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.78rem', color: '#94A3B8', fontFamily: 'var(--font-mono)' }}>
              <Zap size={14} style={{ color: '#F87171' }} /> Total Execution Time: 0.42s
            </div>
          </div>

          {/* 5-Node Interactive Workflow Track */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem', position: 'relative' }}>
            {workflowNodes.map((node) => {
              const isActive = activeStep === node.id;
              const NodeIcon = node.icon;

              return (
                <div
                  key={node.id}
                  onClick={() => setActiveStep(node.id)}
                  style={{
                    backgroundColor: isActive ? 'rgba(141, 7, 7, 0.15)' : '#09090B',
                    border: isActive ? '2px solid #8D0707' : '1px solid rgba(255, 255, 255, 0.08)',
                    borderRadius: '16px',
                    padding: '1.25rem 1rem',
                    cursor: 'pointer',
                    transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                    boxShadow: isActive ? '0 10px 30px rgba(141, 7, 7, 0.35)' : 'none',
                    transform: isActive ? 'translateY(-3px)' : 'translateY(0)'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.85rem' }}>
                    <span style={{ fontSize: '0.68rem', fontWeight: 800, color: isActive ? '#F87171' : '#64748B', fontFamily: 'var(--font-mono)' }}>
                      0{node.id}
                    </span>
                    <div style={{ width: '32px', height: '32px', borderRadius: '10px', backgroundColor: isActive ? '#8D0707' : '#18181F', color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <NodeIcon size={16} />
                    </div>
                  </div>

                  <div style={{ fontSize: '0.92rem', fontWeight: 800, color: '#FFFFFF', marginBottom: '0.2rem' }}>
                    {node.label}
                  </div>
                  <div style={{ fontSize: '0.75rem', color: '#94A3B8', marginBottom: '0.75rem' }}>
                    {node.sub}
                  </div>

                  <div style={{ display: 'inline-block', fontSize: '0.7rem', fontWeight: 700, fontFamily: 'var(--font-mono)', color: isActive ? '#34D399' : '#64748B', backgroundColor: '#121216', padding: '0.25rem 0.5rem', borderRadius: '6px' }}>
                    {isActive ? `● ${node.status}` : 'Idle'}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Workflow Sequence Summary Footer */}
          <div style={{ marginTop: '1.75rem', backgroundColor: '#09090B', borderRadius: '12px', padding: '1rem 1.25rem', border: '1px solid rgba(255, 255, 255, 0.08)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem' }}>
            <div style={{ fontSize: '0.82rem', color: '#94A3B8', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <CheckCircle2 size={16} style={{ color: '#10B981' }} />
              <span>Active Workflow: <strong>Inbound Webhook ➔ AI Qualification ➔ CRM Sync ➔ Resend ➔ Slack</strong></span>
            </div>

            <span style={{ fontSize: '0.75rem', color: '#F87171', fontFamily: 'var(--font-mono)', fontWeight: 700 }}>
              Zero Manual Effort
            </span>
          </div>

        </div>

      </div>
    </section>
  );
}
