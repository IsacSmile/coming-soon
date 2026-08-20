import React from 'react';
import { PRICING_CONFIG } from '../../data/pricingConfig';
import { formatCurrency } from '../../utils/pricingEngine';
import { Palette, Check } from 'lucide-react';

export default function DesignSection({ selectedIds, onChange }) {
  const toggleDesign = (id) => {
    if (id === 'template_custom') {
      onChange(['template_custom']);
      return;
    }
    const current = selectedIds.filter(i => i !== 'template_custom');
    if (current.includes(id)) {
      const updated = current.filter(i => i !== id);
      onChange(updated.length === 0 ? ['template_custom'] : updated);
    } else {
      onChange([...current, id]);
    }
  };

  return (
    <div style={{
      backgroundColor: '#FFFFFF',
      borderRadius: '20px',
      border: '1px solid #E2E8F0',
      padding: '1.75rem',
      marginBottom: '2.5rem',
      boxShadow: 'var(--shadow-sm)'
    }}>
      <div style={{ marginBottom: '1.25rem' }}>
        <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#0F172A', marginBottom: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Palette size={20} style={{ color: '#4F46E5' }} /> 3. Design & Motion Quality
        </h3>
        <p style={{ fontSize: '0.9rem', color: '#64748B', margin: 0 }}>
          Select design polish, custom Figma UI/UX, and motion animation depth.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
        {PRICING_CONFIG.designTiers.map((tier) => {
          const isSelected = selectedIds.includes(tier.id);

          return (
            <div
              key={tier.id}
              onClick={() => toggleDesign(tier.id)}
              style={{
                backgroundColor: isSelected ? '#F5F3FF' : '#F8FAFC',
                border: isSelected ? '2px solid #4F46E5' : '1px solid #E2E8F0',
                borderRadius: '16px',
                padding: '1.25rem',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between'
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <span style={{ fontSize: '0.95rem', fontWeight: 700, color: '#0F172A' }}>
                    {tier.name}
                  </span>
                  <div style={{
                    width: '20px',
                    height: '20px',
                    borderRadius: '6px',
                    border: isSelected ? 'none' : '1px solid #CBD5E1',
                    backgroundColor: isSelected ? '#4F46E5' : '#FFFFFF',
                    color: '#FFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    {isSelected && <Check size={14} strokeWidth={3} />}
                  </div>
                </div>

                <p style={{ fontSize: '0.82rem', color: '#64748B', lineHeight: 1.4, margin: '0 0 1rem 0' }}>
                  {tier.description}
                </p>
              </div>

              <div style={{ borderTop: '1px solid #F1F5F9', paddingTop: '0.75rem', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <span style={{ fontSize: '0.78rem', color: '#64748B' }}>Add-on Cost:</span>
                <span style={{ fontSize: '1rem', fontWeight: 800, color: tier.price > 0 ? '#4F46E5' : '#10B981' }}>
                  {tier.price > 0 ? `+${formatCurrency(tier.price)}` : 'Included'}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
