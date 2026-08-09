import React, { useState } from 'react';
import { Baby, Palette, GraduationCap, ArrowRight, CheckCircle, X, ShieldCheck } from 'lucide-react';
import { CHILDCARE_PROGRAMS } from '../data/nurseryData';
import { ChildcareProgram } from '../types';

interface ChildcareSectionProps {
  onEnquireClick: () => void;
}

export const ChildcareSection: React.FC<ChildcareSectionProps> = ({ onEnquireClick }) => {
  const [selectedProgram, setSelectedProgram] = useState<ChildcareProgram | null>(null);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Baby':
        return <Baby className="w-7 h-7" />;
      case 'Palette':
        return <Palette className="w-7 h-7" />;
      case 'GraduationCap':
        return <GraduationCap className="w-7 h-7" />;
      default:
        return <Baby className="w-7 h-7" />;
    }
  };

  return (
    <section id="programs" className="py-16 sm:py-24 bg-[#FAF8F5] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <span className="text-xs font-bold tracking-[0.2em] text-[#3D684A] uppercase bg-[#E2EFE5] px-3.5 py-1.5 rounded-full inline-block mb-3">
            OUR CHILDCARE
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#2C322B]">
            Age-Appropriate Care &amp; Early Learning
          </h2>
          <p className="text-base text-[#686F7D] mt-3">
            Providing tailored care for every stage of your child's early development from 9 months to school age.
          </p>
        </div>

        {/* 3 Program Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {CHILDCARE_PROGRAMS.map((prog) => (
            <div
              key={prog.id}
              className="bg-white rounded-3xl p-7 sm:p-8 border border-[#E8E2D9] shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1.5 relative overflow-hidden"
            >
              {/* Card Header Color Stripe */}
              <div
                className="absolute top-0 left-0 right-0 h-2"
                style={{ backgroundColor: prog.color }}
              />

              <div>
                {/* Age Badge & Icon */}
                <div className="flex items-center justify-between mb-6">
                  <span
                    className={`text-xs font-bold px-3.5 py-1.5 rounded-full uppercase tracking-wider ${prog.accentBg}`}
                    style={{ color: prog.color }}
                  >
                    {prog.ageRange}
                  </span>
                  <div
                    className={`w-14 h-14 rounded-2xl ${prog.accentBg} flex items-center justify-center shadow-xs group-hover:scale-110 transition-transform`}
                    style={{ color: prog.color }}
                  >
                    {getIcon(prog.iconName)}
                  </div>
                </div>

                {/* Title & Subtitle */}
                <h3 className="text-2xl font-serif font-bold text-[#2C322B] mb-2">
                  {prog.title}
                </h3>
                <p className="text-xs font-semibold text-[#8A92A0] uppercase tracking-wide mb-4">
                  {prog.subtitle}
                </p>

                <p className="text-sm text-[#525866] leading-relaxed mb-6">
                  {prog.description}
                </p>

                {/* Highlights preview */}
                <ul className="space-y-2 mb-6">
                  {prog.highlights.slice(0, 3).map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-[#2C322B]">
                      <CheckCircle className="w-4 h-4 text-[#3D684A] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Button */}
              <div className="pt-4 border-t border-[#F0EAE1] flex items-center justify-between">
                <button
                  onClick={() => setSelectedProgram(prog)}
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#3D684A] hover:text-[#2F5339] transition-colors cursor-pointer"
                >
                  <span>Learn More</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </button>
                <button
                  onClick={onEnquireClick}
                  className="text-xs font-semibold text-[#686F7D] hover:text-[#2C322B] underline cursor-pointer"
                >
                  Enquire
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Program Details Modal */}
      {selectedProgram && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative border border-[#E8E2D9] max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setSelectedProgram(null)}
              className="absolute top-5 right-5 w-9 h-9 rounded-full bg-[#FAF8F5] border border-[#E8E2D9] flex items-center justify-center text-[#525866] hover:bg-[#F0EAE1] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div
                className={`w-12 h-12 rounded-2xl ${selectedProgram.accentBg} flex items-center justify-center`}
                style={{ color: selectedProgram.color }}
              >
                {getIcon(selectedProgram.iconName)}
              </div>
              <div>
                <span className="text-xs font-bold uppercase text-[#D96B50]">
                  {selectedProgram.ageRange}
                </span>
                <h3 className="text-2xl font-serif font-bold text-[#2C322B]">
                  {selectedProgram.title}
                </h3>
              </div>
            </div>

            <p className="text-sm text-[#525866] leading-relaxed mb-6">
              {selectedProgram.description}
            </p>

            <div className="bg-[#FAF8F5] p-4 rounded-2xl border border-[#E8E2D9] mb-6">
              <h4 className="text-xs font-bold uppercase text-[#3D684A] tracking-wider mb-3 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4" />
                <span>Program Highlights</span>
              </h4>
              <ul className="space-y-2">
                {selectedProgram.highlights.map((h, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs text-[#2C322B] font-medium">
                    <CheckCircle className="w-4 h-4 text-[#3D684A] shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#E2EFE5] p-4 rounded-2xl text-xs text-[#2E5339] font-medium mb-6">
              <span className="font-bold">Funded Option: </span>
              {selectedProgram.fundingOptions}
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => {
                  setSelectedProgram(null);
                  onEnquireClick();
                }}
                className="w-full py-3.5 rounded-full bg-[#3D684A] hover:bg-[#2F5339] text-white font-medium text-sm transition-all shadow cursor-pointer text-center"
              >
                Enquire About {selectedProgram.ageRange}
              </button>
            </div>
          </div>
        </div>
      )}

    </section>
  );
};
