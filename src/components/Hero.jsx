import React, { useState, useEffect } from 'react';
import { 
  ArrowRight, Play, Zap, DollarSign, MessageSquare, 
  Terminal, CheckCircle2, RefreshCw
} from 'lucide-react';

export default function Hero({ onOpenDemoModal }) {
  const [selectedPreset, setSelectedPreset] = useState('sales');
  const [activeStep, setActiveStep] = useState(3); // Node 4 active

  const presets = {
    sales: {
      name: 'Sales Qualification',
      icon: Zap,
      workflowName: 'n8n_sales_outreach_v3.json',
      steps: [
        { id: 1, title: 'Inbound Webhook', node: 'HubSpot / Typeform', type: 'trigger', status: 'Synced', latency: '12ms' },
        { id: 2, title: 'AI Intent Classifier', node: 'Claude 3.5 Sonnet', type: 'agent', status: 'Processing', latency: '85ms' },
        { id: 3, title: 'Automated Outreach', node: 'Instantly Email API', type: 'action', status: 'Dispatched', latency: '42ms' },
        { id: 4, title: 'CRM & Postgres Sync', node: 'PostgreSQL Database', type: 'sync', status: 'Persisted', latency: '18ms' }
      ]
    },
    support: {
      name: '24/7 Support AI',
      icon: MessageSquare,
      workflowName: 'n8n_support_rag_agent.json',
      steps: [
        { id: 1, title: 'Zendesk Ticket', node: 'Zendesk Webhook', type: 'trigger', status: 'Captured', latency: '15ms' },
        { id: 2, title: 'Vector RAG Lookup', node: 'OpenAI Embeddings', type: 'agent', status: 'Matched', latency: '110ms' },
        { id: 3, title: 'Autonomous Answer', node: 'GPT-4o Agent', type: 'action', status: 'Generated', latency: '95ms' },
        { id: 4, title: 'Slack Notification', node: 'Slack Webhook', type: 'sync', status: 'Notified', latency: '22ms' }
      ]
    },
    finance: {
      name: 'Financial Audit',
      icon: DollarSign,
      workflowName: 'n8n_stripe_accounting.json',
      steps: [
        { id: 1, title: 'Stripe Payment', node: 'Stripe Webhook', type: 'trigger', status: 'Received', latency: '10ms' },
        { id: 2, title: 'Receipt OCR AI', node: 'GPT-4o Vision', type: 'agent', status: 'Extracted', latency: '130ms' },
        { id: 3, title: 'QuickBooks Sync', node: 'Intuit API', type: 'action', status: 'Recorded', latency: '55ms' },
        { id: 4, title: 'Exec Summary Email', node: 'SendGrid API', type: 'sync', status: 'Sent', latency: '25ms' }
      ]
    }
  };

  const currentWorkflow = presets[selectedPreset];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % currentWorkflow.steps.length);
    }, 2200);
    return () => clearInterval(interval);
  }, [selectedPreset, currentWorkflow.steps.length]);

  return (
    <section 
      style={{ 
        padding: '7rem 0 5rem 0', 
        position: 'relative', 
        overflow: 'hidden', 
        backgroundColor: '#09090B',
        WebkitFontSmoothing: 'antialiased',
        MozOsxFontSmoothing: 'grayscale'
      }}
    >
      {/* Structural Soft Background Grid Overlay (Opacity 15%) */}
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: 'linear-gradient(to right, rgba(255, 255, 255, 0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.03) 1px, transparent 1px)',
        backgroundSize: '4rem 4rem',
        opacity: 0.15,
        pointerEvents: 'none',
        zIndex: 0
      }} />

      {/* Crimson Ambient Radial Lighting Glow */}
      <div style={{
        position: 'absolute',
        top: '-10%',
        left: '20%',
        width: '600px',
        height: '350px',
        background: 'radial-gradient(circle, rgba(141, 7, 7, 0.16) 0%, rgba(9, 9, 11, 0) 70%)',
        filter: 'blur(140px)',
        pointerEvents: 'none',
        zIndex: 0
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        
        {/* Split Screen 2-Column Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '3rem',
          alignItems: 'center'
        }}>
          
          {/* 3. LEFT HERO CONTENT */}
          <div>
            
            {/* Crimson Pill Badge */}
            <div style={{ display: 'inline-block', marginBottom: '1.25rem' }}>
              <span style={{
                fontSize: '10px',
                fontWeight: 700,
                fontFamily: 'monospace',
                letterSpacing: '0.12em',
                padding: '0.28rem 0.9rem',
                borderRadius: '9999px',
                backgroundColor: 'rgba(9, 9, 11, 0.85)',
                color: '#D4D4D8',
                border: '1px solid rgba(141, 7, 7, 0.35)',
                textTransform: 'uppercase',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                boxShadow: 'inset 0 1px 2px rgba(141, 7, 7, 0.15)',
                backdropFilter: 'blur(12px)'
              }}>
                <span style={{ 
                  width: '6px', 
                  height: '6px', 
                  borderRadius: '50%', 
                  backgroundColor: '#8D0707', 
                  boxShadow: '0 0 8px #8D0707', 
                  display: 'inline-block' 
                }} />
                ENTERPRISE AI & AUTOMATION ENGINEERING
              </span>
            </div>

            {/* Razor-Sharp Headline */}
            <h1 style={{ 
              fontSize: 'clamp(1.8rem, 3.4vw, 2.75rem)', 
              fontWeight: 800, 
              lineHeight: 1.08, 
              letterSpacing: '-0.035em', 
              color: '#FFFFFF',
              marginBottom: '1.15rem'
            }}>
              Automate Complex B2B Operations with{' '}
              <span style={{ 
                background: 'linear-gradient(90deg, #FFFFFF 0%, #FECDD3 50%, #8D0707 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                fontFamily: '"Playfair Display", "Instrument Serif", Georgia, serif', 
                fontStyle: 'italic', 
                fontWeight: 600,
                filter: 'drop-shadow(0 0 20px rgba(141,7,7,0.35))',
                paddingRight: '0.2rem' 
              }}>
                Custom AI
              </span>{' '}
              & n8n Workflows
            </h1>

            {/* Subtitle */}
            <p style={{ 
              fontSize: '0.95rem', 
              color: '#A1A1AA', 
              lineHeight: 1.65, 
              maxWidth: '520px',
              marginBottom: '2rem',
              fontWeight: 400
            }}>
              We construct custom AI tools, autonomous n8n automation pipelines, and high-converting AI web platforms built for B2B scale.
            </p>

            {/* Action Controls */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', flexWrap: 'wrap', marginBottom: '2.5rem' }}>
              <button 
                onClick={onOpenDemoModal}
                style={{ 
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  padding: '0.8rem 1.6rem', 
                  fontSize: '0.78rem', 
                  fontWeight: 600,
                  letterSpacing: '0.02em',
                  borderRadius: '12px',
                  backgroundColor: '#8D0707',
                  backgroundImage: 'linear-gradient(135deg, #A80909 0%, #750505 100%)',
                  color: '#FFFFFF',
                  border: '1px solid rgba(248, 113, 113, 0.25)',
                  boxShadow: '0 0 25px rgba(141, 7, 7, 0.4)',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.backgroundColor = '#A80909';
                  e.currentTarget.style.boxShadow = '0 0 35px rgba(141, 7, 7, 0.6)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.backgroundColor = '#8D0707';
                  e.currentTarget.style.boxShadow = '0 0 25px rgba(141, 7, 7, 0.4)';
                }}
              >
                Book Automation Audit <ArrowRight size={15} />
              </button>

              <a 
                href="#workflow-showcase" 
                style={{ 
                  display: 'inline-flex', 
                  alignItems: 'center', 
                  gap: '0.45rem', 
                  padding: '0.8rem 1.6rem', 
                  fontSize: '0.78rem', 
                  fontWeight: 500, 
                  color: '#E4E4E7', 
                  backgroundColor: 'rgba(24, 24, 27, 0.9)', 
                  border: '1px solid #27272A', 
                  borderRadius: '12px',
                  textDecoration: 'none',
                  backdropFilter: 'blur(12px)',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgba(39, 39, 42, 0.9)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgba(24, 24, 27, 0.9)';
                }}
              >
                <Play size={13} fill="#E4E4E7" /> Watch Demo
              </a>
            </div>

            {/* 4. STATS BAR */}
            <div style={{
              backgroundColor: 'rgba(9, 9, 11, 0.4)',
              backdropFilter: 'blur(20px)',
              borderRadius: '16px',
              padding: '1.25rem',
              border: '1px solid rgba(39, 39, 42, 0.6)',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.8)',
              maxWidth: '520px'
            }}>
              <div className="hero-stats-grid" style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(4, 1fr)',
                gap: '0.5rem',
                alignItems: 'center'
              }}>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ 
                    fontSize: '1.6rem', 
                    fontWeight: 900, 
                    background: 'linear-gradient(to bottom, #FFFFFF, #A1A1AA)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    letterSpacing: '-0.03em' 
                  }}>
                    150+
                  </div>
                  <div style={{ fontSize: '10px', fontFamily: 'monospace', color: '#71717A', textTransform: 'uppercase', marginTop: '0.2rem' }}>
                    Projects
                  </div>
                </div>

                <div className="hero-stat-border" style={{ textAlign: 'center', borderLeft: '1px solid rgba(39, 39, 42, 0.6)' }}>
                  <div style={{ 
                    fontSize: '1.6rem', 
                    fontWeight: 900, 
                    background: 'linear-gradient(to bottom, #FFFFFF, #A1A1AA)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    letterSpacing: '-0.03em' 
                  }}>
                    120k+
                  </div>
                  <div style={{ fontSize: '10px', fontFamily: 'monospace', color: '#71717A', textTransform: 'uppercase', marginTop: '0.2rem' }}>
                    Hrs Saved
                  </div>
                </div>

                <div className="hero-stat-border" style={{ textAlign: 'center', borderLeft: '1px solid rgba(39, 39, 42, 0.6)' }}>
                  <div style={{ 
                    fontSize: '1.6rem', 
                    fontWeight: 900, 
                    background: 'linear-gradient(to bottom, #FFFFFF, #A1A1AA)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    letterSpacing: '-0.03em' 
                  }}>
                    $4.8M+
                  </div>
                  <div style={{ fontSize: '10px', fontFamily: 'monospace', color: '#71717A', textTransform: 'uppercase', marginTop: '0.2rem' }}>
                    Client ROI
                  </div>
                </div>

                <div className="hero-stat-border" style={{ textAlign: 'center', borderLeft: '1px solid rgba(39, 39, 42, 0.6)' }}>
                  <div style={{ 
                    fontSize: '1.6rem', 
                    fontWeight: 900, 
                    background: 'linear-gradient(to bottom, #FFFFFF, #A1A1AA)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    letterSpacing: '-0.03em' 
                  }}>
                    99.2%
                  </div>
                  <div style={{ fontSize: '10px', fontFamily: 'monospace', color: '#71717A', textTransform: 'uppercase', marginTop: '0.2rem' }}>
                    CSAT
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* 5. RIGHT WORKFLOW INSPECTOR CARD */}
          <div style={{ position: 'relative' }}>
            
            {/* Ambient Crimson Halo Glow behind card */}
            <div style={{
              position: 'absolute',
              top: '10px',
              right: '-10px',
              width: '350px',
              height: '350px',
              background: 'rgba(141, 7, 7, 0.15)',
              filter: 'blur(130px)',
              pointerEvents: 'none',
              zIndex: -1
            }} />

            {/* Main Container Frame */}
            <div style={{
              backgroundColor: 'rgba(9, 9, 11, 0.7)',
              backdropFilter: 'blur(24px)',
              borderRadius: '20px',
              border: '1px solid rgba(39, 39, 42, 0.8)',
              boxShadow: '0 0 50px rgba(0, 0, 0, 0.9)',
              overflow: 'hidden'
            }}>
              
              {/* Top Bar */}
              <div style={{
                backgroundColor: '#18181B',
                padding: '0.75rem 1.15rem',
                borderBottom: '1px solid rgba(39, 39, 42, 0.8)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <div style={{ display: 'flex', gap: '0.4rem' }}>
                    <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#FF5F56', display: 'inline-block' }} />
                    <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#FFBD2E', display: 'inline-block' }} />
                    <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#27C93F', display: 'inline-block' }} />
                  </div>
                  <span style={{ fontSize: '0.75rem', fontWeight: 500, color: '#D4D4D8', fontFamily: 'monospace', marginLeft: '0.4rem' }}>
                    {currentWorkflow.workflowName}
                  </span>
                </div>

                {/* Live Tag */}
                <span style={{
                  fontSize: '10px',
                  fontWeight: 600,
                  color: '#34D399',
                  backgroundColor: 'rgba(6, 78, 59, 0.6)',
                  border: '1px solid rgba(16, 185, 129, 0.3)',
                  padding: '0.2rem 0.65rem',
                  borderRadius: '9999px',
                  fontFamily: 'monospace',
                  letterSpacing: '0.05em'
                }}>
                  ● LIVE
                </span>
              </div>

              {/* Tab Controls */}
              <div style={{
                backgroundColor: '#09090B',
                padding: '0.5rem 1rem',
                borderBottom: '1px solid rgba(39, 39, 42, 0.8)',
                display: 'flex',
                gap: '0.4rem',
                overflowX: 'auto',
                scrollbarWidth: 'none'
              }}>
                {Object.keys(presets).map((key) => {
                  const p = presets[key];
                  const isActive = selectedPreset === key;
                  return (
                    <button
                      key={key}
                      onClick={() => {
                        setSelectedPreset(key);
                        setActiveStep(0);
                      }}
                      style={{
                        padding: '0.35rem 0.75rem',
                        borderRadius: '8px',
                        border: 'none',
                        backgroundColor: isActive ? '#8D0707' : 'transparent',
                        color: isActive ? '#FFFFFF' : '#A1A1AA',
                        fontSize: '0.75rem',
                        fontWeight: 500,
                        cursor: 'pointer',
                        whiteSpace: 'nowrap',
                        boxShadow: isActive ? '0 0 15px rgba(141, 7, 7, 0.5)' : 'none',
                        transition: 'all 0.2s ease'
                      }}
                    >
                      {p.name}
                    </button>
                  );
                })}
              </div>

              {/* Workflow Step Nodes (1 to 4) */}
              <div style={{ padding: '1.15rem', backgroundColor: '#09090B' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
                  {currentWorkflow.steps.map((step, idx) => {
                    const isActive = activeStep === idx;
                    return (
                      <div
                        key={step.id}
                        style={{
                          backgroundColor: isActive ? 'rgba(141, 7, 7, 0.1)' : 'rgba(24, 24, 27, 0.5)',
                          border: isActive ? '1px solid rgba(141, 7, 7, 0.6)' : '1px solid rgba(39, 39, 42, 0.8)',
                          borderRadius: '12px',
                          padding: '0.85rem 1rem',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          boxShadow: isActive ? '0 0 20px rgba(141, 7, 7, 0.2)' : 'none',
                          transition: 'all 0.2s ease'
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                          <div style={{
                            width: '26px',
                            height: '26px',
                            borderRadius: '8px',
                            backgroundColor: isActive ? '#8D0707' : '#27272A',
                            color: '#FFFFFF',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '0.75rem',
                            fontWeight: 700,
                            boxShadow: isActive ? '0 0 10px #8D0707' : 'none'
                          }}>
                            {step.id}
                          </div>

                          <div>
                            <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#FFFFFF', lineHeight: 1.2 }}>
                              {step.title}
                            </div>
                            <div style={{ fontSize: '0.72rem', color: '#94A3B8', marginTop: '0.1rem' }}>
                              {step.node}
                            </div>
                          </div>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                          <span style={{
                            fontSize: '11px',
                            fontFamily: 'monospace',
                            color: '#A1A1AA',
                            backgroundColor: '#18181B',
                            padding: '0.15rem 0.45rem',
                            borderRadius: '5px',
                            border: '1px solid #27272A'
                          }}>
                            {step.latency}
                          </span>

                          <span style={{
                            fontSize: '11px',
                            fontFamily: 'monospace',
                            fontWeight: 600,
                            color: isActive ? '#34D399' : '#A1A1AA',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.25rem'
                          }}>
                            {isActive ? <RefreshCw size={11} className="spin-icon" /> : <CheckCircle2 size={11} />}
                            {step.status}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Bottom Terminal / Payload Footer */}
              <div style={{
                backgroundColor: '#09090B',
                padding: '0.65rem 1rem',
                borderTop: '1px solid rgba(39, 39, 42, 0.8)',
                fontFamily: 'monospace',
                fontSize: '11px',
                color: '#A1A1AA',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                overflowX: 'auto',
                scrollbarWidth: 'none'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', whiteSpace: 'nowrap' }}>
                  <Terminal size={12} color="#F87171" />
                  <span>
                    <span style={{ color: '#F87171' }}>"event"</span>: <span style={{ color: '#FFFFFF' }}>"{currentWorkflow.steps[activeStep].title.toLowerCase().replace(/ /g, '_')}"</span>,{' '}
                    <span style={{ color: '#34D399' }}>"status"</span>: <span style={{ color: '#FFFFFF' }}>"200_OK"</span>
                  </span>
                </div>
                <span style={{ color: '#71717A', marginLeft: '1rem', whiteSpace: 'nowrap' }}>n8n_v1.68</span>
              </div>

            </div>
          </div>

        </div>

      </div>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .spin-icon {
          animation: spin 1.5s linear infinite;
        }

        @media (max-width: 640px) {
          .hero-stats-grid {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 1rem !important;
          }
          .hero-stat-border {
            border-left: none !important;
          }
        }
      `}</style>
    </section>
  );
}
