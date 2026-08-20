import React, { useState } from 'react';
import { Terminal, Copy, Check, Code2, Cpu, FileJson, Sparkles } from 'lucide-react';

export default function CodeInspector() {
  const [activeTab, setActiveTab] = useState('ts');
  const [copied, setCopied] = useState(false);

  const snippets = {
    ts: {
      fileName: 'ThrineCore — AgentSchema.ts',
      shortLabel: 'TS Schema',
      fullLabel: 'Schema (TypeScript)',
      language: 'TypeScript',
      icon: Code2,
      code: `import { createAgentSchema, z } from "@thrine/core";

export const CustomerSupportAgentSchema = createAgentSchema({
  agentId: "agent_support_v4",
  name: "Autonomous Lead Qualifier & Support Agent",
  model: "claude-3-5-sonnet-20241022",
  temperature: 0.2,
  tools: [
    "hubspot_crm_lookup",
    "stripe_invoice_query",
    "calendly_slot_scheduler"
  ],
  systemPrompt: \`
    You are an executive B2B automation agent for Thrine Media.
    Analyze incoming webhooks, extract intent score, and dispatch
    action payload directly to internal n8n pipelines.
  \`
});`
    },
    python: {
      fileName: 'ThrineCore — AgentEngine.py',
      shortLabel: 'Python Engine',
      fullLabel: 'Agent Engine (Python)',
      language: 'Python',
      icon: Cpu,
      code: `from thrine_agent import AgentExecutor, LLMChain
from n8n_client import N8nWorkflowRunner

class AutonomousB2BAgent:
    def __init__(self, api_key: str):
        self.llm = LLMChain(model="gpt-4o", temperature=0.1)
        self.n8n = N8nWorkflowRunner(webhook_url="https://n8n.thrinemedia.com/webhook/v1")

    async def execute_lead_qualification(self, payload: dict) -> dict:
        intent = await self.llm.analyze(payload.get("raw_transcript"))
        if intent.score >= 0.85:
            res = await self.n8n.trigger(workflow_id="wf_lead_p0", data=intent)
            return {"status": "SUCCESS", "deal_id": res.deal_id}
        return {"status": "NURTURE", "score": intent.score}`
    },
    json: {
      fileName: 'ThrineCore — WebhookPayload.json',
      shortLabel: 'JSON Payload',
      fullLabel: 'Webhook Payload (JSON)',
      language: 'JSON',
      icon: FileJson,
      code: `{
  "event": "crm.lead_qualified",
  "timestamp": "2026-08-21T03:10:00Z",
  "data": {
    "lead_id": "lead_99201",
    "company_name": "Acme SaaS Inc",
    "contact_email": "sarah@acmesaass.com",
    "team_size": "50-250 employees",
    "estimated_mrr": 45000,
    "intent_score": 0.96,
    "recommended_workflow": "n8n_enterprise_onboarding_v2"
  },
  "execution_metrics": {
    "rag_retrieval_ms": 0.12,
    "total_latency_ms": 1.18
  }
}`
    }
  };

  const current = snippets[activeTab];

  const handleCopy = () => {
    navigator.clipboard.writeText(current.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section 
      id="code-inspector" 
      style={{
        padding: '5.5rem 0',
        backgroundColor: '#09090B',
        color: '#F8FAFC',
        borderBottom: '1px solid #1E293B',
        position: 'relative'
      }}
    >
      <div className="container" style={{ padding: '0 1rem' }}>
        
        {/* Section Header */}
        <div style={{ textAlign: 'center', maxWidth: '820px', margin: '0 auto 2.5rem auto' }}>
          <span style={{
            fontSize: '0.78rem',
            fontWeight: 800,
            letterSpacing: '0.08em',
            padding: '0.4rem 1.1rem',
            borderRadius: '999px',
            backgroundColor: 'rgba(141, 7, 7, 0.15)',
            color: '#F87171',
            border: '1px solid rgba(141, 7, 7, 0.35)',
            textTransform: 'uppercase',
            display: 'inline-block',
            marginBottom: '0.85rem'
          }}>
            DEVELOPER ARCHITECTURE INSPECTOR
          </span>

          <h2 style={{
            fontSize: 'clamp(1.6rem, 2.8vw, 2.25rem)',
            fontWeight: 800,
            lineHeight: 1.25,
            color: '#FFFFFF',
            letterSpacing: '-0.02em',
            marginBottom: '0.75rem'
          }}>
            Production-Ready <span style={{ fontFamily: '"Playfair Display", "Caveat", serif', fontStyle: 'italic', fontWeight: 600, color: '#F87171' }}>AI Agent</span> & Webhook Schemas
          </h2>

          <p style={{ fontSize: '0.98rem', color: '#94A3B8', lineHeight: 1.6, maxWidth: '720px', margin: '0 auto' }}>
            Inspect our clean TypeScript schemas, Python agent orchestration code, and raw JSON webhook payload structures.
          </p>
        </div>

        {/* IDE WINDOW CONTAINER */}
        <div style={{
          maxWidth: '920px',
          margin: '0 auto',
          backgroundColor: '#121215',
          borderRadius: '20px',
          border: '1px solid #27272A',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.6)',
          overflow: 'hidden'
        }}>
          {/* Top IDE Titlebar Header */}
          <div style={{
            backgroundColor: '#18181B',
            padding: '0.85rem 1.25rem',
            borderBottom: '1px solid #27272A',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '0.85rem'
          }}>
            {/* Left Mac Window Control Dots + File Name */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div style={{ display: 'flex', gap: '0.4rem' }}>
                <span style={{ width: '11px', height: '11px', borderRadius: '50%', backgroundColor: '#FF5F56', display: 'inline-block' }} />
                <span style={{ width: '11px', height: '11px', borderRadius: '50%', backgroundColor: '#FFBD2E', display: 'inline-block' }} />
                <span style={{ width: '11px', height: '11px', borderRadius: '50%', backgroundColor: '#27C93F', display: 'inline-block' }} />
              </div>
              <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#A1A1AA', fontFamily: 'monospace' }}>
                {current.fileName}
              </span>
            </div>

            {/* Middle Switcher Tabs (Responsive Scroll / Flex with hidden scrollbar) */}
            <div 
              className="no-scrollbar"
              style={{
                display: 'flex',
                gap: '0.35rem',
                backgroundColor: '#09090B',
                padding: '0.25rem',
                borderRadius: '8px',
                border: '1px solid #27272A',
                maxWidth: '100%',
                overflowX: 'auto',
                scrollbarWidth: 'none',
                msOverflowStyle: 'none'
              }}
            >
              {Object.keys(snippets).map((tabKey) => {
                const isSelected = activeTab === tabKey;
                const tabData = snippets[tabKey];
                const IconComponent = tabData.icon;

                return (
                  <button
                    key={tabKey}
                    onClick={() => setActiveTab(tabKey)}
                    style={{
                      padding: '0.35rem 0.75rem',
                      borderRadius: '6px',
                      border: 'none',
                      backgroundColor: isSelected ? '#8D0707' : 'transparent',
                      color: isSelected ? '#FFFFFF' : '#A1A1AA',
                      boxShadow: isSelected ? '0 0 15px rgba(141, 7, 7, 0.4)' : 'none',
                      fontSize: '0.76rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                      whiteSpace: 'nowrap',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    <IconComponent size={13} />
                    <span>{tabData.fullLabel}</span>
                  </button>
                );
              })}
            </div>

            {/* Right Action Copy Button */}
            <button
              onClick={handleCopy}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                backgroundColor: copied ? '#10B981' : '#27272A',
                color: '#FFFFFF',
                border: 'none',
                padding: '0.4rem 0.85rem',
                borderRadius: '8px',
                fontSize: '0.76rem',
                fontWeight: 700,
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
            >
              {copied ? <Check size={13} /> : <Copy size={13} />}
              {copied ? 'Copied! ✓' : 'Copy Code'}
            </button>
          </div>

          {/* Syntax Code Editor Window */}
          <div style={{ position: 'relative', padding: '1.25rem 1.5rem', backgroundColor: '#09090B' }}>
            
            {/* Clean Non-Overlapping Verification Status Bar */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '1rem',
              paddingBottom: '0.75rem',
              borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
              flexWrap: 'wrap',
              gap: '0.5rem'
            }}>
              <div style={{
                backgroundColor: 'rgba(141, 7, 7, 0.2)',
                border: '1px solid rgba(141, 7, 7, 0.5)',
                borderRadius: '999px',
                padding: '0.25rem 0.75rem',
                fontSize: '0.72rem',
                fontWeight: 800,
                color: '#F87171',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem'
              }}>
                <Sparkles size={12} /> Execution Hook Active • Verified Code
              </div>

              <span style={{ fontSize: '0.72rem', color: '#71717A', fontFamily: 'monospace' }}>
                {current.language} • 100% Production Ready
              </span>
            </div>

            {/* Code Block with Line Numbers & Clean Horizontal Scroll */}
            <div 
              className="no-scrollbar" 
              style={{ 
                overflowX: 'auto', 
                WebkitOverflowScrolling: 'touch',
                scrollbarWidth: 'none',
                msOverflowStyle: 'none'
              }}
            >
              <pre style={{ 
                margin: 0, 
                fontFamily: 'Consolas, Monaco, "Fira Code", monospace', 
                fontSize: '0.85rem', 
                lineHeight: 1.6, 
                color: '#F8FAFC',
                whiteSpace: 'pre'
              }}>
                <code>{current.code}</code>
              </pre>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
