import React, { useState, useEffect } from 'react';
import { Phone, ArrowRight, TreeDeciduous, Home, Heart, Sparkles, GraduationCap, Clock, HelpCircle, MapPin, ChevronRight, X } from 'lucide-react';
import { NURSERY_INFO } from '../data/nurseryData';

interface HeaderProps {
  onEnquireClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onEnquireClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on Escape key press or window resize
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    const handleResize = () => {
      if (window.innerWidth >= 768) setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const navLinks = [
    { label: 'Home', icon: Home, action: () => window.scrollTo({ top: 0, behavior: 'smooth' }), badge: 'Main' },
    { label: 'About Us', icon: Heart, action: () => scrollToSection('about'), badge: 'Leicester' },
    { label: 'Our Nursery & Features', icon: Sparkles, action: () => scrollToSection('why-us'), badge: 'Why Byaan' },
    { label: 'Childcare & Funding', icon: GraduationCap, action: () => scrollToSection('funding'), badge: '15 & 30 Hrs' },
    { label: 'Sessions & Daily Timeline', icon: Clock, action: () => scrollToSection('timeline'), badge: '8:30 - 16:00' },
    { label: 'Parent Information & FAQ', icon: HelpCircle, action: () => scrollToSection('parent-faq'), badge: 'Info' },
    { label: 'Contact & Location', icon: MapPin, action: () => scrollToSection('contact'), badge: 'Visit Us' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#FAF8F5]/95 backdrop-blur-md py-3 shadow-sm border-b border-[#E8E2D9]'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo Wordmark with Tree Symbol */}
            <a
              href="#"
              className="flex items-center gap-3 group focus:outline-none"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              <div className="relative w-10 h-10 rounded-full bg-[#E2EFE5] flex items-center justify-center text-[#3D684A] transition-transform duration-300 group-hover:scale-105">
                <TreeDeciduous className="w-6 h-6 text-[#3D684A]" />
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-[#E5A83B] animate-pulse" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-xl sm:text-2xl font-bold tracking-wider text-[#2C322B] leading-none">
                  BYAAN
                </span>
                <span className="text-[11px] font-semibold tracking-[0.25em] text-[#D96B50] uppercase mt-0.5 leading-none">
                  DAYCARE
                </span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-7 text-sm font-medium text-[#4A5248]">
              <button
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="hover:text-[#3D684A] transition-colors py-1 cursor-pointer"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection('about')}
                className="hover:text-[#3D684A] transition-colors py-1 cursor-pointer"
              >
                About Us
              </button>
              <button
                onClick={() => scrollToSection('why-us')}
                className="hover:text-[#3D684A] transition-colors py-1 cursor-pointer"
              >
                Our Nursery
              </button>
              <button
                onClick={() => scrollToSection('funding')}
                className="hover:text-[#3D684A] transition-colors py-1 cursor-pointer"
              >
                Childcare & Funding
              </button>
              <button
                onClick={() => scrollToSection('timeline')}
                className="hover:text-[#3D684A] transition-colors py-1 cursor-pointer"
              >
                Sessions & Hours
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="hover:text-[#3D684A] transition-colors py-1 cursor-pointer"
              >
                Contact
              </button>
            </nav>

            {/* Desktop CTA */}
            <div className="hidden md:flex items-center gap-3">
              <a
                href={`tel:${NURSERY_INFO.contact.phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-2 text-xs font-semibold text-[#3D684A] bg-[#E2EFE5] hover:bg-[#d2e5d6] px-3.5 py-2.5 rounded-full transition-colors"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>{NURSERY_INFO.contact.phone}</span>
              </a>
              <button
                onClick={onEnquireClick}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#3D684A] hover:bg-[#2F5339] text-white text-sm font-medium transition-all shadow-sm hover:shadow cursor-pointer"
              >
                <span>Enquire Now</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Interactive Animated Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden relative w-12 h-12 rounded-2xl bg-white/90 border border-[#E8E2D9] flex flex-col items-center justify-center gap-1.5 focus:outline-none shadow-sm cursor-pointer hover:bg-[#F5F0E6] active:scale-95 transition-all z-50 overflow-hidden"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
            >
              <span
                className={`w-5 h-0.5 bg-[#2C322B] rounded-full transition-all duration-300 transform origin-center ${
                  mobileMenuOpen ? 'rotate-45 translate-y-2 bg-[#D96B50]' : ''
                }`}
              />
              <span
                className={`w-5 h-0.5 bg-[#2C322B] rounded-full transition-all duration-300 ${
                  mobileMenuOpen ? 'opacity-0 scale-x-0' : 'opacity-100'
                }`}
              />
              <span
                className={`w-5 h-0.5 bg-[#2C322B] rounded-full transition-all duration-300 transform origin-center ${
                  mobileMenuOpen ? '-rotate-45 -translate-y-2 bg-[#D96B50]' : ''
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Animated Slide-Over Drawer & Backdrop */}
      <div
        className={`fixed inset-0 z-40 md:hidden transition-all duration-300 ${
          mobileMenuOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
      >
        {/* Backdrop Overlay */}
        <div
          onClick={() => setMobileMenuOpen(false)}
          className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-300"
        />

        {/* Sliding Panel */}
        <div
          className={`absolute top-0 right-0 w-full max-w-sm h-full bg-[#FAF8F5] p-6 shadow-2xl flex flex-col justify-between overflow-y-auto transition-transform duration-300 ease-out border-l border-[#E8E2D9] ${
            mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="pt-16">
            {/* Header Title inside drawer */}
            <div className="flex items-center justify-between border-b border-[#E8E2D9] pb-4 mb-6">
              <div className="flex items-center gap-2">
                <span className="font-serif text-lg font-bold text-[#2C322B]">Byaan Menu</span>
                <span className="text-[10px] font-bold text-[#3D684A] bg-[#E2EFE5] px-2 py-0.5 rounded-full uppercase">
                  Leicester
                </span>
              </div>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="w-8 h-8 rounded-full bg-white border border-[#E8E2D9] flex items-center justify-center text-[#686F7D] hover:text-[#2C322B] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Interactive Animated Navigation Item List */}
            <nav className="flex flex-col space-y-2.5">
              {navLinks.map((item, index) => {
                const IconComponent = item.icon;
                return (
                  <button
                    key={index}
                    onClick={() => {
                      setMobileMenuOpen(false);
                      item.action();
                    }}
                    style={{
                      transitionDelay: mobileMenuOpen ? `${index * 40 + 50}ms` : '0ms',
                    }}
                    className={`group w-full flex items-center justify-between p-3 rounded-2xl bg-white border border-[#E8E2D9] hover:border-[#3D684A] hover:bg-[#E2EFE5]/40 transition-all duration-300 text-left shadow-xs cursor-pointer ${
                      mobileMenuOpen
                        ? 'translate-x-0 opacity-100'
                        : 'translate-x-6 opacity-0'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-[#FAF8F5] group-hover:bg-[#3D684A] text-[#3D684A] group-hover:text-white flex items-center justify-center transition-colors shadow-xs">
                        <IconComponent className="w-4 h-4" />
                      </div>
                      <span className="text-sm font-semibold text-[#2C322B] group-hover:text-[#3D684A] transition-colors">
                        {item.label}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#D96B50] bg-[#FCECE6] px-2 py-0.5 rounded-full">
                        {item.badge}
                      </span>
                      <ChevronRight className="w-4 h-4 text-[#A8B0A3] group-hover:text-[#3D684A] group-hover:translate-x-0.5 transition-all" />
                    </div>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Quick Contact CTAs in Drawer Bottom */}
          <div className="pt-6 border-t border-[#E8E2D9] space-y-3 mt-6">
            <a
              href={`tel:${NURSERY_INFO.contact.phone.replace(/\s+/g, '')}`}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl bg-[#E2EFE5] text-[#3D684A] font-bold text-xs uppercase tracking-wider hover:bg-[#d0e5d5] transition-colors shadow-xs"
            >
              <Phone className="w-4 h-4" />
              <span>Call {NURSERY_INFO.contact.phone}</span>
            </a>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onEnquireClick();
              }}
              className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-[#3D684A] hover:bg-[#2F5339] text-white font-medium text-sm shadow transition-all cursor-pointer group"
            >
              <span>Enquire About a Place</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

