import React from 'react';
import { AlertCircle, FileSpreadsheet, Clock, ArrowRightLeft, Mail, FileText, MessageSquare, Users } from 'lucide-react';

export default function ProblemSection() {
  const painPoints = [
    {
      title: 'Manual Data Entry',
      icon: FileSpreadsheet,
      desc: 'Hours spent typing customer details, quotes, and order specs from forms into spreadsheets or CRMs.'
    },
    {
      title: 'Repetitive Lead Qualification',
      icon: Users,
      desc: 'Sales reps spending time manually researching company backgrounds instead of calling high-intent leads.'
    },
    {
      title: 'Copy-Pasting Between Platforms',
      icon: ArrowRightLeft,
      desc: 'Siloed data locked in separate software applications requiring manual copying and updating.'
    },
    {
      title: 'Manual Support & FAQs',
      icon: MessageSquare,
      desc: 'Support teams repeatedly answering the exact same routine questions instead of resolving complex cases.'
    },
    {
      title: 'Repetitive Reporting',
      icon: FileText,
      desc: 'Spending hours every week pulling numbers across platforms into weekly executive reports.'
    },
    {
      title: 'Delayed Follow-up Emails',
      icon: Mail,
      desc: 'Hot inbound leads waiting hours or days for initial responses because team members are overwhelmed.'
    },
    {
      title: 'Spreadsheet Maintenance',
      icon: Clock,
      desc: 'Fragile Google Sheets and Excel files prone to human error, broken formulas, and missing entries.'
    },
    {
      title: 'Disconnected Software Tools',
      icon: AlertCircle,
      desc: 'Paying for enterprise tools that do not talk to each other, creating bottlenecks across departments.'
    }
  ];

  return (
    <section 
      id="problem" 
      style={{
        padding: '5.5rem 0',
        backgroundColor: '#09090B',
        borderBottom: '1px solid rgba(255, 255, 255, 0.08)'
      }}
    >
      <div className="container">
        
        {/* Section Header */}
        <div style={{ textAlign: 'center', maxWidth: '820px', margin: '0 auto 3.5rem auto' }}>
          <span className="badge-pill" style={{ marginBottom: '0.85rem' }}>
            THE OPERATIONAL BOTTLENECK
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
            Your Team Shouldn't Be Doing Work <br />
            <span className="gradient-text-crimson">a Workflow Can Do.</span>
          </h2>

          <p style={{ fontSize: '1.05rem', color: '#94A3B8', lineHeight: 1.6, maxWidth: '720px', margin: '0 auto' }}>
            When skilled team members spend half their day manually moving data between systems, growth stalls. 
            Here are the most common time-drains we automate.
          </p>
        </div>

        {/* 8 Pain Point Cards Grid */}
        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '1.25rem',
            maxWidth: '1180px',
            margin: '0 auto'
          }}
        >
          {painPoints.map((item, idx) => {
            const IconComp = item.icon;
            return (
              <div 
                key={idx}
                className="glass-card"
                style={{
                  padding: '1.5rem',
                  borderRadius: '16px',
                  backgroundColor: 'rgba(18, 18, 22, 0.8)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.85rem'
                }}
              >
                <div 
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '10px',
                    backgroundColor: 'rgba(141, 7, 7, 0.15)',
                    color: '#F87171',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  <IconComp size={20} />
                </div>

                <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#FFFFFF', margin: 0 }}>
                  {item.title}
                </h3>

                <p style={{ fontSize: '0.88rem', color: '#94A3B8', lineHeight: 1.55, margin: 0 }}>
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
