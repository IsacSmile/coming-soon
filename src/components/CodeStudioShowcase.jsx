import React, { useState } from 'react';
import { Code2, Sparkles, Copy, Check, Terminal, Play, Cpu, MousePointer } from 'lucide-react';

export default function CodeStudioShowcase() {
  const [activeTab, setActiveTab] = useState('schema');
  const [copied, setCopied] = useState(false);
  const [selectedElement, setSelectedElement] = useState('collection');

  const codeSnippets = {
    schema: `// Imports
import mongoose, { Schema } from 'thrine-ai'

// Collection name
export const collection = 'AutonomousAgent'

// Schema
const schema = new Schema({
  name: {
    type: String,
    required: true
  },
  model: {
    type: String,
    default: 'claude-3-5-sonnet'
  },
  description: {
    type: String
  },
  triggers: ['webhook.inbound', 'crm.lead.created'],
  actions: ['email.outreach', 'slack.notify']
}, { timestamps: true })

// Model Export
export default mongoose.model(collection, schema)`,

    python: `# Thrine Media AI Agent Workflow Execution
from thrine_ai import Agent, WorkflowEngine

# Initialize Autonomous B2B Lead Classifier
agent = Agent(
    name="B2B Lead Qualifier",
    model="claude-3-5-sonnet",
    temperature=0.2
)

@agent.on_event("crm.lead.received")
async def handle_lead(event):
    # Enrich lead intent & company data
    enriched = await agent.enrich(event.data.email)
    
    if enriched.score > 85:
        await agent.trigger_action(
            type="book_calendar",
            assign_to="sales_exec"
        )
    return {"status": "success", "lead_id": event.data.id}`,

    json: `{
  "pipeline_id": "pl_88492041",
  "name": "B2B Outreach & CRM Sync",
  "status": "ACTIVE",
  "latency": "0.38ms",
  "steps": [
    { "step": 1, "action": "hubspot_webhook", "status": "SYNCED" },
    { "step": 2, "action": "ai_intent_analysis", "model": "claude-3-5-sonnet" },
    { "step": 3, "action": "instantly_email_outreach", "status": "DELIVERED" },
    { "step": 4, "action": "postgres_database_update", "records": 1 }
  ]
}`
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(codeSnippets[activeTab]);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section style={{ padding: '5.5rem 0', backgroundColor: '#F8FAFC', position: 'relative', overflow: 'hidden' }}>
      <div className="container">
        
        {/* Section Header */}
        <div style={{ textAlign: 'center', maxWidth: '780px', margin: '0 auto 3.5rem auto' }}>
          <span className="badge-pill" style={{ marginBottom: '1rem' }}>
            <Code2 size={15} style={{ color: '#4F46E5' }} /> Developer-Grade AI Architecture
          </span>
          <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.75rem)', fontWeight: 800, marginBottom: '1.25rem' }}>
            Visual Builder Meets Production Code
          </h2>
          <p style={{ fontSize: '1.1rem', color: '#64748B', lineHeight: 1.6 }}>
            Every visual AI workflow you build compiles directly to clean, enterprise-grade schema, 
            allowing developers to customize logic while non-technical teams manage operations.
          </p>
        </div>

        {/* IDE & Visual Canvas Wrapper */}
        <div style={{ maxWidth: '940px', margin: '0 auto', position: 'relative' }}>
          
          {/* Top Interactive Banner / Figma-Style Builder Header */}
          <div style={{
            backgroundColor: '#0F172A',
            borderTopLeftRadius: '20px',
            borderTopRightRadius: '20px',
            padding: '1rem 1.5rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
          }}>
            {/* Window Controls */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#EF4444' }} />
              <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#F59E0B' }} />
              <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#10B981' }} />
              <span style={{ fontSize: '0.85rem', color: '#94A3B8', fontWeight: 600, marginLeft: '0.75rem' }}>
                ThrineStudio — AgentBuilder.ts
              </span>
            </div>

            {/* Code / Visual Tabs */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <button
                onClick={() => setActiveTab('schema')}
                style={{
                  padding: '0.4rem 0.9rem',
                  borderRadius: '8px',
                  fontSize: '0.82rem',
                  fontWeight: 600,
                  border: 'none',
                  backgroundColor: activeTab === 'schema' ? '#4F46E5' : 'transparent',
                  color: activeTab === 'schema' ? '#FFFFFF' : '#94A3B8',
                  cursor: 'pointer'
                }}
              >
                Schema (TypeScript)
              </button>
              <button
                onClick={() => setActiveTab('python')}
                style={{
                  padding: '0.4rem 0.9rem',
                  borderRadius: '8px',
                  fontSize: '0.82rem',
                  fontWeight: 600,
                  border: 'none',
                  backgroundColor: activeTab === 'python' ? '#4F46E5' : 'transparent',
                  color: activeTab === 'python' ? '#FFFFFF' : '#94A3B8',
                  cursor: 'pointer'
                }}
              >
                Agent Engine (Python)
              </button>
              <button
                onClick={() => setActiveTab('json')}
                style={{
                  padding: '0.4rem 0.9rem',
                  borderRadius: '8px',
                  fontSize: '0.82rem',
                  fontWeight: 600,
                  border: 'none',
                  backgroundColor: activeTab === 'json' ? '#4F46E5' : 'transparent',
                  color: activeTab === 'json' ? '#FFFFFF' : '#94A3B8',
                  cursor: 'pointer'
                }}
              >
                Webhook Payload
              </button>
            </div>

            {/* Copy Button */}
            <button
              onClick={handleCopy}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                backgroundColor: 'rgba(255, 255, 255, 0.1)',
                border: 'none',
                color: '#F8FAFC',
                padding: '0.4rem 0.8rem',
                borderRadius: '8px',
                fontSize: '0.8rem',
                cursor: 'pointer'
              }}
            >
              {copied ? <Check size={14} style={{ color: '#10B981' }} /> : <Copy size={14} />}
              {copied ? 'Copied!' : 'Copy Code'}
            </button>
          </div>

          {/* Code Window Container with Pink Selection Box Matching User Image */}
          <div style={{
            backgroundColor: '#0B0F19',
            borderBottomLeftRadius: '20px',
            borderBottomRightRadius: '20px',
            padding: '1.5rem',
            position: 'relative',
            boxShadow: '0 25px 50px -12px rgba(15, 23, 42, 0.35)',
            border: '1px solid #1E293B',
            overflow: 'hidden'
          }}>
            
            {/* Pink Figma-Style Bounding Selection Overlay Box (Matching User Image) */}
            <div style={{
              position: 'absolute',
              top: '12px',
              left: '10%',
              right: '5%',
              height: '42px',
              border: '2px solid #EC4899',
              borderRadius: '2px',
              pointerEvents: 'none',
              zIndex: 10
            }}>
              {/* Corner Handles */}
              <div style={{ position: 'absolute', top: '-5px', left: '-5px', width: '8px', height: '8px', backgroundColor: '#FFFFFF', border: '1px solid #EC4899' }} />
              <div style={{ position: 'absolute', top: '-5px', right: '-5px', width: '8px', height: '8px', backgroundColor: '#FFFFFF', border: '1px solid #EC4899' }} />
              <div style={{ position: 'absolute', bottom: '-5px', left: '-5px', width: '8px', height: '8px', backgroundColor: '#FFFFFF', border: '1px solid #EC4899' }} />
              <div style={{ position: 'absolute', bottom: '-5px', right: '-5px', width: '8px', height: '8px', backgroundColor: '#FFFFFF', border: '1px solid #EC4899' }} />
              
              {/* Floating Pink Cursor Badge */}
              <div style={{
                position: 'absolute',
                bottom: '-24px',
                right: '-14px',
                display: 'flex',
                alignItems: 'center',
                gap: '0.2rem',
                backgroundColor: '#EC4899',
                color: '#FFFFFF',
                fontSize: '0.7rem',
                fontWeight: 'bold',
                padding: '0.1rem 0.4rem',
                borderRadius: '4px',
                boxShadow: '0 4px 10px rgba(236, 72, 153, 0.4)'
              }}>
                <MousePointer size={11} fill="#FFF" /> Visual Node Selected
              </div>
            </div>

            {/* Code Body with Line Numbers */}
            <div style={{ display: 'flex', fontFamily: "'Fira Code', 'Courier New', monospace", fontSize: '0.9rem', lineHeight: '1.75' }}>
              
              {/* Line Numbers Column */}
              <div style={{
                color: '#475569',
                textAlign: 'right',
                paddingRight: '1.25rem',
                userSelect: 'none',
                borderRight: '1px solid #1E293B',
                marginRight: '1.25rem'
              }}>
                {Array.from({ length: 21 }, (_, i) => (
                  <div key={i + 1}>{i + 1}</div>
                ))}
              </div>

              {/* Code Content with Custom Syntax Highlighting */}
              <pre style={{ margin: 0, color: '#E2E8F0', overflowX: 'auto', whiteSpace: 'pre-wrap' }}>
                <code>
                  {activeTab === 'schema' && (
                    <>
                      <span style={{ color: '#10B981' }}>// Imports</span>{'\n'}
                      <span style={{ color: '#EC4899' }}>import</span> <span style={{ color: '#38BDF8' }}>mongoose</span>, {'{'} <span style={{ color: '#38BDF8' }}>Schema</span> {'}'} <span style={{ color: '#EC4899' }}>from</span> <span style={{ color: '#A855F7' }}>'thrine-ai'</span>{'\n\n'}
                      <span style={{ color: '#10B981' }}>// Collection name</span>{'\n'}
                      <span style={{ color: '#EC4899' }}>export const</span> <span style={{ color: '#38BDF8' }}>collection</span> = <span style={{ color: '#A855F7' }}>'AutonomousAgent'</span>{'\n\n'}
                      <span style={{ color: '#10B981' }}>// Schema Definition</span>{'\n'}
                      <span style={{ color: '#EC4899' }}>const</span> <span style={{ color: '#38BDF8' }}>schema</span> = <span style={{ color: '#EC4899' }}>new</span> <span style={{ color: '#F59E0B' }}>Schema</span>({'{'}{'\n'}
                      {'  '}<span style={{ color: '#38BDF8' }}>name</span>: {'{'}{'\n'}
                      {'    '}<span style={{ color: '#38BDF8' }}>type</span>: <span style={{ color: '#F59E0B' }}>String</span>,{'\n'}
                      {'    '}<span style={{ color: '#38BDF8' }}>required</span>: <span style={{ color: '#F59E0B' }}>true</span>{'\n'}
                      {'  '}{'}'},{'\n'}
                      {'  '}<span style={{ color: '#38BDF8' }}>description</span>: {'{'}{'\n'}
                      {'    '}<span style={{ color: '#38BDF8' }}>type</span>: <span style={{ color: '#F59E0B' }}>String</span>{'\n'}
                      {'  '}{'}'}{'\n'}
                      {'}'}, {'{'}<span style={{ color: '#38BDF8' }}>timestamps</span>: <span style={{ color: '#F59E0B' }}>true</span>{'}'}){'\n\n'}
                      <span style={{ color: '#10B981' }}>// Model Export</span>{'\n'}
                      <span style={{ color: '#EC4899' }}>export default</span> <span style={{ color: '#38BDF8' }}>mongoose</span>.<span style={{ color: '#38BDF8' }}>model</span>(<span style={{ color: '#38BDF8' }}>collection</span>, <span style={{ color: '#38BDF8' }}>schema</span>)
                    </>
                  )}

                  {activeTab === 'python' && (
                    <>
                      <span style={{ color: '#10B981' }}># Thrine Media AI Agent Workflow Execution</span>{'\n'}
                      <span style={{ color: '#EC4899' }}>from</span> <span style={{ color: '#38BDF8' }}>thrine_ai</span> <span style={{ color: '#EC4899' }}>import</span> <span style={{ color: '#F59E0B' }}>Agent</span>, <span style={{ color: '#F59E0B' }}>WorkflowEngine</span>{'\n\n'}
                      <span style={{ color: '#10B981' }}># Initialize Autonomous Lead Classifier</span>{'\n'}
                      <span style={{ color: '#38BDF8' }}>agent</span> = <span style={{ color: '#F59E0B' }}>Agent</span>({'\n'}
                      {'    '}<span style={{ color: '#38BDF8' }}>name</span>=<span style={{ color: '#A855F7' }}>"B2B Lead Qualifier"</span>,{'\n'}
                      {'    '}<span style={{ color: '#38BDF8' }}>model</span>=<span style={{ color: '#A855F7' }}>"claude-3-5-sonnet"</span>{'\n'}
                      ){'\n\n'}
                      <span style={{ color: '#EC4899' }}>@agent.on_event</span>(<span style={{ color: '#A855F7' }}>"crm.lead.received"</span>){'\n'}
                      <span style={{ color: '#EC4899' }}>async def</span> <span style={{ color: '#38BDF8' }}>handle_lead</span>(event):{'\n'}
                      {'    '}<span style={{ color: '#38BDF8' }}>enriched</span> = <span style={{ color: '#EC4899' }}>await</span> agent.<span style={{ color: '#38BDF8' }}>enrich</span>(event.data.email){'\n'}
                      {'    '}<span style={{ color: '#EC4899' }}>if</span> enriched.score &gt; <span style={{ color: '#F59E0B' }}>85</span>:{'\n'}
                      {'        '}<span style={{ color: '#EC4899' }}>await</span> agent.<span style={{ color: '#38BDF8' }}>trigger_action</span>(<span style={{ color: '#A855F7' }}>"book_calendar"</span>){'\n'}
                      {'    '}<span style={{ color: '#EC4899' }}>return</span> {'{'}<span style={{ color: '#A855F7' }}>"status"</span>: <span style={{ color: '#A855F7' }}>"success"</span>{'}'}
                    </>
                  )}

                  {activeTab === 'json' && (
                    <>
                      {codeSnippets.json}
                    </>
                  )}
                </code>
              </pre>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
