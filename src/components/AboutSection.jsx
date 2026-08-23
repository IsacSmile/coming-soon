import React from 'react';
import { ShieldCheck, Cpu, Wrench, ArrowRight } from 'lucide-react';

export default function AboutSection({ onOpenDemoModal }) {
  return (
    <section 
      id="about" 
      style={{
        padding: '5.5rem 0',
        backgroundColor: '#09090B',
        borderBottom: '1px solid rgba(255, 255, 255, 0.08)'
      }}
    >
      <div className="container">
        
        <div 
          style={{
            backgroundColor: '#121216',
            borderRadius: '24px',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            padding: '3rem 2.5rem',
            maxWidth: '1050px',
            margin: '0 auto',
            boxShadow: '0 25px 50px rgba(0, 0, 0, 0.5)'
          }}
        >
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2.5rem', alignItems: 'center' }}>
            
            <div>
              <span className="badge-pill" style={{ marginBottom: '1rem' }}>
                ABOUT THRINE MEDIA
              </span>

              <h2 style={{ fontSize: '2rem', fontWeight: 900, color: '#FFFFFF', marginBottom: '1.25rem', lineHeight: 1.2 }}>
                We Build Business Automation Systems That <span className="gradient-text-crimson">Actually Work.</span>
              </h2>

              <p style={{ fontSize: '0.98rem', color: '#CBD5E1', lineHeight: 1.7, marginBottom: '1.25rem' }}>
                Thrine Media is a specialized B2B AI and n8n automation agency. We exist to eliminate 
                repetitive manual work for high-growth businesses, enabling teams to focus on high-impact strategic growth.
              </p>

              <p style={{ fontSize: '0.95rem', color: '#94A3B8', lineHeight: 1.65, marginBottom: '1.75rem' }}>
                Our approach is rooted in practical engineering: we design custom workflow pipelines that 
                seamlessly bridge your existing tools, incorporate human approval controls where necessary, and run reliably 24/7.
              </p>

              <button onClick={onOpenDemoModal} className="btn-crimson" style={{ padding: '0.85rem 1.75rem', borderRadius: '12px' }}>
                Book a Free Automation Audit <ArrowRight size={16} />
              </button>
            </div>

            {/* Right Approach Highlights Box */}
            <div style={{ backgroundColor: '#09090B', border: '1px solid rgba(255, 255, 255, 0.08)', borderRadius: '18px', padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.85rem' }}>
                <div style={{ width: '36px', height: '36px', borderRadius: '10px', backgroundColor: 'rgba(141, 7, 7, 0.15)', color: '#F87171', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Wrench size={18} />
                </div>
                <div>
                  <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#FFFFFF', marginBottom: '0.2rem' }}>Pragmatic Engineering</h3>
                  <p style={{ fontSize: '0.85rem', color: '#94A3B8', margin: 0, lineHeight: 1.5 }}>No unnecessary tech bloat. We build lean, robust workflows that solve specific business friction.</p>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.85rem' }}>
                <div style={{ width: '36px', height: '36px', borderRadius: '10px', backgroundColor: 'rgba(59, 130, 246, 0.15)', color: '#60A5FA', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Cpu size={18} />
                </div>
                <div>
                  <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#FFFFFF', marginBottom: '0.2rem' }}>State-Of-The-Art AI</h3>
                  <p style={{ fontSize: '0.85rem', color: '#94A3B8', margin: 0, lineHeight: 1.5 }}>Integrating Claude 3.5 Sonnet and GPT-4o for contextual intent recognition and grounded RAG responses.</p>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.85rem' }}>
                <div style={{ width: '36px', height: '36px', borderRadius: '10px', backgroundColor: 'rgba(16, 185, 129, 0.15)', color: '#34D399', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <ShieldCheck size={18} />
                </div>
                <div>
                  <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#FFFFFF', marginBottom: '0.2rem' }}>Data Privacy & Security</h3>
                  <p style={{ fontSize: '0.85rem', color: '#94A3B8', margin: 0, lineHeight: 1.5 }}>Encrypted API connections, self-hosted n8n infrastructure, and zero unauthorized data retention.</p>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
