import React, { useState } from 'react';
import { ChevronDown, ArrowRight } from 'lucide-react';

export default function FaqSection({ onOpenDemoModal }) {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      q: 'What types of businesses do you work with?',
      a: 'We work primarily with growing B2B businesses, agencies, field contracting firms, SaaS providers, and operations where teams experience repetitive digital tasks.'
    },
    {
      q: 'What processes can you automate?',
      a: 'Lead capture & intent scoring, CRM data syncing, support ticket response drafting, invoice OCR extraction, follow-up messaging, internal approvals, and executive report aggregation.'
    },
    {
      q: 'Do I need to already use n8n?',
      a: 'No. We host, configure, and maintain n8n for you on secure infrastructure, or set it up directly inside your existing cloud server.'
    },
    {
      q: 'Can you work with our existing software?',
      a: 'Yes. We connect directly to your CRM, email provider, messaging channels, and internal tools using official API connectors and webhooks.'
    },
    {
      q: 'Can you connect custom APIs?',
      a: 'Yes. We engineer custom REST and GraphQL connectors to bridge proprietary databases or niche software tools.'
    },
    {
      q: 'How long does an automation project take?',
      a: 'Initial workflow deployments typically take 1 to 3 weeks from discovery audit to live testing and documentation.'
    },
    {
      q: 'How much does automation cost?',
      a: 'Projects are scoped around workflow complexity and business value. We provide a fixed-scope proposal after a free 30-minute audit call.'
    },
    {
      q: 'Do you provide ongoing support?',
      a: 'Yes. We offer maintenance packages to monitor workflow execution health, handle API updates, and optimize performance.'
    },
    {
      q: 'Can you maintain an existing workflow?',
      a: 'Yes. If you have broken or unmaintained n8n/Zapier workflows, we can audit, optimize, and stabilize them.'
    },
    {
      q: 'What happens during the first call?',
      a: 'We spend 30 minutes discussing one repetitive process in your business, map out a potential automation architecture, and evaluate feasibility.'
    },
    {
      q: 'Do you need access to our systems?',
      a: 'We request scoped API developer tokens with minimal required permissions. We never request full admin password access.'
    },
    {
      q: 'How is access handled?',
      a: 'Credentials are stored in encrypted secret vaults. Tokens are revoked upon project completion if ongoing management is not required.'
    },
    {
      q: 'How is business data handled?',
      a: 'We utilize enterprise AI API endpoints that guarantee zero data retention for AI model training. Workflow logs are automatically pruned.'
    },
    {
      q: 'Can AI make decisions automatically?',
      a: 'Yes, for predictable tasks such as lead scoring or intent classification based on explicit guidelines.'
    },
    {
      q: 'Can a human approve important actions?',
      a: 'Yes. Sensitive actions (e.g. sending customer support emails or invoices) can trigger 1-click human verification in Slack.'
    },
    {
      q: 'What happens if the automation fails?',
      a: 'Workflows feature automated retry logic, error alerting to Slack/Email, and fallback paths to ensure zero lost payloads.'
    },
    {
      q: 'Can workflows be changed later?',
      a: 'Yes. n8n workflows are modular, allowing new nodes or updated business logic to be added easily as your company scales.'
    },
    {
      q: 'Do you work with international businesses?',
      a: 'Yes. We serve B2B clients globally across North America, Europe, Australia, the Middle East, and Asia.'
    },
    {
      q: 'Which time zones do you support?',
      a: 'We coordinate communication across EST, GMT, and UTC working hours for seamless project updates and support.'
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
            OBJECTION REMOVAL & CLARITY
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
            Everything you need to know about partnering with Thrine Media for custom business automation.
          </p>
        </div>

        {/* 19 FAQ Accordion Cards */}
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
