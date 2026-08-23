import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustSocialProof from './components/TrustSocialProof';
import ProblemSection from './components/ProblemSection';
import Services from './components/Services';
import WorkflowShowcase from './components/WorkflowShowcase';
import ResultsSection from './components/ResultsSection';
import Process from './components/Process';
import CaseStudies from './components/CaseStudies';
import ToolShowcase from './components/ToolShowcase';
import WhyUsSection from './components/WhyUsSection';
import AboutSection from './components/AboutSection';
import AuditCtaSection from './components/AuditCtaSection';
import FaqSection from './components/FaqSection';
import Footer from './components/Footer';
import LeadCaptureModal from './components/LeadCaptureModal';

export default function App() {
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);

  const openDemoModal = () => setIsDemoModalOpen(true);
  const closeDemoModal = () => setIsDemoModalOpen(false);

  return (
    <div className="thrine-media-app" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', position: 'relative', backgroundColor: '#09090B', overflowX: 'hidden' }}>
      
      {/* JSON-LD Structured Data Schema for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: 'Thrine Media',
            url: 'https://thrine-media.vercel.app/',
            logo: 'https://thrine-media.vercel.app/logo.png',
            description: 'Custom AI and n8n automation systems that eliminate repetitive work, connect your tools, and help your team focus on growth.',
            sameAs: []
          })
        }}
      />

      {/* Header & Navigation */}
      <Navbar onOpenDemoModal={openDemoModal} />

      {/* Main Content Sections (15 Master Prompt Sections) */}
      <main style={{ flex: 1 }}>
        {/* 1. Hero Section */}
        <Hero onOpenDemoModal={openDemoModal} />

        {/* 2. Trust / Credibility Bar */}
        <TrustSocialProof />

        {/* 3. Problem Section */}
        <ProblemSection />

        {/* 4. What We Automate (8 Service Cards) */}
        <Services onOpenDemoModal={openDemoModal} />

        {/* 5. Visual Workflow Examples (3 Interactive Pipelines) */}
        <WorkflowShowcase onOpenDemoModal={openDemoModal} />

        {/* 6. Results Section (Measurable Business Value) */}
        <ResultsSection onOpenDemoModal={openDemoModal} />

        {/* 7. How It Works (5-Step Engineering Methodology) */}
        <Process />

        {/* 8. Real Problems. Automated Solutions. (Case Studies) */}
        <CaseStudies onOpenDemoModal={openDemoModal} />

        {/* 9. Technology Stack (Integrations) */}
        <ToolShowcase />

        {/* 10. Why Thrine Media (Differentiation) */}
        <WhyUsSection onOpenDemoModal={openDemoModal} />

        {/* 11. About Section */}
        <AboutSection onOpenDemoModal={openDemoModal} />

        {/* 12. Free Automation Audit CTA Banner */}
        <AuditCtaSection onOpenDemoModal={openDemoModal} />

        {/* 14. FAQ Section (9 Accordion Questions) */}
        <FaqSection onOpenDemoModal={openDemoModal} />
      </main>

      {/* 15. Professional Footer */}
      <Footer onOpenDemoModal={openDemoModal} />

      {/* 13. Contact & Booking Modal Drawer */}
      <LeadCaptureModal isOpen={isDemoModalOpen} onClose={closeDemoModal} />

    </div>
  );
}