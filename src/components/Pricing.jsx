import React, { useState } from 'react';
import { CheckCircle2, ArrowRight, Zap } from 'lucide-react';

export default function Pricing({ onOpenDemoModal }) {
  const [isAnnual, setIsAnnual] = useState(true);

  const tiers = [
    {
      name: 'Starter',
      target: 'For small businesses & growing startups',
      monthlyPrice: '$2,450',
      annualPrice: '$1,950',
      period: '/month',
      badge: '',
      popular: false,
      desc: 'Ideal for automating single high-frequency workflows or setting up your first customer-facing AI agent.',
      features: [
        'Up to 2 Custom AI Agents or Workflows',
        'Standard LLM integration (GPT-4o & Claude)',
        'Up to 5 Software Integrations',
        'Weekly Performance & Execution Monitoring',
        'Standard Email & Slack Support',
        'SOC2 Compliant Data Privacy'
      ],
      cta: 'Book Starter Demo'
    },
    {
      name: 'Growth',
      target: 'For scaling companies needing end-to-end ops',
      monthlyPrice: '$4,950',
      annualPrice: '$3,950',
      period: '/month',
      badge: 'Most Popular',
      popular: true,
      desc: 'Complete operational AI transformation across sales, customer support, and internal databases.',
      features: [
        'Up to 6 Custom AI Agents & Multi-step Pipelines',
        'Advanced RAG on Proprietary Company Knowledge Base',
        'Unlimited System & CRM Integrations',
        'Real-time Error Catching & Automatic Retry Engine',
        'Dedicated Senior AI Architect',
        '24/7 Priority SLA & Slack Channel',
        'Custom Admin Operational Dashboard'
      ],
      cta: 'Book Growth Demo'
    },
    {
      name: 'Enterprise',
      target: 'For large enterprises & high-volume organizations',
      monthlyPrice: 'Custom',
      annualPrice: 'Custom',
      period: '',
      badge: 'Custom Architecture',
      popular: false,
      desc: 'Bespoke AI infrastructure, private LLM fine-tuning, on-premise deployments, and custom internal software.',
      features: [
        'Unlimited AI Agents & Complex Workflows',
        'On-Premise / Private Cloud LLM Deployment',
        'Custom Fine-Tuning & Model Training',
        'Legacy Enterprise ERP & Database Connectors',
        'Custom Security Audit & Compliance (HIPAA/GDPR)',
        'Dedicated AI Engineering Team & Executive Sponsor',
        'Guaranteed Response Time SLA'
      ],
      cta: 'Request Enterprise Proposal'
    }
  ];

  const comparisonRows = [
    { feature: 'Custom AI Agents', starter: 'Up to 2', growth: 'Up to 6', enterprise: 'Unlimited' },
    { feature: 'Integrations Supported', starter: '5 Apps', growth: 'Unlimited', enterprise: 'Custom & Legacy' },
    { feature: 'Knowledge Base (RAG)', starter: 'Basic Documents', growth: 'Full Enterprise DB', enterprise: 'Multi-Tenant Vectors' },
    { feature: 'Support SLA', starter: '24-48 Hours', growth: '4-Hour Priority', enterprise: '1-Hour Guaranteed' },
    { feature: 'Private Fine-Tuning', starter: '❌', growth: 'Optional', enterprise: 'Included' },
    { feature: 'Custom Dashboard', starter: '❌', growth: 'Included', enterprise: 'Fully Bespoke' }
  ];

  return (
    <section 
      id="pricing" 
      style={{ 
        padding: '6rem 0', 
        backgroundColor: '#09090B',
        color: '#FFFFFF',
        borderBottom: '1px solid #1E293B',
        position: 'relative'
      }}
    >
      <div className="container">
        
        {/* Header */}
        <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 3.5rem auto' }}>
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
            <Zap size={13} style={{ display: 'inline', marginRight: '0.3rem' }} /> TRANSPARENT ROI INVESTMENT
          </span>

          <h2 style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.6rem)', fontWeight: 800, lineHeight: 1.2, marginBottom: '1rem' }}>
            Predictable Pricing Designed for High Impact
          </h2>
          
          <p style={{ fontSize: '1rem', color: '#A1A1AA', lineHeight: 1.6 }}>
            Every tier delivers guaranteed positive ROI by replacing hundreds of manual labor hours with autonomous n8n workflows.
          </p>

          {/* Billing Switcher Toggle */}
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            backgroundColor: '#121215',
            padding: '0.35rem 0.5rem',
            borderRadius: '999px',
            border: '1px solid #27272A',
            marginTop: '2rem'
          }}>
            <button
              onClick={() => setIsAnnual(false)}
              style={{
                padding: '0.45rem 1.25rem',
                borderRadius: '999px',
                border: 'none',
                backgroundColor: !isAnnual ? '#8D0707' : 'transparent',
                color: !isAnnual ? '#FFFFFF' : '#A1A1AA',
                fontWeight: 600,
                fontSize: '0.85rem',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
            >
              Monthly Billing
            </button>

            <button
              onClick={() => setIsAnnual(true)}
              style={{
                padding: '0.45rem 1.25rem',
                borderRadius: '999px',
                border: 'none',
                backgroundColor: isAnnual ? '#8D0707' : 'transparent',
                color: isAnnual ? '#FFFFFF' : '#A1A1AA',
                fontWeight: 600,
                fontSize: '0.85rem',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem'
              }}
            >
              Annual Billing
              <span style={{ fontSize: '0.68rem', backgroundColor: 'rgba(16, 185, 129, 0.2)', color: '#34D399', padding: '0.15rem 0.5rem', borderRadius: '999px', fontWeight: 700, border: '1px solid rgba(16, 185, 129, 0.4)' }}>
                Save 20%
              </span>
            </button>
          </div>
        </div>

        {/* 3 Pricing Cards Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '2rem',
          alignItems: 'stretch',
          marginBottom: '5rem'
        }}>
          {tiers.map((tier, idx) => (
            <div 
              key={idx}
              style={{
                backgroundColor: '#121215',
                borderRadius: '20px',
                padding: '2.25rem',
                border: tier.popular ? '1.5px solid #8D0707' : '1px solid #27272A',
                boxShadow: tier.popular ? '0 0 35px rgba(141, 7, 7, 0.3)' : '0 10px 30px -10px rgba(0,0,0,0.5)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                position: 'relative'
              }}
            >
              {tier.popular && (
                <div style={{
                  position: 'absolute',
                  top: '-14px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  backgroundColor: '#8D0707',
                  color: '#FFFFFF',
                  fontSize: '0.72rem',
                  fontWeight: 800,
                  padding: '0.3rem 1.1rem',
                  borderRadius: '999px',
                  boxShadow: '0 0 15px rgba(141, 7, 7, 0.5)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em'
                }}>
                  ★ {tier.badge}
                </div>
              )}

              <div>
                <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#FFFFFF', marginBottom: '0.25rem' }}>
                  {tier.name}
                </h3>
                <p style={{ fontSize: '0.82rem', color: '#94A3B8', marginBottom: '1.5rem' }}>
                  {tier.target}
                </p>

                {/* Price Display */}
                <div style={{ marginBottom: '1.5rem' }}>
                  <span style={{ fontSize: '2.4rem', fontWeight: 900, color: '#FFFFFF', fontFamily: 'monospace' }}>
                    {isAnnual ? tier.annualPrice : tier.monthlyPrice}
                  </span>
                  <span style={{ fontSize: '0.85rem', color: '#A1A1AA', fontWeight: 500, marginLeft: '0.3rem' }}>
                    {tier.period}
                  </span>
                </div>

                <p style={{ fontSize: '0.88rem', color: '#A1A1AA', lineHeight: 1.5, marginBottom: '2rem' }}>
                  {tier.desc}
                </p>

                {/* Features List */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '2rem' }}>
                  {tier.features.map((feat, fIdx) => (
                    <div key={fIdx} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.85rem', color: '#D4D4D8' }}>
                      <CheckCircle2 size={15} style={{ color: tier.popular ? '#F87171' : '#34D399', flexShrink: 0 }} />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button 
                onClick={onOpenDemoModal}
                style={{ 
                  width: '100%', 
                  padding: '0.8rem', 
                  borderRadius: '11px',
                  border: 'none',
                  backgroundColor: tier.popular ? '#8D0707' : '#18181B',
                  color: '#FFFFFF',
                  fontWeight: 700,
                  fontSize: '0.85rem',
                  cursor: 'pointer',
                  boxShadow: tier.popular ? '0 0 20px rgba(141, 7, 7, 0.4)' : 'none',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.4rem',
                  transition: 'all 0.25s ease'
                }}
              >
                {tier.cta} <ArrowRight size={14} />
              </button>

            </div>
          ))}
        </div>

        {/* Feature Comparison Table */}
        <div style={{
          backgroundColor: '#121215',
          borderRadius: '20px',
          padding: '2rem',
          border: '1px solid #27272A',
          boxShadow: '0 20px 40px rgba(0,0,0,0.6)'
        }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#FFFFFF', marginBottom: '1.5rem', textAlign: 'center' }}>
            Full Plan Feature Comparison
          </h3>

          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '600px' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid #27272A' }}>
                  <th style={{ padding: '0.85rem 1rem', fontSize: '0.85rem', fontWeight: 700, color: '#A1A1AA' }}>Feature Capability</th>
                  <th style={{ padding: '0.85rem 1rem', fontSize: '0.85rem', fontWeight: 700, color: '#A1A1AA' }}>Starter</th>
                  <th style={{ padding: '0.85rem 1rem', fontSize: '0.85rem', fontWeight: 700, color: '#F87171' }}>Growth</th>
                  <th style={{ padding: '0.85rem 1rem', fontSize: '0.85rem', fontWeight: 700, color: '#FFFFFF' }}>Enterprise</th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row, idx) => (
                  <tr key={idx} style={{ borderBottom: '1px solid #18181B' }}>
                    <td style={{ padding: '0.85rem 1rem', fontSize: '0.85rem', fontWeight: 600, color: '#E4E4E7' }}>{row.feature}</td>
                    <td style={{ padding: '0.85rem 1rem', fontSize: '0.85rem', color: '#A1A1AA' }}>{row.starter}</td>
                    <td style={{ padding: '0.85rem 1rem', fontSize: '0.85rem', color: '#F87171', fontWeight: 700 }}>{row.growth}</td>
                    <td style={{ padding: '0.85rem 1rem', fontSize: '0.85rem', color: '#FFFFFF', fontWeight: 700 }}>{row.enterprise}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </section>
  );
}
