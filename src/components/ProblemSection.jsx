import React from 'react';
import { Search, FileSpreadsheet, ArrowRightLeft, MessageSquare, FileText, Mail, Clock, AlertCircle } from 'lucide-react';

export default function ProblemSection() {
  const painPoints = [
    {
      title: 'Manual Data Entry',
      icon: FileSpreadsheet,
      desc: 'Employees typing customer details, quotes, and order specs from forms into spreadsheets or CRMs manually.'
    },
    {
      title: 'Manual Lead Research',
      icon: Search,
      desc: 'Your team spends valuable time researching companies and deciding which leads are worth pursuing.'
    },
    {
      title: 'Repetitive Lead Qualification',
      icon: AlertCircle,
      desc: 'Sales reps reviewing every single inbound submission instead of focusing on high-intent buyers.'
    },
    {
      title: 'Copying Information Between Platforms',
      icon: ArrowRightLeft,
      desc: 'Data trapped in disconnected software systems requiring manual copying and updating across tools.'
    },
    {
      title: 'Customer Support Tasks',
      icon: MessageSquare,
      desc: 'Support agents repeatedly answering routine setup questions instead of resolving complex cases.'
    },
    {
      title: 'Manual Reporting',
      icon: FileText,
      desc: 'Spending hours every week pulling metrics across platforms into manual executive reports.'
    },
    {
      title: 'Delayed Follow-up Emails',
      icon: Mail,
      desc: 'Prospects waiting hours or days for responses because team members are buried in admin tasks.'
    },
    {
      title: 'Spreadsheet Maintenance',
      icon: Clock,
      desc: 'Fragile Google Sheets and Excel workbooks prone to broken formulas, missing entries, and human error.'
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
        
        <div style={{ textAlign: 'center', maxWidth: '820px', margin: '0 auto 3.5rem auto' }}>
          <span className="badge-pill" style={{ marginBottom: '0.85rem' }}>
            OPERATIONAL BOTTLENECKS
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
            When skilled employees spend hours manually moving data between systems, growth stalls. 
            Here are the most common repetitive tasks we automate.
          </p>
        </div>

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
