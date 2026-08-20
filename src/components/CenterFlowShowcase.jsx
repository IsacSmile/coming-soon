import React, { useState, useEffect } from 'react';
import { 
  Bot, Workflow, Zap, Database, Cpu, MessageSquare, 
  Sparkles, Layers, Activity, CheckCircle2, ArrowRight, ShieldCheck, Play
} from 'lucide-react';

export default function CenterFlowShowcase() {
  const [activeNode, setActiveNode] = useState('hubspot');
  const [pulseOffset, setPulseOffset] = useState(0);

  // Animated pulse along flow lines
  useEffect(() => {
    const interval = setInterval(() => {
      setPulseOffset((prev) => (prev + 2) % 100);
    }, 40);
    return () => clearInterval(interval);
  }, []);

  const satelliteNodes = [
    {
      id: 'hubspot',
      label: 'HubSpot CRM',
      category: 'Inbound Trigger',
      icon: Workflow,
      angle: 0, // Right (0 deg)
      color: '#F97316',
      payload: '{ "event": "crm.lead_created", "lead_score": 92, "company": "Stripe" }'
    },
    {
      id: 'claude',
      label: 'Claude 3.5 Sonnet',
      category: 'AI Reasoning',
      icon: Cpu,
      angle: 45, // Bottom Right
      color: '#8B5CF6',
      payload: '{ "model": "claude-3-5-sonnet", "intent": "ENTERPRISE_PURCHASE", "confidence": 0.98 }'
    },
    {
      id: 'stripe',
      label: 'Stripe Billing',
      category: 'Financial Webhook',
      icon: Zap,
      angle: 90, // Bottom
      color: '#6366F1',
      payload: '{ "type": "invoice.payment_succeeded", "amount": 450000, "currency": "usd" }'
    },
    {
      id: 'instantly',
      label: 'Instantly Email',
      category: 'Outbound Action',
      icon: MessageSquare,
      angle: 135, // Bottom Left
      color: '#EC4899',
      payload: '{ "action": "send_drip_email", "template_id": "enterprise_demo_v2" }'
    },
    {
      id: 'postgres',
      label: 'PostgreSQL Vector DB',
      category: 'System Memory',
      icon: Database,
      angle: 180, // Left
      color: '#10B981',
      payload: '{ "vector_search": "RAG_context_query", "matches": 4, "latency": "0.12ms" }'
    },
    {
      id: 'slack',
      label: 'Slack Channel Alert',
      category: 'Team Notification',
      icon: Layers,
      angle: 225, // Top Left
      color: '#3B82F6',
      payload: '{ "channel": "#sales-p0-deals", "alert": "High intent deal assigned" }'
    },
    {
      id: 'zendesk',
      label: 'Zendesk Support',
      category: 'Ticket Resolution',
      icon: Bot,
      angle: 270, // Top
      color: '#14B8A6',
      payload: '{ "ticket_id": "TK_99182", "status": "AUTONOMOUSLY_RESOLVED" }'
    },
    {
      id: 'notion',
      label: 'Notion & Sheets',
      category: 'Report Sync',
      icon: Sparkles,
      angle: 315, // Top Right
      color: '#F59E0B',
      payload: '{ "sync_status": "SUCCESS", "rows_updated": 14, "timestamp": "NOW" }'
    }
  ];

  const activeNodeData = satelliteNodes.find(n => n.id === activeNode) || satelliteNodes[0];

  return (
    <section style={{ padding: '6rem 0', backgroundColor: '#0B0F19', color: '#F8FAFC', position: 'relative', overflow: 'hidden' }}>
      
      {/* Radial Background Light Grid */}
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '1000px',
        height: '1000px',
        background: 'radial-gradient(circle, rgba(141, 7, 7, 0.12) 0%, rgba(79, 70, 229, 0.08) 40%, rgba(11, 15, 25, 0) 70%)',
        pointerEvents: 'none'
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        
        {/* Section Header */}
        <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto 4rem auto' }}>
          <div style={{ display: 'inline-block', marginBottom: '1rem' }}>
            <span style={{
              fontSize: '0.82rem',
              fontWeight: 700,
              padding: '0.35rem 1rem',
              borderRadius: '999px',
              backgroundColor: 'rgba(141, 7, 7, 0.2)',
              color: '#F87171',
              border: '1px solid rgba(141, 7, 7, 0.4)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem'
            }}>
              <Activity size={14} /> Center Flow Architecture
            </span>
          </div>

          <h2 style={{ fontSize: 'clamp(2.25rem, 4vw, 3.25rem)', fontWeight: 800, marginBottom: '1.25rem', letterSpacing: '-0.03em', lineHeight: 1.15 }}>
            Centralized AI Intelligence Flow
          </h2>
          <p style={{ fontSize: '1.1rem', color: '#94A3B8', lineHeight: 1.6 }}>
            Every software application in your stack routes through the Thrine Media Core Engine. 
            Real-time events stream into autonomous reasoning nodes with ultra-low latency.
          </p>
        </div>

        {/* Interactive Radial Canvas Container */}
        <div style={{
          position: 'relative',
          maxWidth: '920px',
          height: '620px',
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }} className="center-flow-canvas">
          
          {/* SVG Animated Flow Lines Connecting Center Hub to Satellites */}
          <svg style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
            <defs>
              <linearGradient id="flowGlow" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#8D0707" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#4F46E5" stopOpacity="0.8" />
              </linearGradient>
            </defs>

            {satelliteNodes.map((node) => {
              const rad = (node.angle * Math.PI) / 180;
              const radius = 240; // Distance from center
              const cx = 460;
              const cy = 310;
              const x = cx + radius * Math.cos(rad);
              const y = cy + radius * Math.sin(rad);

              const isActive = activeNode === node.id;

              return (
                <g key={node.id}>
                  {/* Connecting Line */}
                  <line
                    x1={cx}
                    y1={cy}
                    x2={x}
                    y2={y}
                    stroke={isActive ? node.color : '#1E293B'}
                    strokeWidth={isActive ? '2.5' : '1'}
                    strokeDasharray={isActive ? 'none' : '4 4'}
                    opacity={isActive ? 1 : 0.4}
                    style={{ transition: 'all 0.3s ease' }}
                  />

                  {/* Flowing Pulse Particle Moving along the Line */}
                  {isActive && (
                    <circle
                      cx={cx + (x - cx) * (pulseOffset / 100)}
                      cy={cy + (y - cy) * (pulseOffset / 100)}
                      r="4"
                      fill={node.color}
                      style={{
                        filter: `drop-shadow(0 0 8px ${node.color})`
                      }}
                    />
                  )}
                </g>
              );
            })}
          </svg>

          {/* CENTRAL CORE HUB NODE */}
          <div 
            style={{
              position: 'absolute',
              width: '160px',
              height: '160px',
              borderRadius: '50%',
              backgroundColor: '#0F172A',
              border: '2px solid #8D0707',
              boxShadow: '0 0 50px rgba(141, 7, 7, 0.4), inset 0 0 20px rgba(141, 7, 7, 0.2)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              textAlign: 'center',
              zIndex: 10,
              cursor: 'pointer'
            }}
          >
            {/* Concentric Pulse Ring Animation */}
            <div style={{
              position: 'absolute',
              inset: '-12px',
              borderRadius: '50%',
              border: '1px solid rgba(141, 7, 7, 0.4)',
              animation: 'pulseRing 3s infinite linear'
            }} />

            <div style={{
              width: '42px',
              height: '42px',
              borderRadius: '12px',
              backgroundColor: '#8D0707',
              color: '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 900,
              fontSize: '1.25rem',
              marginBottom: '0.4rem',
              boxShadow: '0 4px 14px rgba(141, 7, 7, 0.5)'
            }}>
              T
            </div>

            <div style={{ fontSize: '0.85rem', fontWeight: 800, color: '#FFFFFF', lineHeight: 1.1 }}>
              Thrine Core
            </div>
            <span style={{ fontSize: '0.7rem', color: '#10B981', fontWeight: 600, marginTop: '0.2rem', display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
              <Activity size={10} /> Active Router
            </span>
          </div>

          {/* SATELLITE NODES */}
          {satelliteNodes.map((node) => {
            const rad = (node.angle * Math.PI) / 180;
            const radius = 240;
            const cx = 460;
            const cy = 310;
            const leftPos = cx + radius * Math.cos(rad) - 75; // center offset
            const topPos = cy + radius * Math.sin(rad) - 30;

            const isActive = activeNode === node.id;
            const IconComp = node.icon;

            return (
              <div
                key={node.id}
                onClick={() => setActiveNode(node.id)}
                onMouseEnter={() => setActiveNode(node.id)}
                style={{
                  position: 'absolute',
                  left: `${leftPos}px`,
                  top: `${topPos}px`,
                  width: '150px',
                  backgroundColor: isActive ? '#1E293B' : '#0F172A',
                  border: isActive ? `2px solid ${node.color}` : '1px solid #1E293B',
                  borderRadius: '14px',
                  padding: '0.65rem 0.85rem',
                  cursor: 'pointer',
                  transition: 'all 0.25s ease',
                  boxShadow: isActive ? `0 10px 25px -5px ${node.color}40` : '0 4px 12px rgba(0,0,0,0.3)',
                  zIndex: isActive ? 20 : 5
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.2rem' }}>
                  <div style={{ color: node.color, display: 'flex' }}>
                    <IconComp size={16} />
                  </div>
                  <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#F8FAFC', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {node.label}
                  </span>
                </div>
                <div style={{ fontSize: '0.68rem', color: '#94A3B8' }}>
                  {node.category}
                </div>
              </div>
            );
          })}

        </div>

        {/* BOTTOM REAL-TIME EVENT INSPECTOR WIDGET */}
        <div style={{
          maxWidth: '780px',
          margin: '2rem auto 0 auto',
          backgroundColor: '#0F172A',
          border: '1px solid #1E293B',
          borderRadius: '16px',
          padding: '1.25rem 1.5rem',
          boxShadow: '0 20px 40px rgba(0,0,0,0.4)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1rem'
        }}>
          <div>
            <div style={{ fontSize: '0.75rem', color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.25rem' }}>
              Selected Node Stream Inspect
            </div>
            <div style={{ fontSize: '1rem', fontWeight: 700, color: activeNodeData.color, display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <activeNodeData.icon size={18} /> {activeNodeData.label} ({activeNodeData.category})
            </div>
            <code style={{ fontSize: '0.8rem', color: '#E2E8F0', fontFamily: 'monospace', display: 'block', marginTop: '0.4rem', backgroundColor: '#0B0F19', padding: '0.4rem 0.75rem', borderRadius: '8px' }}>
              {activeNodeData.payload}
            </code>
          </div>

          <div style={{ textAlign: 'right' }}>
            <span className="badge-pill" style={{ backgroundColor: 'rgba(16, 185, 129, 0.15)', color: '#10B981', border: '1px solid rgba(16, 185, 129, 0.3)', fontSize: '0.78rem' }}>
              ⚡ Latency: 0.18ms
            </span>
          </div>
        </div>

      </div>

      <style>{`
        @keyframes pulseRing {
          0% { transform: scale(0.95); opacity: 0.8; }
          50% { transform: scale(1.08); opacity: 0.3; }
          100% { transform: scale(0.95); opacity: 0.8; }
        }
        @media (max-width: 900px) {
          .center-flow-canvas {
            transform: scale(0.75);
            height: 480px !important;
          }
        }
      `}</style>
    </section>
  );
}
