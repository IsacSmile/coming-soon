import React, { useState } from 'react';
import { 
  Bot, Workflow, Zap, MessageSquare, Database, Brain, ArrowRight, 
  CheckCircle2, Sparkles, X, Shield, Cpu, Layers 
} from 'lucide-react';

export default function Services({ onOpenDemoModal }) {
  const [selectedService, setSelectedService] = useState(null);

  const services = [
    {
      id: 'ai-agents',
      icon: Bot,
      title: 'Custom AI Agents',
      shortDesc: 'Build intelligent autonomous assistants trained on your proprietary enterprise data & standard procedures.',
      badge: 'Popular',
      color: '#4F46E5',
      bgColor: '#EEF2FF',
      features: [
        'Trained on internal documents, Notion, & PDFs',
        'Multi-step reasoning & decision making capability',
        'Custom guardrails & hallucination prevention',
        'Integrates into Slack, Teams, or custom UI'
      ],
      impact: 'Reduces employee search time by 85%'
    },
    {
      id: 'workflow-automation',
      icon: Workflow,
      title: 'Workflow Automation',
      shortDesc: 'Automate complex end-to-end multi-app business processes without human intervention.',
      badge: 'High Impact',
      color: '#059669',
      bgColor: '#ECFDF5',
      features: [
        'Cross-platform trigger & action engineering',
        'Error handling & automatic fallback retry logic',
        'Real-time data transformation & enrichment',
        'Instant webhook & API synchronization'
      ],
      impact: 'Saves 40+ hours per employee monthly'
    },
    {
      id: 'sales-automation',
      icon: Zap,
      title: 'CRM & Sales Automation',
      shortDesc: 'Instant lead capture, intelligent AI qualification, enrichment, and automated follow-ups.',
      badge: 'Revenue Driver',
      color: '#D97706',
      bgColor: '#FEF3C7',
      features: [
        'Sub-60s inbound lead qualification & booking',
        'CRM auto-enrichment (HubSpot / Salesforce)',
        'Personalized AI email outreach sequences',
        'No-show recovery & automated meeting prep'
      ],
      impact: '+35% Lead-to-Meeting Conversion'
    },
    {
      id: 'support-automation',
      icon: MessageSquare,
      title: 'Customer Support Automation',
      shortDesc: 'Deploy 24/7 intelligent AI support agents that resolve complex inquiries automatically.',
      badge: '24/7 Support',
      color: '#2563EB',
      bgColor: '#EFF6FF',
      features: [
        'Omnichannel resolution (Web, Email, Chat, WhatsApp)',
        'Live ticketing system sync & human handover',
        'Sentiment analysis & escalation protocols',
        'Continuous self-learning from closed tickets'
      ],
      impact: '80% First Contact Resolution'
    },
    {
      id: 'internal-tools',
      icon: Database,
      title: 'Internal Business Tools',
      shortDesc: 'Bespoke operational dashboards, web apps, and management platforms tailored to your business.',
      badge: 'Custom Built',
      color: '#7C3AED',
      bgColor: '#F5F3FF',
      features: [
        'Custom admin portals & internal web apps',
        'Real-time data visualization & analytics',
        'Role-based access control (RBAC) & security',
        'Automated pdf & invoice generator tools'
      ],
      impact: 'Streamlines operational visibility'
    },
    {
      id: 'ai-consulting',
      icon: Brain,
      title: 'AI Consulting & Strategy',
      shortDesc: 'Strategic AI roadmapping, technology evaluation, security auditing, and continuous team training.',
      badge: 'Enterprise',
      color: '#0891B2',
      bgColor: '#CFFAFE',
      features: [
        'Comprehensive operational AI vulnerability audit',
        'Custom architecture & tech stack design',
        'Security compliance (SOC2 / GDPR guidance)',
        'Ongoing performance tuning & team training'
      ],
      impact: 'Guarantees highest ROI deployment'
    }
  ];

  return (
    <section id="services" style={{ padding: '6rem 0', backgroundColor: '#F8FAFC' }}>
      <div className="container">
        
        {/* Section Header */}
        <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 4rem auto' }}>
          <span className="badge-pill" style={{ marginBottom: '1rem' }}>
            <Cpu size={15} /> Core Capabilities
          </span>
          <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.75rem)', fontWeight: 800, marginBottom: '1.25rem' }}>
            Custom AI Automation Built For Scale
          </h2>
          <p style={{ fontSize: '1.1rem', color: '#64748B', lineHeight: 1.6 }}>
            From single-purpose AI agents to complete enterprise operating systems, 
            we engineer robust solutions tailored to your unique workflows.
          </p>
        </div>

        {/* 6 Grid Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
          gap: '2rem'
        }}>
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div 
                key={service.id}
                className="card-hover"
                style={{
                  backgroundColor: '#FFFFFF',
                  borderRadius: '20px',
                  padding: '2.25rem',
                  border: '1px solid #E2E8F0',
                  boxShadow: 'var(--shadow-sm)',
                  display: 'flex',
                  flexDirection: 'column',
                  justify: 'space-between',
                  position: 'relative'
                }}
              >
                <div>
                  {/* Top Bar with Icon & Badge */}
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                    <div style={{
                      width: '52px',
                      height: '52px',
                      borderRadius: '14px',
                      backgroundColor: service.bgColor,
                      color: service.color,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <Icon size={26} />
                    </div>
                    <span style={{
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      padding: '0.3rem 0.75rem',
                      borderRadius: '999px',
                      backgroundColor: '#F1F5F9',
                      color: '#475569'
                    }}>
                      {service.badge}
                    </span>
                  </div>

                  <h3 style={{ fontSize: '1.35rem', fontWeight: 700, marginBottom: '0.75rem', color: '#0F172A' }}>
                    {service.title}
                  </h3>

                  <p style={{ fontSize: '0.95rem', color: '#64748B', lineHeight: 1.6, marginBottom: '1.5rem' }}>
                    {service.shortDesc}
                  </p>

                  {/* Bullet Highlights */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', marginBottom: '1.75rem' }}>
                    {service.features.map((feat, fIdx) => (
                      <div key={fIdx} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.88rem', color: '#334155' }}>
                        <CheckCircle2 size={16} style={{ color: '#10B981', flexShrink: 0 }} />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Footer Action */}
                <div style={{
                  paddingTop: '1.25rem',
                  borderTop: '1px solid #F1F5F9',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between'
                }}>
                  <span style={{ fontSize: '0.82rem', fontWeight: 700, color: service.color }}>
                    ⚡ {service.impact}
                  </span>

                  <button 
                    onClick={() => setSelectedService(service)}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: '#4F46E5',
                      fontWeight: 600,
                      fontSize: '0.9rem',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.3rem',
                      cursor: 'pointer'
                    }}
                  >
                    Details <ArrowRight size={15} />
                  </button>
                </div>

              </div>
            );
          })}
        </div>

      </div>

      {/* Service Details Modal */}
      {selectedService && (
        <div className="modal-overlay" onClick={() => setSelectedService(null)}>
          <div 
            className="animate-slide-up"
            onClick={(e) => e.stopPropagation()}
            style={{
              backgroundColor: '#FFFFFF',
              borderRadius: '24px',
              maxWidth: '600px',
              width: '100%',
              padding: '2.5rem',
              boxShadow: '0 25px 50px -12px rgba(15, 23, 42, 0.25)',
              position: 'relative'
            }}
          >
            <button 
              onClick={() => setSelectedService(null)}
              style={{
                position: 'absolute',
                top: '1.5rem',
                right: '1.5rem',
                background: '#F1F5F9',
                border: 'none',
                borderRadius: '50%',
                width: '36px',
                height: '36px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer'
              }}
            >
              <X size={20} style={{ color: '#64748B' }} />
            </button>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
              <div style={{
                width: '56px',
                height: '56px',
                borderRadius: '16px',
                backgroundColor: selectedService.bgColor,
                color: selectedService.color,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <selectedService.icon size={30} />
              </div>
              <div>
                <span className="badge-pill" style={{ fontSize: '0.75rem', padding: '0.2rem 0.6rem', marginBottom: '0.25rem' }}>
                  {selectedService.badge}
                </span>
                <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#0F172A' }}>
                  {selectedService.title}
                </h3>
              </div>
            </div>

            <p style={{ fontSize: '1.05rem', color: '#475569', lineHeight: 1.6, marginBottom: '1.5rem' }}>
              {selectedService.shortDesc}
            </p>

            <div style={{
              backgroundColor: '#F8FAFC',
              borderRadius: '14px',
              padding: '1.25rem',
              border: '1px solid #E2E8F0',
              marginBottom: '1.75rem'
            }}>
              <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#0F172A', marginBottom: '0.75rem' }}>
                Key Capabilities & Deliverables:
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                {selectedService.features.map((feat, idx) => (
                  <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.9rem', color: '#334155' }}>
                    <CheckCircle2 size={16} style={{ color: '#10B981' }} />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
              <div>
                <div style={{ fontSize: '0.8rem', color: '#64748B' }}>Expected Impact</div>
                <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#10B981' }}>{selectedService.impact}</div>
              </div>

              <button 
                onClick={() => {
                  setSelectedService(null);
                  onOpenDemoModal();
                }}
                className="btn-primary"
              >
                Build This For My Business <ArrowRight size={16} />
              </button>
            </div>

          </div>
        </div>
      )}

    </section>
  );
}
