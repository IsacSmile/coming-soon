import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import GlitchText from './GlitchText';

export default function Navbar({ onOpenDemoModal }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Workflows', href: '#workflow-showcase' },
    { label: 'Ecosystem', href: '#ai-ecosystem' },
    { label: 'Code Inspector', href: '#code-inspector' },
    { label: 'Audit Tool', href: '#ai-audit' },
    { label: 'Case Studies', href: '#case-studies' },
    { label: 'Pricing', href: '#pricing' }
  ];

  return (
    <div 
      style={{ 
        position: 'fixed', 
        top: 0, 
        left: 0, 
        right: 0, 
        zIndex: 1000, 
        padding: isScrolled ? '10px 1rem' : '16px 1rem',
        transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
        pointerEvents: 'none'
      }}
    >
      <header 
        style={{
          pointerEvents: 'auto',
          maxWidth: '1200px',
          margin: '0 auto',
          height: isScrolled ? '52px' : '58px',
          borderRadius: '9999px',
          backgroundColor: isScrolled ? 'rgba(9, 9, 11, 0.92)' : 'rgba(18, 18, 21, 0.78)',
          backdropFilter: 'blur(24px)',
          WebkitBackdropFilter: 'blur(24px)',
          border: isScrolled ? '1px solid rgba(141, 7, 7, 0.45)' : '1px solid rgba(255, 255, 255, 0.12)',
          boxShadow: isScrolled 
            ? '0 15px 35px -10px rgba(141, 7, 7, 0.35), 0 20px 40px -15px rgba(0, 0, 0, 0.85)' 
            : '0 10px 30px -10px rgba(0, 0, 0, 0.5)',
          display: 'flex',
          alignItems: 'center',
          padding: '0 1.25rem',
          transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
          transform: isScrolled ? 'scale(0.995)' : 'scale(1)'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
          
          {/* Brand Logo with Crimson Glitch Text & Status */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
            <a href="#" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none' }}>
              <GlitchText text="THRINE MEDIA" />
            </a>
            
            <div className="system-status-pill" style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              padding: '0.2rem 0.65rem',
              borderRadius: '9999px',
              backgroundColor: 'rgba(16, 185, 129, 0.1)',
              border: '1px solid rgba(16, 185, 129, 0.3)',
              fontSize: '0.65rem',
              fontWeight: 700,
              fontFamily: 'var(--font-mono)',
              color: '#34D399',
              letterSpacing: '0.04em'
            }}>
              <span className="pulse-dot-emerald"></span>
              <span>AI MATRIX 99.98%</span>
            </div>
          </div>

          {/* Desktop Nav Links */}
          <nav className="desktop-nav" style={{ display: 'flex', alignItems: 'center', gap: '1.75rem' }}>
            {navLinks.map((link, idx) => (
              <a
                key={idx}
                href={link.href}
                style={{
                  color: '#A1A1AA',
                  textDecoration: 'none',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  letterSpacing: '0.04em',
                  transition: 'all 0.25s ease',
                  cursor: 'pointer'
                }}
                onMouseEnter={(e) => e.target.style.color = '#FFFFFF'}
                onMouseLeave={(e) => e.target.style.color = '#A1A1AA'}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Action Container: CTA + Mobile Hamburger */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <button 
              onClick={onOpenDemoModal}
              className="nav-cta-btn"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                padding: '0.5rem 1.25rem',
                borderRadius: '9999px',
                backgroundColor: isScrolled ? '#8D0707' : '#18181B',
                color: '#FFFFFF',
                border: '1px solid rgba(248, 113, 113, 0.3)',
                fontSize: '0.75rem',
                fontWeight: 700,
                cursor: 'pointer',
                boxShadow: isScrolled ? '0 0 20px rgba(141, 7, 7, 0.5)' : '0 0 15px rgba(141, 7, 7, 0.25)',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-1px)';
                e.currentTarget.style.backgroundColor = '#A80909';
                e.currentTarget.style.boxShadow = '0 0 25px rgba(141, 7, 7, 0.6)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.backgroundColor = isScrolled ? '#8D0707' : '#18181B';
                e.currentTarget.style.boxShadow = isScrolled ? '0 0 20px rgba(141, 7, 7, 0.5)' : '0 0 15px rgba(141, 7, 7, 0.25)';
              }}
            >
              Book a Demo <ArrowRight size={13} />
            </button>

            {/* Mobile Hamburger Menu Trigger on Far Right */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="mobile-menu-btn"
              aria-label="Toggle Navigation Menu"
              style={{
                display: 'none',
                alignItems: 'center',
                justifyContent: 'center',
                width: '38px',
                height: '38px',
                borderRadius: '50%',
                backgroundColor: 'rgba(24, 24, 27, 0.85)',
                border: '1px solid rgba(255, 255, 255, 0.15)',
                color: '#FFFFFF',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>

        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div style={{
          pointerEvents: 'auto',
          maxWidth: '1200px',
          margin: '0.5rem auto 0 auto',
          backgroundColor: 'rgba(18, 18, 21, 0.95)',
          backdropFilter: 'blur(24px)',
          WebkitBackdropFilter: 'blur(24px)',
          borderRadius: '20px',
          border: '1px solid rgba(141, 7, 7, 0.4)',
          padding: '1.25rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.85rem',
          boxShadow: '0 20px 40px rgba(0, 0, 0, 0.85)',
          animation: 'mobileMenuSlideDown 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards'
        }}>
          {navLinks.map((link, idx) => (
            <a
              key={idx}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              style={{
                color: '#E4E4E7',
                textDecoration: 'none',
                fontSize: '0.9rem',
                fontWeight: 600,
                padding: '0.45rem 0.5rem',
                borderRadius: '8px',
                transition: 'all 0.2s ease'
              }}
            >
              {link.label}
            </a>
          ))}
          <button 
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenDemoModal();
            }}
            style={{
              padding: '0.75rem',
              borderRadius: '9999px',
              backgroundColor: '#8D0707',
              color: '#FFFFFF',
              border: 'none',
              fontWeight: 700,
              marginTop: '0.5rem',
              boxShadow: '0 0 20px rgba(141, 7, 7, 0.5)'
            }}
          >
            Book a Demo
          </button>
        </div>
      )}

      <style>{`
        @keyframes mobileMenuSlideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @media (max-width: 768px) {
          .desktop-nav {
            display: none !important;
          }
          .mobile-menu-btn {
            display: flex !important;
          }
          .nav-cta-btn {
            padding: 0.4rem 0.9rem !important;
            font-size: 0.7rem !important;
          }
        }
      `}</style>
    </div>
  );
}
