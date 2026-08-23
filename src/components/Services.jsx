import React from 'react';
import { Users, Database, MessageSquare, BarChart3, Sparkles, Workflow, ArrowRight } from 'lucide-react';

export default function Services({ onOpenDemoModal }) {
  const serviceCards = [
    {
      id: 'lead-qual',
      title: 'Lead Qualification',
      icon: Users,
      problem: 'Sales reps spend 15+ minutes per submission researching background company data.',
      automation: 'Automatically research, score and route incoming leads via n8n & AI models.',
      outcome: 'Sales reps focus exclusively on qualified, high-intent opportunities.'
    },
    {
      id: 'crm-sales',
      title: 'CRM & Sales Automation',
      icon: Database,
      problem: 'Lead data gets lost or miscategorized across salespeople and disconnected tools.',
      automation: 'Bi-directional sync between forms, email, WhatsApp, and CRMs (HubSpot, Salesforce).',
      outcome: '100% CRM data accuracy without manual record updating.'
    },
    {
      id: 'customer-support',
      title: 'Customer Support',
      icon: MessageSquare,
      problem: 'Support teams handle repetitive FAQ inquiries around the clock.',
      automation: 'AI agent grounded in vector documentation drafts instant answers with 1-click human approval.',
      outcome: '24/7 instant customer resolution with zero staff burn-out.'
    },
    {
      id: 'data-reporting',
      title: 'Data & Reporting',
      icon: BarChart3,
      problem: 'Spending hours every week pulling metrics across platforms into manual reports.',
      automation: 'Automated data pipelines aggregate metrics from APIs into Slack summaries or live dashboards.',
      outcome: 'Instant executive visibility with zero manual reporting overhead.'
    },
    {
      id: 'content-ops',
      title: 'Content Operations',
      icon: Sparkles,
      problem: 'Creating blog posts, social updates, and audit reports takes hours of manual drafting.',
      automation: 'Structured AI pipelines turn raw transcripts or topics into polished content ready for human review.',
      outcome: '10x content output without compromising quality or brand voice.'
    },
    {
      id: 'internal-ops',
      title: 'Internal Business Processes',
      icon: Workflow,
      problem: 'Employee onboarding, contract approvals, and task assignments delayed in email threads.',
      automation: 'Multi-step n8n approval flows triggering automated document generation and Slack assignments.',
      outcome: 'Faster project execution and zero missed internal handoffs.'
    }
  ];

  return (
    <section 
      id="what-we-automate" 
      style={{
        padding: '5.5rem 0',
        backgroundColor: '#0C0C0F',
        borderBottom: '1px solid rgba(255, 255, 255, 0.08)'
      }}
    >
      <div className="container">
        
        <div style={{ textAlign: 'center', maxWidth: '840px', margin: '0 auto 3.5rem auto' }}>
          <span className="badge-pill" style={{ marginBottom: '0.85rem' }}>
            CUSTOM AUTOMATION BLUEPRINTS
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
            What Can We <span className="gradient-text-crimson">Automate?</span>
          </h2>

          <p style={{ fontSize: '1.05rem', color: '#94A3B8', lineHeight: 1.6, maxWidth: '720px', margin: '0 auto' }}>
            We engineer custom, maintainable automation pipelines built to eliminate specific operational bottlenecks.
          </p>
        </div>

        {/* 6 Cards Grid */}
        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1.5rem',
            maxWidth: '1180px',
            margin: '0 auto 3rem auto'
          }}
        >
          {serviceCards.map((card) => {
            const CardIcon = card.icon;
            return (
              <div 
                key={card.id}
                className="glass-card"
                style={{
                  padding: '1.75rem',
                  borderRadius: '18px',
                  backgroundColor: 'rgba(18, 18, 22, 0.85)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between'
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
                    <div 
                      style={{
                        width: '42px',
                        height: '42px',
                        borderRadius: '12px',
                        backgroundColor: 'rgba(141, 7, 7, 0.15)',
                        color: '#F87171',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0
                      }}
                    >
                      <CardIcon size={22} />
                    </div>

                    <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#FFFFFF', margin: 0, lineHeight: 1.25 }}>
                      {card.title}
                    </h3>
                  </div>

                  {/* Problem -> Automation -> Outcome structure */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', fontSize: '0.86rem' }}>
                    <div style={{ backgroundColor: '#09090B', padding: '0.75rem 0.9rem', borderRadius: '10px', borderLeft: '3px solid #EF4444' }}>
                      <strong style={{ color: '#F87171', display: 'block', fontSize: '0.72rem', textTransform: 'uppercase', fontFamily: 'var(--font-mono)' }}>PROBLEM</strong>
                      <span style={{ color: '#CBD5E1' }}>{card.problem}</span>
                    </div>

                    <div style={{ backgroundColor: '#09090B', padding: '0.75rem 0.9rem', borderRadius: '10px', borderLeft: '3px solid #3B82F6' }}>
                      <strong style={{ color: '#60A5FA', display: 'block', fontSize: '0.72rem', textTransform: 'uppercase', fontFamily: 'var(--font-mono)' }}>AUTOMATION</strong>
                      <span style={{ color: '#CBD5E1' }}>{card.automation}</span>
                    </div>

                    <div style={{ backgroundColor: '#09090B', padding: '0.75rem 0.9rem', borderRadius: '10px', borderLeft: '3px solid #10B981' }}>
                      <strong style={{ color: '#34D399', display: 'block', fontSize: '0.72rem', textTransform: 'uppercase', fontFamily: 'var(--font-mono)' }}>OUTCOME</strong>
                      <span style={{ color: '#FFFFFF', fontWeight: 600 }}>{card.outcome}</span>
                    </div>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

        <div style={{ textAlign: 'center' }}>
          <button 
            onClick={onOpenDemoModal}
            className="btn-crimson"
            style={{ padding: '0.9rem 2rem', borderRadius: '12px' }}
          >
            Discuss Your Workflow <ArrowRight size={16} />
          </button>
        </div>

      </div>
    </section>
  );
}
