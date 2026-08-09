import React, { useState, useEffect } from 'react';
import { Phone, Mail, MapPin, CalendarCheck, ArrowUp } from 'lucide-react';
import { NURSERY_INFO } from '../data/nurseryData';

interface BottomNavProps {
  onEnquireClick: () => void;
}

export const BottomNavStrip: React.FC<BottomNavProps> = ({ onEnquireClick }) => {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* Floating Scroll-to-Top Button */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-24 right-5 md:bottom-8 md:right-8 z-40 w-12 h-12 rounded-full bg-[#3D684A] text-white flex items-center justify-center shadow-2xl hover:bg-[#2F5339] transition-all transform hover:scale-110 cursor-pointer"
          aria-label="Scroll back to top"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}

      {/* Bottom Sticky Quick Nav Bar matching bottom of image layout */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#E8E2D9] py-2.5 px-4 shadow-2xl md:hidden">
        <div className="max-w-md mx-auto grid grid-cols-4 items-center text-center">
          
          <a
            href={`tel:${NURSERY_INFO.contact.phone.replace(/\s+/g, '')}`}
            className="flex flex-col items-center justify-center text-[#2C322B] hover:text-[#3D684A] transition-colors py-1"
          >
            <Phone className="w-5 h-5 mb-1 text-[#3D684A]" />
            <span className="text-[11px] font-semibold leading-none">Call Us</span>
          </a>

          <a
            href={`mailto:${NURSERY_INFO.contact.email}`}
            className="flex flex-col items-center justify-center text-[#2C322B] hover:text-[#3D684A] transition-colors py-1"
          >
            <Mail className="w-5 h-5 mb-1 text-[#D96B50]" />
            <span className="text-[11px] font-semibold leading-none">Email Us</span>
          </a>

          <button
            onClick={scrollToContact}
            className="flex flex-col items-center justify-center text-[#2C322B] hover:text-[#3D684A] transition-colors py-1 cursor-pointer"
          >
            <MapPin className="w-5 h-5 mb-1 text-[#B8860B]" />
            <span className="text-[11px] font-semibold leading-none">Find Us</span>
          </button>

          <button
            onClick={onEnquireClick}
            className="flex flex-col items-center justify-center text-[#3D684A] font-bold py-1 cursor-pointer"
          >
            <div className="w-7 h-7 rounded-full bg-[#E2EFE5] flex items-center justify-center mb-0.5">
              <CalendarCheck className="w-4 h-4 text-[#3D684A]" />
            </div>
            <span className="text-[10px] uppercase font-bold tracking-tight text-[#3D684A]">Enquire Now</span>
          </button>

        </div>
      </div>
    </>
  );
};
