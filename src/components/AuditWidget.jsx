import React, { useState } from 'react';
import { Search, CheckCircle2, XCircle, AlertTriangle, ArrowRight, Sparkles, ShieldCheck, Activity } from 'lucide-react';

export default function AuditWidget({ onOpenDemoModal }) {
  const [urlInput, setUrlInput] = useState('mycompany.com');
  const [isAuditing, setIsAuditing] = useState(false);

  const handleRunAudit = (e) => {
    e.preventDefault();
    setIsAuditing(true);
    setTimeout(() => {
      setIsAuditing(false);
    }, 1200);
  };

  return (
    <section 
      id="ai-audit" 
      style={{
        padding: '6rem 0',
        backgroundColor: '#09090B',
        color: '#F8FAFC',
        borderBottom: '1px solid #1E293B',
        position: 'relative'
      }}
    >
      <div className="container">
        
        {/* Section Header */}
        <div style={{ textAlign: 'center', maxWidth: '820px', margin: '0 auto 3.5rem auto' }}>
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
            INTERACTIVE CONVERSION AUDIT ENGINE
          </span>

          <h2 style={{
            fontSize: 'clamp(1.6rem, 2.8vw, 2.25rem)',
            fontWeight: 800,
            lineHeight: 1.25,
            color: '#FFFFFF',
            letterSpacing: '-0.02em',
            marginBottom: '1rem'
          }}>
            AI Website & <span style={{ fontFamily: '"Playfair Display", "Caveat", serif', fontStyle: 'italic', fontWeight: 600, color: '#F87171' }}>Conversion Funnel</span> Audit
          </h2>

          <p style={{ fontSize: '1.1rem', color: '#94A3B8', lineHeight: 1.6, maxWidth: '720px', margin: '0 auto' }}>
            Simulate a live AI audit of your website's architecture, lead capture conversion funnel, and automated follow-up infrastructure.
          </p>
        </div>

        {/* Audit Search Bar Bar */}
        <form onSubmit={handleRunAudit} style={{ maxWidth: '640px', margin: '0 auto 2.5rem auto', display: 'flex', gap: '0.5rem' }}>
          <div style={{ position: 'relative', flex: 1 }}>
            <Search size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#71717A' }} />
            <input 
              type="text"
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              placeholder="Enter your website URL (e.g. acme.com)..."
              style={{
                width: '100%',
                padding: '0.85rem 1rem 0.85rem 2.8rem',
                borderRadius: '12px',
                border: '1px solid #27272A',
                backgroundColor: '#121215',
                color: '#FFFFFF',
                fontSize: '0.95rem',
                outline: 'none'
              }}
            />
          </div>

          <button 
            type="submit"
            className="btn-primary"
            style={{
              padding: '0.85rem 1.4rem',
              borderRadius: '12px',
              fontSize: '0.9rem',
              backgroundColor: '#8D0707',
              borderColor: '#8D0707',
              whiteSpace: 'nowrap'
            }}
          >
            {isAuditing ? 'Analyzing...' : 'Run Instant AI Audit'}
          </button>
        </form>

        {/* 3 STATUS COLUMNS GRID: What's Right / What's Wrong / What Needs to Fix */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '1.5rem',
          maxWidth: '1040px',
          margin: '0 auto'
        }}>
          
          {/* COLUMN 1: 🟢 WHAT'S RIGHT */}
          <div style={{
            backgroundColor: '#0F172A',
            border: '1.5px solid rgba(16, 185, 129, 0.3)',
            borderRadius: '18px',
            padding: '1.75rem',
            boxShadow: '0 10px 25px rgba(0,0,0,0.3)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
              <div style={{ width: '36px', height: '36px', borderRadius: '10px', backgroundColor: 'rgba(16, 185, 129, 0.15)', color: '#10B981', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <CheckCircle2 size={22} />
              </div>
              <div>
                <h4 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#FFFFFF', margin: 0 }}>
                  What's Right
                </h4>
                <span style={{ fontSize: '0.75rem', color: '#10B981', fontWeight: 700 }}>Passed 4 Core Checks</span>
              </div>
            </div>

            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.85rem', fontSize: '0.9rem', color: '#CBD5E1' }}>
              <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                <CheckCircle2 size={16} style={{ color: '#10B981', flexShrink: 0, marginTop: '0.15rem' }} />
                <span><strong>Solid Core Brand Positioning:</strong> Clear Unique Value Proposition above the fold.</span>
              </li>
              <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                <CheckCircle2 size={16} style={{ color: '#10B981', flexShrink: 0, marginTop: '0.15rem' }} />
                <span><strong>Fast CDN Infrastructure:</strong> Edge assets load under 1.1 seconds.</span>
              </li>
              <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                <CheckCircle2 size={16} style={{ color: '#10B981', flexShrink: 0, marginTop: '0.15rem' }} />
                <span><strong>Responsive Mobile Navigation:</strong> Clean UI scaling across mobile breakpoints.</span>
              </li>
            </ul>
          </div>

          {/* COLUMN 2: 🔴 WHAT'S WRONG */}
          <div style={{
            backgroundColor: '#0F172A',
            border: '1.5px solid rgba(239, 68, 68, 0.3)',
            borderRadius: '18px',
            padding: '1.75rem',
            boxShadow: '0 10px 25px rgba(0,0,0,0.3)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
              <div style={{ width: '36px', height: '36px', borderRadius: '10px', backgroundColor: 'rgba(239, 68, 68, 0.15)', color: '#EF4444', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <XCircle size={22} />
              </div>
              <div>
                <h4 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#FFFFFF', margin: 0 }}>
                  What's Wrong
                </h4>
                <span style={{ fontSize: '0.75rem', color: '#EF4444', fontWeight: 700 }}>Critical Conversion Bottlenecks</span>
              </div>
            </div>

            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.85rem', fontSize: '0.9rem', color: '#CBD5E1' }}>
              <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                <XCircle size={16} style={{ color: '#EF4444', flexShrink: 0, marginTop: '0.15rem' }} />
                <span><strong>No Automated Follow-up:</strong> Inbound leads wait 12+ hours for email responses.</span>
              </li>
              <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                <XCircle size={16} style={{ color: '#EF4444', flexShrink: 0, marginTop: '0.15rem' }} />
                <span><strong>Static Contact Forms:</strong> 74% visitor bounce rate on long manual inputs.</span>
              </li>
              <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                <XCircle size={16} style={{ color: '#EF4444', flexShrink: 0, marginTop: '0.15rem' }} />
                <span><strong>Disconnected CRM:</strong> Form leads are manually copied to spreadsheets.</span>
              </li>
            </ul>
          </div>

          {/* COLUMN 3: 🟡 WHAT NEEDS TO FIX */}
          <div style={{
            backgroundColor: '#0F172A',
            border: '1.5px solid rgba(245, 158, 11, 0.3)',
            borderRadius: '18px',
            padding: '1.75rem',
            boxShadow: '0 10px 25px rgba(0,0,0,0.3)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
              <div style={{ width: '36px', height: '36px', borderRadius: '10px', backgroundColor: 'rgba(245, 158, 11, 0.15)', color: '#F59E0B', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <AlertTriangle size={22} />
              </div>
              <div>
                <h4 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#FFFFFF', margin: 0 }}>
                  What Needs to Fix
                </h4>
                <span style={{ fontSize: '0.75rem', color: '#F59E0B', fontWeight: 700 }}>Recommended High-ROI Actions</span>
              </div>
            </div>

            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.85rem', fontSize: '0.9rem', color: '#CBD5E1' }}>
              <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                <AlertTriangle size={16} style={{ color: '#F59E0B', flexShrink: 0, marginTop: '0.15rem' }} />
                <span><strong>Add AI Qualification Agent:</strong> Instant 24/7 chat & booking widget.</span>
              </li>
              <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                <AlertTriangle size={16} style={{ color: '#F59E0B', flexShrink: 0, marginTop: '0.15rem' }} />
                <span><strong>Integrate n8n Pipeline:</strong> Automatically push leads to HubSpot & Slack.</span>
              </li>
              <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                <AlertTriangle size={16} style={{ color: '#F59E0B', flexShrink: 0, marginTop: '0.15rem' }} />
                <span><strong>Dynamic Messaging:</strong> Tailor landing page copy based on lead source.</span>
              </li>
            </ul>
          </div>

        </div>

        {/* CTA Box Below Audit */}
        <div style={{ textAlign: 'center', marginTop: '3rem' }}>
          <button
            onClick={onOpenDemoModal}
            className="btn-primary"
            style={{
              padding: '0.95rem 2rem',
              fontSize: '1.05rem',
              borderRadius: '14px',
              backgroundColor: '#8D0707',
              borderColor: '#8D0707',
              boxShadow: '0 10px 25px -5px rgba(141, 7, 7, 0.4)'
            }}
          >
            Get Full Custom AI Conversion Audit <ArrowRight size={18} />
          </button>
        </div>

      </div>
    </section>
  );
}
