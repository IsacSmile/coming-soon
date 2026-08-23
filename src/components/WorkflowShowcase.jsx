import React, { useState } from 'react';
import { Workflow, Sparkles, Send, Database, Cpu, FileText, CheckCircle2, ArrowRight, UserCheck, MessageSquare, Globe, ShieldCheck } from 'lucide-react';

export default function WorkflowShowcase({ onOpenDemoModal }) {
  const [activeWorkflowKey, setActiveWorkflowKey] = useState('leadCapture');
  const [activeStepIndex, setActiveStepIndex] = useState(0);

  const workflows = {
    leadCapture: {
      id: 'leadCapture',
      title: '1. Lead Capture & Instant Qualification',
      subtitle: 'Captures website leads, enriches domain details via API, scores buyer intent using AI, updates CRM, and sends instant rep alerts.',
      steps: [
        { name: 'Website Form', sub: 'Inbound Webhook', icon: Send, io: 'Payload: { name: "Sarah", email: "sarah@acme.com", company: "Acme Corp" }' },
        { name: 'AI Lead Enrichment', sub: 'Clearbit / API', icon: Globe, io: 'Enriched: { domain: "acme.com", size: "150 employees", tech: ["HubSpot"] }' },
        { name: 'Lead Scoring', sub: 'Claude 3.5 Sonnet', icon: Sparkles, io: 'Output: { score: 96, tier: "P0 High Intent", budget: "$15k+" }' },
        { name: 'CRM Update', sub: 'HubSpot / Salesforce', icon: Database, io: 'Action: Contact Created + Deal Stage set to "Needs Demo"' },
        { name: 'Personalized Email', sub: 'Resend API', icon: MessageSquare, io: 'Sent: "Hi Sarah, saw Acme Corp is using HubSpot..."' },
        { name: 'Sales Notification', sub: 'Slack #leads', icon: Workflow, io: 'Alert: "🔥 P0 Lead Claimed: Sarah from Acme Corp (+1-555-0192)"' }
      ]
    },
    customerSupport: {
      id: 'customerSupport',
      title: '2. Customer Support & Knowledge Retrieval',
      subtitle: 'Reads customer support emails, identifies intent, searches vector company docs, drafts contextual answers, and requests approval.',
      steps: [
        { name: 'Customer Email', sub: 'IMAP / Webhook', icon: MessageSquare, io: 'Input: "How do I setup bi-directional webhooks with n8n?"' },
        { name: 'AI Intent Detection', sub: 'GPT-4o Classifier', icon: Cpu, io: 'Intent: "TECHNICAL_SETUP_QUESTION", Confidence: 99.1%' },
        { name: 'Knowledge Retrieval', sub: 'Postgres Vector DB', icon: Database, io: 'Context: Found 3 relevant docs in /kb/n8n-webhook-guide.pdf' },
        { name: 'Response Draft', sub: 'AI Text Engine', icon: Sparkles, io: 'Draft: "To configure webhooks in n8n, navigate to node parameters..."' },
        { name: 'Ticket Update', sub: 'Zendesk / Freshdesk', icon: FileText, io: 'Ticket #8812 status updated to "Pending Review"' },
        { name: 'Human Approval', sub: '1-Click Slack / Dashboard', icon: UserCheck, io: 'Status: Approved by Support Lead -> Dispatched to customer' }
      ]
    },
    contentWorkflow: {
      id: 'contentWorkflow',
      title: '3. AI Content & Publishing Pipeline',
      subtitle: 'Transforms raw video transcripts or topics into research notes, structured blog posts, social captions, and schedules publishing.',
      steps: [
        { name: 'Topic / Transcript', sub: 'Input Prompt', icon: FileText, io: 'Input: "5 n8n Automation Blueprints for B2B Sales Teams"' },
        { name: 'AI Research', sub: 'Perplexity / Web RAG', icon: Cpu, io: 'Research: Extracted 8 key statistics & framework guidelines' },
        { name: 'Content Generation', sub: 'Claude 3.5 Sonnet', icon: Sparkles, io: 'Output: 1,500-word structured blog post + key takeaways' },
        { name: 'Human Review', sub: 'Notion Workspace', icon: UserCheck, io: 'Editor review: Polished tone & verified technical accuracy' },
        { name: 'Social Posts', sub: 'GPT-4o Multi-Format', icon: MessageSquare, io: 'Generated: 3 LinkedIn carousel posts + Twitter thread' },
        { name: 'Publishing', sub: 'WordPress / Buffer API', icon: Send, io: 'Status: Scheduled for Tuesday 9:00 AM EST' }
      ]
    }
  };

  const currentWf = workflows[activeWorkflowKey];

  return (
    <section 
      id="workflows" 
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
            WORKFLOW ARCHITECTURE PREVIEW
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
            See Automation <span className="gradient-text-crimson">in Action</span>
          </h2>

          <p style={{ fontSize: '1.05rem', color: '#94A3B8', lineHeight: 1.6, maxWidth: '720px', margin: '0 auto' }}>
            Inspect our realistic multi-step workflow blueprints. Select a pipeline to see how inputs transition into automated outcomes.
          </p>
        </div>

        {/* Workflow Switcher Tabs */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '2.5rem' }}>
          {Object.values(workflows).map((wf) => {
            const isActive = activeWorkflowKey === wf.id;
            return (
              <button
                key={wf.id}
                onClick={() => {
                  setActiveWorkflowKey(wf.id);
                  setActiveStepIndex(0);
                }}
                style={{
                  padding: '0.75rem 1.4rem',
                  borderRadius: '12px',
                  border: isActive ? '2px solid #8D0707' : '1px solid rgba(255, 255, 255, 0.1)',
                  backgroundColor: isActive ? 'rgba(141, 7, 7, 0.15)' : '#121216',
                  color: isActive ? '#FFFFFF' : '#A1A1AA',
                  fontSize: '0.9rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  boxShadow: isActive ? '0 4px 20px rgba(141, 7, 7, 0.3)' : 'none'
                }}
              >
                {wf.title}
              </button>
            );
          })}
        </div>

        {/* Display Canvas Container */}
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
          <div style={{ marginBottom: '2rem', borderBottom: '1px solid rgba(255, 255, 255, 0.08)', paddingBottom: '1.25rem' }}>
            <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: '#FFFFFF', marginBottom: '0.35rem' }}>
              {currentWf.title}
            </h3>
            <p style={{ fontSize: '0.9rem', color: '#94A3B8', margin: 0 }}>
              {currentWf.subtitle}
            </p>
          </div>

          {/* Interactive Steps Grid */}
          <div 
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
              gap: '1rem',
              marginBottom: '2.25rem'
            }}
          >
            {currentWf.steps.map((step, idx) => {
              const isSelected = activeStepIndex === idx;
              const StepIcon = step.icon;

              return (
                <div
                  key={idx}
                  onClick={() => setActiveStepIndex(idx)}
                  style={{
                    backgroundColor: isSelected ? 'rgba(141, 7, 7, 0.15)' : '#09090B',
                    border: isSelected ? '2px solid #8D0707' : '1px solid rgba(255, 255, 255, 0.08)',
                    borderRadius: '14px',
                    padding: '1.15rem 0.85rem',
                    cursor: 'pointer',
                    transition: 'all 0.25s ease',
                    transform: isSelected ? 'translateY(-2px)' : 'translateY(0)'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.65rem' }}>
                    <span style={{ fontSize: '0.68rem', fontWeight: 800, color: isSelected ? '#F87171' : '#64748B', fontFamily: 'var(--font-mono)' }}>
                      STEP 0{idx + 1}
                    </span>
                    <div style={{ width: '28px', height: '28px', borderRadius: '8px', backgroundColor: isSelected ? '#8D0707' : '#18181F', color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <StepIcon size={14} />
                    </div>
                  </div>

                  <div style={{ fontSize: '0.88rem', fontWeight: 800, color: '#FFFFFF', marginBottom: '0.2rem' }}>
                    {step.name}
                  </div>
                  <div style={{ fontSize: '0.73rem', color: '#94A3B8' }}>
                    {step.sub}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Node IO Inspector Panel */}
          <div style={{ backgroundColor: '#09090B', borderRadius: '14px', border: '1px solid rgba(255, 255, 255, 0.08)', padding: '1.25rem 1.5rem' }}>
            <div style={{ fontSize: '0.75rem', fontWeight: 800, color: '#F87171', textTransform: 'uppercase', fontFamily: 'var(--font-mono)', marginBottom: '0.4rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <ShieldCheck size={14} /> Active Node Payload Inspector — Step 0{activeStepIndex + 1}: {currentWf.steps[activeStepIndex].name}
            </div>

            <code style={{ fontSize: '0.84rem', color: '#F8FAFC', fontFamily: 'var(--font-mono)', display: 'block', wordBreak: 'break-all' }}>
              {currentWf.steps[activeStepIndex].io}
            </code>
          </div>

          {/* CTA */}
          <div style={{ textAlign: 'center', marginTop: '2rem' }}>
            <button onClick={onOpenDemoModal} className="btn-crimson" style={{ padding: '0.85rem 1.75rem', borderRadius: '12px' }}>
              Build This Workflow For Your Team <ArrowRight size={16} />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
