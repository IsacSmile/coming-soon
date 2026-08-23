import React, { useState } from 'react';
import { ChevronDown, ArrowRight } from 'lucide-react';

export default function FaqSection({ onOpenDemoModal }) {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      q: 'What can Thrine Media automate?',
      a: 'We automate lead capture & intent scoring, CRM record updates, customer support ticket drafting, invoice PDF data extraction, automated email/WhatsApp follow-ups, internal team approvals, and multi-platform executive reporting.'
    },
    {
      q: 'Can you integrate with our existing software?',
      a: 'Yes. We build custom API connectors and webhooks for HubSpot, Salesforce, Google Workspace, Slack, QuickBooks, WhatsApp, Airtable, Notion, Zendesk, and any tool that provides a standard REST API or Webhook.'
    },
    {
      q: 'Do we need to already use n8n?',
      a: 'No. We host, configure, and manage n8n for you on secure infrastructure. If you already have an existing n8n instance, we can build directly inside your environment.'
    },
    {
      q: 'How long does an automation project take?',
      a: 'A typical initial automation workflow deployment takes 1 to 3 weeks from audit to live deployment. Complex multi-department systems are deployed iteratively.'
    },
    {
      q: 'How much does automation cost?',
      a: 'Our engagements start with a clear, fixed-scope proposal after a free 30-minute automation audit. Pricing is based on workflow complexity and estimated business value.'
    },
    {
      q: 'Do you provide ongoing support?',
      a: 'Yes. We offer ongoing maintenance packages to monitor execution health, handle third-party API changes, fix edge cases, and refine workflows over time.'
    },
    {
      q: 'Can you maintain an existing n8n workflow?',
      a: 'Yes. If you already have broken or unmaintained n8n workflows, we can audit, optimize, and stabilize them.'
    },
    {
      q: 'Do you work with small businesses?',
      a: 'Yes, as long as your business experiences repetitive operational bottlenecks that consume significant employee hours each week.'
    },
    {
      q: 'How do you handle business data?',
      a: 'Data privacy is paramount. API keys and secrets are encrypted, workflows run on isolated servers, and zero business data is sold or stored unauthorized.'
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
        backgroundColor: '#09090B',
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
            Everything you need to know about building custom AI & n8n automations with Thrine Media.
          </p>
        </div>

        {/* 9 FAQ Accordion Cards */}
        <div style={{ maxWidth: '880px', margin: '0 auto 3rem auto', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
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
            Book a Free Automation Audit <ArrowRight size={16} />
          </button>
        </div>

      </div>
    </section>
  );
}
