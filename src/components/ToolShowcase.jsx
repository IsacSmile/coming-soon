import React, { useState } from 'react';
import { Layers, ArrowUpRight } from 'lucide-react';

export default function ToolShowcase() {
  const [activeCategory, setActiveCategory] = useState('All');

  const tools = [
    { name: 'OpenAI', category: 'LLMs & AI', badge: 'GPT-4o / O1', desc: 'Reasoning, text generation, & vision', color: '#10A37F' },
    { name: 'Claude', category: 'LLMs & AI', badge: 'Sonnet 3.5', desc: 'Complex reasoning & code automation', color: '#F87171' },
    { name: 'Gemini', category: 'LLMs & AI', badge: '1.5 Pro / Flash', desc: 'Multimodal 2M token context processing', color: '#38BDF8' },
    { name: 'HubSpot', category: 'CRM & Sales', badge: 'CRM Sync', desc: 'Lead pipeline & deal stage triggers', color: '#FB923C' },
    { name: 'Salesforce', category: 'CRM & Sales', badge: 'Enterprise CRM', desc: 'Account enrichment & automated follow-ups', color: '#38BDF8' },
    { name: 'Slack', category: 'Communication', badge: 'Realtime Bot', desc: 'AI alerts, approvals, & internal bots', color: '#E879F9' },
    { name: 'Zapier', category: 'Workflow', badge: '7,000+ Apps', desc: 'Instant multi-app webhooks & zaps', color: '#F87171' },
    { name: 'Make', category: 'Workflow', badge: 'Advanced Scenarios', desc: 'Complex data routing & API loops', color: '#C084FC' },
    { name: 'Notion', category: 'Database', badge: 'Knowledge Base', desc: 'RAG vector lookup & doc synchronization', color: '#E4E4E7' },
    { name: 'Airtable', category: 'Database', badge: 'Relational DB', desc: 'Low-code tables & operational records', color: '#38BDF8' },
    { name: 'Shopify', category: 'E-commerce', badge: 'Store Ops', desc: 'Order tracking, inventory & support bot', color: '#4ADE80' }
  ];

  const categories = ['All', 'LLMs & AI', 'CRM & Sales', 'Workflow', 'Database', 'Communication', 'E-commerce'];

  const filteredTools = activeCategory === 'All' 
    ? tools 
    : tools.filter(t => t.category === activeCategory);

  return (
    <section 
      id="integrations" 
      style={{ 
        padding: '5.5rem 0', 
        backgroundColor: '#09090B',
        color: '#FFFFFF',
        borderBottom: '1px solid #1E293B',
        position: 'relative'
      }}
    >
      <div className="container">
        
        {/* Section Header */}
        <div style={{ textAlign: 'center', maxWidth: '750px', margin: '0 auto 3rem auto' }}>
          <span style={{
            fontSize: '0.82rem',
            fontWeight: 800,
            letterSpacing: '0.08em',
            padding: '0.4rem 1.1rem',
            borderRadius: '999px',
            backgroundColor: 'rgba(141, 7, 7, 0.15)',
            color: '#F87171',
            border: '1px solid rgba(141, 7, 7, 0.35)',
            textTransform: 'uppercase',
            display: 'inline-block',
            marginBottom: '1rem'
          }}>
            <Layers size={13} style={{ display: 'inline', marginRight: '0.3rem' }} /> ECOSYSTEM INTEGRATIONS
          </span>

          <h2 style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.5rem)', fontWeight: 800, lineHeight: 1.2, marginBottom: '1rem' }}>
            Seamless Integrations With Your Software Stack
          </h2>
          <p style={{ fontSize: '1rem', color: '#A1A1AA', lineHeight: 1.6 }}>
            We connect custom AI models directly into your existing CRM, communication platforms, 
            databases, and n8n workflow engines with zero disruption.
          </p>
        </div>

        {/* Category Pills */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '0.5rem',
          flexWrap: 'wrap',
          marginBottom: '3rem'
        }}>
          {categories.map((cat, idx) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={idx}
                onClick={() => setActiveCategory(cat)}
                style={{
                  padding: '0.45rem 1.1rem',
                  borderRadius: '9999px',
                  border: 'none',
                  backgroundColor: isActive ? '#8D0707' : 'rgba(24, 24, 27, 0.8)',
                  color: isActive ? '#FFFFFF' : '#A1A1AA',
                  fontSize: '0.82rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  boxShadow: isActive ? '0 0 15px rgba(141, 7, 7, 0.4)' : 'none',
                  transition: 'all 0.2s ease'
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Glassmorphism Tools Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
          gap: '1.25rem'
        }}>
          {filteredTools.map((tool, idx) => (
            <div
              key={idx}
              style={{
                backgroundColor: 'rgba(18, 18, 21, 0.75)',
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '16px',
                padding: '1.25rem 1.5rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                boxShadow: '0 10px 30px -10px rgba(0, 0, 0, 0.5)',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'rgba(141, 7, 7, 0.5)';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                  <span style={{ fontSize: '1.1rem', fontWeight: 800, color: '#FFFFFF' }}>
                    {tool.name}
                  </span>
                  <span style={{
                    fontSize: '10px',
                    fontFamily: 'monospace',
                    color: tool.color,
                    backgroundColor: 'rgba(24, 24, 27, 0.9)',
                    padding: '0.2rem 0.55rem',
                    borderRadius: '6px',
                    border: '1px solid rgba(255, 255, 255, 0.08)'
                  }}>
                    {tool.badge}
                  </span>
                </div>
                <p style={{ fontSize: '0.82rem', color: '#A1A1AA', lineHeight: 1.45, margin: 0 }}>
                  {tool.desc}
                </p>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '1.25rem', paddingTop: '0.75rem', borderTop: '1px solid rgba(255, 255, 255, 0.06)' }}>
                <span style={{ fontSize: '11px', color: '#71717A', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                  {tool.category}
                </span>
                <ArrowUpRight size={13} color="#A1A1AA" />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
