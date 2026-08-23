import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import QualificationSection from './components/QualificationSection';
import WorkflowShowcase from './components/WorkflowShowcase';
import BeforeAfterSection from './components/BeforeAfterSection';
import AutomationLab from './components/AutomationLab';
import WhyUsSection from './components/WhyUsSection';
import MeetTeamSection from './components/MeetTeamSection';
import SecurityDataSection from './components/SecurityDataSection';
import ToolShowcase from './components/ToolShowcase';
import Process from './components/Process';
import AuditOfferSection from './components/AuditOfferSection';
import RoiCalculatorSection from './components/RoiCalculatorSection';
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
      
      {/* Structured Data Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: 'Thrine Media',
            url: 'https://thrine-media.vercel.app/',
            logo: 'https://thrine-media.vercel.app/logo.png',
            description: 'Thrine Media builds custom AI + n8n automation systems that eliminate repetitive business work, connect existing tools, and improve operational workflows.',
            sameAs: []
          })
        }}
      />

      {/* Header Navigation */}
      <Navbar onOpenDemoModal={openDemoModal} />

      {/* Main Experience Flow */}
      <main style={{ flex: 1 }}>
        {/* 1. Hero */}
        <Hero onOpenDemoModal={openDemoModal} />

        {/* 2. What We Automate */}
        <Services onOpenDemoModal={openDemoModal} />

        {/* 3. Who Is This For? */}
        <QualificationSection onOpenDemoModal={openDemoModal} />

        {/* 4. Automation in Action */}
        <WorkflowShowcase onOpenDemoModal={openDemoModal} />

        {/* 5. Before vs After */}
        <BeforeAfterSection onOpenDemoModal={openDemoModal} />

        {/* 6. Automation Lab */}
        <AutomationLab onOpenDemoModal={openDemoModal} />

        {/* 7. Why Work With Us */}
        <WhyUsSection onOpenDemoModal={openDemoModal} />

        {/* 8. Meet Thrine Media */}
        <MeetTeamSection onOpenDemoModal={openDemoModal} />

        {/* 9. Data & Security */}
        <SecurityDataSection />

        {/* 10. Technology */}
        <ToolShowcase />

        {/* 11. Project Process (DISCOVER ➔ DESIGN ➔ BUILD ➔ DEPLOY ➔ OPTIMIZE) */}
        <Process />

        {/* 12. Not Sure What to Automate? (Audit Offer) */}
        <AuditOfferSection onOpenDemoModal={openDemoModal} />

        {/* 13. Is Automation Worth It? (ROI Calculator) */}
        <RoiCalculatorSection onOpenDemoModal={openDemoModal} />

        {/* 14. FAQ */}
        <FaqSection onOpenDemoModal={openDemoModal} />

        {/* 15. Final CTA */}
        <AuditCtaSection onOpenDemoModal={openDemoModal} />
      </main>

      {/* 16. Footer */}
      <Footer onOpenDemoModal={openDemoModal} />

      {/* Audit Booking Modal */}
      <LeadCaptureModal isOpen={isDemoModalOpen} onClose={closeDemoModal} />

    </div>
  );
}