import React from 'react';
import { PRICING_CONFIG } from '../../data/pricingConfig';
import { formatCurrency } from '../../utils/pricingEngine';
import { Layout, Globe, ShoppingBag, Cpu, Rocket, Sparkles, Check } from 'lucide-react';

const iconsMap = {
  landing_page: Layout,
  business_website: Globe,
  ecommerce: ShoppingBag,
  web_application: Cpu,
  saas_platform: Rocket,
  custom_project: Sparkles
};

export default function ProjectTypeSelector({ selectedId, onChange }) {
  return (
    <div style={{ marginBottom: '2.5rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
        <div>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0F172A', marginBottom: '0.25rem' }}>
            1. Select Project Type
          </h3>
          <p style={{ fontSize: '0.95rem', color: '#64748B', margin: 0 }}>
            Choose the foundation architecture for your digital build.
          </p>
        </div>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
        gap: '1rem'
      }}>
        {PRICING_CONFIG.projectTypes.map((type) => {
          const isSelected = selectedId === type.id;
          const IconComponent = iconsMap[type.id] || Globe;

          return (
            <div
              key={type.id}
              onClick={() => onChange(type.id)}
              style={{
                backgroundColor: isSelected ? '#F5F3FF' : '#FFFFFF',
                border: isSelected ? '2px solid #4F46E5' : '1px solid #E2E8F0',
                borderRadius: '16px',
                padding: '1.25rem',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                position: 'relative',
                boxShadow: isSelected ? '0 10px 25px -5px rgba(79, 70, 229, 0.15)' : 'var(--shadow-sm)'
              }}
            >
              {/* Top Badge & Selected Indicator */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.85rem' }}>
                <div style={{
                  padding: '0.5rem',
                  borderRadius: '10px',
                  backgroundColor: isSelected ? '#EEF2FF' : '#F8FAFC',
                  color: isSelected ? '#4F46E5' : '#64748B',
                  display: 'flex'
                }}>
                  <IconComponent size={20} />
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <span style={{
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    padding: '0.2rem 0.65rem',
                    borderRadius: '999px',
                    backgroundColor: isSelected ? '#4F46E5' : '#F1F5F9',
                    color: isSelected ? '#FFFFFF' : '#475569'
                  }}>
                    {type.badge}
                  </span>
                  {isSelected && (
                    <div style={{
                      width: '20px',
                      height: '20px',
                      borderRadius: '50%',
                      backgroundColor: '#4F46E5',
                      color: '#FFF',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <Check size={12} strokeWidth={3} />
                    </div>
                  )}
                </div>
              </div>

              {/* Title & Description */}
              <div style={{ fontSize: '1.05rem', fontWeight: 700, color: '#0F172A', marginBottom: '0.35rem' }}>
                {type.name}
              </div>
              <p style={{ fontSize: '0.82rem', color: '#64748B', lineHeight: 1.4, minHeight: '36px', margin: '0 0 1rem 0' }}>
                {type.description}
              </p>

              {/* Price Tag */}
              <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', borderTop: '1px solid #F1F5F9', paddingTop: '0.75rem' }}>
                <span style={{ fontSize: '0.78rem', color: '#64748B' }}>Base Price:</span>
                <span style={{ fontSize: '1.1rem', fontWeight: 800, color: '#4F46E5' }}>
                  {formatCurrency(type.basePrice)}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
