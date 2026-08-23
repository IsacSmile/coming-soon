import React from 'react';
import { UserCheck, Wrench, ShieldCheck, ArrowRight, Code2, Bot } from 'lucide-react';

export default function MeetTeamSection({ onOpenDemoModal }) {
  return (
    <section 
      id="meet-us" 
      style={{
        padding: '5.5rem 0',
        backgroundColor: '#0C0C0F',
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
            boxShadow: '0 25px 50px rgba(0,0,0,0.5)'
          }}
        >
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2.5rem', alignItems: 'center' }}>
            
            <div>
              <span className="badge-pill" style={{ marginBottom: '1rem' }}>
                DIRECT ENGINEER ACCESS
              </span>

              <h2 style={{ fontSize: '2rem', fontWeight: 900, color: '#FFFFFF', marginBottom: '1.25rem', lineHeight: 1.2 }}>
                Meet <span className="gradient-text-crimson">Thrine Media</span>
              </h2>

              <p style={{ fontSize: '0.98rem', color: '#CBD5E1', lineHeight: 1.7, marginBottom: '1.25rem' }}>
                We are a specialized B2B AI & n8n automation studio. When you work with Thrine Media, 
                you communicate directly with the engineers designing and building your workflow pipelines—not non-technical account managers.
              </p>

              <p style={{ fontSize: '0.95rem', color: '#94A3B8', lineHeight: 1.65, marginBottom: '1.75rem' }}>
                We prioritize practical engineering over flashy marketing claims. Our goal is to make your business operate faster by systematically eliminating repetitive manual work.
              </p>

              <button onClick={onOpenDemoModal} className="btn-crimson" style={{ padding: '0.85rem 1.75rem', borderRadius: '12px' }}>
                Book Your Automation Audit <ArrowRight size={16} />
              </button>
            </div>

            {/* Right Studio Advantages Box */}
            <div style={{ backgroundColor: '#09090B', border: '1px solid rgba(255, 255, 255, 0.08)', borderRadius: '18px', padding: '1.75rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.85rem' }}>
                <div style={{ width: '36px', height: '36px', borderRadius: '10px', backgroundColor: 'rgba(141, 7, 7, 0.15)', color: '#F87171', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Code2 size={18} />
                </div>
                <div>
                  <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#FFFFFF', marginBottom: '0.2rem' }}>Direct Engineer Access</h3>
                  <p style={{ fontSize: '0.85rem', color: '#94A3B8', margin: 0, lineHeight: 1.5 }}>You deal directly with the engineers architecting your n8n nodes and AI prompts.</p>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.85rem' }}>
                <div style={{ width: '36px', height: '36px', borderRadius: '10px', backgroundColor: 'rgba(59, 130, 246, 0.15)', color: '#60A5FA', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Wrench size={18} />
                </div>
                <div>
                  <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#FFFFFF', marginBottom: '0.2rem' }}>Custom Systems Only</h3>
                  <p style={{ fontSize: '0.85rem', color: '#94A3B8', margin: 0, lineHeight: 1.5 }}>Every pipeline is built around your specific tools, data formats, and business rules.</p>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.85rem' }}>
                <div style={{ width: '36px', height: '36px', borderRadius: '10px', backgroundColor: 'rgba(16, 185, 129, 0.15)', color: '#34D399', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <ShieldCheck size={18} />
                </div>
                <div>
                  <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#FFFFFF', marginBottom: '0.2rem' }}>No-Fluff Technical Advice</h3>
                  <p style={{ fontSize: '0.85rem', color: '#94A3B8', margin: 0, lineHeight: 1.5 }}>If a process shouldn't be automated, we will tell you upfront instead of taking your budget.</p>
                </div>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
