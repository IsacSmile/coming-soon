import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WorkflowShowcase from './components/WorkflowShowcase';
import AutomationEcosystem from './components/AutomationEcosystem';
import CodeInspector from './components/CodeInspector';
import AuditWidget from './components/AuditWidget';
import ToolShowcase from './components/ToolShowcase';
import VideoTestimonials from './components/VideoTestimonials';
import CaseStudies from './components/CaseStudies';
import Pricing from './components/Pricing';
import FaqSection from './components/FaqSection';
import FinalCta from './components/FinalCta';
import Footer from './components/Footer';
import LeadCaptureModal from './components/LeadCaptureModal';

export default function App() {
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);

  const openDemoModal = () => setIsDemoModalOpen(true);
  const closeDemoModal = () => setIsDemoModalOpen(false);

  return (
    <div className="flowpilot-app" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', position: 'relative', backgroundColor: '#09090B', overflowX: 'hidden' }}>
      
      {/* Header & Navigation */}
      <Navbar onOpenDemoModal={openDemoModal} />

      {/* Main Content Sections */}
      <main style={{ flex: 1 }}>
        <Hero onOpenDemoModal={openDemoModal} />
        <WorkflowShowcase onOpenDemoModal={openDemoModal} />
        <AutomationEcosystem onOpenDemoModal={openDemoModal} />
        <CodeInspector />
        <AuditWidget onOpenDemoModal={openDemoModal} />
        <ToolShowcase />
        <VideoTestimonials onOpenDemoModal={openDemoModal} />
        <CaseStudies onOpenDemoModal={openDemoModal} />
        <Pricing onOpenDemoModal={openDemoModal} />
        <FaqSection onOpenDemoModal={openDemoModal} />
        <FinalCta onOpenDemoModal={openDemoModal} />
      </main>

      {/* Footer */}
      <Footer onOpenDemoModal={openDemoModal} />

      {/* Lead Capture & Calendly Booking Modal Drawer */}
      <LeadCaptureModal isOpen={isDemoModalOpen} onClose={closeDemoModal} />

    </div>
  );
}