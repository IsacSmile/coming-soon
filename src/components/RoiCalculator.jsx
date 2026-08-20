import React, { useState } from 'react';
import { Calculator, DollarSign, Clock, TrendingUp, ArrowRight } from 'lucide-react';

export default function RoiCalculator({ onOpenDemoModal }) {
  const [teamSize, setTeamSize] = useState(15);
  const [hourlyRate, setHourlyRate] = useState(55);
  const [manualHours, setManualHours] = useState(12);

  // Calculations:
  // FlowPilot typically automates 70% of manual hours
  const automatedPercentage = 0.70;
  const weeklyHoursSavedPerPerson = manualHours * automatedPercentage;
  const totalWeeklyHoursSaved = weeklyHoursSavedPerPerson * teamSize;
  const totalAnnualHoursSaved = Math.round(totalWeeklyHoursSaved * 48); // 48 work weeks
  const annualDollarsSaved = Math.round(totalAnnualHoursSaved * hourlyRate);
  
  // Estimated FlowPilot implementation cost benchmark (~$25,000 avg)
  const estimatedAgencyCost = Math.max(12000, Math.round(teamSize * 1200));
  const roiMultiplier = (annualDollarsSaved / estimatedAgencyCost).toFixed(1);

  return (
    <section style={{ padding: '6rem 0', backgroundColor: '#F8FAFC', borderTop: '1px solid #E2E8F0', borderBottom: '1px solid #E2E8F0' }}>
      <div className="container">
        
        {/* Header */}
        <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 3.5rem auto' }}>
          <span className="badge-pill-emerald" style={{ marginBottom: '1rem' }}>
            <Calculator size={15} /> Interactive ROI Estimator
          </span>
          <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.75rem)', fontWeight: 800, marginBottom: '1.25rem' }}>
            Calculate Your Business Automation ROI
          </h2>
          <p style={{ fontSize: '1.1rem', color: '#64748B', lineHeight: 1.6 }}>
            Adjust the sliders below to estimate how many manual hours and operational dollars 
            FlowPilot custom AI automations can save your company annually.
          </p>
        </div>

        {/* Calculator Card */}
        <div style={{
          backgroundColor: '#FFFFFF',
          borderRadius: '24px',
          padding: '2.5rem',
          border: '1px solid #E2E8F0',
          boxShadow: '0 20px 40px -10px rgba(15, 23, 42, 0.08)',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '3rem',
          alignItems: 'center',
          maxWidth: '1040px',
          margin: '0 auto'
        }}>
          
          {/* Sliders Side */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            
            {/* Team Size Slider */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <label style={{ fontSize: '0.95rem', fontWeight: 700, color: '#0F172A' }}>Team Size (Employees)</label>
                <span style={{ fontSize: '1.1rem', fontWeight: 800, color: '#4F46E5' }}>{teamSize} People</span>
              </div>
              <input 
                type="range" 
                min="3" 
                max="150" 
                value={teamSize}
                onChange={(e) => setTeamSize(Number(e.target.value))}
                style={{ width: '100%', accentColor: '#4F46E5', cursor: 'pointer' }}
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: '#94A3B8', marginTop: '0.2rem' }}>
                <span>3</span>
                <span>150</span>
              </div>
            </div>

            {/* Hourly Rate Slider */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <label style={{ fontSize: '0.95rem', fontWeight: 700, color: '#0F172A' }}>Avg. Hourly Cost per Employee</label>
                <span style={{ fontSize: '1.1rem', fontWeight: 800, color: '#4F46E5' }}>${hourlyRate}/hr</span>
              </div>
              <input 
                type="range" 
                min="25" 
                max="150" 
                step="5"
                value={hourlyRate}
                onChange={(e) => setHourlyRate(Number(e.target.value))}
                style={{ width: '100%', accentColor: '#4F46E5', cursor: 'pointer' }}
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: '#94A3B8', marginTop: '0.2rem' }}>
                <span>$25/hr</span>
                <span>$150/hr</span>
              </div>
            </div>

            {/* Manual Hours Slider */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <label style={{ fontSize: '0.95rem', fontWeight: 700, color: '#0F172A' }}>Manual Repetitive Hours / Week / Person</label>
                <span style={{ fontSize: '1.1rem', fontWeight: 800, color: '#4F46E5' }}>{manualHours} hrs/wk</span>
              </div>
              <input 
                type="range" 
                min="4" 
                max="30" 
                value={manualHours}
                onChange={(e) => setManualHours(Number(e.target.value))}
                style={{ width: '100%', accentColor: '#4F46E5', cursor: 'pointer' }}
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: '#94A3B8', marginTop: '0.2rem' }}>
                <span>4 hrs</span>
                <span>30 hrs</span>
              </div>
            </div>

          </div>

          {/* Results Summary Box */}
          <div style={{
            backgroundColor: '#0F172A',
            borderRadius: '20px',
            padding: '2.25rem',
            color: '#FFFFFF',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.5rem',
            boxShadow: '0 20px 40px -10px rgba(15, 23, 42, 0.3)'
          }}>
            <div>
              <span style={{ fontSize: '0.8rem', color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 700 }}>
                Estimated Annual Savings
              </span>
              <div style={{ fontSize: 'clamp(2.2rem, 4vw, 3rem)', fontWeight: 800, color: '#10B981', lineHeight: 1.1, marginTop: '0.25rem' }}>
                ${annualDollarsSaved.toLocaleString()}
              </div>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '1rem',
              paddingTop: '1rem',
              borderTop: '1px solid rgba(255, 255, 255, 0.1)'
            }}>
              <div>
                <div style={{ fontSize: '0.78rem', color: '#94A3B8' }}>Hours Automated</div>
                <div style={{ fontSize: '1.35rem', fontWeight: 800, color: '#FFFFFF' }}>
                  {totalAnnualHoursSaved.toLocaleString()} hrs/yr
                </div>
              </div>

              <div>
                <div style={{ fontSize: '0.78rem', color: '#94A3B8' }}>Est. Project ROI</div>
                <div style={{ fontSize: '1.35rem', fontWeight: 800, color: '#8B5CF6' }}>
                  {roiMultiplier}x ROI
                </div>
              </div>
            </div>

            <button 
              onClick={onOpenDemoModal}
              className="btn-primary" 
              style={{
                width: '100%',
                padding: '0.9rem',
                backgroundColor: '#10B981',
                borderRadius: '12px',
                marginTop: '0.5rem'
              }}
            >
              Unlock These Savings <ArrowRight size={18} />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
