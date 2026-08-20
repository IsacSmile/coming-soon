import React from 'react';
import { PRICING_CONFIG } from '../../data/pricingConfig';
import { formatCurrency } from '../../utils/pricingEngine';
import { Layers, Plus, Minus, FileText } from 'lucide-react';

export default function PagesSection({ projectTypeId, pageCount, onChangePages }) {
  const projectTypeObj = PRICING_CONFIG.projectTypes.find(p => p.id === projectTypeId) 
    || PRICING_CONFIG.projectTypes[1];

  const included = projectTypeObj.includedPages;
  const extraPrice = projectTypeObj.extraPagePrice;
  const extraPagesCount = Math.max(0, pageCount - included);
  const extraCost = extraPagesCount * extraPrice;

  const handleIncrement = () => onChangePages(pageCount + 1);
  const handleDecrement = () => {
    if (pageCount > 1) onChangePages(pageCount - 1);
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
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
        <div>
          <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#0F172A', marginBottom: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <FileText size={20} style={{ color: '#4F46E5' }} /> 2. Pages & Sitemap Structure
          </h3>
          <p style={{ fontSize: '0.9rem', color: '#64748B', margin: 0 }}>
            {included} pages included in {projectTypeObj.name} base plan. Additional pages calculated at {formatCurrency(extraPrice)}/page.
          </p>
        </div>
      </div>

      {/* Stepper Card */}
      <div style={{
        backgroundColor: '#F8FAFC',
        borderRadius: '16px',
        border: '1px solid #E2E8F0',
        padding: '1.25rem 1.5rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '1.25rem'
      }}>
        <div>
          <div style={{ fontSize: '1rem', fontWeight: 700, color: '#0F172A' }}>Total Web Pages</div>
          <div style={{ fontSize: '0.82rem', color: '#64748B' }}>
            {included} included • {extraPagesCount > 0 ? `${extraPagesCount} extra (${formatCurrency(extraCost)})` : '0 extra'}
          </div>
        </div>

        {/* Stepper Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <button
            onClick={handleDecrement}
            disabled={pageCount <= 1}
            style={{
              width: '42px',
              height: '42px',
              borderRadius: '12px',
              border: '1px solid #CBD5E1',
              backgroundColor: '#FFFFFF',
              color: pageCount <= 1 ? '#94A3B8' : '#0F172A',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: pageCount <= 1 ? 'not-allowed' : 'pointer',
              transition: 'all 0.15s ease'
            }}
          >
            <Minus size={18} />
          </button>

          <span style={{ fontSize: '1.5rem', fontWeight: 800, color: '#0F172A', minWidth: '36px', textAlign: 'center' }}>
            {pageCount}
          </span>

          <button
            onClick={handleIncrement}
            style={{
              width: '42px',
              height: '42px',
              borderRadius: '12px',
              border: '1px solid #4F46E5',
              backgroundColor: '#EEF2FF',
              color: '#4F46E5',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              transition: 'all 0.15s ease'
            }}
          >
            <Plus size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
