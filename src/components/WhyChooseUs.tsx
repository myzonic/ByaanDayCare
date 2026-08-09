import React, { useState } from 'react';
import { HeartHandshake, Sparkles, MapPin, GraduationCap, ChevronRight } from 'lucide-react';
import { FEATURES } from '../data/nurseryData';

export const WhyChooseUs: React.FC = () => {
  const [activeFeature, setActiveFeature] = useState<number>(0);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'HeartHandshake':
        return <HeartHandshake className="w-6 h-6" />;
      case 'Sparkles':
        return <Sparkles className="w-6 h-6" />;
      case 'MapPin':
        return <MapPin className="w-6 h-6" />;
      case 'GraduationCap':
        return <GraduationCap className="w-6 h-6" />;
      default:
        return <Sparkles className="w-6 h-6" />;
    }
  };

  return (
    <section id="why-us" className="py-16 sm:py-24 bg-[#FCFAF7] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <span className="text-xs font-bold tracking-[0.2em] text-[#3D684A] uppercase bg-[#E2EFE5] px-3.5 py-1.5 rounded-full inline-block mb-3">
            WHY FAMILIES CHOOSE US
          </span>
          <div className="w-12 h-1 bg-[#E5A83B] mx-auto mb-4 rounded-full" />
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#2C322B]">
            Designed for piece of mind and joyful childhoods.
          </h2>
          <p className="text-base text-[#686F7D] mt-3">
            Every aspect of Byaan Daycare is created with love, safety, and individual growth in mind.
          </p>
        </div>

        {/* Desktop & Mobile Interactive Cards matching layout image */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURES.map((feature, idx) => {
            const isActive = activeFeature === idx;
            return (
              <div
                key={idx}
                onClick={() => setActiveFeature(idx)}
                className={`relative bg-white rounded-3xl p-6 sm:p-7 border transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                  isActive
                    ? 'border-[#3D684A] shadow-xl ring-2 ring-[#3D684A]/10 -translate-y-1'
                    : 'border-[#E8E2D9] shadow-sm hover:shadow-md hover:border-[#D4C9B8]'
                }`}
              >
                {/* Top Number & Icon */}
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-2xl font-serif font-bold text-[#A8B0A3]">
                      {feature.number}
                    </span>
                    <div
                      className={`w-12 h-12 rounded-2xl ${feature.bgLight} ${feature.iconColor} flex items-center justify-center shadow-xs transition-transform duration-300 ${
                        isActive ? 'scale-110' : ''
                      }`}
                    >
                      {getIcon(feature.iconName)}
                    </div>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-xl font-serif font-bold text-[#2C322B] mb-2 leading-snug">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-[#686F7D] leading-relaxed">
                    {feature.description}
                  </p>
                </div>

                {/* Bottom Active Indicator */}
                <div className="mt-6 pt-4 border-t border-[#F0EAE1] flex items-center justify-between text-xs font-semibold">
                  <span className={isActive ? 'text-[#3D684A]' : 'text-[#8A92A0]'}>
                    {isActive ? 'Active Highlight' : 'Tap to inspect'}
                  </span>
                  <ChevronRight
                    className={`w-4 h-4 transition-transform ${
                      isActive ? 'translate-x-1 text-[#3D684A]' : 'text-[#A8B0A3]'
                    }`}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Feature Detail Showcase Box */}
        <div className="mt-10 bg-white rounded-3xl p-6 sm:p-8 border border-[#E8E2D9] shadow-md flex flex-col md:flex-row items-center gap-8">
          <div className="w-full md:w-1/3 aspect-[4/3] rounded-2xl overflow-hidden bg-[#E2EFE5]">
            <img
              src={FEATURES[activeFeature].image}
              alt={FEATURES[activeFeature].title}
              className="w-full h-full object-cover transition-opacity duration-500"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="w-full md:w-2/3 space-y-3 text-left">
            <span className="text-xs font-bold uppercase tracking-wider text-[#D96B50]">
              Feature Details — {FEATURES[activeFeature].number}
            </span>
            <h3 className="text-2xl font-serif font-bold text-[#2C322B]">
              {FEATURES[activeFeature].title}: {FEATURES[activeFeature].subtitle}
            </h3>
            <p className="text-sm sm:text-base text-[#525866] leading-relaxed">
              {FEATURES[activeFeature].description} At Byaan Daycare on Brunswick Street, we ensure every child feels individually valued, supported by our experienced early years practitioners.
            </p>
            <div className="pt-2 flex items-center gap-4 text-xs font-semibold text-[#3D684A]">
              <span className="bg-[#E2EFE5] px-3 py-1.5 rounded-full">
                Sessional Care
              </span>
              <span className="bg-[#E2EFE5] px-3 py-1.5 rounded-full">
                Qualified Key Workers
              </span>
              <span className="bg-[#E2EFE5] px-3 py-1.5 rounded-full">
                Leicester City
              </span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
