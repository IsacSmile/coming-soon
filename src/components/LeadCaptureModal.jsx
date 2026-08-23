import React, { useState } from 'react';
import { X, CheckCircle2, ShieldCheck, ArrowRight, Bot } from 'lucide-react';

export default function LeadCaptureModal({ isOpen, onClose }) {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    workEmail: '',
    company: '',
    website: '',
    processDescription: '',
    additionalDetails: ''
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setFormData({
      name: '',
      workEmail: '',
      company: '',
      website: '',
      processDescription: '',
      additionalDetails: ''
    });
    onClose();
  };

  return (
    <div 
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 99999,
        backgroundColor: 'rgba(9, 9, 11, 0.85)',
        backdropFilter: 'blur(12px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1.25rem'
      }}
    >
      <div 
        style={{
          backgroundColor: '#121216',
          border: '1px solid rgba(141, 7, 7, 0.4)',
          borderRadius: '24px',
          padding: '2.5rem',
          maxWidth: '560px',
          width: '100%',
          boxShadow: '0 25px 70px rgba(0, 0, 0, 0.85)',
          position: 'relative',
          maxHeight: '90vh',
          overflowY: 'auto'
        }}
      >
        <button
          onClick={resetAndClose}
          style={{
            position: 'absolute',
            top: '1.25rem',
            right: '1.25rem',
            background: 'transparent',
            border: 'none',
            color: '#94A3B8',
            cursor: 'pointer'
          }}
        >
          <X size={20} />
        </button>

        {!submitted ? (
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.75rem' }}>
              <div style={{ width: '32px', height: '32px', borderRadius: '8px', backgroundColor: '#8D0707', color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Bot size={18} />
              </div>
              <span style={{ fontSize: '0.82rem', fontWeight: 800, color: '#F87171', fontFamily: 'var(--font-mono)' }}>
                FREE AUTOMATION AUDIT
              </span>
            </div>

            <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#FFFFFF', marginBottom: '0.5rem', lineHeight: 1.25 }}>
              Request Your Free Automation Audit
            </h3>

            <p style={{ fontSize: '0.88rem', color: '#94A3B8', lineHeight: 1.5, marginBottom: '1.5rem' }}>
              Tell us about one repetitive digital process in your business. We'll analyze it and follow up with a clear workflow proposal.
            </p>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#CBD5E1', marginBottom: '0.35rem', fontFamily: 'var(--font-mono)' }}>FULL NAME *</label>
                <input 
                  type="text" 
                  required
                  placeholder="Sarah Jenkins"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '10px', backgroundColor: '#09090B', border: '1px solid rgba(255, 255, 255, 0.1)', color: '#FFFFFF', fontSize: '0.9rem' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#CBD5E1', marginBottom: '0.35rem', fontFamily: 'var(--font-mono)' }}>WORK EMAIL *</label>
                <input 
                  type="email" 
                  required
                  placeholder="sarah@company.com"
                  value={formData.workEmail}
                  onChange={(e) => setFormData({ ...formData, workEmail: e.target.value })}
                  style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '10px', backgroundColor: '#09090B', border: '1px solid rgba(255, 255, 255, 0.1)', color: '#FFFFFF', fontSize: '0.9rem' }}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.85rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#CBD5E1', marginBottom: '0.35rem', fontFamily: 'var(--font-mono)' }}>COMPANY *</label>
                  <input 
                    type="text" 
                    required
                    placeholder="Acme Corp"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '10px', backgroundColor: '#09090B', border: '1px solid rgba(255, 255, 255, 0.1)', color: '#FFFFFF', fontSize: '0.9rem' }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#CBD5E1', marginBottom: '0.35rem', fontFamily: 'var(--font-mono)' }}>WEBSITE</label>
                  <input 
                    type="text" 
                    placeholder="acme.com"
                    value={formData.website}
                    onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                    style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '10px', backgroundColor: '#09090B', border: '1px solid rgba(255, 255, 255, 0.1)', color: '#FFFFFF', fontSize: '0.9rem' }}
                  />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#CBD5E1', marginBottom: '0.35rem', fontFamily: 'var(--font-mono)' }}>WHAT PROCESS WOULD YOU LIKE TO AUTOMATE? *</label>
                <textarea 
                  required
                  rows={3}
                  placeholder="e.g. Inbound leads require manual domain research and CRM updates before our sales reps email them..."
                  value={formData.processDescription}
                  onChange={(e) => setFormData({ ...formData, processDescription: e.target.value })}
                  style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '10px', backgroundColor: '#09090B', border: '1px solid rgba(255, 255, 255, 0.1)', color: '#FFFFFF', fontSize: '0.88rem', resize: 'vertical' }}
                />
              </div>

              <button 
                type="submit" 
                className="btn-crimson"
                style={{ padding: '0.9rem', fontSize: '0.95rem', borderRadius: '12px', marginTop: '0.5rem' }}
              >
                Request My Automation Audit <ArrowRight size={16} />
              </button>

              <div style={{ textAlign: 'center', fontSize: '0.75rem', color: '#64748B', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.4rem' }}>
                <ShieldCheck size={14} style={{ color: '#10B981' }} /> Zero spam policy. Credentials & operational data strictly confidential.
              </div>
            </form>
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '1.5rem 0' }}>
            <div style={{ width: '56px', height: '56px', borderRadius: '50%', backgroundColor: 'rgba(16, 185, 129, 0.15)', color: '#34D399', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.25rem auto' }}>
              <CheckCircle2 size={32} />
            </div>

            <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#FFFFFF', marginBottom: '0.75rem' }}>
              Request Received
            </h3>

            <p style={{ fontSize: '0.95rem', color: '#CBD5E1', lineHeight: 1.6, marginBottom: '1.75rem' }}>
              Thanks — we've received your request. Next step: we'll review the process you described and follow up with the appropriate next step.
            </p>

            <button onClick={resetAndClose} className="btn-secondary" style={{ padding: '0.75rem 1.75rem', borderRadius: '10px', fontSize: '0.88rem' }}>
              Close Window
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
