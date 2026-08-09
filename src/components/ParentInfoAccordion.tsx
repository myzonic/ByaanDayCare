import React, { useState } from 'react';
import { PARENT_FAQS } from '../data/nurseryData';
import { ChevronDown, HelpCircle, Phone, Mail, MapPin } from 'lucide-react';
import { NURSERY_INFO } from '../data/nurseryData';

export const ParentInfoAccordion: React.FC = () => {
  const [openId, setOpenId] = useState<string>('faq-hours');

  const toggleFAQ = (id: string) => {
    setOpenId(openId === id ? '' : id);
  };

  return (
    <section id="parent-faq" className="py-16 sm:py-24 bg-[#FCFAF7] relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <span className="text-xs font-bold tracking-[0.2em] text-[#3D684A] uppercase bg-[#E2EFE5] px-3.5 py-1.5 rounded-full inline-block mb-3">
            PARENT INFORMATION
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#2C322B]">
            Everything You Need to Know
          </h2>
          <p className="text-base text-[#686F7D] mt-3">
            Clear answers to common questions about admissions, funding, sessions, and daily nursery essentials.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {PARENT_FAQS.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className="bg-white rounded-2xl border border-[#E8E2D9] overflow-hidden shadow-xs transition-all duration-300"
              >
                <button
                  onClick={() => toggleFAQ(faq.id)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 focus:outline-none cursor-pointer hover:bg-[#FAF8F5] transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#E2EFE5] text-[#3D684A] flex items-center justify-center shrink-0">
                      <HelpCircle className="w-4 h-4" />
                    </div>
                    <span className="font-serif font-bold text-base sm:text-lg text-[#2C322B]">
                      {faq.question}
                    </span>
                  </div>
                  <div
                    className={`w-8 h-8 rounded-full bg-[#FAF8F5] border border-[#E8E2D9] flex items-center justify-center text-[#525866] transition-transform duration-300 shrink-0 ${
                      isOpen ? 'rotate-180 bg-[#3D684A] text-white border-transparent' : ''
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-2 text-sm sm:text-base text-[#525866] leading-relaxed border-t border-[#F0EAE1]">
                    <p>{faq.answer}</p>
                    <span className="inline-block mt-3 text-xs font-bold text-[#D96B50] uppercase tracking-wider bg-[#FCECE6] px-2.5 py-1 rounded-full">
                      Category: {faq.category}
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Practical Quick Contact Info Strip */}
        <div className="mt-12 bg-white rounded-3xl p-6 sm:p-8 border border-[#E8E2D9] shadow-sm grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#E2EFE5] text-[#3D684A] flex items-center justify-center shrink-0">
              <MapPin className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase text-[#8A92A0]">Address</span>
              <p className="font-serif font-bold text-sm text-[#2C322B]">
                {NURSERY_INFO.address.full}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#FDF3D6] text-[#B8860B] flex items-center justify-center shrink-0">
              <Phone className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase text-[#8A92A0]">Phone Number</span>
              <p className="font-serif font-bold text-sm text-[#2C322B]">
                {NURSERY_INFO.contact.phone}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#FCECE6] text-[#D96B50] flex items-center justify-center shrink-0">
              <Mail className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase text-[#8A92A0]">Email Contact</span>
              <p className="font-serif font-bold text-sm text-[#2C322B] break-all">
                {NURSERY_INFO.contact.email}
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
