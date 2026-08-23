import React from 'react';
import { CheckCircle2, ArrowRight, ShieldCheck, Cpu, Database, Wrench } from 'lucide-react';

export default function CaseStudies({ onOpenDemoModal }) {
  const caseStudies = [
    {
      id: 'lead-enrichment',
      title: 'Lead Qualification & Speed-to-Lead Automation',
      industry: 'B2B Sales & Agencies',
      problem: 'Sales team spent hours manually researching incoming web lead domains and background information.',
      manualProcess: 'Reps manually checked LinkedIn, Clearbit, and Google, taking 2-4 hours to reply to hot inbound inquiries.',
      automation: 'Integrated n8n webhook listener with Claude 3.5 Sonnet to enrich domain data, score buyer intent, and push Instant WhatsApp click-to-chat links.',
      tools: ['n8n', 'Claude 3.5', 'HubSpot API', 'WhatsApp Cloud API'],
      result: 'Dramatically reduced manual qualification work; lead response time dropped from 3 hours to under 45 seconds.'
    },
    {
      id: 'support-retrieval',
      title: 'Vector Knowledge Retrieval & Support Automation',
      industry: 'SaaS & Enterprise Operations',
      problem: 'Support desk was bogged down with repetitive technical setup questions.',
      manualProcess: 'Agents manually searched internal Google Docs to copy-paste setup guidelines into email tickets.',
      automation: 'Indexed documentation into PostgreSQL + pgvector RAG database; AI drafts grounded answers requiring 1-click human approval.',
      tools: ['OpenAI GPT-4o', 'PostgreSQL', 'pgvector', 'Zendesk API'],
      result: 'Support team resolution capacity increased 4x while eliminating weekend support backlogs.'
    },
    {
      id: 'bid-parsing',
      title: 'Document Data Extraction & Subcontractor Sync',
      industry: 'Construction & Field Contracting',
      problem: 'Manual entry of complex bid PDFs, satellite pitch quotes, and material invoices into accounting software.',
      manualProcess: 'Estimators spent 12+ hours every week typing line items from PDF attachments into QuickBooks spreadsheets.',
      automation: 'Autonomous OCR parser extracts structured line-item specs and pushes data directly to QuickBooks & AccuLynx via API.',
      tools: ['n8n', 'Vision OCR API', 'QuickBooks API', 'AccuLynx'],
      result: 'Eliminated manual bid data entry errors and saved estimators 15+ hours per week.'
    }
  ];

  return (
    <section 
      id="case-studies" 
      style={{
        padding: '5.5rem 0',
        backgroundColor: '#0C0C0F',
        borderBottom: '1px solid rgba(255, 255, 255, 0.08)'
      }}
    >
      <div className="container">
        
        {/* Title */}
        <div style={{ textAlign: 'center', maxWidth: '840px', margin: '0 auto 3.5rem auto' }}>
          <span className="badge-pill" style={{ marginBottom: '0.85rem' }}>
            AUTOMATION IN PRACTICE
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
            Real Problems. <span className="gradient-text-crimson">Automated Solutions.</span>
          </h2>

          <p style={{ fontSize: '1.05rem', color: '#94A3B8', lineHeight: 1.6, maxWidth: '720px', margin: '0 auto' }}>
            Explore how custom AI & n8n workflow systems solve real-world operational challenges.
          </p>
        </div>

        {/* 3 Detailed Case Study Cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', maxWidth: '1100px', margin: '0 auto 3rem auto' }}>
          {caseStudies.map((study) => (
            <div 
              key={study.id}
              className="glass-card"
              style={{
                borderRadius: '20px',
                padding: '2.25rem',
                backgroundColor: 'rgba(18, 18, 22, 0.85)',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: '2rem',
                alignItems: 'center'
              }}
            >
              {/* Left Column: Details */}
              <div>
                <div style={{ display: 'inline-block', fontSize: '0.75rem', fontWeight: 800, color: '#F87171', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                  Industry: {study.industry}
                </div>

                <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#FFFFFF', marginBottom: '1rem', lineHeight: 1.25 }}>
                  {study.title}
                </h3>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', fontSize: '0.88rem', marginBottom: '1.5rem' }}>
                  <div>
                    <strong style={{ color: '#F87171', display: 'block', fontSize: '0.72rem', textTransform: 'uppercase', fontFamily: 'var(--font-mono)' }}>The Problem</strong>
                    <span style={{ color: '#94A3B8' }}>{study.problem}</span>
                  </div>

                  <div>
                    <strong style={{ color: '#F59E0B', display: 'block', fontSize: '0.72rem', textTransform: 'uppercase', fontFamily: 'var(--font-mono)' }}>Legacy Manual Process</strong>
                    <span style={{ color: '#94A3B8' }}>{study.manualProcess}</span>
                  </div>

                  <div>
                    <strong style={{ color: '#60A5FA', display: 'block', fontSize: '0.72rem', textTransform: 'uppercase', fontFamily: 'var(--font-mono)' }}>Automation Architecture Built</strong>
                    <span style={{ color: '#F8FAFC' }}>{study.automation}</span>
                  </div>
                </div>

                {/* Tools Used Badges */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                  {study.tools.map((t, idx) => (
                    <span key={idx} style={{ fontSize: '0.72rem', fontFamily: 'var(--font-mono)', fontWeight: 700, backgroundColor: '#09090B', color: '#A1A1AA', padding: '0.25rem 0.6rem', borderRadius: '6px', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right Column: Outcome Box */}
              <div style={{ backgroundColor: '#09090B', borderRadius: '16px', border: '1px solid rgba(16, 185, 129, 0.3)', padding: '1.75rem', textAlign: 'center' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '14px', backgroundColor: 'rgba(16, 185, 129, 0.15)', color: '#34D399', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem auto' }}>
                  <ShieldCheck size={24} />
                </div>

                <div style={{ fontSize: '0.78rem', fontWeight: 800, color: '#34D399', textTransform: 'uppercase', fontFamily: 'var(--font-mono)', marginBottom: '0.5rem' }}>
                  Verified Automation Outcome
                </div>

                <p style={{ fontSize: '1.05rem', fontWeight: 700, color: '#FFFFFF', lineHeight: 1.4, margin: 0 }}>
                  "{study.result}"
                </p>
              </div>

            </div>
          ))}
        </div>

        {/* CTA */}
        <div style={{ textAlign: 'center' }}>
          <button onClick={onOpenDemoModal} className="btn-crimson" style={{ padding: '0.9rem 2rem', borderRadius: '12px' }}>
            Request a Custom Automation Audit <ArrowRight size={16} />
          </button>
        </div>

      </div>
    </section>
  );
}
