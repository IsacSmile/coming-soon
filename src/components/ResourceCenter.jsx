import React, { useState } from 'react';
import { BookOpen, FileText, Download, ArrowUpRight, Search, Clock, Tag } from 'lucide-react';

export default function ResourceCenter() {
  const [activeTab, setActiveTab] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const resources = [
    {
      title: 'The 2026 Executive Guide to B2B AI Agent Architecture',
      category: 'AI Automation Guides',
      type: 'Guide',
      readTime: '8 min read',
      date: 'Aug 14, 2026',
      desc: 'How technical leaders evaluate, build, and deploy zero-hallucination AI agents that integrate safely with legacy databases.',
      link: '#',
      popular: true
    },
    {
      title: 'How Apex Capital Reduced Loan Processing Workload by 70%',
      category: 'Case Studies',
      type: 'Case Study',
      readTime: '6 min read',
      date: 'Aug 02, 2026',
      desc: 'Deep-dive into the custom Claude 3.5 Sonnet document parsing pipeline that handles 1,000+ daily loan applications.',
      link: '#'
    },
    {
      title: 'State of Operational AI & Workflow Automation Report',
      category: 'Industry Reports',
      type: 'Report',
      readTime: '12 min read',
      date: 'Jul 28, 2026',
      desc: 'Comprehensive benchmarks from 250+ B2B companies showing average ROI, adoption velocity, and top tools.',
      link: '#'
    },
    {
      title: 'Free ROI & Hours Saved Calculator Spreadsheet (Excel/Notion)',
      category: 'Free Resources',
      type: 'Template',
      readTime: 'Instant Download',
      date: 'Jul 15, 2026',
      desc: 'Plug-and-play financial modeling template to estimate your internal manual labor costs and automation ROI.',
      link: '#',
      isDownload: true
    },
    {
      title: 'Building a 24/7 AI Sales Qualification Agent in HubSpot',
      category: 'Blog',
      type: 'Article',
      readTime: '5 min read',
      date: 'Jul 04, 2026',
      desc: 'Step-by-step blueprint for automating lead qualification, enrichment, and meeting booking within 60 seconds.',
      link: '#'
    },
    {
      title: 'Enterprise AI Security & SOC2 Compliance Checklist',
      category: 'AI Automation Guides',
      type: 'Checklist',
      readTime: '7 min read',
      date: 'Jun 22, 2026',
      desc: 'Essential security protocols, data masking techniques, and vendor vetting standards for corporate AI adoption.',
      link: '#'
    }
  ];

  const categories = ['All', 'Blog', 'AI Automation Guides', 'Case Studies', 'Industry Reports', 'Free Resources'];

  const filteredResources = resources.filter(res => {
    const matchesCategory = activeTab === 'All' || res.category === activeTab;
    const matchesSearch = res.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          res.desc.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="resources" style={{ padding: '6rem 0', backgroundColor: '#FFFFFF' }}>
      <div className="container">
        
        {/* Header */}
        <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 3.5rem auto' }}>
          <span className="badge-pill" style={{ marginBottom: '1rem' }}>
            <BookOpen size={15} /> Resource Hub
          </span>
          <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.75rem)', fontWeight: 800, marginBottom: '1.25rem' }}>
            B2B AI Automation Insights & Guides
          </h2>
          <p style={{ fontSize: '1.1rem', color: '#64748B', lineHeight: 1.6 }}>
            Explore our latest research, technical frameworks, industry benchmarks, and free automation templates.
          </p>
        </div>

        {/* Filter & Search Bar */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1rem',
          marginBottom: '3rem'
        }}>
          {/* Category Tabs */}
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                style={{
                  padding: '0.5rem 1rem',
                  borderRadius: '999px',
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  border: activeTab === cat ? '1px solid #4F46E5' : '1px solid #E2E8F0',
                  backgroundColor: activeTab === cat ? '#EEF2FF' : '#FFFFFF',
                  color: activeTab === cat ? '#4F46E5' : '#64748B',
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div style={{ position: 'relative', width: '100%', maxWidth: '300px' }}>
            <Search size={16} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#94A3B8' }} />
            <input 
              type="text"
              placeholder="Search guides & reports..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                padding: '0.55rem 1rem 0.55rem 2.5rem',
                borderRadius: '999px',
                border: '1px solid #CBD5E1',
                fontSize: '0.88rem',
                outline: 'none'
              }}
            />
          </div>
        </div>

        {/* Resource Cards Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
          gap: '2rem'
        }}>
          {filteredResources.map((res, idx) => (
            <div 
              key={idx}
              className="card-hover"
              style={{
                backgroundColor: '#F8FAFC',
                borderRadius: '20px',
                padding: '2rem',
                border: '1px solid #E2E8F0',
                display: 'flex',
                flexDirection: 'column',
                justify: 'space-between'
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                  <span style={{
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    padding: '0.25rem 0.65rem',
                    borderRadius: '6px',
                    backgroundColor: '#EEF2FF',
                    color: '#4F46E5'
                  }}>
                    {res.type}
                  </span>

                  <span style={{ fontSize: '0.8rem', color: '#64748B', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                    <Clock size={13} /> {res.readTime}
                  </span>
                </div>

                <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#0F172A', lineHeight: 1.4, marginBottom: '0.75rem' }}>
                  {res.title}
                </h3>

                <p style={{ fontSize: '0.9rem', color: '#64748B', lineHeight: 1.5, marginBottom: '1.5rem' }}>
                  {res.desc}
                </p>
              </div>

              <div style={{
                paddingTop: '1rem',
                borderTop: '1px solid #E2E8F0',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
              }}>
                <span style={{ fontSize: '0.8rem', color: '#94A3B8' }}>{res.date}</span>

                <a 
                  href={res.link} 
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.3rem',
                    fontSize: '0.88rem',
                    fontWeight: 700,
                    color: '#4F46E5',
                    textDecoration: 'none'
                  }}
                >
                  {res.isDownload ? <><Download size={15} /> Download Template</> : <><FileText size={15} /> Read Guide <ArrowUpRight size={14} /></>}
                </a>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
