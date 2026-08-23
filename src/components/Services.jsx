import React from 'react';
import { Zap, Users, Database, Mail, MessageSquare, Sparkles, FileSearch, BarChart3, Workflow, ArrowRight } from 'lucide-react';

export default function Services({ onOpenDemoModal }) {
  const serviceCards = [
    {
      id: 'lead-qual',
      title: 'Lead Generation & Qualification',
      icon: Users,
      problem: 'Sales reps spend 15+ minutes per lead manually checking company background & fit.',
      automation: 'Automated n8n workflow captures form entries, enriches company data via APIs, scores intent using AI, and routes qualified leads.',
      outcome: 'Speed-to-lead drops under 60 seconds; reps talk only to sales-ready prospects.'
    },
    {
      id: 'crm-sync',
      title: 'CRM Automation',
      icon: Database,
      problem: 'Lead data gets lost or miscategorized across salespeople and disconnected tools.',
      automation: 'Bi-directional sync between forms, WhatsApp, email, and CRMs (HubSpot, Salesforce, AccuLynx, Jobber).',
      outcome: '100% data consistency without manual record updating.'
    },
    {
      id: 'email-auto',
      title: 'Email Automation',
      icon: Mail,
      problem: 'Prospects wait hours for emails or get generic cold templates.',
      automation: 'AI reads lead specifics and drafts contextually tailored follow-ups dispatched automatically or via 1-click human approval.',
      outcome: 'Dramatically higher reply rates and instant customer response.'
    },
    {
      id: 'cust-support',
      title: 'Customer Support AI',
      icon: MessageSquare,
      problem: 'Support teams handle repetitive FAQ inquiries around the clock.',
      automation: 'AI agent grounded in your company knowledge base responds instantly on web, email, or WhatsApp, escalating complex cases.',
      outcome: '24/7 instant response with zero staff burn-out.'
    },
    {
      id: 'ai-content',
      title: 'AI Content Workflows',
      icon: Sparkles,
      problem: 'Creating blog posts, social updates, and audit reports takes hours of manual drafting.',
      automation: 'Structured AI pipelines turn raw transcripts or topics into polished, brand-aligned content ready for human review.',
      outcome: '10x content output without compromising quality or voice.'
    },
    {
      id: 'data-extract',
      title: 'Data Extraction & Scraping',
      icon: FileSearch,
      problem: 'Manually copying pricing lists, PDF invoices, or competitor data into sheets.',
      automation: 'Autonomous scraper and OCR parser extract structured JSON directly into your database.',
      outcome: 'Zero manual data entry errors and real-time market data.'
    },
    {
      id: 'reporting',
      title: 'Reporting & Dashboards',
      icon: BarChart3,
      problem: 'Spending hours every Monday compiling metrics across marketing, sales, and operations.',
      automation: 'Automated data pipelines aggregate metrics from APIs into Slack summaries or live dashboards.',
      outcome: 'Instant executive visibility with zero manual reporting overhead.'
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
        
        {/* Section Header */}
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
            We don't build generic chatbots. We engineer custom, maintainable automation pipelines 
            that solve specific operational bottlenecks.
          </p>
        </div>

        {/* 8 Cards Grid */}
        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1.5rem',
            maxWidth: '1200px',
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
                      <strong style={{ color: '#F87171', display: 'block', fontSize: '0.72rem', textTransform: 'uppercase', fontFamily: 'var(--font-mono)' }}>Problem</strong>
                      <span style={{ color: '#CBD5E1' }}>{card.problem}</span>
                    </div>

                    <div style={{ backgroundColor: '#09090B', padding: '0.75rem 0.9rem', borderRadius: '10px', borderLeft: '3px solid #3B82F6' }}>
                      <strong style={{ color: '#60A5FA', display: 'block', fontSize: '0.72rem', textTransform: 'uppercase', fontFamily: 'var(--font-mono)' }}>Automation</strong>
                      <span style={{ color: '#CBD5E1' }}>{card.automation}</span>
                    </div>

                    <div style={{ backgroundColor: '#09090B', padding: '0.75rem 0.9rem', borderRadius: '10px', borderLeft: '3px solid #10B981' }}>
                      <strong style={{ color: '#34D399', display: 'block', fontSize: '0.72rem', textTransform: 'uppercase', fontFamily: 'var(--font-mono)' }}>Outcome</strong>
                      <span style={{ color: '#FFFFFF', fontWeight: 600 }}>{card.outcome}</span>
                    </div>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div style={{ textAlign: 'center' }}>
          <button 
            onClick={onOpenDemoModal}
            className="btn-crimson"
            style={{ padding: '0.9rem 2rem', borderRadius: '12px' }}
          >
            Discuss Your Specific Workflow <ArrowRight size={16} />
          </button>
        </div>

      </div>
    </section>
  );
}
