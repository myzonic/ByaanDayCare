import React from 'react';
import { Baby, Clock, Users, BookOpen } from 'lucide-react';
import { QUICK_STATS } from '../data/nurseryData';

export const InfoStrip: React.FC = () => {
  const getIcon = (name: string) => {
    switch (name) {
      case 'Baby':
        return <Baby className="w-6 h-6" />;
      case 'Clock':
        return <Clock className="w-6 h-6" />;
      case 'Users':
        return <Users className="w-6 h-6" />;
      case 'BookOpen':
        return <BookOpen className="w-6 h-6" />;
      default:
        return <Baby className="w-6 h-6" />;
    }
  };

  return (
    <section className="relative z-20 -mt-6 sm:-mt-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-white rounded-3xl p-4 sm:p-6 shadow-xl border border-[#EDE7DD]">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 divide-y md:divide-y-0 md:divide-x divide-[#F0EBE1]">
          {QUICK_STATS.map((stat, idx) => (
            <div
              key={idx}
              className={`flex flex-col items-center text-center p-3 sm:p-4 rounded-2xl transition-all duration-300 hover:bg-[#FAF8F5] ${
                idx > 1 ? 'pt-4 md:pt-3' : ''
              }`}
            >
              {/* Soft circle icon container */}
              <div
                className={`w-12 h-12 sm:w-14 sm:h-14 rounded-full ${stat.bg} ${stat.textColor} flex items-center justify-center mb-3 shadow-xs transform transition-transform group-hover:scale-110`}
              >
                {getIcon(stat.icon)}
              </div>

              {/* Stat Labels matching reference layout */}
              <h3 className="font-serif font-bold text-base sm:text-lg text-[#2C322B] leading-tight">
                {stat.label}
              </h3>
              <p className="text-xs sm:text-sm font-medium text-[#737A87] mt-0.5">
                {stat.sublabel}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
