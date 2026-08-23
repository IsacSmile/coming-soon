import React from 'react';
import { Cpu, ShieldCheck, CheckCircle2, Zap, ArrowRightLeft } from 'lucide-react';

export default function ToolShowcase() {
  const tools = [
    { name: 'n8n', desc: 'Self-hosted & cloud workflow orchestration engine', category: 'Workflow' },
    { name: 'OpenAI (GPT-4o)', desc: 'Advanced LLM text generation & embeddings', category: 'AI Intelligence' },
    { name: 'Claude 3.5 Sonnet', desc: 'Complex intent analysis & document reasoning', category: 'AI Intelligence' },
    { name: 'Google Workspace', desc: 'Gmail, Sheets, Drive, Docs API integration', category: 'Productivity' },
    { name: 'Slack API', desc: 'Real-time team notification & approval webhooks', category: 'Messaging' },
    { name: 'HubSpot & Salesforce', desc: 'Bi-directional CRM contact & deal sync', category: 'CRM' },
    { name: 'Airtable & Notion', desc: 'Structured database & internal wiki sync', category: 'Database' },
    { name: 'WhatsApp Cloud API', desc: 'Official Meta automated message webhooks', category: 'Messaging' },
    { name: 'Custom APIs & Webhooks', desc: 'REST, GraphQL, & Webhook payload bridges', category: 'Integrations' }
  ];

  return (
    <section 
      id="tech-stack" 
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
            INTEGRATION ECOSYSTEM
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
            Connect the Tools <span className="gradient-text-crimson">You Already Use.</span>
          </h2>

          <p style={{ fontSize: '1.05rem', color: '#94A3B8', lineHeight: 1.6, maxWidth: '720px', margin: '0 auto' }}>
            We don't force you onto new software. We build secure automation bridges between your existing business tools.
          </p>
        </div>

        {/* 9 Tools Grid */}
        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '1.25rem',
            maxWidth: '1180px',
            margin: '0 auto'
          }}
        >
          {tools.map((tool, idx) => (
            <div 
              key={idx}
              className="glass-card"
              style={{
                padding: '1.5rem',
                borderRadius: '16px',
                backgroundColor: 'rgba(18, 18, 22, 0.8)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between'
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.65rem' }}>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#FFFFFF', margin: 0 }}>
                    {tool.name}
                  </h3>
                  <span style={{ fontSize: '0.68rem', fontFamily: 'var(--font-mono)', fontWeight: 700, color: '#F87171', backgroundColor: 'rgba(141, 7, 7, 0.15)', padding: '0.2rem 0.55rem', borderRadius: '6px' }}>
                    {tool.category}
                  </span>
                </div>

                <p style={{ fontSize: '0.86rem', color: '#94A3B8', lineHeight: 1.5, margin: 0 }}>
                  {tool.desc}
                </p>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
