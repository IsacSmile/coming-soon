import React, { useState } from 'react';
import { calculateProjectCost, formatCurrency } from '../../utils/pricingEngine';
import { ArrowRight, RotateCcw, ShieldCheck, CheckCircle2, ChevronUp, ChevronDown, Sparkles } from 'lucide-react';

export default function StickySummaryPanel({ state, onReset, onRequestProject }) {
  const [showMobileDetails, setShowMobileDetails] = useState(false);
  const cost = calculateProjectCost(state);

  return (
    <>
      {/* DESKTOP STICKY PANEL */}
      <div className="desktop-summary-panel" style={{
        position: 'sticky',
        top: '90px',
        backgroundColor: '#FFFFFF',
        borderRadius: '24px',
        border: '1px solid #E2E8F0',
        padding: '1.75rem',
        boxShadow: '0 20px 40px -15px rgba(15, 23, 42, 0.12)',
        display: 'flex',
        flexDirection: 'column',
        gap: '1.25rem'
      }}>
        {/* Panel Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #F1F5F9', paddingBottom: '1rem' }}>
          <div>
            <h4 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#0F172A', margin: 0, display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <Sparkles size={18} style={{ color: '#4F46E5' }} /> Project Estimate
            </h4>
            <span style={{ fontSize: '0.78rem', color: '#64748B' }}>Live itemized breakdown</span>
          </div>

          <button
            onClick={onReset}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.3rem',
              background: 'none',
              border: 'none',
              fontSize: '0.78rem',
              fontWeight: 600,
              color: '#64748B',
              cursor: 'pointer'
            }}
            title="Reset selections to default"
          >
            <RotateCcw size={13} /> Reset
          </button>
        </div>

        {/* Selected Project Type Highlight */}
        <div style={{ backgroundColor: '#F8FAFC', borderRadius: '12px', padding: '0.85rem 1rem', border: '1px solid #E2E8F0' }}>
          <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Selected Architecture</div>
          <div style={{ fontSize: '1rem', fontWeight: 800, color: '#0F172A' }}>{cost.projectType.name}</div>
          <div style={{ fontSize: '0.78rem', color: '#4F46E5', fontWeight: 600 }}>{cost.pageCount} Total Pages Included</div>
        </div>

        {/* Itemized Cost Breakdown List */}
        <div style={{
          maxHeight: '260px',
          overflowY: 'auto',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.6rem',
          paddingRight: '0.4rem'
        }}>
          {/* Base & Pages */}
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
            <span style={{ color: '#475569' }}>Base {cost.projectType.name}</span>
            <span style={{ fontWeight: 700, color: '#0F172A' }}>{formatCurrency(cost.basePrice)}</span>
          </div>

          {cost.extraPages > 0 && (
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
              <span style={{ color: '#475569' }}>{cost.extraPages} Extra Pages</span>
              <span style={{ fontWeight: 700, color: '#0F172A' }}>+{formatCurrency(cost.extraPagesCost)}</span>
            </div>
          )}

          {/* Design */}
          {cost.itemizedDesign.map(item => (
            <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
              <span style={{ color: '#475569' }}>{item.name}</span>
              <span style={{ fontWeight: 700, color: '#0F172A' }}>+{formatCurrency(item.price)}</span>
            </div>
          ))}

          {/* Features */}
          {cost.itemizedFeatures.map(item => (
            <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
              <span style={{ color: '#475569', truncate: true }}>{item.name}</span>
              <span style={{ fontWeight: 700, color: '#0F172A' }}>+{formatCurrency(item.price)}</span>
            </div>
          ))}

          {/* Integrations */}
          {cost.itemizedIntegrations.map(item => (
            <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
              <span style={{ color: '#475569' }}>{item.name}</span>
              <span style={{ fontWeight: 700, color: '#0F172A' }}>+{formatCurrency(item.price)}</span>
            </div>
          ))}

          {/* Automations */}
          {cost.itemizedAutomations.map(item => (
            <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
              <span style={{ color: '#4F46E5', fontWeight: 600 }}>⚡ {item.name}</span>
              <span style={{ fontWeight: 700, color: '#0F172A' }}>+{formatCurrency(item.price)}</span>
            </div>
          ))}

          {/* AI Features */}
          {cost.itemizedAiFeatures.map(item => (
            <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
              <span style={{ color: '#8B5CF6', fontWeight: 600 }}>🤖 {item.name}</span>
              <span style={{ fontWeight: 700, color: '#0F172A' }}>+{formatCurrency(item.price)}</span>
            </div>
          ))}

          {/* Custom Requirements */}
          {cost.itemizedCustomReqs.map(item => (
            <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
              <span style={{ color: '#0F172A', fontWeight: 600 }}>✨ {item.name}</span>
              <span style={{ fontWeight: 700, color: '#0F172A' }}>+{formatCurrency(item.price)}</span>
            </div>
          ))}
        </div>

        {/* Estimated Price Box */}
        <div style={{
          backgroundColor: '#0F172A',
          color: '#FFFFFF',
          borderRadius: '16px',
          padding: '1.25rem',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '0.78rem', color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.2rem' }}>
            Estimated Project Cost
          </div>
          <div style={{ fontSize: '2.2rem', fontWeight: 800, color: '#FFFFFF', lineHeight: 1, marginBottom: '0.5rem', fontFamily: 'var(--font-heading)' }}>
            {cost.formattedSubtotal}
          </div>

          <div style={{
            fontSize: '0.78rem',
            color: '#10B981',
            backgroundColor: 'rgba(16, 185, 129, 0.15)',
            padding: '0.35rem 0.75rem',
            borderRadius: '999px',
            display: 'inline-block',
            fontWeight: 600
          }}>
            Estimated Investment: {cost.formattedRange}
          </div>
        </div>

        {/* Action Button */}
        <button
          onClick={() => onRequestProject(cost)}
          className="btn-primary"
          style={{
            width: '100%',
            padding: '1rem',
            fontSize: '1rem',
            borderRadius: '12px',
            justifyContent: 'center'
          }}
        >
          Request This Project
          <ArrowRight size={18} />
        </button>

        {/* Disclaimer Note */}
        <div style={{ fontSize: '0.75rem', color: '#64748B', textAlign: 'center', lineHeight: 1.3, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.3rem' }}>
          <ShieldCheck size={14} style={{ color: '#10B981', flexShrink: 0 }} />
          Non-binding estimate. Final scope confirmed on technical discovery call.
        </div>
      </div>

      {/* MOBILE STICKY BOTTOM BAR */}
      <div className="mobile-summary-bar" style={{
        display: 'none',
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: '#0F172A',
        color: '#FFFFFF',
        padding: '0.85rem 1.25rem',
        zIndex: 990,
        boxShadow: '0 -10px 25px rgba(0,0,0,0.2)',
        borderTop: '1px solid #1E293B'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <div style={{ fontSize: '0.75rem', color: '#94A3B8' }}>Total Estimate</div>
            <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#FFFFFF' }}>{cost.formattedSubtotal}</div>
          </div>

          <button
            onClick={() => onRequestProject(cost)}
            className="btn-primary"
            style={{ padding: '0.65rem 1.25rem', fontSize: '0.9rem', borderRadius: '10px' }}
          >
            Request Project
          </button>
        </div>
      </div>

      <style>{`
        @media (max-width: 992px) {
          .desktop-summary-panel { display: none !important; }
          .mobile-summary-bar { display: block !important; }
        }
      `}</style>
    </>
  );
}
