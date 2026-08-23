import React, { useState } from 'react';
import { Send, Globe, Sparkles, Database, Mail, Bell, MessageSquare, Cpu, FileText, UserCheck, BarChart3, ShieldCheck, ArrowRight } from 'lucide-react';

export default function WorkflowShowcase({ onOpenDemoModal }) {
  const [activeWorkflowKey, setActiveWorkflowKey] = useState('leadQual');
  const [activeStepIndex, setActiveStepIndex] = useState(0);

  const workflows = {
    leadQual: {
      id: 'leadQual',
      title: '1. Lead Qualification Pipeline',
      subtitle: 'Captures web forms, researches domain data, enriches company size, calculates intent score, syncs CRM, and alerts sales reps.',
      steps: [
        { name: 'Website Form', sub: 'Inbound Webhook', icon: Send, io: 'Input: { name: "Sarah", email: "sarah@acme.com", company: "Acme Corp" }' },
        { name: 'AI Research', sub: 'Claude 3.5 Sonnet', icon: Cpu, io: 'Research: Extracted domain info, tech stack, and LinkedIn profile' },
        { name: 'Company Enrichment', sub: 'Clearbit / API', icon: Globe, io: 'Enriched: { size: "150 employees", estimated_mrr: "$250k" }' },
        { name: 'Lead Score', sub: 'Intent Algorithm', icon: Sparkles, io: 'Score: 98/100 (Tier P0 High Priority Buyer)' },
        { name: 'CRM', sub: 'HubSpot / Salesforce', icon: Database, io: 'Action: Contact Created + Deal Stage set to "Demo Scheduled"' },
        { name: 'Personalized Email', sub: 'Resend API', icon: Mail, io: 'Sent: "Hi Sarah, saw Acme Corp is expanding operations..."' },
        { name: 'Sales Notification', sub: 'Slack #leads / WhatsApp', icon: Bell, io: 'Alert: "🔥 P0 High Intent Lead: Sarah from Acme Corp"' }
      ]
    },
    custSupport: {
      id: 'custSupport',
      title: '2. Customer Support Pipeline',
      subtitle: 'Analyzes support tickets, detects intent, searches vector company documentation, drafts responses, and requests human approval.',
      steps: [
        { name: 'Customer Message', sub: 'IMAP / Webhook', icon: MessageSquare, io: 'Input: "How do I configure custom webhook alerts in n8n?"' },
        { name: 'AI Intent Detection', sub: 'GPT-4o Classifier', icon: Cpu, io: 'Intent: "WEBHOOK_SETUP_QUESTION", Confidence: 99.4%' },
        { name: 'Knowledge Retrieval', sub: 'Postgres Vector DB', icon: Database, io: 'Context: Pulled 3 relevant paragraphs from /kb/n8n-webhook-guide.pdf' },
        { name: 'Response Draft', sub: 'AI Engine', icon: Sparkles, io: 'Draft: "To configure webhooks in n8n, navigate to node settings..."' },
        { name: 'Human Approval', sub: '1-Click Slack / Dashboard', icon: UserCheck, io: 'Status: Approved by Support Lead' },
        { name: 'Customer Response', sub: 'Email / Chat API', icon: Mail, io: 'Sent: Contextually grounded answer dispatched to customer' },
        { name: 'Ticket Update', sub: 'Zendesk / Freshdesk', icon: FileText, io: 'Status: Ticket #9102 marked "Resolved"' }
      ]
    },
    reporting: {
      id: 'reporting',
      title: '3. Automated Reporting Pipeline',
      subtitle: 'Fetches raw data from disparate APIs, processes metrics via n8n, analyzes trends with AI, and publishes executive summaries.',
      steps: [
        { name: 'Data Sources', sub: 'Multiple APIs', icon: Database, io: 'Fetched: Google Ads, Stripe, HubSpot, & PostHog metrics' },
        { name: 'n8n', sub: 'Orchestration Engine', icon: Cpu, io: 'Processing: Cleaning CSV data & calculating weekly margins' },
        { name: 'Data Processing', sub: 'Node Parser', icon: FileText, io: 'Structured: { weekly_mrr: "$42.5k", CAC: "$180", LTV: "$4.2k" }' },
        { name: 'AI Analysis', sub: 'Claude 3.5 Sonnet', icon: Sparkles, io: 'Insight: "CAC decreased 14% WoW due to conversion optimization"' },
        { name: 'Report Generation', sub: 'PDF / HTML Engine', icon: BarChart3, io: 'Generated: Executive Weekly Summary Report PDF' },
        { name: 'Email / Dashboard', sub: 'Slack / Resend', icon: Send, io: 'Dispatched: Emailed to leadership & posted in #executive-updates' }
      ]
    },
    contentOps: {
      id: 'contentOps',
      title: '4. Content Operations Pipeline',
      subtitle: 'Transforms raw ideas or transcripts into research notes, blog articles, social media carousels, and schedules publishing.',
      steps: [
        { name: 'Topic', sub: 'Input Prompt', icon: FileText, io: 'Topic: "5 n8n Automation Blueprints for B2B Sales Teams"' },
        { name: 'AI Research', sub: 'Perplexity API', icon: Cpu, io: 'Research: Extracted 8 key statistics & framework guidelines' },
        { name: 'Content Generation', sub: 'Claude 3.5 Sonnet', icon: Sparkles, io: 'Output: 1,500-word structured blog post + key takeaways' },
        { name: 'Human Review', sub: 'Notion Workspace', icon: UserCheck, io: 'Review: Editor approved tone & verified technical accuracy' },
        { name: 'Social Content', sub: 'GPT-4o Multi-Format', icon: MessageSquare, io: 'Generated: 3 LinkedIn carousel posts + Twitter thread' },
        { name: 'Publishing', sub: 'Buffer / WordPress API', icon: Send, io: 'Status: Scheduled for Tuesday at 9:00 AM EST' }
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
        
        <div style={{ textAlign: 'center', maxWidth: '840px', margin: '0 auto 3.5rem auto' }}>
          <span className="badge-pill" style={{ marginBottom: '0.85rem' }}>
            WORKFLOW ARCHITECTURE DEMONSTRATIONS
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
            Select a workflow to inspect how inputs transition through custom n8n nodes and AI models into automated outcomes.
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
                  padding: '0.75rem 1.3rem',
                  borderRadius: '12px',
                  border: isActive ? '2px solid #8D0707' : '1px solid rgba(255, 255, 255, 0.1)',
                  backgroundColor: isActive ? 'rgba(141, 7, 7, 0.15)' : '#121216',
                  color: isActive ? '#FFFFFF' : '#A1A1AA',
                  fontSize: '0.88rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  boxShadow: isActive ? '0 4px 20px rgba(141, 7, 7, 0.3)' : 'none'
                }}
              >
                {wf.title.split('.')[1]}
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
            maxWidth: '1140px',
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
              gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
              gap: '0.85rem',
              marginBottom: '2rem'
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
                    padding: '1.1rem 0.75rem',
                    cursor: 'pointer',
                    transition: 'all 0.25s ease',
                    transform: isSelected ? 'translateY(-2px)' : 'translateY(0)'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.65rem' }}>
                    <span style={{ fontSize: '0.65rem', fontWeight: 800, color: isSelected ? '#F87171' : '#64748B', fontFamily: 'var(--font-mono)' }}>
                      STEP 0{idx + 1}
                    </span>
                    <div style={{ width: '26px', height: '26px', borderRadius: '8px', backgroundColor: isSelected ? '#8D0707' : '#18181F', color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <StepIcon size={13} />
                    </div>
                  </div>

                  <div style={{ fontSize: '0.82rem', fontWeight: 800, color: '#FFFFFF', marginBottom: '0.2rem' }}>
                    {step.name}
                  </div>
                  <div style={{ fontSize: '0.7rem', color: '#94A3B8' }}>
                    {step.sub}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Node Payload Inspector */}
          <div style={{ backgroundColor: '#09090B', borderRadius: '14px', border: '1px solid rgba(255, 255, 255, 0.08)', padding: '1.25rem 1.5rem' }}>
            <div style={{ fontSize: '0.75rem', fontWeight: 800, color: '#F87171', textTransform: 'uppercase', fontFamily: 'var(--font-mono)', marginBottom: '0.4rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <ShieldCheck size={14} /> Node Execution Inspector — Step 0{activeStepIndex + 1}: {currentWf.steps[activeStepIndex].name}
            </div>

            <code style={{ fontSize: '0.84rem', color: '#F8FAFC', fontFamily: 'var(--font-mono)', display: 'block', wordBreak: 'break-all' }}>
              {currentWf.steps[activeStepIndex].io}
            </code>
          </div>

          <div style={{ textAlign: 'center', marginTop: '2rem' }}>
            <button onClick={onOpenDemoModal} className="btn-crimson" style={{ padding: '0.85rem 1.75rem', borderRadius: '12px' }}>
              Build This Automation For Your Team <ArrowRight size={16} />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
