import React from 'react';
import { Bot, ArrowRight, ShieldCheck } from 'lucide-react';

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
        
        {/* Main Footer Grid */}
        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '2.5rem',
            marginBottom: '3.5rem'
          }}
        >
          {/* Col 1: Brand */}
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
              AI + n8n automation for modern businesses. We build custom automation systems that eliminate repetitive work and connect your existing tools.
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
              <a href="#automation-lab" style={{ color: '#94A3B8', textDecoration: 'none' }}>Automation Lab</a>
              <a href="#how-it-works" style={{ color: '#94A3B8', textDecoration: 'none' }}>How It Works</a>
              <a href="#why-us" style={{ color: '#94A3B8', textDecoration: 'none' }}>Why Us</a>
              <a href="#faq" style={{ color: '#94A3B8', textDecoration: 'none' }}>FAQ</a>
            </div>
          </div>

          {/* Col 3: Services */}
          <div>
            <h4 style={{ fontSize: '0.85rem', fontWeight: 800, color: '#FFFFFF', textTransform: 'uppercase', letterSpacing: '0.05em', fontFamily: 'var(--font-mono)', marginBottom: '1.25rem' }}>
              Capabilities
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', fontSize: '0.88rem' }}>
              <span style={{ color: '#94A3B8' }}>Lead Qualification & Scoring</span>
              <span style={{ color: '#94A3B8' }}>CRM & Sales Automation</span>
              <span style={{ color: '#94A3B8' }}>Customer Support RAG</span>
              <span style={{ color: '#94A3B8' }}>Data & Automated Reporting</span>
              <span style={{ color: '#94A3B8' }}>Content & Document Ops</span>
            </div>
          </div>

          {/* Col 4: Action */}
          <div>
            <h4 style={{ fontSize: '0.85rem', fontWeight: 800, color: '#FFFFFF', textTransform: 'uppercase', letterSpacing: '0.05em', fontFamily: 'var(--font-mono)', marginBottom: '1.25rem' }}>
              Get Started
            </h4>
            <p style={{ fontSize: '0.88rem', color: '#94A3B8', lineHeight: 1.5, marginBottom: '1.25rem' }}>
              Ready to eliminate repetitive work in your business? Book a free 30-minute audit session.
            </p>
            <button onClick={onOpenDemoModal} className="btn-crimson" style={{ padding: '0.75rem 1.25rem', fontSize: '0.88rem', borderRadius: '10px', width: '100%' }}>
              Book Free Audit <ArrowRight size={14} />
            </button>
          </div>

        </div>

        {/* Bottom Legal Bar */}
        <div style={{ borderTop: '1px solid rgba(255, 255, 255, 0.06)', paddingTop: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', fontSize: '0.8rem', color: '#64748B' }}>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <ShieldCheck size={14} style={{ color: '#10B981' }} /> SOC-2 Ready Data Protection
          </div>
        </div>

      </div>
    </footer>
  );
}
