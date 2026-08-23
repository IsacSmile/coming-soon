import React from 'react';
import { ShieldCheck, CheckCircle2, Cpu, Database, Zap, Lock } from 'lucide-react';

export default function TrustSocialProof() {
  const tools = [
    { name: 'n8n Workflow Automation', category: 'Orchestration' },
    { name: 'OpenAI GPT-4o', category: 'LLM Engine' },
    { name: 'Claude 3.5 Sonnet', category: 'AI Reasoning' },
    { name: 'HubSpot & Salesforce', category: 'CRM Integration' },
    { name: 'Slack & WhatsApp API', category: 'Messaging' },
    { name: 'PostgreSQL & Webhooks', category: 'Data Sync' }
  ];

  return (
    <section 
      id="trust-proof" 
      style={{
        padding: '3rem 0',
        backgroundColor: '#0C0C0F',
        borderBottom: '1px solid rgba(255, 255, 255, 0.08)'
      }}
    >
      <div className="container">
        
        <div style={{ textAlign: 'center', marginBottom: '1.75rem' }}>
          <span style={{ fontSize: '0.85rem', fontWeight: 800, color: '#94A3B8', letterSpacing: '0.05em', textTransform: 'uppercase', fontFamily: 'var(--font-mono)' }}>
            BUILT FOR BUSINESSES READY TO ELIMINATE REPETITIVE WORK
          </span>
        </div>

        {/* Tools & Platform Grid */}
        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: '1rem',
            maxWidth: '1100px',
            margin: '0 auto 2rem auto'
          }}
        >
          {tools.map((item, idx) => (
            <div 
              key={idx}
              style={{
                backgroundColor: 'rgba(18, 18, 22, 0.6)',
                border: '1px solid rgba(255, 255, 255, 0.06)',
                borderRadius: '12px',
                padding: '0.85rem 1.1rem',
                textAlign: 'center',
                transition: 'all 0.2s ease'
              }}
            >
              <div style={{ fontSize: '0.88rem', fontWeight: 800, color: '#F8FAFC', marginBottom: '0.15rem' }}>
                {item.name}
              </div>
              <div style={{ fontSize: '0.72rem', color: '#64748B', fontFamily: 'var(--font-mono)' }}>
                {item.category}
              </div>
            </div>
          ))}
        </div>

        {/* Trust Badges Bar */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '2rem', flexWrap: 'wrap', fontSize: '0.82rem', color: '#94A3B8', fontWeight: 600 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <ShieldCheck size={16} style={{ color: '#10B981' }} /> Production-Grade Reliability
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <Lock size={16} style={{ color: '#3B82F6' }} /> Custom Encrypted Integrations
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <Zap size={16} style={{ color: '#F59E0B' }} /> Human-In-The-Loop Control
          </div>
        </div>

      </div>
    </section>
  );
}
