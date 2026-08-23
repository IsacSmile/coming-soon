import React, { useState } from 'react';
import { ChevronDown, HelpCircle, ArrowRight } from 'lucide-react';

export default function FaqSection({ onOpenDemoModal }) {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      q: 'What types of businesses do you work with?',
      a: 'We work primarily with high-growth B2B companies, agencies, field service contractors, roofing firms, and SaaS operations where teams deal with repetitive lead qualification, customer support backlogs, or manual data entry.'
    },
    {
      q: 'What can you automate?',
      a: 'We automate lead capture & intent qualification, CRM data syncing, customer support ticketing, document data extraction (PDF/OCR), automated follow-up messaging (WhatsApp/Email/SMS), internal approval routing, and custom executive reporting dashboards.'
    },
    {
      q: 'How long does an automation project take?',
      a: 'A typical initial automation workflow deployment takes 1 to 3 weeks from discovery audit to live deployment. Complex multi-department systems are deployed iteratively so you see immediate value.'
    },
    {
      q: 'Do I need technical knowledge?',
      a: 'No. We handle 100% of the workflow architecture, API keys, n8n setup, and AI prompt engineering. We provide clean, simple dashboards or Slack interfaces so your team can focus on their daily work.'
    },
    {
      q: 'Can you integrate with my existing software?',
      a: 'Yes. We build custom API connectors and webhooks to integrate with HubSpot, Salesforce, Google Workspace, Slack, QuickBooks, WhatsApp, Airtable, Notion, Zendesk, and any tool that exposes a standard REST API or Webhook.'
    },
    {
      q: 'Do you provide ongoing support?',
      a: 'Yes. We offer ongoing maintenance and optimization packages to monitor execution health, handle API updates, fix edge cases, and add new features as your business scales.'
    },
    {
      q: 'Can you maintain existing n8n workflows?',
      a: 'Absolutely. If you already have existing n8n workflows that are breaking, inefficient, or unmaintained, we can audit, refactor, and stabilize them.'
    },
    {
      q: 'How much does automation cost?',
      a: 'Our engagements start with a clear, fixed-scope proposal after a free 30-minute automation audit. We price based on the complexity of the workflow and the estimated business value created.'
    },
    {
      q: 'How do you handle business data and security?',
      a: 'We prioritize data security. All API connections use encrypted secrets management, workflows are hosted on secure infrastructure, and we enforce strict data privacy standards with zero unauthorized third-party data sharing.'
    }
  ];

  const toggleFaq = (idx) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section 
      id="faq" 
      style={{
        padding: '5.5rem 0',
        backgroundColor: '#0C0C0F',
        borderBottom: '1px solid rgba(255, 255, 255, 0.08)'
      }}
    >
      <div className="container">
        
        {/* Title */}
        <div style={{ textAlign: 'center', maxWidth: '820px', margin: '0 auto 3.5rem auto' }}>
          <span className="badge-pill" style={{ marginBottom: '0.85rem' }}>
            FREQUENTLY ASKED QUESTIONS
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
            Clear Answers to <span className="gradient-text-crimson">Common Questions</span>
          </h2>

          <p style={{ fontSize: '1.05rem', color: '#94A3B8', lineHeight: 1.6, maxWidth: '720px', margin: '0 auto' }}>
            Everything you need to know about partnering with Thrine Media to automate your business processes.
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div style={{ maxWidth: '900px', margin: '0 auto 3rem auto', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div 
                key={idx}
                className="glass-card"
                style={{
                  borderRadius: '14px',
                  backgroundColor: 'rgba(18, 18, 22, 0.85)',
                  overflow: 'hidden',
                  border: isOpen ? '1px solid rgba(141, 7, 7, 0.4)' : '1px solid rgba(255, 255, 255, 0.08)',
                  transition: 'all 0.2s ease'
                }}
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  style={{
                    width: '100%',
                    padding: '1.25rem 1.5rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '1rem',
                    background: 'transparent',
                    border: 'none',
                    color: '#FFFFFF',
                    fontSize: '1.02rem',
                    fontWeight: 700,
                    textAlign: 'left',
                    cursor: 'pointer',
                    fontFamily: 'var(--font-heading)'
                  }}
                >
                  <span>{faq.q}</span>
                  <ChevronDown 
                    size={18} 
                    style={{ 
                      color: isOpen ? '#F87171' : '#64748B', 
                      transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                      transition: 'transform 0.25s ease',
                      flexShrink: 0 
                    }} 
                  />
                </button>

                {isOpen && (
                  <div style={{ padding: '0 1.5rem 1.25rem 1.5rem', fontSize: '0.92rem', color: '#94A3B8', lineHeight: 1.65, borderTop: '1px solid rgba(255, 255, 255, 0.06)', paddingTop: '0.85rem' }}>
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div style={{ textAlign: 'center' }}>
          <button onClick={onOpenDemoModal} className="btn-crimson" style={{ padding: '0.9rem 2rem', borderRadius: '12px' }}>
            Have a Different Question? Book a Call <ArrowRight size={16} />
          </button>
        </div>

      </div>
    </section>
  );
}
