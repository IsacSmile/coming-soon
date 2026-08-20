import React, { useState } from 'react';
import { ChevronDown, HelpCircle, Search } from 'lucide-react';

export default function FaqSection({ onOpenDemoModal }) {
  const [openIndex, setOpenIndex] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');

  const faqs = [
    {
      q: 'How long does implementation take?',
      a: 'Most custom AI agent and workflow projects take between 2 to 4 weeks from initial discovery call to production launch. Simple single-workflow automations can be delivered in as little as 5 to 7 days.'
    },
    {
      q: 'Which AI models do you support?',
      a: 'We are model-agnostic and work with OpenAI (GPT-4o, O1), Anthropic (Claude 3.5 Sonnet), Google Gemini (1.5 Pro/Flash), open-source Llama 3 models, and custom fine-tuned models depending on your security and reasoning needs.'
    },
    {
      q: 'Do you provide ongoing support & maintenance?',
      a: 'Yes. All our packages include continuous monitoring, model performance fine-tuning, automated error catching, API update maintenance, and dedicated Slack/Email support with guaranteed SLA response times.'
    },
    {
      q: 'Can you integrate with our existing software?',
      a: 'Yes! We seamlessly integrate custom AI systems into existing CRMs (HubSpot, Salesforce), communication platforms (Slack, Teams), ERPs, databases (Postgres, Snowflake), custom web apps, and 7,000+ software tools via native APIs or Webhooks.'
    },
    {
      q: 'How much ROI can businesses expect?',
      a: 'Our clients typically achieve a 4x to 10x ROI within the first 6 months by eliminating hundreds of manual labor hours per employee, accelerating sales response times, and reducing operational bottlenecks.'
    },
    {
      q: 'Do you build custom AI agents?',
      a: 'Absolutely. We specialize in building autonomous AI agents trained on your proprietary enterprise documentation, SOPs, Notion bases, and databases with strict security guardrails to ensure zero hallucination.'
    },
    {
      q: 'Is our company data secure and confidential?',
      a: 'Yes. We follow strict SOC2 and GDPR compliance guidelines. Your proprietary business data is never used to train public LLM models, and we support zero-data-retention (ZDR) enterprise API agreements.'
    }
  ];

  const filteredFaqs = faqs.filter(faq => 
    faq.q.toLowerCase().includes(searchQuery.toLowerCase()) || 
    faq.a.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <section 
      id="faq" 
      style={{ 
        padding: '6rem 0', 
        backgroundColor: '#09090B',
        color: '#FFFFFF',
        borderBottom: '1px solid #1E293B',
        position: 'relative'
      }}
    >
      <div className="container" style={{ maxWidth: '840px' }}>
        
        {/* Header */}
        <div style={{ textAlign: 'center', margin: '0 auto 3rem auto' }}>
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
            <HelpCircle size={13} style={{ display: 'inline', marginRight: '0.3rem' }} /> FREQUENTLY ASKED QUESTIONS
          </span>

          <h2 style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.5rem)', fontWeight: 800, lineHeight: 1.2, marginBottom: '1rem' }}>
            Everything You Need To Know
          </h2>
          
          <p style={{ fontSize: '1rem', color: '#A1A1AA', lineHeight: 1.6 }}>
            Have questions about building custom AI automations for your team? Here are quick answers.
          </p>

          {/* Quick FAQ Search */}
          <div style={{ position: 'relative', marginTop: '2rem', maxWidth: '480px', margin: '2rem auto 0 auto' }}>
            <Search size={16} style={{ position: 'absolute', left: '1.25rem', top: '50%', transform: 'translateY(-50%)', color: '#A1A1AA' }} />
            <input 
              type="text"
              placeholder="Search questions (e.g. models, security, ROI)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                padding: '0.7rem 1.25rem 0.7rem 3rem',
                borderRadius: '999px',
                border: '1px solid #27272A',
                fontSize: '0.88rem',
                outline: 'none',
                backgroundColor: '#121215',
                color: '#FFFFFF',
                boxShadow: '0 4px 15px rgba(0,0,0,0.5)'
              }}
            />
          </div>
        </div>

        {/* Accordion List with Glassmorphism */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          {filteredFaqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div 
                key={idx}
                style={{
                  backgroundColor: 'rgba(18, 18, 21, 0.75)',
                  backdropFilter: 'blur(20px)',
                  WebkitBackdropFilter: 'blur(20px)',
                  borderRadius: '16px',
                  border: isOpen ? '1.5px solid #8D0707' : '1px solid rgba(255, 255, 255, 0.1)',
                  boxShadow: isOpen ? '0 0 25px rgba(141, 7, 7, 0.25)' : '0 4px 15px rgba(0,0,0,0.4)',
                  overflow: 'hidden',
                  transition: 'all 0.25s ease'
                }}
              >
                <button 
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  style={{
                    width: '100%',
                    padding: '1.15rem 1.4rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '1rem',
                    background: 'none',
                    border: 'none',
                    textAlign: 'left',
                    cursor: 'pointer'
                  }}
                >
                  <span style={{ fontSize: '0.98rem', fontWeight: 700, color: isOpen ? '#FFFFFF' : '#E4E4E7' }}>
                    {faq.q}
                  </span>
                  <ChevronDown 
                    size={16} 
                    style={{ 
                      color: isOpen ? '#F87171' : '#A1A1AA', 
                      transition: 'transform 0.2s', 
                      transform: isOpen ? 'rotate(180deg)' : 'none',
                      flexShrink: 0 
                    }} 
                  />
                </button>

                {isOpen && (
                  <div style={{
                    padding: '0 1.4rem 1.25rem 1.4rem',
                    color: '#A1A1AA',
                    fontSize: '0.88rem',
                    lineHeight: 1.6,
                    borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                    paddingTop: '0.9rem'
                  }}>
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Enterprise Callout Banner */}
        <div style={{
          marginTop: '3.5rem',
          textAlign: 'center',
          backgroundColor: 'rgba(141, 7, 7, 0.1)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          borderRadius: '18px',
          padding: '2rem',
          border: '1px solid rgba(141, 7, 7, 0.35)',
          boxShadow: '0 0 35px rgba(141, 7, 7, 0.2)'
        }}>
          <h4 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#FFFFFF', marginBottom: '0.4rem' }}>
            Have a unique enterprise use case?
          </h4>
          <p style={{ fontSize: '0.88rem', color: '#A1A1AA', marginBottom: '1.25rem' }}>
            Our Senior AI Architect will personally review your workflow architecture and security requirements.
          </p>
          <button 
            onClick={onOpenDemoModal} 
            style={{ 
              padding: '0.75rem 1.5rem',
              borderRadius: '10px',
              backgroundColor: '#8D0707',
              color: '#FFFFFF',
              border: 'none',
              fontWeight: 700,
              fontSize: '0.82rem',
              cursor: 'pointer',
              boxShadow: '0 0 20px rgba(141, 7, 7, 0.4)'
            }}
          >
            Schedule Architecture Call
          </button>
        </div>

      </div>
    </section>
  );
}
