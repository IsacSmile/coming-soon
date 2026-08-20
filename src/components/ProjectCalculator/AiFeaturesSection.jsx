import React, { useState } from 'react';
import { PRICING_CONFIG } from '../../data/pricingConfig';
import { formatCurrency } from '../../utils/pricingEngine';
import { Bot, Check, Plus, Trash2, Sparkles, Cpu } from 'lucide-react';

export default function AiFeaturesSection({ 
  selectedIds, 
  onChangeSelected, 
  customAiFeatures, 
  onAddCustom, 
  onRemoveCustom 
}) {
  const [isAdding, setIsAdding] = useState(false);
  const [customName, setCustomName] = useState('');
  const [customDesc, setCustomDesc] = useState('');
  const [customEstPrice, setCustomEstPrice] = useState('18000');

  const toggleAiFeature = (id) => {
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
      id: `custom_ai_${Date.now()}`,
      name: customName.trim(),
      description: customDesc.trim() || 'Custom AI tool or custom agent workflow',
      price: parseInt(customEstPrice, 10) || 18000,
      quantity: 1
    });

    setCustomName('');
    setCustomDesc('');
    setCustomEstPrice('18000');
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
            <Bot size={20} style={{ color: '#4F46E5' }} /> 7. AI Tools & Autonomous Agents
          </h3>
          <p style={{ fontSize: '0.9rem', color: '#64748B', margin: 0 }}>
            Embed custom AI chatbots, RAG support agents, OCR document processors, & multi-agent systems.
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
          <Plus size={16} /> Add AI Feature
        </button>
      </div>

      {/* Predefined AI Features Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem', marginBottom: customAiFeatures.length > 0 || isAdding ? '1.5rem' : '0' }}>
        {PRICING_CONFIG.aiFeaturesList.map((ai) => {
          const isSelected = selectedIds.includes(ai.id);

          return (
            <div
              key={ai.id}
              onClick={() => toggleAiFeature(ai.id)}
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
                    {ai.name}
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
                  {ai.description}
                </p>
              </div>

              <div style={{ borderTop: '1px solid #F1F5F9', paddingTop: '0.6rem', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <span style={{ fontSize: '0.75rem', fontWeight: 600, color: '#8B5CF6' }}>{ai.complexity} Complexity</span>
                <span style={{ fontSize: '0.95rem', fontWeight: 800, color: '#4F46E5' }}>
                  +{formatCurrency(ai.price)}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Inline Form to Add Custom AI Feature */}
      {isAdding && (
        <form onSubmit={handleAddSubmit} style={{
          backgroundColor: '#F5F3FF',
          border: '1.5px dashed #8B5CF6',
          borderRadius: '16px',
          padding: '1.25rem',
          marginBottom: '1.25rem'
        }}>
          <div style={{ fontWeight: 700, color: '#8B5CF6', marginBottom: '0.75rem', fontSize: '0.95rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <Cpu size={16} /> Specify Custom AI Model or Agent Requirement
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0.85rem', marginBottom: '1rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#475569', marginBottom: '0.3rem' }}>AI Feature Name *</label>
              <input
                type="text"
                required
                value={customName}
                onChange={(e) => setCustomName(e.target.value)}
                placeholder="e.g. Fine-tuned Llama 3 Model for Contracts"
                style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '0.88rem' }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#475569', marginBottom: '0.3rem' }}>Estimated Rate (₹)</label>
              <input
                type="number"
                value={customEstPrice}
                onChange={(e) => setCustomEstPrice(e.target.value)}
                placeholder="18000"
                style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '0.88rem' }}
              />
            </div>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#475569', marginBottom: '0.3rem' }}>AI Logic & Capabilities</label>
            <input
              type="text"
              value={customDesc}
              onChange={(e) => setCustomDesc(e.target.value)}
              placeholder="e.g. Train model on legal documents to extract key compliance clauses."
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
              Add AI Feature
            </button>
          </div>
        </form>
      )}

      {/* Added Custom AI Features List */}
      {customAiFeatures.length > 0 && (
        <div>
          <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#475569', marginBottom: '0.5rem' }}>Added Custom AI Features:</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {customAiFeatures.map((item) => (
              <div
                key={item.id}
                style={{
                  backgroundColor: '#F3E8FF',
                  borderRadius: '10px',
                  padding: '0.75rem 1rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  border: '1px solid #E9D5FF'
                }}
              >
                <div>
                  <div style={{ fontSize: '0.9rem', fontWeight: 700, color: '#581C87' }}>{item.name}</div>
                  <div style={{ fontSize: '0.78rem', color: '#6B21A8' }}>{item.description}</div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <span style={{ fontSize: '0.95rem', fontWeight: 800, color: '#8B5CF6' }}>+{formatCurrency(item.price)}</span>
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
