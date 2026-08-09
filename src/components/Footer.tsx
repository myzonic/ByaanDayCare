import React from 'react';
import { NURSERY_INFO } from '../data/nurseryData';
import { TreeDeciduous, Phone, Mail, MapPin, ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="bg-[#2C322B] text-[#FAF8F5] pt-16 pb-28 md:pb-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#40483E]">
          
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#3D684A] flex items-center justify-center text-white">
                <TreeDeciduous className="w-6 h-6" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-2xl font-bold tracking-wider text-white leading-none">
                  BYAAN
                </span>
                <span className="text-[10px] font-semibold tracking-[0.25em] text-[#D96B50] uppercase mt-0.5 leading-none">
                  DAYCARE
                </span>
              </div>
            </div>

            <p className="text-xs text-[#A8B0A3] max-w-sm leading-relaxed">
              Private nursery school providing sessional day care for children aged 9 months to 4+ years in Leicester city centre.
            </p>

            <div className="text-xs text-[#A8B0A3] space-y-1">
              <p><strong className="text-white">Provider:</strong> {NURSERY_INFO.provider}</p>
              <p><strong className="text-white">Capacity:</strong> {NURSERY_INFO.capacity}</p>
            </div>
          </div>

          {/* Quick Nav */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="font-serif font-bold text-sm text-white uppercase tracking-wider">
              Quick Navigation
            </h4>
            <ul className="space-y-2 text-xs text-[#A8B0A3]">
              <li>
                <button onClick={scrollToTop} className="hover:text-white transition-colors cursor-pointer">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('about')} className="hover:text-white transition-colors cursor-pointer">
                  About Byaan Daycare
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('why-us')} className="hover:text-white transition-colors cursor-pointer">
                  Our Nursery &amp; Features
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('funding')} className="hover:text-white transition-colors cursor-pointer">
                  Childcare &amp; Funded Hours
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('parent-faq')} className="hover:text-white transition-colors cursor-pointer">
                  Parent FAQs
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('contact')} className="hover:text-white transition-colors cursor-pointer">
                  Contact &amp; Location
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="md:col-span-4 space-y-3 text-xs text-[#A8B0A3]">
            <h4 className="font-serif font-bold text-sm text-white uppercase tracking-wider">
              Nursery Address &amp; Contact
            </h4>
            
            <p className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[#D96B50] shrink-0 mt-0.5" />
              <span>{NURSERY_INFO.address.full}</span>
            </p>

            <p className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-[#E5A83B] shrink-0" />
              <a href={`tel:${NURSERY_INFO.contact.phone.replace(/\s+/g, '')}`} className="hover:text-white">
                {NURSERY_INFO.contact.phone}
              </a>
            </p>

            <p className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#3D684A] shrink-0" />
              <a href={`mailto:${NURSERY_INFO.contact.email}`} className="hover:text-white">
                {NURSERY_INFO.contact.email}
              </a>
            </p>

            <div className="pt-2">
              <span className="inline-block bg-[#3D684A] text-white text-[11px] font-semibold px-3 py-1.5 rounded-full">
                {NURSERY_INFO.hours} | {NURSERY_INFO.scheduleType}
              </span>
            </div>
          </div>

        </div>

        {/* Bottom copyright line */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#8A92A0] gap-4">
          <p>© Byaan Daycare — Bushra Daycare Ltd. All Rights Reserved.</p>
          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#A8B0A3] hover:text-white transition-colors cursor-pointer"
          >
            <span>Back to top</span>
            <div className="w-7 h-7 rounded-full bg-[#3D684A] text-white flex items-center justify-center">
              <ArrowUp className="w-3.5 h-3.5" />
            </div>
          </button>
        </div>

      </div>
    </footer>
  );
};
