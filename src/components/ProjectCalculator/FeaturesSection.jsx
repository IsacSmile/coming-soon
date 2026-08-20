import React, { useState } from 'react';
import { PRICING_CONFIG } from '../../data/pricingConfig';
import { formatCurrency } from '../../utils/pricingEngine';
import { Sliders, Check } from 'lucide-react';

export default function FeaturesSection({ selectedIds, onChange }) {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Security & Access', 'Management', 'Content', 'Monetization', 'Data', 'Operations', 'Localization'];

  const filteredFeatures = activeCategory === 'All' 
    ? PRICING_CONFIG.featuresList 
    : PRICING_CONFIG.featuresList.filter(f => f.category === activeCategory);

  const toggleFeature = (id) => {
    if (selectedIds.includes(id)) {
      onChange(selectedIds.filter(i => i !== id));
    } else {
      onChange([...selectedIds, id]);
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
          <Sliders size={20} style={{ color: '#4F46E5' }} /> 4. Application Features & Functionality
        </h3>
        <p style={{ fontSize: '0.9rem', color: '#64748B', margin: 0 }}>
          Select interactive features, user accounts, search, payments, and admin tools.
        </p>
      </div>

      {/* Category Pills */}
      <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', marginBottom: '1.25rem' }}>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            style={{
              padding: '0.35rem 0.85rem',
              borderRadius: '999px',
              fontSize: '0.8rem',
              fontWeight: 600,
              border: activeCategory === cat ? '1px solid #4F46E5' : '1px solid #E2E8F0',
              backgroundColor: activeCategory === cat ? '#EEF2FF' : '#F8FAFC',
              color: activeCategory === cat ? '#4F46E5' : '#64748B',
              cursor: 'pointer',
              transition: 'all 0.15s ease'
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Feature Cards Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem' }}>
        {filteredFeatures.map((feat) => {
          const isSelected = selectedIds.includes(feat.id);

          return (
            <div
              key={feat.id}
              onClick={() => toggleFeature(feat.id)}
              style={{
                backgroundColor: isSelected ? '#F5F3FF' : '#F8FAFC',
                border: isSelected ? '2px solid #4F46E5' : '1px solid #E2E8F0',
                borderRadius: '16px',
                padding: '1.15rem',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                display: 'flex',
                flexDirection: 'column',
                justify: 'space-between'
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '0.5rem', marginBottom: '0.5rem' }}>
                  <span style={{ fontSize: '0.95rem', fontWeight: 700, color: '#0F172A' }}>
                    {feat.name}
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
                    justifyContent: 'center',
                    flexShrink: 0
                  }}>
                    {isSelected && <Check size={14} strokeWidth={3} />}
                  </div>
                </div>

                <p style={{ fontSize: '0.8rem', color: '#64748B', lineHeight: 1.4, margin: '0 0 0.85rem 0' }}>
                  {feat.description}
                </p>
              </div>

              <div style={{ borderTop: '1px solid #F1F5F9', paddingTop: '0.6rem', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <span style={{ fontSize: '0.75rem', color: '#64748B' }}>{feat.category}</span>
                <span style={{ fontSize: '0.95rem', fontWeight: 800, color: '#4F46E5' }}>
                  +{formatCurrency(feat.price)}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
