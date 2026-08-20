import React, { useState } from 'react';
import { formatCurrency } from '../../utils/pricingEngine';
import { Plus, Trash2, HelpCircle, Sparkles } from 'lucide-react';

export default function CustomRequirementsSection({ 
  customRequirements, 
  onAddCustomReq, 
  onRemoveCustomReq 
}) {
  const [isAdding, setIsAdding] = useState(false);
  const [name, setName] = useState('');
  const [desc, setDesc] = useState('');
  const [estPrice, setEstPrice] = useState('8000');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    onAddCustomReq({
      id: `custom_req_${Date.now()}`,
      name: name.trim(),
      description: desc.trim() || 'Custom unlisted project requirement',
      price: parseInt(estPrice, 10) || 8000,
      quantity: 1
    });

    setName('');
    setDesc('');
    setEstPrice('8000');
    setIsAdding(false);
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
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '0.75rem' }}>
        <div>
          <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#0F172A', marginBottom: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <HelpCircle size={20} style={{ color: '#4F46E5' }} /> 8. Additional Custom Requirements
          </h3>
          <p style={{ fontSize: '0.9rem', color: '#64748B', margin: 0 }}>
            Have a unique requirement not listed above? Add custom specifications here.
          </p>
        </div>

        <button
          onClick={() => setIsAdding(!isAdding)}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.4rem',
            padding: '0.5rem 1rem',
            borderRadius: '10px',
            fontSize: '0.85rem',
            fontWeight: 700,
            border: '1px solid #CBD5E1',
            backgroundColor: '#F8FAFC',
            color: '#0F172A',
            cursor: 'pointer'
          }}
        >
          <Plus size={16} /> Add Custom Requirement
        </button>
      </div>

      {/* Form */}
      {isAdding && (
        <form onSubmit={handleSubmit} style={{
          backgroundColor: '#F8FAFC',
          border: '1.5px dashed #CBD5E1',
          borderRadius: '16px',
          padding: '1.25rem',
          marginBottom: '1rem'
        }}>
          <div style={{ fontWeight: 700, color: '#0F172A', marginBottom: '0.75rem', fontSize: '0.95rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <Sparkles size={16} style={{ color: '#4F46E5' }} /> Specify Unlisted Project Requirement
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0.85rem', marginBottom: '1rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#475569', marginBottom: '0.3rem' }}>Requirement Name *</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Migration from WordPress to Next.js"
                style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '0.88rem' }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#475569', marginBottom: '0.3rem' }}>Estimated Cost (₹)</label>
              <input
                type="number"
                value={estPrice}
                onChange={(e) => setEstPrice(e.target.value)}
                placeholder="8000"
                style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '0.88rem' }}
              />
            </div>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#475569', marginBottom: '0.3rem' }}>Details / Technical Scope</label>
            <input
              type="text"
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              placeholder="e.g. Export 5,000 blog posts and redirect 301 URLs seamlessly."
              style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '0.88rem' }}
            />
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end' }}>
            <button
              type="button"
              onClick={() => setIsAdding(false)}
              style={{ padding: '0.5rem 1rem', borderRadius: '8px', border: '1px solid #CBD5E1', backgroundColor: '#FFF', fontSize: '0.85rem', cursor: 'pointer' }}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn-primary"
              style={{ padding: '0.5rem 1.25rem', borderRadius: '8px', fontSize: '0.85rem' }}
            >
              Save Requirement
            </button>
          </div>
        </form>
      )}

      {/* Added List */}
      {customRequirements.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {customRequirements.map((item) => (
            <div
              key={item.id}
              style={{
                backgroundColor: '#F8FAFC',
                borderRadius: '10px',
                padding: '0.75rem 1rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                border: '1px solid #E2E8F0'
              }}
            >
              <div>
                <div style={{ fontSize: '0.9rem', fontWeight: 700, color: '#0F172A' }}>{item.name}</div>
                <div style={{ fontSize: '0.78rem', color: '#64748B' }}>{item.description}</div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <span style={{ fontSize: '0.95rem', fontWeight: 800, color: '#0F172A' }}>+{formatCurrency(item.price)}</span>
                <button
                  onClick={() => onRemoveCustomReq(item.id)}
                  style={{ background: 'none', border: 'none', color: '#EF4444', cursor: 'pointer', padding: '0.2rem' }}
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
