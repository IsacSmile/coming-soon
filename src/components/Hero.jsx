import React, { useState, useEffect } from 'react';
import { ArrowRight, Zap, CheckCircle2, UserCheck, Sparkles, Database, Mail, Bell, ShieldCheck } from 'lucide-react';

export default function Hero({ onOpenDemoModal }) {
  const [activeNode, setActiveNode] = useState(1);

  // Auto-cycle through the 6 hero workflow nodes
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveNode((prev) => (prev % 6) + 1);
    }, 2200);
    return () => clearInterval(interval);
  }, []);

  const heroNodes = [
    { id: 1, label: 'NEW LEAD', sub: 'Inbound Webhook', icon: UserCheck, status: 'Received' },
    { id: 2, label: 'AI ANALYSIS', sub: 'Claude 3.5 Sonnet', icon: Sparkles, status: 'Processing' },
    { id: 3, label: 'LEAD SCORING', sub: 'Intent Engine', icon: Zap, status: 'Scored 98/100' },
    { id: 4, label: 'CRM', sub: 'HubSpot / Salesforce', icon: Database, status: 'Synced' },
    { id: 5, label: 'PERSONALIZED EMAIL', sub: 'Resend API', icon: Mail, status: 'Sent Instant' },
    { id: 6, label: 'SALES NOTIFICATION', sub: 'Slack / WhatsApp', icon: Bell, status: 'Rep Alerted' }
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
      {/* Background Ambient Glow */}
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
        
        {/* Top Hero Headline & Copy */}
        <div style={{ textAlign: 'center', maxWidth: '880px', margin: '0 auto 3.5rem auto' }}>
          
          <div style={{ display: 'inline-block', marginBottom: '1.25rem' }}>
            <span className="badge-pill" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
              <span className="pulse-dot" />
              <span>CUSTOM AI & n8n AUTOMATION STUDIO</span>
            </span>
          </div>

          {/* Exact Prompt Headline */}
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

          {/* Exact Prompt Supporting Copy */}
          <p 
            style={{
              fontSize: 'clamp(1.05rem, 1.8vw, 1.25rem)',
              color: '#94A3B8',
              lineHeight: 1.6,
              maxWidth: '780px',
              margin: '0 auto 2.25rem auto'
            }}
          >
            We build custom AI + n8n automation systems that eliminate repetitive work, 
            connect your existing tools, and help your team operate faster.
          </p>

          {/* Exact Prompt CTAs */}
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
              See What We Automate
            </a>
          </div>

          {/* Exact Prompt Supporting Line */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.6rem', fontSize: '0.85rem', color: '#64748B', fontWeight: 600, flexWrap: 'wrap' }}>
            <ShieldCheck size={16} style={{ color: '#10B981' }} />
            <span>AI + n8n automation</span>
            <span style={{ opacity: 0.4 }}>•</span>
            <span>Custom workflows</span>
            <span style={{ opacity: 0.4 }}>•</span>
            <span>Business process automation</span>
          </div>
        </div>

        {/* HERO ANIMATED WORKFLOW VISUALIZATION (6 CONNECTED NODES) */}
        <div 
          style={{
            backgroundColor: '#121216',
            borderRadius: '24px',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            padding: '2rem',
            boxShadow: '0 25px 60px rgba(0, 0, 0, 0.7)',
            maxWidth: '1140px',
            margin: '0 auto'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.75rem', borderBottom: '1px solid rgba(255, 255, 255, 0.08)', paddingBottom: '1rem', flexWrap: 'wrap', gap: '0.75rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <div style={{ width: '9px', height: '9px', borderRadius: '50%', backgroundColor: '#10B981', boxShadow: '0 0 10px #10B981' }} />
              <span style={{ fontSize: '0.82rem', fontWeight: 800, fontFamily: 'var(--font-mono)', color: '#F8FAFC' }}>
                AUTOMATION PIPELINE RUNNING • n8n ENGINE
              </span>
            </div>

            <span style={{ fontSize: '0.75rem', color: '#94A3B8', fontFamily: 'var(--font-mono)' }}>
              ⚡ Latency: 0.38s
            </span>
          </div>

          {/* 6 Connected Nodes Layout */}
          <div 
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
              gap: '0.85rem',
              position: 'relative'
            }}
          >
            {heroNodes.map((node) => {
              const isActive = activeNode === node.id;
              const NodeIcon = node.icon;

              return (
                <div
                  key={node.id}
                  onClick={() => setActiveNode(node.id)}
                  style={{
                    backgroundColor: isActive ? 'rgba(141, 7, 7, 0.15)' : '#09090B',
                    border: isActive ? '2px solid #8D0707' : '1px solid rgba(255, 255, 255, 0.08)',
                    borderRadius: '14px',
                    padding: '1.1rem 0.85rem',
                    cursor: 'pointer',
                    transition: 'all 0.25s ease',
                    boxShadow: isActive ? '0 8px 25px rgba(141, 7, 7, 0.35)' : 'none',
                    transform: isActive ? 'translateY(-2px)' : 'translateY(0)'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.65rem' }}>
                    <span style={{ fontSize: '0.65rem', fontWeight: 800, color: isActive ? '#F87171' : '#64748B', fontFamily: 'var(--font-mono)' }}>
                      0{node.id}
                    </span>
                    <div style={{ width: '28px', height: '28px', borderRadius: '8px', backgroundColor: isActive ? '#8D0707' : '#18181F', color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <NodeIcon size={14} />
                    </div>
                  </div>

                  <div style={{ fontSize: '0.82rem', fontWeight: 800, color: '#FFFFFF', marginBottom: '0.15rem' }}>
                    {node.label}
                  </div>
                  <div style={{ fontSize: '0.7rem', color: '#94A3B8', marginBottom: '0.65rem' }}>
                    {node.sub}
                  </div>

                  <div style={{ display: 'inline-block', fontSize: '0.68rem', fontWeight: 700, fontFamily: 'var(--font-mono)', color: isActive ? '#34D399' : '#64748B', backgroundColor: '#121216', padding: '0.2rem 0.45rem', borderRadius: '4px' }}>
                    {isActive ? `● ${node.status}` : 'Active'}
                  </div>
                </div>
              );
            })}
          </div>

          <div style={{ marginTop: '1.5rem', backgroundColor: '#09090B', borderRadius: '10px', padding: '0.85rem 1.1rem', border: '1px solid rgba(255, 255, 255, 0.08)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem', fontSize: '0.8rem' }}>
            <div style={{ color: '#94A3B8', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <CheckCircle2 size={15} style={{ color: '#10B981' }} />
              <span>Full Flow: <strong>NEW LEAD ➔ AI ANALYSIS ➔ LEAD SCORING ➔ CRM ➔ PERSONALIZED EMAIL ➔ SALES NOTIFICATION</strong></span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
