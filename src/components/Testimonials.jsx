import React, { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote, Building2, ShieldCheck } from 'lucide-react';

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      name: 'Marcus Vance',
      role: 'VP of Operations',
      company: 'LogiGlobal Logistics',
      initials: 'MV',
      color: '#4F46E5',
      results: 'Automated 1,400 monthly freight dispatch entries and saved 50+ hours per dispatcher.',
      quote: 'FlowPilot transformed our operational throughput. What used to take a team of 8 dispatchers all morning is now processed automatically before 8:00 AM without a single data error.'
    },
    {
      name: 'Elena Rostova',
      role: 'Chief Revenue Officer',
      company: 'CloudScale SaaS',
      initials: 'ER',
      color: '#10B981',
      results: 'Increased inbound lead meeting booking rate by 38% within 30 days.',
      quote: 'The AI sales qualification agent FlowPilot built for us responds to inbound web leads within 20 seconds. Our meeting rate skyrocketed because prospects never wait around for a rep to check email.'
    },
    {
      name: 'David Sterling',
      role: 'Head of Customer Success',
      company: 'FintechDirect',
      initials: 'DS',
      color: '#8B5CF6',
      results: 'Reduced customer support ticket response time from 4 hours to sub-30 seconds.',
      quote: 'Our enterprise clients demand rapid answers. FlowPilot custom support AI handles 82% of routine inquiries instantly with zero hallucination. Our CSAT score jumped from 4.1 to 4.9.'
    },
    {
      name: 'Sarah Chen',
      role: 'Founder & CEO',
      company: 'Nexus Marketing Agency',
      initials: 'SC',
      color: '#F59E0B',
      results: 'Scaled agency client roster from 15 to 45 without hiring additional account managers.',
      quote: 'FlowPilot AI workflow automation allowed us to white-label client reporting and campaign monitoring. We tripled our revenue while keeping our core team completely lean.'
    },
    {
      name: 'Robert Thorne',
      role: 'Director of IT Systems',
      company: 'Apex Healthcare Tech',
      initials: 'RT',
      color: '#0984E3',
      results: 'Achieved 100% HIPAA-compliant AI integration across legacy hospital EMR databases.',
      quote: 'FlowPilot understood our strict enterprise compliance constraints. They deployed secure, local AI models that sync patient records effortlessly while keeping data 100% encrypted.'
    }
  ];

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const timer = setInterval(handleNext, 6000);
    return () => clearInterval(timer);
  }, []);

  const current = testimonials[currentIndex];

  return (
    <section style={{ padding: '6rem 0', backgroundColor: '#F8FAFC' }}>
      <div className="container">
        
        {/* Header */}
        <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 3.5rem auto' }}>
          <span className="badge-pill" style={{ marginBottom: '1rem' }}>
            <Star size={15} fill="#4F46E5" style={{ color: '#4F46E5' }} /> Verified Client Feedback
          </span>
          <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.75rem)', fontWeight: 800, marginBottom: '1.25rem' }}>
            Loved By Forward-Thinking B2B Leaders
          </h2>
          <p style={{ fontSize: '1.1rem', color: '#64748B', lineHeight: 1.6 }}>
            Here is what executives and operations leaders say about working with FlowPilot AI.
          </p>
        </div>

        {/* Slider Box */}
        <div style={{
          maxWidth: '900px',
          margin: '0 auto',
          backgroundColor: '#FFFFFF',
          borderRadius: '24px',
          padding: '3rem 2.5rem',
          border: '1px solid #E2E8F0',
          boxShadow: '0 20px 40px -10px rgba(15, 23, 42, 0.08)',
          position: 'relative'
        }}>
          
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: '#F59E0B' }}>
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={18} fill="#F59E0B" />
              ))}
            </div>
            
            <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#10B981', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
              <ShieldCheck size={16} /> Verified Deployment Result
            </span>
          </div>

          {/* Quote */}
          <blockquote style={{
            fontSize: 'clamp(1.15rem, 2.2vw, 1.4rem)',
            fontWeight: 600,
            color: '#0F172A',
            lineHeight: 1.5,
            marginBottom: '2rem',
            fontStyle: 'italic'
          }}>
            "{current.quote}"
          </blockquote>

          {/* Results Badge Callout */}
          <div style={{
            backgroundColor: '#EEF2FF',
            borderRadius: '12px',
            padding: '0.875rem 1.25rem',
            border: '1px solid #C7D2FE',
            marginBottom: '2rem',
            fontSize: '0.92rem',
            fontWeight: 700,
            color: '#3730A3',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}>
            <span>⚡ Outcome:</span> {current.results}
          </div>

          {/* User Info & Controls */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1.5rem'
          }}>
            
            {/* User Profile */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{
                width: '48px',
                height: '48px',
                borderRadius: '50%',
                backgroundColor: current.color,
                color: '#FFFFFF',
                fontWeight: 800,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.1rem'
              }}>
                {current.initials}
              </div>
              <div>
                <div style={{ fontSize: '1.05rem', fontWeight: 800, color: '#0F172A' }}>{current.name}</div>
                <div style={{ fontSize: '0.85rem', color: '#64748B' }}>
                  {current.role} • <strong style={{ color: '#475569' }}>{current.company}</strong>
                </div>
              </div>
            </div>

            {/* Slider Navigation Buttons */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <button 
                onClick={handlePrev}
                style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '50%',
                  backgroundColor: '#F1F5F9',
                  border: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  transition: 'background 0.2s'
                }}
                aria-label="Previous testimonial"
              >
                <ChevronLeft size={20} style={{ color: '#0F172A' }} />
              </button>

              <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#64748B' }}>
                {currentIndex + 1} / {testimonials.length}
              </span>

              <button 
                onClick={handleNext}
                style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '50%',
                  backgroundColor: '#EEF2FF',
                  border: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  transition: 'background 0.2s'
                }}
                aria-label="Next testimonial"
              >
                <ChevronRight size={20} style={{ color: '#4F46E5' }} />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
