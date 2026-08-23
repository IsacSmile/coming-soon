import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProblemSection from './components/ProblemSection';
import Services from './components/Services';
import WorkflowShowcase from './components/WorkflowShowcase';
import BeforeAfterSection from './components/BeforeAfterSection';
import AutomationLab from './components/AutomationLab';
import Process from './components/Process';
import WhyUsSection from './components/WhyUsSection';
import ToolShowcase from './components/ToolShowcase';
import FaqSection from './components/FaqSection';
import AuditCtaSection from './components/AuditCtaSection';
import Footer from './components/Footer';
import LeadCaptureModal from './components/LeadCaptureModal';

export default function App() {
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);

  const openDemoModal = () => setIsDemoModalOpen(true);
  const closeDemoModal = () => setIsDemoModalOpen(false);

  return (
    <div className="thrine-media-app" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', position: 'relative', backgroundColor: '#09090B', overflowX: 'hidden' }}>
      
      {/* Structured Data Schema for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: 'Thrine Media',
            url: 'https://thrine-media.vercel.app/',
            logo: 'https://thrine-media.vercel.app/logo.png',
            description: 'We build custom AI + n8n automation systems that eliminate repetitive work, connect your existing tools, and help your team operate faster.',
            sameAs: []
          })
        }}
      />

      {/* Header Navigation */}
      <Navbar onOpenDemoModal={openDemoModal} />

      {/* Main Homepage Sections (In Exact Prompt Order) */}
      <main style={{ flex: 1 }}>
        {/* 1. Hero */}
        <Hero onOpenDemoModal={openDemoModal} />

        {/* 2. Business problems */}
        <ProblemSection />

        {/* 3. What we automate */}
        <Services onOpenDemoModal={openDemoModal} />

        {/* 4. Automation in action */}
        <WorkflowShowcase onOpenDemoModal={openDemoModal} />

        {/* 5. Before vs After */}
        <BeforeAfterSection onOpenDemoModal={openDemoModal} />

        {/* 6. Automation Lab */}
        <AutomationLab onOpenDemoModal={openDemoModal} />

        {/* 7. How it works */}
        <Process />

        {/* 8. Why Thrine Media */}
        <WhyUsSection onOpenDemoModal={openDemoModal} />

        {/* 9. Technology */}
        <ToolShowcase />

        {/* 10. FAQ */}
        <FaqSection onOpenDemoModal={openDemoModal} />

        {/* 11. Final CTA */}
        <AuditCtaSection onOpenDemoModal={openDemoModal} />
      </main>

      {/* 12. Footer */}
      <Footer onOpenDemoModal={openDemoModal} />

      {/* Booking Modal */}
      <LeadCaptureModal isOpen={isDemoModalOpen} onClose={closeDemoModal} />

    </div>
  );
}