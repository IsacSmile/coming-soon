import React, { useState } from 'react';
import { Bot, Send, ArrowRight, ShieldCheck, Mail, Phone, MapPin, Globe, Share2 } from 'lucide-react';
import GlitchText from './GlitchText';

export default function Footer({ onOpenDemoModal }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  // JSON-LD SEO Schema for Enterprise B2B AI Agency
  const schemaMarkup = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "name": "Thrine Media",
    "url": "https://thrinemedia.com",
    "logo": "https://flowpilot.ai/logo.png",
    "description": "High-converting B2B AI Automation Agency building custom AI agents, workflow systems, internal business tools, and enterprise AI consulting.",
    "priceRange": "$$$",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "San Francisco",
      "addressRegion": "CA",
      "postalCode": "94105",
      "addressCountry": "US"
    },
    "sameAs": [
      "https://twitter.com/flowpilotai",
      "https://linkedin.com/company/flowpilotai",
      "https://github.com/flowpilotai"
    ],
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "B2B AI Automation Services",
      "itemListElement": [
        { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Custom AI Agents" } },
        { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Workflow Automation" } },
        { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "CRM & Sales Automation" } },
        { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Customer Support Automation" } },
        { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Internal Business Tools" } },
        { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "AI Consulting & Strategy" } }
      ]
    }
  };

  return (
    <footer style={{ backgroundColor: '#09090B', color: '#94A3B8', paddingTop: '5rem', paddingBottom: '2.5rem', borderTop: '1px solid #1E293B' }}>
      
      {/* Inject SEO Schema Markup */}
      <script 
        type="application/ld+json" 
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaMarkup) }} 
      />

      <div className="container">
        
        {/* Top Section: Newsletter + Brand summary */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '3rem',
          paddingBottom: '4rem',
          borderBottom: '1px solid #1E293B',
          alignItems: 'center'
        }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1rem' }}>
              <GlitchText text="THRINE MEDIA" />
            </div>

            <p style={{ fontSize: '0.95rem', color: '#94A3B8', lineHeight: 1.6, maxWidth: '420px' }}>
              Engineering custom AI agents, workflow automations, and operational systems 
              that allow B2B businesses to scale revenue faster without adding headcount.
            </p>
          </div>

          {/* Newsletter Box */}
          <div style={{
            backgroundColor: '#1E293B',
            borderRadius: '18px',
            padding: '1.75rem',
            border: '1px solid #334155'
          }}>
            <h4 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#FFFFFF', marginBottom: '0.4rem' }}>
              Subscribe to The Automation Pilot Newsletter
            </h4>
            <p style={{ fontSize: '0.85rem', color: '#94A3B8', marginBottom: '1rem' }}>
              Get weekly AI workflow blueprints, ROI breakdown breakdowns, and LLM updates.
            </p>

            {subscribed ? (
              <div style={{ fontSize: '0.9rem', color: '#10B981', fontWeight: 700 }}>
                ✓ Thank you for subscribing! Check your inbox for your first blueprint.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} style={{ display: 'flex', gap: '0.5rem' }}>
                <input 
                  type="email" 
                  required
                  placeholder="Enter work email..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={{
                    flex: 1,
                    padding: '0.6rem 1rem',
                    borderRadius: '10px',
                    border: '1px solid #475569',
                    backgroundColor: '#0F172A',
                    color: '#FFFFFF',
                    fontSize: '0.9rem',
                    outline: 'none'
                  }}
                />
                <button type="submit" className="btn-primary" style={{ padding: '0.6rem 1.25rem', fontSize: '0.88rem' }}>
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Multi-Column Links */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
          gap: '2.5rem',
          padding: '4rem 0',
          borderBottom: '1px solid #1E293B'
        }}>
          
          {/* Column 1: Product */}
          <div>
            <h5 style={{ fontSize: '0.9rem', fontWeight: 700, color: '#FFFFFF', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1.25rem' }}>
              Product
            </h5>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.9rem' }}>
              <li><a href="#services" style={{ color: '#94A3B8', textDecoration: 'none' }}>AI Agents</a></li>
              <li><a href="#services" style={{ color: '#94A3B8', textDecoration: 'none' }}>Workflow Automation</a></li>
              <li><a href="#integrations" style={{ color: '#94A3B8', textDecoration: 'none' }}>Custom Integrations</a></li>
              <li><a href="#services" style={{ color: '#94A3B8', textDecoration: 'none' }}>Internal Business Tools</a></li>
              <li><a href="#services" style={{ color: '#94A3B8', textDecoration: 'none' }}>AI Consulting</a></li>
            </ul>
          </div>

          {/* Column 2: Solutions */}
          <div>
            <h5 style={{ fontSize: '0.9rem', fontWeight: 700, color: '#FFFFFF', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1.25rem' }}>
              Solutions
            </h5>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.9rem' }}>
              <li><a href="#services" style={{ color: '#94A3B8', textDecoration: 'none' }}>Sales Teams</a></li>
              <li><a href="#services" style={{ color: '#94A3B8', textDecoration: 'none' }}>Marketing Teams</a></li>
              <li><a href="#services" style={{ color: '#94A3B8', textDecoration: 'none' }}>Customer Support</a></li>
              <li><a href="#services" style={{ color: '#94A3B8', textDecoration: 'none' }}>Operations</a></li>
              <li><a href="#services" style={{ color: '#94A3B8', textDecoration: 'none' }}>Agencies</a></li>
            </ul>
          </div>

          {/* Column 3: Resources */}
          <div>
            <h5 style={{ fontSize: '0.9rem', fontWeight: 700, color: '#FFFFFF', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1.25rem' }}>
              Resources
            </h5>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.9rem' }}>
              <li><a href="#resources" style={{ color: '#94A3B8', textDecoration: 'none' }}>Blog</a></li>
              <li><a href="#case-studies" style={{ color: '#94A3B8', textDecoration: 'none' }}>Case Studies</a></li>
              <li><a href="#resources" style={{ color: '#94A3B8', textDecoration: 'none' }}>AI Automation Guides</a></li>
              <li><a href="#resources" style={{ color: '#94A3B8', textDecoration: 'none' }}>Industry Reports</a></li>
              <li><a href="#resources" style={{ color: '#94A3B8', textDecoration: 'none' }}>Free ROI Templates</a></li>
            </ul>
          </div>

          {/* Column 4: Company & Contact */}
          <div>
            <h5 style={{ fontSize: '0.9rem', fontWeight: 700, color: '#FFFFFF', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1.25rem' }}>
              Company
            </h5>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.9rem' }}>
              <li><a href="#about" style={{ color: '#94A3B8', textDecoration: 'none' }}>About Us</a></li>
              <li><a href="#pricing" style={{ color: '#94A3B8', textDecoration: 'none' }}>Pricing Tiers</a></li>
              <li><a href="#faq" style={{ color: '#94A3B8', textDecoration: 'none' }}>Security & SOC2</a></li>
              <li><a href="#" onClick={onOpenDemoModal} style={{ color: '#818CF8', fontWeight: 700, textDecoration: 'none' }}>Book a Demo</a></li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1rem',
          paddingTop: '2rem',
          fontSize: '0.85rem'
        }}>
          <div>
            © {new Date().getFullYear()} Thrine Media Inc. All rights reserved. Built for B2B Operations.
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
            <a href="#" style={{ color: '#94A3B8', textDecoration: 'none' }} title="Global Network"><Globe size={18} /></a>
            <a href="#" style={{ color: '#94A3B8', textDecoration: 'none' }} title="Share"><Share2 size={18} /></a>
            <a href="#" style={{ color: '#94A3B8', textDecoration: 'none' }} title="Contact"><Mail size={18} /></a>
          </div>
        </div>

      </div>
    </footer>
  );
}
