import React from 'react';

export default function ToolShowcase() {
  const tools = [
    { name: 'n8n', desc: 'Workflow Orchestration Engine', category: 'Workflow' },
    { name: 'OpenAI (GPT-4o)', desc: 'LLM Reasoning & Embeddings', category: 'AI' },
    { name: 'Claude 3.5 Sonnet', desc: 'Complex Intent & Document RAG', category: 'AI' },
    { name: 'Google Workspace', desc: 'Gmail, Sheets, & Drive APIs', category: 'Productivity' },
    { name: 'Slack API', desc: 'Team Notifications & Approvals', category: 'Messaging' },
    { name: 'HubSpot', desc: 'CRM Contact & Deal Sync', category: 'CRM' },
    { name: 'Salesforce', desc: 'Enterprise Sales Sync', category: 'CRM' },
    { name: 'Airtable', desc: 'Relational Database Sync', category: 'Database' },
    { name: 'Notion', desc: 'Knowledge Base & Docs Sync', category: 'Knowledge' },
    { name: 'WhatsApp Cloud API', desc: 'Meta Official Messaging', category: 'Messaging' },
    { name: 'APIs & Webhooks', desc: 'REST & Webhook Connectors', category: 'Integrations' }
  ];

  return (
    <section 
      id="tech-stack" 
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
            We build secure automation bridges between your existing software stack. No forced migrations.
          </p>
        </div>

        {/* 11 Tools Grid */}
        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '1.1rem',
            maxWidth: '1180px',
            margin: '0 auto'
          }}
        >
          {tools.map((tool, idx) => (
            <div 
              key={idx}
              className="glass-card"
              style={{
                padding: '1.35rem',
                borderRadius: '14px',
                backgroundColor: 'rgba(18, 18, 22, 0.8)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between'
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#FFFFFF', margin: 0 }}>
                    {tool.name}
                  </h3>
                  <span style={{ fontSize: '0.65rem', fontFamily: 'var(--font-mono)', fontWeight: 700, color: '#F87171', backgroundColor: 'rgba(141, 7, 7, 0.15)', padding: '0.2rem 0.5rem', borderRadius: '4px' }}>
                    {tool.category}
                  </span>
                </div>

                <p style={{ fontSize: '0.82rem', color: '#94A3B8', lineHeight: 1.45, margin: 0 }}>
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
