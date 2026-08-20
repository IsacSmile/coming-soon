import React from 'react';
import { 
  Clock, TrendingUp, DollarSign, Database, UserX, Headphones, 
  CheckCircle2, AlertCircle, ArrowRight, Zap 
} from 'lucide-react';

export default function ProblemSolution({ onOpenDemoModal }) {
  const painPoints = [
    {
      title: 'Manual Repetitive Tasks',
      problem: 'Employees spend 15+ hours weekly copying data between spreadsheets and systems manually.',
      solution: 'Autonomous AI workflows run 24/7 background syncing without human error.',
      icon: Clock,
      stat: '70% Hours Saved'
    },
    {
      title: 'Slow Operational Speed',
      problem: 'Internal processes drag across days due to handoffs and delayed email approvals.',
      solution: 'Instant AI routing and trigger-based notifications resolve actions in seconds.',
      icon: TrendingUp,
      stat: '10x Faster Speed'
    },
    {
      title: 'Rising Labor Costs',
      problem: 'Scaling revenue usually requires hiring expensive headcount for routine admin work.',
      solution: 'Scale output exponentially while maintaining lean operational overhead.',
      icon: DollarSign,
      stat: '50% Cost Drop'
    },
    {
      title: 'Data Scattered Across Tools',
      problem: 'CRM, support, accounting, and marketing operate in isolated data silos.',
      solution: 'Unified AI integration hub connecting legacy software and APIs seamlessly.',
      icon: Database,
      stat: '100% Data Sync'
    },
    {
      title: 'Lost Sales Leads',
      problem: 'Inbound leads cold down before sales reps follow up hours or days later.',
      solution: 'AI Agents qualify and book meetings within 60 seconds of form submission.',
      icon: UserX,
      stat: '+35% Lead Conv.'
    },
    {
      title: 'Support Bottlenecks',
      problem: 'Customer support teams are overwhelmed by routine tier-1 inquiries and tickets.',
      solution: 'Trained AI Support Agents resolve 80% of routine questions instantly.',
      icon: Headphones,
      stat: '80% Instant Res.'
    }
  ];

  return (
    <section style={{ padding: '6rem 0', backgroundColor: '#FFFFFF' }}>
      <div className="container">
        
        {/* Section Header */}
        <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 4rem auto' }}>
          <span className="badge-pill" style={{ marginBottom: '1rem' }}>
            <AlertCircle size={15} /> The Automation Gap
          </span>
          <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.75rem)', fontWeight: 800, marginBottom: '1.25rem' }}>
            Is Manual Work Holding Your Business Back?
          </h2>
          <p style={{ fontSize: '1.1rem', color: '#64748B', lineHeight: 1.6 }}>
            Modern growth requires modern speed. Thrine Media eliminates operational friction 
            so your key talent focuses on high-value revenue drivers.
          </p>
        </div>

        {/* 6 Grid Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
          gap: '1.75rem'
        }}>
          {painPoints.map((item, idx) => (
            <div 
              key={idx}
              className="card-hover"
              style={{
                backgroundColor: '#F8FAFC',
                borderRadius: '18px',
                padding: '2rem',
                border: '1px solid #E2E8F0',
                display: 'flex',
                flexDirection: 'column',
                justify: 'space-between'
              }}
            >
              <div>
                {/* Header Icon + Title */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.875rem', marginBottom: '1.25rem' }}>
                  <div style={{
                    padding: '0.75rem',
                    borderRadius: '12px',
                    backgroundColor: '#EEF2FF',
                    color: '#4F46E5',
                    display: 'flex'
                  }}>
                    <item.icon size={22} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#0F172A' }}>{item.title}</h3>
                    <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#10B981', textTransform: 'uppercase' }}>
                      {item.stat}
                    </span>
                  </div>
                </div>

                {/* Problem Box */}
                <div style={{
                  backgroundColor: '#FEF2F2',
                  borderLeft: '3px solid #EF4444',
                  borderRadius: '0 8px 8px 0',
                  padding: '0.75rem 1rem',
                  marginBottom: '1rem',
                  fontSize: '0.88rem',
                  color: '#991B1B'
                }}>
                  <strong style={{ display: 'block', marginBottom: '0.2rem', fontSize: '0.75rem', textTransform: 'uppercase', color: '#DC2626' }}>Problem</strong>
                  {item.problem}
                </div>

                {/* Solution Box */}
                <div style={{
                  backgroundColor: '#ECFDF5',
                  borderLeft: '3px solid #10B981',
                  borderRadius: '0 8px 8px 0',
                  padding: '0.75rem 1rem',
                  fontSize: '0.88rem',
                  color: '#065F46'
                }}>
                  <strong style={{ display: 'block', marginBottom: '0.2rem', fontSize: '0.75rem', textTransform: 'uppercase', color: '#059669' }}>Thrine Media Fix</strong>
                  {item.solution}
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Bottom Callout */}
        <div style={{
          marginTop: '3.5rem',
          textAlign: 'center',
          backgroundColor: '#EEF2FF',
          borderRadius: '16px',
          padding: '2rem',
          border: '1px solid #C7D2FE',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1.5rem'
        }}>
          <div style={{ textAlign: 'left' }}>
            <h4 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#1E1B4B' }}>
              Ready to replace manual tasks with intelligent AI systems?
            </h4>
            <p style={{ fontSize: '0.95rem', color: '#3730A3' }}>
              Our automation architects audit your current workflows for free on your discovery call.
            </p>
          </div>

          <button 
            onClick={onOpenDemoModal}
            className="btn-primary" 
            style={{ padding: '0.75rem 1.75rem' }}
          >
            <Zap size={16} /> Schedule Workflow Audit
          </button>
        </div>

      </div>
    </section>
  );
}
