import React from 'react';
import { Bot, ArrowRight, ShieldCheck, Mail } from 'lucide-react';

export default function Footer({ onOpenDemoModal }) {
  return (
    <footer 
      style={{
        backgroundColor: '#070709',
        borderTop: '1px solid rgba(255, 255, 255, 0.08)',
        paddingTop: '4.5rem',
        paddingBottom: '2.5rem',
        color: '#94A3B8'
      }}
    >
      <div className="container">
        
        {/* Main 4-Column Footer Grid */}
        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '2.5rem',
            marginBottom: '3.5rem'
          }}
        >
          {/* Col 1: Brand & Positioning */}
          <div style={{ maxWidth: '320px' }}>
            <a href="#hero" style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', textDecoration: 'none', marginBottom: '1rem' }}>
              <div style={{ width: '34px', height: '34px', borderRadius: '10px', backgroundColor: '#8D0707', color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Bot size={18} />
              </div>
              <span style={{ fontSize: '1.2rem', fontWeight: 900, color: '#FFFFFF', letterSpacing: '-0.02em' }}>
                Thrine<span style={{ color: '#F87171' }}>.Media</span>
              </span>
            </a>

            <p style={{ fontSize: '0.88rem', color: '#94A3B8', lineHeight: 1.6, marginBottom: '1.25rem' }}>
              We build custom AI and n8n automation systems that eliminate repetitive work, connect your tools, and help your team focus on business growth.
            </p>

            <div style={{ fontSize: '0.78rem', color: '#64748B', fontFamily: 'var(--font-mono)' }}>
              © {new Date().getFullYear()} Thrine Media. All rights reserved.
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div>
            <h4 style={{ fontSize: '0.85rem', fontWeight: 800, color: '#FFFFFF', textTransform: 'uppercase', letterSpacing: '0.05em', fontFamily: 'var(--font-mono)', marginBottom: '1.25rem' }}>
              Navigation
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', fontSize: '0.88rem' }}>
              <a href="#hero" style={{ color: '#94A3B8', textDecoration: 'none' }}>Home</a>
              <a href="#what-we-automate" style={{ color: '#94A3B8', textDecoration: 'none' }}>Services</a>
              <a href="#workflows" style={{ color: '#94A3B8', textDecoration: 'none' }}>Automation Examples</a>
              <a href="#why-us" style={{ color: '#94A3B8', textDecoration: 'none' }}>Why Thrine Media</a>
              <a href="#about" style={{ color: '#94A3B8', textDecoration: 'none' }}>About</a>
              <a href="#faq" style={{ color: '#94A3B8', textDecoration: 'none' }}>FAQ</a>
            </div>
          </div>

          {/* Col 3: Services & Automations */}
          <div>
            <h4 style={{ fontSize: '0.85rem', fontWeight: 800, color: '#FFFFFF', textTransform: 'uppercase', letterSpacing: '0.05em', fontFamily: 'var(--font-mono)', marginBottom: '1.25rem' }}>
              Capabilities
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', fontSize: '0.88rem' }}>
              <span style={{ color: '#94A3B8' }}>Lead Qualification & Scoring</span>
              <span style={{ color: '#94A3B8' }}>n8n Workflow Engineering</span>
              <span style={{ color: '#94A3B8' }}>Vector RAG Knowledge Bases</span>
              <span style={{ color: '#94A3B8' }}>WhatsApp & Slack Webhooks</span>
              <span style={{ color: '#94A3B8' }}>CRM Bi-Directional Sync</span>
            </div>
          </div>

          {/* Col 4: Conversion & Contact */}
          <div>
            <h4 style={{ fontSize: '0.85rem', fontWeight: 800, color: '#FFFFFF', textTransform: 'uppercase', letterSpacing: '0.05em', fontFamily: 'var(--font-mono)', marginBottom: '1.25rem' }}>
              Get Started
            </h4>
            <p style={{ fontSize: '0.88rem', color: '#94A3B8', lineHeight: 1.5, marginBottom: '1.25rem' }}>
              Ready to eliminate manual data entry in your business? Book a free 30-minute automation audit.
            </p>
            <button onClick={onOpenDemoModal} className="btn-crimson" style={{ padding: '0.75rem 1.25rem', fontSize: '0.88rem', borderRadius: '10px', width: '100%' }}>
              Book Automation Audit <ArrowRight size={14} />
            </button>
          </div>

        </div>

        {/* Bottom Bar */}
        <div style={{ borderTop: '1px solid rgba(255, 255, 255, 0.06)', paddingTop: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', fontSize: '0.8rem', color: '#64748B' }}>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
            <span>Security & Compliance</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <ShieldCheck size={14} style={{ color: '#10B981' }} /> SOC-2 Ready Architecture
          </div>
        </div>

      </div>
    </footer>
  );
}
