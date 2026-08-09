import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, ArrowRight, TreeDeciduous } from 'lucide-react';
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

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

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
            {/* Logo Wordmark with Tree Symbol matching reference image */}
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
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-[#E5A83B]" />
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

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden w-11 h-11 rounded-full bg-white/90 border border-[#E8E2D9] flex items-center justify-center text-[#2C322B] focus:outline-none shadow-sm cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 md:hidden bg-black/30 backdrop-blur-sm transition-opacity">
          <div className="fixed top-0 right-0 w-full max-w-sm h-full bg-[#FAF8F5] p-6 shadow-2xl flex flex-col justify-between overflow-y-auto">
            <div className="pt-16">
              <div className="flex items-center justify-between border-b border-[#E8E2D9] pb-4 mb-6">
                <span className="font-serif text-lg font-bold text-[#2C322B]">Menu Navigation</span>
                <span className="text-xs font-semibold text-[#3D684A] bg-[#E2EFE5] px-2.5 py-1 rounded-full">
                  Leicester
                </span>
              </div>

              <div className="flex flex-col space-y-4 text-base font-medium text-[#2C322B]">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="text-left py-2 border-b border-[#F0EAE1] hover:text-[#3D684A] cursor-pointer"
                >
                  Home
                </button>
                <button
                  onClick={() => scrollToSection('about')}
                  className="text-left py-2 border-b border-[#F0EAE1] hover:text-[#3D684A] cursor-pointer"
                >
                  About Us
                </button>
                <button
                  onClick={() => scrollToSection('why-us')}
                  className="text-left py-2 border-b border-[#F0EAE1] hover:text-[#3D684A] cursor-pointer"
                >
                  Our Nursery & Features
                </button>
                <button
                  onClick={() => scrollToSection('programs')}
                  className="text-left py-2 border-b border-[#F0EAE1] hover:text-[#3D684A] cursor-pointer"
                >
                  Childcare & Funding
                </button>
                <button
                  onClick={() => scrollToSection('timeline')}
                  className="text-left py-2 border-b border-[#F0EAE1] hover:text-[#3D684A] cursor-pointer"
                >
                  Sessions & Daily Timeline
                </button>
                <button
                  onClick={() => scrollToSection('parent-faq')}
                  className="text-left py-2 border-b border-[#F0EAE1] hover:text-[#3D684A] cursor-pointer"
                >
                  Parent Information & FAQ
                </button>
                <button
                  onClick={() => scrollToSection('contact')}
                  className="text-left py-2 border-b border-[#F0EAE1] hover:text-[#3D684A] cursor-pointer"
                >
                  Contact & Location
                </button>
              </div>
            </div>

            <div className="pt-6 border-t border-[#E8E2D9] space-y-3">
              <a
                href={`tel:${NURSERY_INFO.contact.phone.replace(/\s+/g, '')}`}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-[#E2EFE5] text-[#3D684A] font-medium text-sm"
              >
                <Phone className="w-4 h-4" />
                <span>Call {NURSERY_INFO.contact.phone}</span>
              </a>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onEnquireClick();
                }}
                className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-[#3D684A] text-white font-medium text-sm shadow cursor-pointer"
              >
                <span>Enquire About a Place</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
