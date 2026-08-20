import React, { useState } from 'react';
import ProjectTypeSelector from './ProjectTypeSelector';
import PagesSection from './PagesSection';
import DesignSection from './DesignSection';
import FeaturesSection from './FeaturesSection';
import IntegrationsSection from './IntegrationsSection';
import AutomationsSection from './AutomationsSection';
import AiFeaturesSection from './AiFeaturesSection';
import CustomRequirementsSection from './CustomRequirementsSection';
import StickySummaryPanel from './StickySummaryPanel';
import { Calculator, Sparkles, ShieldCheck } from 'lucide-react';

export default function ProjectCalculator({ onRequestProjectWithConfig }) {
  const initialCalculatorState = {
    projectTypeId: 'business_website',
    pageCount: 5,
    selectedDesignIds: ['template_custom'],
    selectedFeatureIds: ['auth_users', 'search_filtering'],
    selectedIntegrationIds: ['stripe_gateway'],
    selectedAutomationIds: ['lead_qualification_auto'],
    customAutomations: [],
    selectedAiFeatureIds: ['ai_chatbot'],
    customAiFeatures: [],
    customRequirements: []
  };

  const [state, setState] = useState(initialCalculatorState);

  const handleReset = () => {
    setState(initialCalculatorState);
  };

  return (
    <section id="calculator" style={{ padding: '5.5rem 0', backgroundColor: '#F8FAFC', position: 'relative' }}>
      
      {/* Background Decorative Blur */}
      <div style={{
        position: 'absolute',
        top: '10%',
        left: '50%',
        transform: 'translateX(-50%)',
        width: '1000px',
        height: '600px',
        background: 'radial-gradient(circle, rgba(99, 102, 241, 0.06) 0%, rgba(255,255,255,0) 70%)',
        pointerEvents: 'none'
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        
        {/* Section Header */}
        <div style={{ textAlign: 'center', maxWidth: '820px', margin: '0 auto 4rem auto' }}>
          <span className="badge-pill" style={{ marginBottom: '1.25rem' }}>
            <Calculator size={15} style={{ color: '#4F46E5' }} /> Interactive Cost & Scope Engine
          </span>

          <h2 style={{ 
            fontSize: 'clamp(2.25rem, 4vw, 3.25rem)', 
            fontWeight: 800, 
            lineHeight: 1.15,
            color: '#0F172A',
            letterSpacing: '-0.03em',
            marginBottom: '1.25rem'
          }}>
            Build Your Project. <span style={{ color: '#4F46E5' }}>Get Your Estimated Cost.</span>
          </h2>

          <p style={{ fontSize: '1.15rem', color: '#64748B', lineHeight: 1.6, maxWidth: '720px', margin: '0 auto' }}>
            Configure your custom website, software features, third-party integrations, custom automations, 
            and AI agents. See live itemized pricing calculated dynamically in real time.
          </p>
        </div>

        {/* Master Split Grid: Left = Selections, Right = Sticky Summary */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 360px',
          gap: '2.5rem',
          alignItems: 'start'
        }} className="calculator-grid">

          {/* LEFT SELECTION COLUMN */}
          <div>
            {/* 1. Project Type */}
            <ProjectTypeSelector
              selectedId={state.projectTypeId}
              onChange={(id) => setState(prev => ({ ...prev, projectTypeId: id }))}
            />

            {/* 2. Pages Stepper */}
            <PagesSection
              projectTypeId={state.projectTypeId}
              pageCount={state.pageCount}
              onChangePages={(count) => setState(prev => ({ ...prev, pageCount: count }))}
            />

            {/* 3. Design Polish */}
            <DesignSection
              selectedIds={state.selectedDesignIds}
              onChange={(ids) => setState(prev => ({ ...prev, selectedDesignIds: ids }))}
            />

            {/* 4. Application Features */}
            <FeaturesSection
              selectedIds={state.selectedFeatureIds}
              onChange={(ids) => setState(prev => ({ ...prev, selectedFeatureIds: ids }))}
            />

            {/* 5. Software & API Integrations */}
            <IntegrationsSection
              selectedIds={state.selectedIntegrationIds}
              onChange={(ids) => setState(prev => ({ ...prev, selectedIntegrationIds: ids }))}
            />

            {/* 6. Custom Automation Workflows */}
            <AutomationsSection
              selectedIds={state.selectedAutomationIds}
              onChangeSelected={(ids) => setState(prev => ({ ...prev, selectedAutomationIds: ids }))}
              customAutomations={state.customAutomations}
              onAddCustom={(item) => setState(prev => ({ ...prev, customAutomations: [...prev.customAutomations, item] }))}
              onRemoveCustom={(id) => setState(prev => ({ ...prev, customAutomations: prev.customAutomations.filter(i => i.id !== id) }))}
            />

            {/* 7. AI Tools & Agents */}
            <AiFeaturesSection
              selectedIds={state.selectedAiFeatureIds}
              onChangeSelected={(ids) => setState(prev => ({ ...prev, selectedAiFeatureIds: ids }))}
              customAiFeatures={state.customAiFeatures}
              onAddCustom={(item) => setState(prev => ({ ...prev, customAiFeatures: [...prev.customAiFeatures, item] }))}
              onRemoveCustom={(id) => setState(prev => ({ ...prev, customAiFeatures: prev.customAiFeatures.filter(i => i.id !== id) }))}
            />

            {/* 8. Additional Custom Requirements */}
            <CustomRequirementsSection
              customRequirements={state.customRequirements}
              onAddCustomReq={(item) => setState(prev => ({ ...prev, customRequirements: [...prev.customRequirements, item] }))}
              onRemoveCustomReq={(id) => setState(prev => ({ ...prev, customRequirements: prev.customRequirements.filter(i => i.id !== id) }))}
            />
          </div>

          {/* RIGHT STICKY SUMMARY COLUMN */}
          <div>
            <StickySummaryPanel
              state={state}
              onReset={handleReset}
              onRequestProject={(calculatedCost) => {
                if (onRequestProjectWithConfig) {
                  onRequestProjectWithConfig(state, calculatedCost);
                }
              }}
            />
          </div>

        </div>

      </div>

      <style>{`
        @media (max-width: 992px) {
          .calculator-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
