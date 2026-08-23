import React from 'react';
import { Lock, Key, ShieldCheck, Cpu, UserCheck, Server, Trash2 } from 'lucide-react';

export default function SecurityDataSection() {
  const securityPolicies = [
    {
      title: 'Encrypted Credential Handling',
      icon: Key,
      desc: 'API keys and database credentials are stored in encrypted secret vaults. We never hardcode plain-text keys.'
    },
    {
      title: 'Zero AI Model Training',
      icon: Cpu,
      desc: 'We utilize enterprise-tier OpenAI & Anthropic Claude API endpoints that explicitly guarantee client data is never used for AI model training.'
    },
    {
      title: 'Controlled Access & Revocation',
      icon: Lock,
      desc: 'We request scoped API tokens with minimal required permissions, which you can revoke immediately upon project handoff.'
    },
    {
      title: 'Self-Hosted or Isolated Deployment',
      icon: Server,
      desc: 'Workflows run on isolated n8n servers or directly inside your existing cloud VPC (AWS, GCP, DigitalOcean).'
    },
    {
      title: 'Human-in-the-Loop Triggers',
      icon: UserCheck,
      desc: 'Sensitive financial, customer, or outbound messages require 1-click human verification in Slack before execution.'
    },
    {
      title: 'Minimal Data Retention',
      icon: Trash2,
      desc: 'n8n workflow execution logs are automatically pruned. We retain zero client operational data on external servers.'
    }
  ];

  return (
    <section 
      id="security-data" 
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
            TRANSPARENT SECURITY & DATA PRIVACY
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
            Your Systems. Your Data. <span className="gradient-text-crimson">Your Control.</span>
          </h2>

          <p style={{ fontSize: '1.05rem', color: '#94A3B8', lineHeight: 1.6, maxWidth: '720px', margin: '0 auto' }}>
            Giving a third-party access to business workflows requires absolute transparency. Here is exactly how we handle data and security.
          </p>
        </div>

        {/* 6 Grid Cards */}
        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1.25rem',
            maxWidth: '1180px',
            margin: '0 auto'
          }}
        >
          {securityPolicies.map((item, idx) => {
            const IconComp = item.icon;
            return (
              <div 
                key={idx}
                className="glass-card"
                style={{
                  padding: '1.6rem',
                  borderRadius: '16px',
                  backgroundColor: 'rgba(18, 18, 22, 0.8)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.75rem'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div style={{ width: '38px', height: '38px', borderRadius: '10px', backgroundColor: 'rgba(141, 7, 7, 0.15)', color: '#F87171', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <IconComp size={18} />
                  </div>

                  <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#FFFFFF', margin: 0 }}>
                    {item.title}
                  </h3>
                </div>

                <p style={{ fontSize: '0.88rem', color: '#94A3B8', lineHeight: 1.55, margin: 0 }}>
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
