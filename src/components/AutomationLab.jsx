import React, { useState } from 'react';
import { Cpu, Database, Wrench, ShieldCheck, ArrowRight, Eye, Code, Layers } from 'lucide-react';

export default function AutomationLab({ onOpenDemoModal }) {
  const [selectedProject, setSelectedProject] = useState(null);

  const labProjects = [
    {
      id: 'lab-lead-qual',
      title: 'AI Lead Qualification & Intent Scoring',
      problem: 'Manual lead research and background verification consuming hours of sales rep time.',
      solution: 'n8n workflow that enriches domain data, analyzes buyer fit via Claude 3.5 Sonnet, and scores leads.',
      workflow: 'Webhook ➔ Clearbit API ➔ Claude 3.5 Scoring ➔ HubSpot Sync ➔ Slack Notification',
      tools: ['n8n', 'Claude 3.5', 'HubSpot API', 'Slack API'],
      outcome: 'Instant speed-to-lead qualification under 45 seconds with zero manual domain research.'
    },
    {
      id: 'lab-support-rag',
      title: 'Vector Documentation Support Agent',
      problem: 'Support desk bogged down with repetitive technical setup inquiries.',
      solution: 'Indexed PDF documentation into PostgreSQL vector store; AI drafts grounded answers for human 1-click approval.',
      workflow: 'IMAP Trigger ➔ Intent Classifier ➔ Vector Search ➔ AI Draft ➔ Human Approval ➔ Zendesk Reply',
      tools: ['OpenAI GPT-4o', 'PostgreSQL', 'pgvector', 'Zendesk API'],
      outcome: '24/7 instant support answer drafts requiring only 1-click human verification.'
    },
    {
      id: 'lab-doc-extract',
      title: 'PDF Invoice & Bid Data Extraction',
      problem: 'Manual data entry of subcontractor bid PDFs and material invoices into accounting software.',
      manual: 'Estimators spending 12+ hours every week typing line items into spreadsheets.',
      solution: 'Autonomous OCR parser extracts structured line-item specs and pushes data directly to QuickBooks API.',
      workflow: 'Email Attachment ➔ Vision OCR API ➔ JSON Structuring ➔ QuickBooks API Sync',
      tools: ['n8n', 'Vision OCR API', 'QuickBooks API'],
      outcome: 'Eliminated manual copy-pasting errors and automated document line-item processing.'
    },
    {
      id: 'lab-reporting-dash',
      title: 'Multi-Platform Executive Reporting Engine',
      problem: 'Manually aggregating marketing, sales, and financial metrics into weekly reporting decks.',
      solution: 'Automated n8n pipeline fetches data from Stripe, HubSpot, and Google Ads, publishing weekly Slack summaries.',
      workflow: 'Cron Trigger ➔ Stripe API ➔ HubSpot API ➔ AI Trend Summary ➔ Slack / PDF Report',
      tools: ['n8n', 'Stripe API', 'HubSpot API', 'Slack API'],
      outcome: 'Automated executive metrics aggregation every Monday morning with zero manual work.'
    }
  ];

  return (
    <section 
      id="automation-lab" 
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
            ENGINEERING WORKFLOW ARCHIVE
          </span>

          <h2 
            style={{
              fontSize: 'clamp(1.8rem, 3.2vw, 2.5rem)',
              fontWeight: 800,
              color: '#FFFFFF',
              marginBottom: '0.5rem',
              letterSpacing: '-0.03em'
            }}
          >
            Automation <span className="gradient-text-crimson">Lab</span>
          </h2>

          <p style={{ fontSize: '1.05rem', color: '#94A3B8', lineHeight: 1.6, margin: 0 }}>
            Real workflows. Practical automation. Inspect our open architecture blueprints.
          </p>
        </div>

        {/* 4 Lab Projects Grid */}
        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1.5rem',
            maxWidth: '1180px',
            margin: '0 auto 3rem auto'
          }}
        >
          {labProjects.map((project) => (
            <div 
              key={project.id}
              className="glass-card"
              style={{
                borderRadius: '18px',
                padding: '1.75rem',
                backgroundColor: 'rgba(18, 18, 22, 0.85)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '1.25rem'
              }}
            >
              <div>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#FFFFFF', marginBottom: '0.85rem', lineHeight: 1.3 }}>
                  {project.title}
                </h3>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.86rem', marginBottom: '1.25rem' }}>
                  <div>
                    <strong style={{ color: '#F87171', display: 'block', fontSize: '0.7rem', textTransform: 'uppercase', fontFamily: 'var(--font-mono)' }}>Problem</strong>
                    <span style={{ color: '#94A3B8' }}>{project.problem}</span>
                  </div>

                  <div>
                    <strong style={{ color: '#60A5FA', display: 'block', fontSize: '0.7rem', textTransform: 'uppercase', fontFamily: 'var(--font-mono)' }}>Solution</strong>
                    <span style={{ color: '#CBD5E1' }}>{project.solution}</span>
                  </div>

                  <div>
                    <strong style={{ color: '#34D399', display: 'block', fontSize: '0.7rem', textTransform: 'uppercase', fontFamily: 'var(--font-mono)' }}>Workflow Architecture</strong>
                    <code style={{ color: '#F8FAFC', fontSize: '0.78rem', fontFamily: 'var(--font-mono)' }}>{project.workflow}</code>
                  </div>
                </div>

                {/* Tools Badges */}
                <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                  {project.tools.map((t, idx) => (
                    <span key={idx} style={{ fontSize: '0.7rem', fontFamily: 'var(--font-mono)', fontWeight: 700, backgroundColor: '#09090B', color: '#A1A1AA', padding: '0.2rem 0.5rem', borderRadius: '4px', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <button
                onClick={() => setSelectedProject(project)}
                className="btn-secondary"
                style={{ padding: '0.65rem 1.1rem', fontSize: '0.85rem', borderRadius: '10px', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.4rem' }}
              >
                <Eye size={14} /> View Workflow Details
              </button>

            </div>
          ))}
        </div>

        {/* Modal Inspector for Selected Workflow */}
        {selectedProject && (
          <div style={{ position: 'fixed', inset: 0, zIndex: 9999, backgroundColor: 'rgba(9, 9, 11, 0.85)', backdropFilter: 'blur(10px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1.25rem' }}>
            <div style={{ backgroundColor: '#121216', border: '1px solid rgba(141, 7, 7, 0.4)', borderRadius: '20px', padding: '2rem', maxWidth: '600px', width: '100%', boxShadow: '0 25px 60px rgba(0,0,0,0.8)' }}>
              <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: '#FFFFFF', marginBottom: '1rem' }}>
                {selectedProject.title}
              </h3>

              <div style={{ backgroundColor: '#09090B', padding: '1rem', borderRadius: '10px', border: '1px solid rgba(255, 255, 255, 0.08)', marginBottom: '1.25rem' }}>
                <span style={{ fontSize: '0.72rem', color: '#F87171', fontFamily: 'var(--font-mono)', fontWeight: 700 }}>n8n EXECUTION PIPELINE</span>
                <code style={{ display: 'block', color: '#34D399', fontSize: '0.85rem', fontFamily: 'var(--font-mono)', marginTop: '0.4rem', wordBreak: 'break-all' }}>
                  {selectedProject.workflow}
                </code>
              </div>

              <p style={{ fontSize: '0.9rem', color: '#94A3B8', lineHeight: 1.6, marginBottom: '1.5rem' }}>
                <strong>Outcome:</strong> {selectedProject.outcome}
              </p>

              <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end' }}>
                <button onClick={() => setSelectedProject(null)} className="btn-secondary" style={{ padding: '0.65rem 1.2rem', fontSize: '0.85rem', borderRadius: '8px' }}>
                  Close Inspector
                </button>
                <button onClick={() => { setSelectedProject(null); onOpenDemoModal(); }} className="btn-crimson" style={{ padding: '0.65rem 1.2rem', fontSize: '0.85rem', borderRadius: '8px' }}>
                  Build Similar Workflow
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
