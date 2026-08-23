import React, { useState } from 'react';
import { Calculator, ArrowRight, Clock, DollarSign, Users, AlertCircle } from 'lucide-react';

export default function RoiCalculatorSection({ onOpenDemoModal }) {
  const [employees, setEmployees] = useState(3);
  const [hoursPerWeek, setHoursPerWeek] = useState(8);
  const [hourlyRate, setHourlyRate] = useState(45);

  const totalWeeklyHours = employees * hoursPerWeek;
  const annualHours = totalWeeklyHours * 52;
  const annualCost = annualHours * hourlyRate;

  return (
    <section 
      id="roi-calculator" 
      style={{
        padding: '5.5rem 0',
        backgroundColor: '#09090B',
        borderBottom: '1px solid rgba(255, 255, 255, 0.08)'
      }}
    >
      <div className="container">
        
        {/* Title */}
        <div style={{ textAlign: 'center', maxWidth: '820px', margin: '0 auto 3.5rem auto' }}>
          <span className="badge-pill" style={{ marginBottom: '0.85rem' }}>
            MANUAL EFFORT CALCULATOR
          </span>

          <h2 
            style={{
              fontSize: 'clamp(1.8rem, 3.2vw, 2.5rem)',
              fontWeight: 800,
              color: '#FFFFFF',
              marginBottom: '0.85rem',
              letterSpacing: '-0.03em'
            }}
          >
            Is Automation <span className="gradient-text-crimson">Worth It?</span>
          </h2>

          <p style={{ fontSize: '1.05rem', color: '#94A3B8', lineHeight: 1.6, maxWidth: '720px', margin: '0 auto' }}>
            Calculate the true cost of manual, repetitive digital tasks across your team to see if an automation pipeline makes economic sense.
          </p>
        </div>

        {/* Interactive Calculator Container */}
        <div 
          style={{
            backgroundColor: '#121216',
            borderRadius: '24px',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            padding: '2.5rem',
            maxWidth: '1000px',
            margin: '0 auto',
            boxShadow: '0 25px 60px rgba(0,0,0,0.6)'
          }}
        >
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2.5rem', alignItems: 'center' }}>
            
            {/* Left Controls */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.9rem', color: '#FFFFFF', fontWeight: 700 }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><Users size={16} style={{ color: '#F87171' }} /> Team Members Involved:</span>
                  <span style={{ color: '#F87171', fontFamily: 'var(--font-mono)' }}>{employees} people</span>
                </div>
                <input 
                  type="range" 
                  min="1" 
                  max="25" 
                  value={employees} 
                  onChange={(e) => setEmployees(parseInt(e.target.value))}
                  style={{ width: '100%', accentColor: '#8D0707', cursor: 'pointer' }}
                />
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.9rem', color: '#FFFFFF', fontWeight: 700 }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><Clock size={16} style={{ color: '#60A5FA' }} /> Manual Hours / Week per Person:</span>
                  <span style={{ color: '#60A5FA', fontFamily: 'var(--font-mono)' }}>{hoursPerWeek} hrs/wk</span>
                </div>
                <input 
                  type="range" 
                  min="1" 
                  max="30" 
                  value={hoursPerWeek} 
                  onChange={(e) => setHoursPerWeek(parseInt(e.target.value))}
                  style={{ width: '100%', accentColor: '#3B82F6', cursor: 'pointer' }}
                />
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.9rem', color: '#FFFFFF', fontWeight: 700 }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><DollarSign size={16} style={{ color: '#34D399' }} /> Avg Hourly Labor Cost:</span>
                  <span style={{ color: '#34D399', fontFamily: 'var(--font-mono)' }}>${hourlyRate}/hr</span>
                </div>
                <input 
                  type="range" 
                  min="20" 
                  max="150" 
                  step="5"
                  value={hourlyRate} 
                  onChange={(e) => setHourlyRate(parseInt(e.target.value))}
                  style={{ width: '100%', accentColor: '#10B981', cursor: 'pointer' }}
                />
              </div>
            </div>

            {/* Right Output Box */}
            <div style={{ backgroundColor: '#09090B', borderRadius: '18px', border: '1px solid rgba(141, 7, 7, 0.4)', padding: '2rem', textAlign: 'center' }}>
              <span style={{ fontSize: '0.75rem', fontWeight: 800, color: '#F87171', fontFamily: 'var(--font-mono)', textTransform: 'uppercase' }}>
                ESTIMATED ANNUAL MANUAL EFFORT
              </span>

              <div style={{ fontSize: '2.8rem', fontWeight: 900, color: '#FFFFFF', margin: '0.5rem 0', fontFamily: 'var(--font-mono)' }}>
                ${annualCost.toLocaleString()}
              </div>

              <div style={{ fontSize: '0.88rem', color: '#94A3B8', marginBottom: '1.5rem' }}>
                ({annualHours.toLocaleString()} manual hours spent copy-pasting data & handling admin)
              </div>

              <button onClick={onOpenDemoModal} className="btn-crimson" style={{ padding: '0.85rem 1.5rem', width: '100%', borderRadius: '12px', fontSize: '0.9rem' }}>
                Discuss If This Is Worth Automating <ArrowRight size={16} />
              </button>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
