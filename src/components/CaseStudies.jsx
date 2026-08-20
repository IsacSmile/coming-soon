import React, { useState } from 'react';
import { Building2, ArrowRight, CheckCircle2, TrendingUp, X, Sparkles, Zap, ShieldCheck } from 'lucide-react';

export default function CaseStudies({ onOpenDemoModal }) {
  const [selectedCase, setSelectedCase] = useState(null);

  const cases = [
    {
      id: 'fintech-lead-gen',
      company: 'Apex Capital Partners',
      industry: 'B2B Fintech & Lending',
      metric: '78% Manual Work Cut',
      secondaryMetric: '$120,000 Operations Saved',
      challenge: 'Commercial loan team was losing high-intent leads due to a 6-hour delay in manual document verification & credit score pre-qualification.',
      solution: 'Engineered a custom Claude 3.5 AI Agent pipeline that automatically parses bank statements, verifies business Tax IDs, scores eligibility, and updates Salesforce within 45 seconds.',
      results: [
        'Reduced operational manual workload by 78%',
        'Increased lead-to-opportunity conversion by 35%',
        'Accelerated loan approval turnaround from 4 days to 3 hours'
      ],
      blueprint: [
        '1. Customer submits loan application via Next.js web portal',
        '2. n8n webhook triggers PDF document parser & OCR engine',
        '3. Claude 3.5 Sonnet extracts bank cashflows & calculates credit risk',
        '4. Deal automatically created in Salesforce with instant Slack P0 alert'
      ],
      stack: ['n8n Engine', 'Claude 3.5', 'Salesforce API', 'PostgreSQL']
    },
    {
      id: 'ecommerce-support',
      company: 'Velox Logistics & E-com',
      industry: 'Global E-Commerce & Freight',
      metric: 'Saved 42+ Hours Weekly',
      secondaryMetric: '80% Faster Support',
      challenge: 'Support team of 14 reps was drowned in 1,200 daily ticket inquiries regarding shipment tracking, customs invoices, and return requests.',
      solution: 'Deployed an omnichannel autonomous AI Support Agent integrated into Shopify & Zendesk that resolves tier-1 tickets natively in 12 languages.',
      results: [
        'Saved 42+ hours weekly per support manager',
        'Reduced first-response time by 80% (from 45m to sub-30s)',
        'Handled Black Friday peak season without adding seasonal staff'
      ],
      blueprint: [
        '1. Inbound customer ticket ingested via Zendesk webhook',
        '2. Vector database retrieves Shopify order history & tracking status',
        '3. GPT-4o generates personalized response and issues tracking links',
        '4. Tier-2 complex issues escalated automatically with summary notes'
      ],
      stack: ['n8n Engine', 'OpenAI GPT-4o', 'Shopify API', 'Zendesk']
    },
    {
      id: 'saas-onboarding',
      company: 'SaaSify Enterprise',
      industry: 'B2B SaaS (Series B)',
      metric: '80% Ticket Volume Drop',
      secondaryMetric: 'Saved $180k/yr Overhead',
      challenge: 'Customer Success Managers spent 25+ hours weekly manually onboarding enterprise clients, setting up workspace templates, and mapping custom database fields.',
      solution: 'Built an automated AI Workflow System that ingests customer onboarding forms, builds workspace environments, and guides team members through interactive setup.',
      results: [
        'Reduced client onboarding time from 2 weeks to 40 minutes',
        'Decreased support ticket volume by 80% during first 30 days',
        'Saved $180,000+ in operational staffing expenses in Year 1'
      ],
      blueprint: [
        '1. Enterprise signup triggers automated n8n provisioning workflow',
        '2. System provisions dedicated workspace & imports seed database',
        '3. AI onboarding assistant delivers interactive team walkthrough',
        '4. Real-time telemetry sends CS team alerts on user adoption'
      ],
      stack: ['n8n Pipeline', 'Custom AI Agent', 'HubSpot API', 'Postgres']
    }
  ];

  return (
    <section id="case-studies" style={{ padding: '6rem 0', backgroundColor: '#09090B', color: '#F8FAFC', borderBottom: '1px solid #1E293B' }}>
      <div className="container">
        
        {/* Header */}
        <div style={{ textAlign: 'center', maxWidth: '820px', margin: '0 auto 4rem auto' }}>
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
            DEEP-DIVE CASE STUDIES
          </span>

          <h2 style={{
            fontSize: 'clamp(1.6rem, 2.8vw, 2.25rem)',
            fontWeight: 800,
            lineHeight: 1.25,
            color: '#FFFFFF',
            letterSpacing: '-0.02em',
            marginBottom: '1rem'
          }}>
            Proven B2B Metrics & <span style={{ fontFamily: '"Playfair Display", "Caveat", serif', fontStyle: 'italic', fontWeight: 600, color: '#F87171' }}>Architecture Blueprints</span>
          </h2>

          <p style={{ fontSize: '1.1rem', color: '#94A3B8', lineHeight: 1.6, maxWidth: '720px', margin: '0 auto' }}>
            Explore how B2B leaders leverage Thrine Media's custom AI tools and n8n pipelines to remove operational bottlenecks.
          </p>
        </div>

        {/* 3 Grid Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '2rem'
        }}>
          {cases.map((c) => (
            <div 
              key={c.id}
              style={{
                backgroundColor: '#121215',
                borderRadius: '20px',
                padding: '2.25rem',
                border: '1px solid #27272A',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                boxShadow: '0 15px 35px rgba(0,0,0,0.4)',
                transition: 'transform 0.25s ease'
              }}
            >
              <div>
                {/* Industry & Company */}
                <div style={{ marginBottom: '1.25rem' }}>
                  <span style={{ fontSize: '0.78rem', fontWeight: 800, color: '#F87171', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    {c.industry}
                  </span>
                  <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: '#FFFFFF', marginTop: '0.25rem' }}>
                    {c.company}
                  </h3>
                </div>

                {/* Highlight Metric Card */}
                <div style={{
                  backgroundColor: 'rgba(16, 185, 129, 0.1)',
                  borderRadius: '14px',
                  padding: '1rem 1.25rem',
                  border: '1px solid rgba(16, 185, 129, 0.3)',
                  marginBottom: '1.5rem'
                }}>
                  <div style={{ fontSize: '1.35rem', fontWeight: 800, color: '#10B981', lineHeight: 1.2 }}>
                    ⚡ {c.metric}
                  </div>
                  <div style={{ fontSize: '0.85rem', color: '#6EE7B7', fontWeight: 600, marginTop: '0.2rem' }}>
                    {c.secondaryMetric}
                  </div>
                </div>

                {/* Challenge Summary */}
                <div style={{ marginBottom: '1.25rem' }}>
                  <h4 style={{ fontSize: '0.82rem', fontWeight: 800, color: '#71717A', textTransform: 'uppercase', marginBottom: '0.3rem' }}>
                    The Challenge:
                  </h4>
                  <p style={{ fontSize: '0.92rem', color: '#CBD5E1', lineHeight: 1.5 }}>
                    {c.challenge}
                  </p>
                </div>
              </div>

              {/* Action Footer */}
              <div style={{
                paddingTop: '1.25rem',
                borderTop: '1px solid #27272A',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
              }}>
                <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                  {c.stack.slice(0, 2).map((tech, idx) => (
                    <span key={idx} style={{ fontSize: '0.72rem', backgroundColor: '#18181B', padding: '0.25rem 0.55rem', borderRadius: '6px', border: '1px solid #27272A', color: '#A1A1AA' }}>
                      {tech}
                    </span>
                  ))}
                </div>

                <button 
                  onClick={() => setSelectedCase(c)}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#F87171',
                    fontWeight: 800,
                    fontSize: '0.9rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.3rem',
                    cursor: 'pointer'
                  }}
                >
                  View Case Study <ArrowRight size={15} />
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Case Detail Modal Drawer */}
      {selectedCase && (
        <div className="modal-overlay" onClick={() => setSelectedCase(null)} style={{ backgroundColor: 'rgba(0,0,0,0.85)', zIndex: 9999 }}>
          <div 
            onClick={(e) => e.stopPropagation()}
            style={{
              backgroundColor: '#121215',
              borderRadius: '24px',
              border: '1px solid #27272A',
              maxWidth: '720px',
              width: '100%',
              padding: '2.5rem',
              boxShadow: '0 25px 50px -12px rgba(0,0,0,0.8)',
              position: 'relative',
              maxHeight: '90vh',
              overflowY: 'auto',
              color: '#F8FAFC'
            }}
          >
            <button 
              onClick={() => setSelectedCase(null)}
              style={{
                position: 'absolute',
                top: '1.5rem',
                right: '1.5rem',
                background: '#18181B',
                border: '1px solid #27272A',
                borderRadius: '50%',
                width: '36px',
                height: '36px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                color: '#FFFFFF'
              }}
            >
              <X size={18} />
            </button>

            <span style={{ fontSize: '0.8rem', fontWeight: 800, color: '#F87171', textTransform: 'uppercase', display: 'inline-block', marginBottom: '0.5rem' }}>
              {selectedCase.industry}
            </span>

            <h3 style={{ fontSize: '1.8rem', fontWeight: 800, color: '#FFFFFF', marginBottom: '1.5rem' }}>
              {selectedCase.company} Architecture Blueprint
            </h3>

            {/* Results Grid */}
            <div style={{
              backgroundColor: 'rgba(16, 185, 129, 0.1)',
              borderRadius: '16px',
              padding: '1.5rem',
              border: '1px solid rgba(16, 185, 129, 0.3)',
              marginBottom: '1.75rem'
            }}>
              <h4 style={{ fontSize: '0.95rem', fontWeight: 800, color: '#10B981', marginBottom: '0.75rem' }}>
                Quantified Results Achieved:
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                {selectedCase.results.map((res, idx) => (
                  <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.95rem', color: '#6EE7B7', fontWeight: 600 }}>
                    <CheckCircle2 size={18} style={{ color: '#10B981', flexShrink: 0 }} />
                    <span>{res}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Visual Workflow Blueprint Steps */}
            <div style={{ marginBottom: '1.75rem', backgroundColor: '#09090B', padding: '1.25rem', borderRadius: '14px', border: '1px solid #27272A' }}>
              <h4 style={{ fontSize: '0.95rem', fontWeight: 800, color: '#FFFFFF', marginBottom: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Zap size={16} style={{ color: '#F87171' }} /> Step-by-Step n8n Visual Flow Walkthrough
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                {selectedCase.blueprint.map((step, idx) => (
                  <div key={idx} style={{ fontSize: '0.88rem', color: '#CBD5E1', fontFamily: 'monospace' }}>
                    {step}
                  </div>
                ))}
              </div>
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              <h4 style={{ fontSize: '1rem', fontWeight: 800, color: '#FFFFFF', marginBottom: '0.5rem' }}>The Challenge</h4>
              <p style={{ fontSize: '0.95rem', color: '#94A3B8', lineHeight: 1.6 }}>{selectedCase.challenge}</p>
            </div>

            <div style={{ marginBottom: '2rem' }}>
              <h4 style={{ fontSize: '1rem', fontWeight: 800, color: '#FFFFFF', marginBottom: '0.5rem' }}>The Thrine Media Solution</h4>
              <p style={{ fontSize: '0.95rem', color: '#94A3B8', lineHeight: 1.6 }}>{selectedCase.solution}</p>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                {selectedCase.stack.map((t, idx) => (
                  <span key={idx} style={{ fontSize: '0.8rem', backgroundColor: '#18181B', padding: '0.3rem 0.6rem', borderRadius: '6px', color: '#CBD5E1', fontWeight: 600, border: '1px solid #27272A' }}>
                    {t}
                  </span>
                ))}
              </div>

              <button 
                onClick={() => {
                  setSelectedCase(null);
                  onOpenDemoModal();
                }}
                className="btn-primary"
                style={{
                  backgroundColor: '#8D0707',
                  borderColor: '#8D0707',
                  padding: '0.75rem 1.5rem',
                  borderRadius: '12px'
                }}
              >
                Get Similar Results <ArrowRight size={16} />
              </button>
            </div>

          </div>
        </div>
      )}

    </section>
  );
}
