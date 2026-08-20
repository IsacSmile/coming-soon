import React, { useState } from 'react';
import { 
  Workflow, ArrowRight, Play, CheckCircle2, Zap, 
  Send, Database, Cpu, FileText, ChevronRight, Sparkles, MessageSquare 
} from 'lucide-react';

export default function WorkflowShowcase({ onOpenDemoModal }) {
  const [activeTab, setActiveTab] = useState('telegram');
  const [activeNodeIndex, setActiveNodeIndex] = useState(0);

  const workflows = {
    telegram: {
      id: 'telegram',
      title: 'Telegram & Voice AI Agent Flow',
      subtitle: 'Voice & text messaging pipeline that transcribes audio, extracts CRM lead intent, and dispatches instant booking webhooks.',
      nodes: [
        { id: 1, label: 'Telegram Webhook Trigger', type: 'Trigger', icon: Send, io: 'Input: Audio Message / Text | Output: raw_event_id: 88192' },
        { id: 2, label: 'Whisper Audio Transcriber', type: 'AI Speech Engine', icon: Cpu, io: 'Input: .ogg Audio | Output: "Hi, we need n8n CRM automation for 50 users"' },
        { id: 3, label: 'Claude 3.5 Intent Analyzer', type: 'LLM Reasoning Node', icon: Sparkles, io: 'Input: Transcript | Output: intent: "HIGH_PURCHASE_INTENT", budget: "$15,000"' },
        { id: 4, label: 'HubSpot & Calendly Router', type: 'CRM API Action', icon: Workflow, io: 'Input: Lead JSON | Output: CRM Contact Created + Booking Link Sent' }
      ]
    },
    sheets: {
      id: 'sheets',
      title: 'Google Sheets to OpenAI GPT-5 Engine',
      subtitle: 'Automated batch processing pipeline that monitors spreadsheet updates and runs bulk LLM content generation.',
      nodes: [
        { id: 1, label: 'Google Sheets Row Watcher', type: 'Polling Trigger', icon: Database, io: 'Input: Sheet Row Added | Output: row_id: 42, company: "Acme Corp"' },
        { id: 2, label: 'Data Cleaning & Enrichment', type: 'JS Code Transformer', icon: Zap, io: 'Input: Raw Row Data | Output: enriched_payload: { domain: "acme.com" }' },
        { id: 3, label: 'OpenAI GPT-4o Batch Engine', type: 'LLM Generation', icon: Sparkles, io: 'Input: Enriched Data | Output: generated_audit_report: "3 Operational Bottlenecks"' },
        { id: 4, label: 'Google Drive & Slack Dispatch', type: 'Multi-Channel Output', icon: FileText, io: 'Input: PDF Audit Report | Output: Drive URL Created + Slack #leads Alert' }
      ]
    },
    scraper: {
      id: 'scraper',
      title: 'Multi-Step API & Webhooks Web Scraper Pipeline',
      subtitle: 'Autonomous scraping flow that collects pricing intelligence from competitor sites and updates internal Postgres vector store.',
      nodes: [
        { id: 1, label: 'Cron Scheduler Trigger', type: 'Time Trigger', icon: Zap, io: 'Input: Every 6 Hours | Output: cron_job_id: "CRON_0091"' },
        { id: 2, label: 'Headless Browser Scraper', type: 'HTTP Web Scraping', icon: Workflow, io: 'Input: Target URLs | Output: html_tree: [5,000 DOM Elements]' },
        { id: 3, label: 'Structured Parser & Extraction', type: 'Regex & LLM Extractor', icon: Cpu, io: 'Input: DOM Tree | Output: pricing_items: [ { plan: "Pro", price: "$99/mo" } ]' },
        { id: 4, label: 'Postgres Vector DB Sync', type: 'Database Mutation', icon: Database, io: 'Input: Parsed JSON | Output: vector_embedding_updated: "0.14ms"' }
      ]
    }
  };

  const currentWorkflow = workflows[activeTab];

  return (
    <section 
      id="workflow-showcase" 
      style={{
        padding: '6rem 0',
        backgroundColor: '#09090B',
        color: '#F8FAFC',
        borderBottom: '1px solid #1E293B',
        position: 'relative'
      }}
    >
      <div className="container">
        
        {/* Section Header */}
        <div style={{ textAlign: 'center', maxWidth: '820px', margin: '0 auto 3.5rem auto' }}>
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
            LIVE N8N ARCHITECTURE
          </span>

          <h2 style={{
            fontSize: 'clamp(1.6rem, 2.8vw, 2.25rem)',
            fontWeight: 800,
            lineHeight: 1.25,
            color: '#FFFFFF',
            letterSpacing: '-0.02em',
            marginBottom: '1rem'
          }}>
            Interactive <span style={{ fontFamily: '"Playfair Display", "Caveat", serif', fontStyle: 'italic', fontWeight: 600, color: '#F87171' }}>n8n Automation</span> Workflows
          </h2>

          <p style={{ fontSize: '1.1rem', color: '#94A3B8', lineHeight: 1.6, maxWidth: '720px', margin: '0 auto' }}>
            Explore our production-grade automation blueprints. Select a workflow preset to inspect 
            live node connections and input/output payload transformations.
          </p>
        </div>

        {/* Workflow Switcher Tabs */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '0.75rem',
          flexWrap: 'wrap',
          marginBottom: '2.5rem'
        }}>
          {Object.values(workflows).map((wf) => {
            const isActive = activeTab === wf.id;
            return (
              <button
                key={wf.id}
                onClick={() => {
                  setActiveTab(wf.id);
                  setActiveNodeIndex(0);
                }}
                style={{
                  padding: '0.75rem 1.4rem',
                  borderRadius: '12px',
                  border: isActive ? '1.5px solid #8D0707' : '1px solid #27272A',
                  backgroundColor: isActive ? '#18181B' : '#09090B',
                  color: isActive ? '#FFFFFF' : '#A1A1AA',
                  fontSize: '0.9rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  boxShadow: isActive ? '0 4px 20px rgba(141, 7, 7, 0.25)' : 'none',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}
              >
                <Workflow size={16} style={{ color: isActive ? '#F87171' : '#71717A' }} />
                {wf.title}
              </button>
            );
          })}
        </div>

        {/* Main Canvas Display Frame */}
        <div style={{
          backgroundColor: '#121215',
          borderRadius: '20px',
          border: '1px solid #27272A',
          padding: '2.5rem',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
          maxWidth: '1000px',
          margin: '0 auto'
        }}>
          {/* Active Flow Subtitle */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem', borderBottom: '1px solid #27272A', paddingBottom: '1.25rem', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: '#FFFFFF', marginBottom: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Sparkles size={20} style={{ color: '#F87171' }} /> {currentWorkflow.title}
              </h3>
              <p style={{ fontSize: '0.9rem', color: '#94A3B8', margin: 0 }}>
                {currentWorkflow.subtitle}
              </p>
            </div>

            <span className="badge-pill" style={{ backgroundColor: 'rgba(16, 185, 129, 0.15)', color: '#10B981', border: '1px solid rgba(16, 185, 129, 0.3)' }}>
              🟢 n8n Engine Active • 0.24s Latency
            </span>
          </div>

          {/* Node Flow Pipeline Track */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '1.25rem',
            marginBottom: '2rem'
          }}>
            {currentWorkflow.nodes.map((node, index) => {
              const isSelected = activeNodeIndex === index;
              const NodeIcon = node.icon;

              return (
                <div
                  key={node.id}
                  onClick={() => setActiveNodeIndex(index)}
                  style={{
                    backgroundColor: isSelected ? '#18181B' : '#09090B',
                    border: isSelected ? '2px solid #8D0707' : '1px solid #27272A',
                    borderRadius: '14px',
                    padding: '1.25rem',
                    cursor: 'pointer',
                    transition: 'all 0.25s ease',
                    boxShadow: isSelected ? '0 10px 25px -5px rgba(141, 7, 7, 0.35)' : 'none',
                    position: 'relative'
                  }}
                >
                  {/* Step Badge */}
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                    <span style={{ fontSize: '0.7rem', fontWeight: 800, color: isSelected ? '#F87171' : '#71717A', textTransform: 'uppercase' }}>
                      Node 0{index + 1}
                    </span>
                    <div style={{
                      width: '28px',
                      height: '28px',
                      borderRadius: '8px',
                      backgroundColor: isSelected ? '#8D0707' : '#27272A',
                      color: '#FFFFFF',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <NodeIcon size={15} />
                    </div>
                  </div>

                  <div style={{ fontSize: '0.92rem', fontWeight: 800, color: '#FFFFFF', marginBottom: '0.2rem' }}>
                    {node.label}
                  </div>
                  <div style={{ fontSize: '0.75rem', color: '#94A3B8' }}>
                    {node.type}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Interactive Node IO Data Inspector Panel */}
          <div style={{
            backgroundColor: '#09090B',
            borderRadius: '14px',
            border: '1px solid #27272A',
            padding: '1.25rem 1.5rem'
          }}>
            <div style={{ fontSize: '0.78rem', fontWeight: 800, color: '#F87171', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.4rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
              <Zap size={14} /> Active Node Inspector — {currentWorkflow.nodes[activeNodeIndex].label}
            </div>

            <code style={{ fontSize: '0.85rem', color: '#E2E8F0', fontFamily: 'monospace', display: 'block', wordBreak: 'break-all' }}>
              {currentWorkflow.nodes[activeNodeIndex].io}
            </code>
          </div>

          {/* Bottom Action CTA */}
          <div style={{ marginTop: '2rem', textAlign: 'center' }}>
            <button 
              onClick={onOpenDemoModal}
              className="btn-primary"
              style={{
                padding: '0.85rem 1.75rem',
                fontSize: '0.95rem',
                borderRadius: '12px',
                backgroundColor: '#8D0707',
                borderColor: '#8D0707'
              }}
            >
              Deploy This n8n Flow For Your Business <ArrowRight size={16} />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
