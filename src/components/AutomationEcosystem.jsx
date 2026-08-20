import React, { useState, useEffect } from 'react';
import { 
  Workflow, Bot, Zap, Users, Home, Building, Briefcase, Mail, ArrowRight, Activity, ShieldCheck, RefreshCw, CheckCircle2 
} from 'lucide-react';

export default function AutomationEcosystem({ onOpenDemoModal }) {
  const [activeNodeId, setActiveNodeId] = useState('email-sheet-ingestion');
  const [pulsePos, setPulsePos] = useState(0);

  // Smooth 60fps single-color pulse animation loop
  useEffect(() => {
    const interval = setInterval(() => {
      setPulsePos((prev) => (prev + 1.2) % 100);
    }, 30);
    return () => clearInterval(interval);
  }, []);

  // Single Core Brand Color: Deep Crimson #8D0707
  const BRAND_COLOR = '#8D0707';
  const BRAND_HIGHLIGHT = '#F87171';
  const BRAND_BG = 'rgba(141, 7, 7, 0.15)';
  const BRAND_BORDER = 'rgba(141, 7, 7, 0.35)';

  // 8 Distinct, Spacious Nodes Including Roofing, Construction, and B2B SaaS
  const nodes = [
    {
      id: 'roofing-company',
      title: 'Roofing Company AI Engine',
      shortLabel: 'Roofing AI',
      icon: Home,
      angle: 270, // Top
      latency: '14ms',
      velocity: '< 45s Instant Quote',
      status: 'Speed-To-Lead Active',
      description: 'Automated roof damage inspection OCR, instant satellite quote generation, speed-to-lead CRM dispatch, and 24/7 AI receptionist for roofing contractors.'
    },
    {
      id: 'construction-company',
      title: 'Construction Company AI Engine',
      shortLabel: 'Construction AI',
      icon: Building,
      angle: 315, // Top Right
      latency: '8ms',
      velocity: 'Blueprint OCR Active',
      status: 'Site Dispatch Live',
      description: 'Automates subcontractor bid sheet comparison, material quantity takeoffs from blueprints, QuickBooks billing sync, and site safety audit tracking.'
    },
    {
      id: 'b2b-enterprise',
      title: 'B2B SaaS & Enterprise AI',
      shortLabel: 'B2B Enterprise AI',
      icon: Briefcase,
      angle: 0, // Right
      latency: '6ms',
      velocity: 'SOC2 Encrypted Sync',
      status: 'Multi-Tenant Active',
      description: 'Automated multi-tenant client workspace onboarding, AI lead qualification, outbound sales pipeline routing, and executive BI margin analytics.'
    },
    {
      id: 'email-sheet-ingestion',
      title: 'Email & Google Sheet Auto-AI',
      shortLabel: 'Email & Sheet AI',
      icon: Mail,
      angle: 45, // Bottom Right
      latency: '4ms',
      velocity: 'Auto-Parses Inbox & Sheets',
      status: 'Listening 24/7',
      description: 'Monitors incoming customer emails, quote request forms, and Google Sheets / Excel lead lists, extracting job specs and customer data automatically.'
    },
    {
      id: 'instant-quote-engine',
      title: 'Instant AI Quote Generator',
      shortLabel: 'Instant Quote AI',
      icon: Zap,
      angle: 90, // Bottom
      latency: '18ms',
      velocity: 'Line-Item PDF Builder',
      status: 'Auto-Quoting',
      description: 'Combines satellite pitch measurements, material prices, and labor rates to auto-generate line-item PDF estimates in seconds.'
    },
    {
      id: 'ai-receptionist',
      title: '24/7 Autonomous AI Receptionist',
      shortLabel: '24/7 Voice & SMS AI',
      icon: Bot,
      angle: 135, // Bottom Left
      latency: '85ms',
      velocity: 'Voice & SMS Active',
      status: '24/7 Answering',
      description: 'Handles inbound homeowner phone calls and SMS inquiries 24/7, answering roofing and construction FAQs and booking site inspection appointments.'
    },
    {
      id: 'crm-dispatch',
      title: 'CRM Lead & Crew Dispatch',
      shortLabel: 'CRM Lead Dispatch',
      icon: Users,
      angle: 180, // Left
      latency: '8ms',
      velocity: 'Speed-To-Lead < 60s',
      status: 'Auto-Routing',
      description: 'Instantly syncs qualified leads to AccuLynx, Jobber, Salesforce, or HubSpot with automated field rep SMS alerts.'
    },
    {
      id: 'n8n-pipeline',
      title: 'n8n Automated Workflow Engine',
      shortLabel: 'n8n Automation',
      icon: Workflow,
      angle: 225, // Top Left
      latency: '12ms',
      velocity: 'Active Workflow Triggers',
      status: 'Pipelines Running',
      description: 'Executes automated multi-step pipelines linking CRM updates, estimate PDF creation, and team notifications.'
    }
  ];

  // Inter-Node Single Color Mesh Connections
  const meshConnections = [
    { from: 'roofing-company', to: 'construction-company' },
    { from: 'construction-company', to: 'b2b-enterprise' },
    { from: 'b2b-enterprise', to: 'email-sheet-ingestion' },
    { from: 'email-sheet-ingestion', to: 'instant-quote-engine' },
    { from: 'instant-quote-engine', to: 'ai-receptionist' },
    { from: 'ai-receptionist', to: 'crm-dispatch' },
    { from: 'crm-dispatch', to: 'n8n-pipeline' },
    { from: 'n8n-pipeline', to: 'roofing-company' },
    // Cross connections
    { from: 'email-sheet-ingestion', to: 'crm-dispatch' },
    { from: 'roofing-company', to: 'b2b-enterprise' },
    { from: 'construction-company', to: 'instant-quote-engine' }
  ];

  const activeNode = nodes.find((n) => n.id === activeNodeId) || nodes[3];

  // Spacious, minimalist radial layout constants
  const SVG_CX = 480;
  const SVG_CY = 360;
  const RADIUS = 260;

  return (
    <section 
      id="ai-ecosystem" 
      style={{
        padding: '5.5rem 0',
        backgroundColor: '#09090B',
        color: '#F8FAFC',
        position: 'relative',
        overflow: 'hidden',
        borderBottom: '1px solid #1E293B'
      }}
    >
      {/* Subtle Crimson Ambient Glow */}
      <div 
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '950px',
          height: '750px',
          background: 'radial-gradient(circle, rgba(141, 7, 7, 0.14) 0%, rgba(9, 9, 11, 0) 70%)',
          pointerEvents: 'none',
          zIndex: 0
        }} 
      />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        
        {/* Section Header */}
        <div style={{ textAlign: 'center', maxWidth: '840px', margin: '0 auto 2.5rem auto', padding: '0 1rem' }}>
          <div style={{ display: 'inline-block', marginBottom: '0.85rem' }}>
            <span style={{
              fontSize: '0.78rem',
              fontWeight: 800,
              letterSpacing: '0.08em',
              padding: '0.4rem 1.15rem',
              borderRadius: '999px',
              backgroundColor: BRAND_BG,
              color: BRAND_HIGHLIGHT,
              border: `1px solid ${BRAND_BORDER}`,
              textTransform: 'uppercase'
            }}>
              ROOFING, CONSTRUCTION & B2B AI AUTOMATION
            </span>
          </div>

          <h2 style={{
            fontSize: 'clamp(1.8rem, 3.2vw, 2.6rem)',
            fontWeight: 800,
            lineHeight: 1.15,
            color: '#FFFFFF',
            letterSpacing: '-0.03em',
            marginBottom: '0.65rem'
          }}>
            Automated Business AI Ecosystem
          </h2>

          <p style={{
            fontSize: '0.98rem',
            color: '#A1A1AA',
            lineHeight: 1.6,
            maxWidth: '700px',
            margin: '0 auto'
          }}>
            Automatically read incoming emails & Google Sheets, generate instant estimates, 
            and dispatch qualified leads to your CRM in real time for Roofing, Construction, and B2B enterprises.
          </p>
        </div>

        {/* Clean Single-Color Quick Switcher Pills */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '0.45rem',
          flexWrap: 'wrap',
          marginBottom: '2.5rem'
        }}>
          {nodes.map((node) => {
            const isActive = activeNodeId === node.id;
            return (
              <button
                key={node.id}
                onClick={() => setActiveNodeId(node.id)}
                style={{
                  padding: '0.4rem 0.95rem',
                  borderRadius: '999px',
                  border: 'none',
                  backgroundColor: isActive ? BRAND_COLOR : 'rgba(24, 24, 27, 0.85)',
                  color: isActive ? '#FFFFFF' : '#A1A1AA',
                  fontSize: '0.76rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  boxShadow: isActive ? '0 0 16px rgba(141, 7, 7, 0.5)' : 'none',
                  transition: 'all 0.25s ease'
                }}
              >
                {node.shortLabel}
              </button>
            );
          })}
        </div>

        {/* DESKTOP & TABLET MINIMAL RADIAL FLOW VISUALIZATION */}
        <div 
          className="desktop-radial-view"
          style={{
            position: 'relative',
            maxWidth: '960px',
            height: '720px',
            margin: '0 auto 1.5rem auto',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <style>{`
            @keyframes singleColorBeamStream {
              from { stroke-dashoffset: 24; }
              to { stroke-dashoffset: 0; }
            }
          `}</style>

          {/* SVG Connection Beams (Single Brand Color #8D0707) */}
          <svg 
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              pointerEvents: 'none',
              zIndex: 1
            }}
            viewBox="0 0 960 720"
          >
            {/* 1. Inter-Node Mesh Lines */}
            {meshConnections.map((conn, idx) => {
              const nodeFrom = nodes.find(n => n.id === conn.from);
              const nodeTo = nodes.find(n => n.id === conn.to);
              if (!nodeFrom || !nodeTo) return null;

              const radFrom = (nodeFrom.angle * Math.PI) / 180;
              const fromX = SVG_CX + RADIUS * Math.cos(radFrom);
              const fromY = SVG_CY + RADIUS * Math.sin(radFrom);

              const radTo = (nodeTo.angle * Math.PI) / 180;
              const toX = SVG_CX + RADIUS * Math.cos(radTo);
              const toY = SVG_CY + RADIUS * Math.sin(radTo);

              const isMeshActive = activeNodeId === conn.from || activeNodeId === conn.to;

              const meshPulseRatio = ((pulsePos * 1.3 + idx * 18) % 100) / 100;
              const mPulseX = fromX + (toX - fromX) * meshPulseRatio;
              const mPulseY = fromY + (toY - fromY) * meshPulseRatio;

              return (
                <g key={`mesh-${idx}`}>
                  <line
                    x1={fromX}
                    y1={fromY}
                    x2={toX}
                    y2={toY}
                    stroke={BRAND_COLOR}
                    strokeWidth={isMeshActive ? '1.8' : '1'}
                    strokeDasharray={isMeshActive ? '4 4' : '2 4'}
                    opacity={isMeshActive ? 0.85 : 0.2}
                    style={{ transition: 'all 0.3s ease' }}
                  />

                  <circle
                    cx={mPulseX}
                    cy={mPulseY}
                    r={isMeshActive ? '3.5' : '2'}
                    fill={BRAND_HIGHLIGHT}
                    opacity={isMeshActive ? 0.95 : 0.3}
                    style={{
                      filter: isMeshActive ? 'drop-shadow(0 0 6px rgba(141, 7, 7, 0.8))' : 'none'
                    }}
                  />
                </g>
              );
            })}

            {/* 2. Central Hub Beams */}
            {nodes.map((node) => {
              const rad = (node.angle * Math.PI) / 180;
              const targetX = SVG_CX + RADIUS * Math.cos(rad);
              const targetY = SVG_CY + RADIUS * Math.sin(rad);

              const isActive = activeNodeId === node.id;
              
              const p1Ratio = (pulsePos / 100);
              const p2Ratio = ((pulsePos + 50) % 100) / 100;

              const pulse1X = SVG_CX + (targetX - SVG_CX) * p1Ratio;
              const pulse1Y = SVG_CY + (targetY - SVG_CY) * p1Ratio;

              const pulse2X = SVG_CX + (targetX - SVG_CX) * p2Ratio;
              const pulse2Y = SVG_CY + (targetY - SVG_CY) * p2Ratio;

              return (
                <g key={node.id}>
                  {/* Outer Glow */}
                  <line
                    x1={SVG_CX}
                    y1={SVG_CY}
                    x2={targetX}
                    y2={targetY}
                    stroke={BRAND_COLOR}
                    strokeWidth={isActive ? '5' : '2.5'}
                    opacity={isActive ? 0.8 : 0.22}
                    style={{ filter: `blur(${isActive ? '4px' : '2px'})`, transition: 'all 0.3s ease' }}
                  />

                  {/* Solid Beam */}
                  <line
                    x1={SVG_CX}
                    y1={SVG_CY}
                    x2={targetX}
                    y2={targetY}
                    stroke={BRAND_COLOR}
                    strokeWidth={isActive ? '2.5' : '1.5'}
                    opacity={isActive ? 1 : 0.55}
                    style={{ transition: 'all 0.3s ease' }}
                  />

                  {/* Animated Laser Overlay */}
                  <line
                    x1={SVG_CX}
                    y1={SVG_CY}
                    x2={targetX}
                    y2={targetY}
                    stroke={BRAND_HIGHLIGHT}
                    strokeWidth={isActive ? '2' : '1.2'}
                    strokeDasharray="4 8"
                    opacity={isActive ? 0.95 : 0.4}
                    style={{ 
                      animation: 'singleColorBeamStream 1.2s linear infinite',
                      transition: 'all 0.3s ease'
                    }}
                  />

                  {/* Anchor Dots */}
                  <circle
                    cx={targetX}
                    cy={targetY}
                    r={isActive ? '5' : '3.5'}
                    fill={BRAND_COLOR}
                    style={{ filter: 'drop-shadow(0 0 10px rgba(141, 7, 7, 0.8))', transition: 'all 0.3s ease' }}
                  />

                  {/* Moving Packets */}
                  <circle
                    cx={pulse1X}
                    cy={pulse1Y}
                    r={isActive ? '4.5' : '3'}
                    fill="#FFFFFF"
                    opacity={isActive ? 1 : 0.75}
                    style={{
                      filter: 'drop-shadow(0 0 8px rgba(141, 7, 7, 0.9))'
                    }}
                  />
                  <circle
                    cx={pulse2X}
                    cy={pulse2Y}
                    r={isActive ? '4.5' : '3'}
                    fill="#FFFFFF"
                    opacity={isActive ? 1 : 0.75}
                    style={{
                      filter: 'drop-shadow(0 0 8px rgba(141, 7, 7, 0.9))'
                    }}
                  />
                </g>
              );
            })}
          </svg>

          {/* CENTER NODE: CUSTOM AI & AUTOMATION HUB */}
          <div
            style={{
              position: 'absolute',
              width: '152px',
              height: '152px',
              borderRadius: '50%',
              backgroundColor: '#0B0F19',
              border: `2.5px solid ${BRAND_COLOR}`,
              boxShadow: '0 0 45px rgba(141, 7, 7, 0.45), inset 0 0 20px rgba(141, 7, 7, 0.2)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              textAlign: 'center',
              zIndex: 10,
              padding: '0.85rem'
            }}
          >
            <div 
              style={{
                position: 'absolute',
                inset: '-12px',
                borderRadius: '50%',
                border: `1px solid ${BRAND_BORDER}`,
                animation: 'ecosystemBreathing 3.5s infinite ease-in-out',
                pointerEvents: 'none'
              }} 
            />

            <div 
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '12px',
                backgroundColor: BRAND_COLOR,
                color: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '0.35rem',
                boxShadow: '0 4px 14px rgba(141, 7, 7, 0.5)'
              }}
            >
              <Workflow size={22} color="#FFFFFF" />
            </div>

            <div style={{ fontSize: '0.82rem', fontWeight: 800, color: '#FFFFFF', lineHeight: 1.15 }}>
              Custom AI &<br />Automation
            </div>
            <div style={{ fontSize: '0.65rem', color: '#94A3B8', marginTop: '0.2rem', lineHeight: 1.1 }}>
              Your business, connected.
            </div>
          </div>

          {/* SATELLITE OUTER NODES (8 MINIMAL & SPACIOUS NODES) */}
          {nodes.map((node) => {
            const rad = (node.angle * Math.PI) / 180;
            const nodeX = 480 + RADIUS * Math.cos(rad) - 82;
            const nodeY = 360 + RADIUS * Math.sin(rad) - 29;

            const isActive = activeNodeId === node.id;
            const IconComponent = node.icon;

            return (
              <div
                key={node.id}
                onMouseEnter={() => setActiveNodeId(node.id)}
                onClick={() => setActiveNodeId(node.id)}
                style={{
                  position: 'absolute',
                  left: `${nodeX}px`,
                  top: `${nodeY}px`,
                  width: '165px',
                  backgroundColor: isActive ? 'rgba(24, 24, 27, 0.95)' : 'rgba(18, 18, 21, 0.85)',
                  backdropFilter: 'blur(16px)',
                  WebkitBackdropFilter: 'blur(16px)',
                  border: isActive ? `2px solid ${BRAND_COLOR}` : '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '14px',
                  padding: '0.65rem 0.85rem',
                  cursor: 'pointer',
                  transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
                  transform: isActive ? 'scale(1.08)' : 'scale(1)',
                  boxShadow: isActive ? '0 0 25px rgba(141, 7, 7, 0.5)' : '0 4px 15px rgba(0,0,0,0.5)',
                  zIndex: isActive ? 20 : 5
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                  <div 
                    style={{
                      width: '28px',
                      height: '28px',
                      borderRadius: '8px',
                      backgroundColor: BRAND_BG,
                      color: BRAND_HIGHLIGHT,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0
                    }}
                  >
                    <IconComponent size={16} />
                  </div>
                  <div style={{ overflow: 'hidden' }}>
                    <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#FFFFFF', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {node.shortLabel}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* MOBILE RESPONSIVE ADAPTIVE LAYOUT (< 768px) */}
        <div className="mobile-ecosystem-view" style={{ display: 'none' }}>
          <div style={{
            backgroundColor: '#121215',
            border: `2px solid ${BRAND_COLOR}`,
            borderRadius: '20px',
            padding: '1.5rem',
            textAlign: 'center',
            marginBottom: '1.5rem',
            boxShadow: '0 10px 30px rgba(141, 7, 7, 0.3)'
          }}>
            <div style={{
              width: '44px',
              height: '44px',
              borderRadius: '12px',
              backgroundColor: BRAND_COLOR,
              color: '#FFFFFF',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '0.5rem',
              boxShadow: '0 4px 14px rgba(141, 7, 7, 0.5)'
            }}>
              <Workflow size={22} color="#FFFFFF" />
            </div>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#FFFFFF', margin: 0 }}>
              Roofing, Construction & B2B AI
            </h3>
            <p style={{ fontSize: '0.85rem', color: '#A1A1AA', margin: '0.35rem 0 0 0' }}>
              Your business operations, fully connected and automated.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '0.65rem',
            marginBottom: '1.5rem'
          }}>
            {nodes.map((node) => {
              const isActive = activeNodeId === node.id;
              const IconComp = node.icon;

              return (
                <button
                  key={node.id}
                  onClick={() => setActiveNodeId(node.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    backgroundColor: isActive ? '#18181B' : '#121215',
                    border: isActive ? `2px solid ${BRAND_COLOR}` : '1px solid #27272A',
                    borderRadius: '12px',
                    padding: '0.75rem 0.65rem',
                    color: '#FFFFFF',
                    fontSize: '0.8rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    textAlign: 'left',
                    boxShadow: isActive ? '0 4px 14px rgba(141, 7, 7, 0.35)' : 'none',
                    transition: 'all 0.2s ease'
                  }}
                >
                  <div style={{ color: BRAND_HIGHLIGHT, flexShrink: 0 }}>
                    <IconComp size={16} />
                  </div>
                  <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {node.shortLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* ACTIVE CAPABILITY & LIVE TELEMETRY INSPECTOR PANEL */}
        <div 
          style={{
            maxWidth: '820px',
            margin: '1.5rem auto 3rem auto',
            backgroundColor: 'rgba(18, 18, 21, 0.85)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            border: `1.5px solid ${BRAND_COLOR}`,
            borderRadius: '20px',
            padding: '1.5rem 1.75rem',
            boxShadow: '0 0 35px rgba(141, 7, 7, 0.25)',
            transition: 'all 0.3s ease'
          }}
        >
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1.5rem',
            flexWrap: 'wrap',
            marginBottom: '1.25rem',
            borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
            paddingBottom: '1rem'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flex: 1, minWidth: '240px' }}>
              <div 
                style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '12px',
                  backgroundColor: BRAND_BG,
                  color: BRAND_HIGHLIGHT,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}
              >
                <activeNode.icon size={22} />
              </div>

              <div>
                <div style={{ fontSize: '0.72rem', fontWeight: 800, color: BRAND_HIGHLIGHT, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.2rem' }}>
                  ACTIVE NODE TELEMETRY
                </div>
                <h4 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#FFFFFF', margin: 0, lineHeight: 1.2 }}>
                  {activeNode.title}
                </h4>
              </div>
            </div>

            {/* Single-Color Telemetry Badges */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '0.75rem', fontFamily: 'monospace', backgroundColor: 'rgba(24, 24, 27, 0.9)', color: '#A1A1AA', padding: '0.3rem 0.65rem', borderRadius: '6px', border: '1px solid #27272A', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                <Activity size={12} style={{ color: BRAND_HIGHLIGHT }} /> {activeNode.latency}
              </span>
              <span style={{ fontSize: '0.75rem', fontFamily: 'monospace', backgroundColor: 'rgba(24, 24, 27, 0.9)', color: '#A1A1AA', padding: '0.3rem 0.65rem', borderRadius: '6px', border: '1px solid #27272A', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                <RefreshCw size={12} style={{ color: BRAND_HIGHLIGHT }} /> {activeNode.velocity}
              </span>
              <span style={{ fontSize: '0.75rem', fontFamily: 'monospace', backgroundColor: BRAND_BG, color: BRAND_HIGHLIGHT, padding: '0.3rem 0.65rem', borderRadius: '6px', border: `1px solid ${BRAND_BORDER}`, display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                <ShieldCheck size={12} /> {activeNode.status}
              </span>
            </div>
          </div>

          <p style={{ fontSize: '0.9rem', color: '#A1A1AA', margin: '0 0 1.25rem 0', lineHeight: 1.6 }}>
            {activeNode.description}
          </p>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end' }}>
            <button
              onClick={onOpenDemoModal}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                backgroundColor: BRAND_COLOR,
                color: '#FFFFFF',
                border: 'none',
                padding: '0.65rem 1.25rem',
                borderRadius: '10px',
                fontSize: '0.82rem',
                fontWeight: 700,
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                boxShadow: '0 0 15px rgba(141, 7, 7, 0.5)'
              }}
            >
              Explore Solution <ArrowRight size={14} />
            </button>
          </div>
        </div>

        {/* SECTION CALL-TO-ACTION CONTROL BUTTONS */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
          <button 
            onClick={onOpenDemoModal}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.85rem 2rem',
              fontSize: '0.88rem',
              fontWeight: 700,
              borderRadius: '12px',
              backgroundColor: '#8D0707',
              backgroundImage: 'linear-gradient(135deg, #A80909 0%, #750505 100%)',
              color: '#FFFFFF',
              border: '1px solid rgba(248, 113, 113, 0.25)',
              boxShadow: '0 0 25px rgba(141, 7, 7, 0.4)',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}
          >
            Deploy Custom Ecosystem <ArrowRight size={16} />
          </button>
        </div>

        {/* MOBILE RESPONSIVE MEDIA QUERY STYLES */}
        <style>{`
          @media (max-width: 768px) {
            .desktop-radial-view {
              display: none !important;
            }
            .mobile-ecosystem-view {
              display: block !important;
            }
          }
        `}</style>

      </div>
    </section>
  );
}
