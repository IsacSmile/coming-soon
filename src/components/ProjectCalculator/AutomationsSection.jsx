import React, { useState } from 'react';
import { PRICING_CONFIG } from '../../data/pricingConfig';
import { formatCurrency } from '../../utils/pricingEngine';
import { Workflow, Check, Plus, Trash2, Sparkles } from 'lucide-react';

export default function AutomationsSection({ 
  selectedIds, 
  onChangeSelected, 
  customAutomations, 
  onAddCustom, 
  onRemoveCustom 
}) {
  const [isAdding, setIsAdding] = useState(false);
  const [customName, setCustomName] = useState('');
  const [customDesc, setCustomDesc] = useState('');
  const [customEstPrice, setCustomEstPrice] = useState('9500');

  const toggleAutomation = (id) => {
    if (selectedIds.includes(id)) {
      onChangeSelected(selectedIds.filter(i => i !== id));
    } else {
      onChangeSelected([...selectedIds, id]);
    }
  };

  const handleAddSubmit = (e) => {
    e.preventDefault();
    if (!customName.trim()) return;
    
    onAddCustom({
      id: `custom_auto_${Date.now()}`,
      name: customName.trim(),
      description: customDesc.trim() || 'User defined custom automation workflow',
      price: parseInt(customEstPrice, 10) || 9500,
      quantity: 1
    });

    setCustomName('');
    setCustomDesc('');
    setCustomEstPrice('9500');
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
            <Workflow size={20} style={{ color: '#4F46E5' }} /> 6. Custom Automation Workflows
          </h3>
          <p style={{ fontSize: '0.9rem', color: '#64748B', margin: 0 }}>
            Automate lead routing, email drips, CRM sync, WhatsApp alerts, & scheduled background tasks.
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
            border: '1px solid #4F46E5',
            backgroundColor: '#EEF2FF',
            color: '#4F46E5',
            cursor: 'pointer'
          }}
        >
          <Plus size={16} /> Add Custom Automation
        </button>
      </div>

      {/* Predefined Automations Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem', marginBottom: customAutomations.length > 0 || isAdding ? '1.5rem' : '0' }}>
        {PRICING_CONFIG.automationsList.map((auto) => {
          const isSelected = selectedIds.includes(auto.id);

          return (
            <div
              key={auto.id}
              onClick={() => toggleAutomation(auto.id)}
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
                    {auto.name}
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
                  {auto.description}
                </p>
              </div>

              <div style={{ borderTop: '1px solid #F1F5F9', paddingTop: '0.6rem', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <span style={{ fontSize: '0.75rem', fontWeight: 600, color: '#6366F1' }}>{auto.complexity} Complexity</span>
                <span style={{ fontSize: '0.95rem', fontWeight: 800, color: '#4F46E5' }}>
                  +{formatCurrency(auto.price)}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Inline Form to Add Custom Automation */}
      {isAdding && (
        <form onSubmit={handleAddSubmit} style={{
          backgroundColor: '#F5F3FF',
          border: '1.5px dashed #4F46E5',
          borderRadius: '16px',
          padding: '1.25rem',
          marginBottom: '1.25rem'
        }}>
          <div style={{ fontWeight: 700, color: '#4F46E5', marginBottom: '0.75rem', fontSize: '0.95rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <Sparkles size={16} /> Specify Custom Automation Workflow
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0.85rem', marginBottom: '1rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#475569', marginBottom: '0.3rem' }}>Automation Name *</label>
              <input
                type="text"
                required
                value={customName}
                onChange={(e) => setCustomName(e.target.value)}
                placeholder="e.g. Stripe Refund to WhatsApp Alert"
                style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '0.88rem' }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#475569', marginBottom: '0.3rem' }}>Estimated Rate (₹)</label>
              <input
                type="number"
                value={customEstPrice}
                onChange={(e) => setCustomEstPrice(e.target.value)}
                placeholder="9500"
                style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '0.88rem' }}
              />
            </div>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#475569', marginBottom: '0.3rem' }}>Description / Logic Rules</label>
            <input
              type="text"
              value={customDesc}
              onChange={(e) => setCustomDesc(e.target.value)}
              placeholder="e.g. When refund event fires, check Postgres then dispatch WhatsApp message to admin."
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
              Add Automation Item
            </button>
          </div>
        </form>
      )}

      {/* Added Custom Automations List */}
      {customAutomations.length > 0 && (
        <div>
          <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#475569', marginBottom: '0.5rem' }}>Added Custom Automations:</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {customAutomations.map((item) => (
              <div
                key={item.id}
                style={{
                  backgroundColor: '#EEF2FF',
                  borderRadius: '10px',
                  padding: '0.75rem 1rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  border: '1px solid #C7D2FE'
                }}
              >
                <div>
                  <div style={{ fontSize: '0.9rem', fontWeight: 700, color: '#1E1B4B' }}>{item.name}</div>
                  <div style={{ fontSize: '0.78rem', color: '#4338CA' }}>{item.description}</div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <span style={{ fontSize: '0.95rem', fontWeight: 800, color: '#4F46E5' }}>+{formatCurrency(item.price)}</span>
                  <button
                    onClick={() => onRemoveCustom(item.id)}
                    style={{ background: 'none', border: 'none', color: '#EF4444', cursor: 'pointer', padding: '0.2rem' }}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
