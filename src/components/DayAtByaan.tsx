import React, { useState } from 'react';
import { TIMELINE_EVENTS } from '../data/nurseryData';
import { Sun, MessageCircle, Sparkles, Utensils, Moon, Palette, Apple, Heart, Clock } from 'lucide-react';

export const DayAtByaan: React.FC = () => {
  const [activeEventIndex, setActiveEventIndex] = useState<number>(0);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Sun':
        return <Sun className="w-5 h-5" />;
      case 'MessageCircle':
        return <MessageCircle className="w-5 h-5" />;
      case 'Sparkles':
        return <Sparkles className="w-5 h-5" />;
      case 'Utensils':
        return <Utensils className="w-5 h-5" />;
      case 'Moon':
        return <Moon className="w-5 h-5" />;
      case 'Palette':
        return <Palette className="w-5 h-5" />;
      case 'Apple':
        return <Apple className="w-5 h-5" />;
      case 'Heart':
        return <Heart className="w-5 h-5" />;
      default:
        return <Clock className="w-5 h-5" />;
    }
  };

  return (
    <section id="timeline" className="py-16 sm:py-24 bg-[#FAF8F5] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <span className="text-xs font-bold tracking-[0.2em] text-[#3D684A] uppercase bg-[#E2EFE5] px-3.5 py-1.5 rounded-full inline-block mb-3">
            SESSIONS &amp; HOURS
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#2C322B]">
            A Typical Day at Byaan Daycare
          </h2>
          <p className="text-base text-[#686F7D] mt-3">
            Operating Monday–Friday, 08:30–16:00 during Term Time. Here is how we balance structured learning, nutritious meals, and joyful play.
          </p>
        </div>

        {/* Desktop Horizontal Interactive Timeline Selector */}
        <div className="hidden lg:block mb-12">
          <div className="relative flex items-center justify-between">
            {/* Horizontal Line */}
            <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-1 bg-[#E8E2D9] -z-10" />

            {TIMELINE_EVENTS.map((event, idx) => {
              const isActive = activeEventIndex === idx;
              return (
                <button
                  key={idx}
                  onClick={() => setActiveEventIndex(idx)}
                  className={`flex flex-col items-center group focus:outline-none cursor-pointer transition-all ${
                    isActive ? 'scale-110' : ''
                  }`}
                >
                  {/* Circle Node */}
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-xs transition-all shadow-md ${
                      isActive
                        ? 'bg-[#3D684A] text-white ring-4 ring-[#E2EFE5]'
                        : 'bg-white text-[#525866] border border-[#E8E2D9] hover:bg-[#F5F0E6]'
                    }`}
                  >
                    {event.time}
                  </div>
                  <span
                    className={`text-[11px] font-bold mt-2 max-w-[90px] text-center line-clamp-1 ${
                      isActive ? 'text-[#3D684A]' : 'text-[#8A92A0]'
                    }`}
                  >
                    {event.title.split(' ')[0]}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Featured Active Event Card */}
          <div className="mt-10 bg-white rounded-3xl p-8 border border-[#E8E2D9] shadow-lg flex items-center gap-8">
            <div
              className="w-20 h-20 rounded-3xl flex items-center justify-center text-white shrink-0 shadow-md"
              style={{ backgroundColor: TIMELINE_EVENTS[activeEventIndex].color }}
            >
              {getIcon(TIMELINE_EVENTS[activeEventIndex].iconName)}
            </div>

            <div className="space-y-2 text-left">
              <div className="flex items-center gap-3">
                <span className="text-xl font-bold font-serif text-[#3D684A] bg-[#E2EFE5] px-3 py-1 rounded-full">
                  {TIMELINE_EVENTS[activeEventIndex].time}
                </span>
                <span className="text-xs font-bold uppercase tracking-wider text-[#D96B50]">
                  {TIMELINE_EVENTS[activeEventIndex].subtitle}
                </span>
              </div>
              <h3 className="text-2xl font-serif font-bold text-[#2C322B]">
                {TIMELINE_EVENTS[activeEventIndex].title}
              </h3>
              <p className="text-base text-[#525866] leading-relaxed">
                {TIMELINE_EVENTS[activeEventIndex].description}
              </p>
            </div>
          </div>
        </div>

        {/* Mobile & Tablet Vertical Timeline */}
        <div className="lg:hidden space-y-6 relative before:absolute before:left-6 before:top-4 before:bottom-4 before:w-0.5 before:bg-[#E8E2D9]">
          {TIMELINE_EVENTS.map((event, idx) => (
            <div key={idx} className="relative pl-14 text-left">
              <div
                className="absolute left-2 top-0 w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold shadow-sm"
                style={{ backgroundColor: event.color }}
              >
                {getIcon(event.iconName)}
              </div>

              <div className="bg-white rounded-2xl p-5 border border-[#E8E2D9] shadow-xs">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-serif font-bold text-lg text-[#3D684A]">
                    {event.time}
                  </span>
                  <span className="text-[10px] font-bold uppercase text-[#D96B50]">
                    {event.subtitle}
                  </span>
                </div>
                <h4 className="font-serif font-bold text-base text-[#2C322B]">
                  {event.title}
                </h4>
                <p className="text-xs text-[#686F7D] mt-1 leading-relaxed">
                  {event.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
