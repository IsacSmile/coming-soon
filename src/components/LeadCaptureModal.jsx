import React, { useState } from 'react';
import { X, Calendar, Send, CheckCircle2, Bot, Clock, ShieldCheck } from 'lucide-react';

export default function LeadCaptureModal({ isOpen, onClose }) {
  const [activeTab, setActiveTab] = useState('calendly'); // 'calendly' or 'form'
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    teamSize: '10-50 employees',
    challenge: ''
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div 
        className="animate-slide-up"
        onClick={(e) => e.stopPropagation()}
        style={{
          backgroundColor: '#FFFFFF',
          borderRadius: '24px',
          maxWidth: '720px',
          width: '100%',
          padding: '2.5rem',
          boxShadow: '0 25px 50px -12px rgba(15, 23, 42, 0.3)',
          position: 'relative',
          maxHeight: '90vh',
          overflowY: 'auto'
        }}
      >
        {/* Close Button */}
        <button 
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '1.25rem',
            right: '1.25rem',
            background: '#F1F5F9',
            border: 'none',
            borderRadius: '50%',
            width: '36px',
            height: '36px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            zIndex: 10
          }}
        >
          <X size={20} style={{ color: '#64748B' }} />
        </button>

        {/* Modal Header */}
        <div style={{ textAlign: 'center', marginBottom: '1.75rem' }}>
          <div style={{
            width: '48px',
            height: '48px',
            borderRadius: '14px',
            backgroundColor: '#8D0707',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#FFF',
            fontWeight: 900,
            fontSize: '1.5rem',
            marginBottom: '0.75rem',
            boxShadow: '0 4px 14px rgba(141, 7, 7, 0.35)'
          }}>
            T
          </div>

          <h3 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#0F172A' }}>
            Book Your 1-on-1 AI Automation Strategy Demo
          </h3>

          <p style={{ fontSize: '0.95rem', color: '#64748B', marginTop: '0.25rem' }}>
            Discover how custom AI agents can eliminate repetitive work and scale your ops.
          </p>

          {/* Mode Switcher Pills */}
          <div style={{
            display: 'inline-flex',
            backgroundColor: '#F1F5F9',
            padding: '0.3rem',
            borderRadius: '999px',
            marginTop: '1.25rem'
          }}>
            <button
              onClick={() => setActiveTab('calendly')}
              style={{
                padding: '0.45rem 1.25rem',
                borderRadius: '999px',
                border: 'none',
                backgroundColor: activeTab === 'calendly' ? '#FFFFFF' : 'transparent',
                color: activeTab === 'calendly' ? '#4F46E5' : '#64748B',
                fontWeight: 700,
                fontSize: '0.88rem',
                cursor: 'pointer',
                boxShadow: activeTab === 'calendly' ? 'var(--shadow-sm)' : 'none',
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem'
              }}
            >
              <Calendar size={15} /> Instant Calendly Booking
            </button>

            <button
              onClick={() => setActiveTab('form')}
              style={{
                padding: '0.45rem 1.25rem',
                borderRadius: '999px',
                border: 'none',
                backgroundColor: activeTab === 'form' ? '#FFFFFF' : 'transparent',
                color: activeTab === 'form' ? '#4F46E5' : '#64748B',
                fontWeight: 700,
                fontSize: '0.88rem',
                cursor: 'pointer',
                boxShadow: activeTab === 'form' ? 'var(--shadow-sm)' : 'none',
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem'
              }}
            >
              <Send size={15} /> Quick Demo Form
            </button>
          </div>
        </div>

        {/* Tab 1: Calendly Embed View */}
        {activeTab === 'calendly' && (
          <div>
            <div style={{
              backgroundColor: '#F8FAFC',
              borderRadius: '16px',
              border: '1px solid #E2E8F0',
              padding: '1.5rem',
              minHeight: '340px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              textAlign: 'center'
            }}>
              <div style={{
                backgroundColor: '#EEF2FF',
                padding: '1rem',
                borderRadius: '50%',
                color: '#4F46E5',
                marginBottom: '1rem'
              }}>
                <Calendar size={32} />
              </div>

              <h4 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0F172A', marginBottom: '0.5rem' }}>
                Thrine Media — Technical Discovery Call
              </h4>
              <p style={{ fontSize: '0.9rem', color: '#64748B', maxWidth: '440px', lineHeight: 1.5, marginBottom: '1.5rem' }}>
                Select a convenient slot on our live calendar to speak directly with our Senior AI Automation Architect.
              </p>

              {/* Simulated Calendly Widget */}
              <div style={{
                backgroundColor: '#FFFFFF',
                borderRadius: '14px',
                padding: '1.25rem 2rem',
                border: '1px solid #CBD5E1',
                boxShadow: 'var(--shadow-sm)',
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                flexWrap: 'wrap',
                justifyContent: 'center'
              }}>
                <span style={{ fontSize: '0.9rem', fontWeight: 700, color: '#0F172A', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <Clock size={16} style={{ color: '#10B981' }} /> Next Available Slot: Today, 3:30 PM EST
                </span>

                <button 
                  onClick={() => {
                    alert('Calendly Scheduler Launched!');
                    onClose();
                  }}
                  className="btn-primary"
                  style={{ padding: '0.6rem 1.25rem', fontSize: '0.88rem' }}
                >
                  Confirm Slot via Calendly
                </button>
              </div>

            </div>

            <div style={{ marginTop: '1.25rem', textAlign: 'center', fontSize: '0.8rem', color: '#94A3B8', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.4rem' }}>
              <ShieldCheck size={14} style={{ color: '#10B981' }} /> No sales pressure • 100% free technical audit
            </div>
          </div>
        )}

        {/* Tab 2: Custom Demo Request Form */}
        {activeTab === 'form' && (
          <div>
            {formSubmitted ? (
              <div style={{ textAlign: 'center', padding: '2.5rem 1rem' }}>
                <div style={{
                  width: '64px',
                  height: '64px',
                  borderRadius: '50%',
                  backgroundColor: '#ECFDF5',
                  color: '#10B981',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '1rem'
                }}>
                  <CheckCircle2 size={36} />
                </div>
                <h4 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#0F172A', marginBottom: '0.5rem' }}>
                  Demo Request Received!
                </h4>
                <p style={{ fontSize: '1rem', color: '#64748B', maxWidth: '420px', margin: '0 auto 1.5rem auto' }}>
                  Thank you, <strong>{formData.name}</strong>. Our Lead AI Architect will review <strong>{formData.company}'s</strong> requirements and contact you within 2 hours.
                </p>
                <button 
                  onClick={onClose}
                  className="btn-primary"
                >
                  Return to Website
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 700, color: '#0F172A', marginBottom: '0.35rem' }}>
                      Your Full Name *
                    </label>
                    <input 
                      type="text" 
                      required
                      placeholder="e.g. Sarah Jenkins"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      style={{
                        width: '100%',
                        padding: '0.7rem 1rem',
                        borderRadius: '10px',
                        border: '1px solid #CBD5E1',
                        fontSize: '0.95rem',
                        outline: 'none'
                      }}
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 700, color: '#0F172A', marginBottom: '0.35rem' }}>
                      Company Name *
                    </label>
                    <input 
                      type="text" 
                      required
                      placeholder="e.g. Acme SaaS Inc"
                      value={formData.company}
                      onChange={(e) => setFormData({...formData, company: e.target.value})}
                      style={{
                        width: '100%',
                        padding: '0.7rem 1rem',
                        borderRadius: '10px',
                        border: '1px solid #CBD5E1',
                        fontSize: '0.95rem',
                        outline: 'none'
                      }}
                    />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 700, color: '#0F172A', marginBottom: '0.35rem' }}>
                      Work Email Address *
                    </label>
                    <input 
                      type="email" 
                      required
                      placeholder="sarah@acme.com"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      style={{
                        width: '100%',
                        padding: '0.7rem 1rem',
                        borderRadius: '10px',
                        border: '1px solid #CBD5E1',
                        fontSize: '0.95rem',
                        outline: 'none'
                      }}
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 700, color: '#0F172A', marginBottom: '0.35rem' }}>
                      Team Size *
                    </label>
                    <select 
                      value={formData.teamSize}
                      onChange={(e) => setFormData({...formData, teamSize: e.target.value})}
                      style={{
                        width: '100%',
                        padding: '0.7rem 1rem',
                        borderRadius: '10px',
                        border: '1px solid #CBD5E1',
                        fontSize: '0.95rem',
                        outline: 'none',
                        backgroundColor: '#FFFFFF'
                      }}
                    >
                      <option>1-10 employees</option>
                      <option>10-50 employees</option>
                      <option>50-250 employees</option>
                      <option>250+ enterprise</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 700, color: '#0F172A', marginBottom: '0.35rem' }}>
                    Current Operational Challenge / Automation Goal
                  </label>
                  <textarea 
                    rows={3}
                    placeholder="e.g. We want to automate lead qualification in HubSpot..."
                    value={formData.challenge}
                    onChange={(e) => setFormData({...formData, challenge: e.target.value})}
                    style={{
                      width: '100%',
                      padding: '0.75rem 1rem',
                      borderRadius: '10px',
                      border: '1px solid #CBD5E1',
                      fontSize: '0.95rem',
                      outline: 'none',
                      resize: 'none'
                    }}
                  />
                </div>

                <button 
                  type="submit" 
                  className="btn-primary" 
                  style={{ width: '100%', padding: '0.85rem', fontSize: '1.05rem', borderRadius: '12px', marginTop: '0.5rem' }}
                >
                  Book My Demo <Send size={16} />
                </button>
              </form>
            )}
          </div>
        )}

      </div>
    </div>
  );
}
