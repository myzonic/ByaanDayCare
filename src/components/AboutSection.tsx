import React from 'react';
import { ArrowRight, Users, CheckCircle2, Building2 } from 'lucide-react';
import { IMAGES, NURSERY_INFO } from '../data/nurseryData';

interface AboutProps {
  onDiscoverClick: () => void;
}

export const AboutSection: React.FC<AboutProps> = ({ onDiscoverClick }) => {
  return (
    <section id="about" className="py-16 sm:py-24 bg-[#FAF8F5] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <div className="inline-block">
              <span className="text-xs font-bold tracking-[0.2em] text-[#3D684A] uppercase bg-[#E2EFE5] px-3.5 py-1.5 rounded-full">
                WELCOME TO BYAAN
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#2C322B] leading-[1.2]">
              A nurturing start for every child's journey.
            </h2>

            <p className="text-base sm:text-lg text-[#525866] leading-relaxed">
              Byaan Daycare is a private nursery school in the heart of Leicester. We provide sessional day care for children in a safe, welcoming, and stimulating environment located at {NURSERY_INFO.address.street} ({NURSERY_INFO.address.postcode}).
            </p>

            <p className="text-sm sm:text-base text-[#686F7D] leading-relaxed">
              Managed under Bushra Daycare Ltd., our dedicated early years practitioners focus on holistic development, encouraging physical confidence, creative expression, and early social friendships during term time.
            </p>

            {/* Feature Checkpoints */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="flex items-center gap-2.5 text-sm font-semibold text-[#2C322B]">
                <CheckCircle2 className="w-5 h-5 text-[#3D684A] shrink-0" />
                <span>Leicester City Centre Location</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm font-semibold text-[#2C322B]">
                <CheckCircle2 className="w-5 h-5 text-[#3D684A] shrink-0" />
                <span>Term Time Sessional Care</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm font-semibold text-[#2C322B]">
                <CheckCircle2 className="w-5 h-5 text-[#3D684A] shrink-0" />
                <span>Ages 9 Months to 4+ Years</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm font-semibold text-[#2C322B]">
                <CheckCircle2 className="w-5 h-5 text-[#3D684A] shrink-0" />
                <span>15 &amp; 30 Funded Hours</span>
              </div>
            </div>

            {/* Stat Badge & CTA Row */}
            <div className="flex flex-wrap items-center gap-6 pt-4">
              {/* Stat Badge matching image */}
              <div className="flex items-center gap-3 bg-white border border-[#E8E2D9] p-3.5 rounded-2xl shadow-sm">
                <div className="w-12 h-12 rounded-full bg-[#FDF3D6] flex items-center justify-center text-[#B8860B]">
                  <Users className="w-6 h-6" />
                </div>
                <div>
                  <span className="block font-serif text-2xl font-bold text-[#2C322B]">57</span>
                  <span className="text-xs font-semibold text-[#737A87]">Children welcomed</span>
                </div>
              </div>

              {/* Discover Button */}
              <button
                onClick={onDiscoverClick}
                className="inline-flex items-center gap-3 px-6 py-3.5 rounded-full bg-[#3D684A] hover:bg-[#2F5339] text-white font-medium text-sm sm:text-base transition-all shadow-md hover:shadow-lg cursor-pointer group"
              >
                <span>Discover Byaan Daycare</span>
                <div className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
                  <ArrowRight className="w-4 h-4 text-white" />
                </div>
              </button>
            </div>

          </div>

          {/* Right Image Composition Matching Reference Layout */}
          <div className="lg:col-span-6 relative flex justify-center">
            
            {/* Top Yellow Arch Backdrop */}
            <div className="absolute top-0 right-8 w-64 h-64 bg-[#FDF3D6] rounded-[100px_100px_0_0] -z-10" />

            {/* Soft Coral Accent Blob */}
            <div className="absolute bottom-4 left-4 w-40 h-40 bg-[#FCECE6] rounded-full blur-xl -z-10" />

            {/* Main Arch Frame - Classroom Interior */}
            <div className="relative w-full max-w-md aspect-[4/3] rounded-[120px_120px_40px_40px] overflow-hidden shadow-xl border-4 border-white bg-white">
              <img
                src={IMAGES.nurseryInterior}
                alt="Byaan Daycare nursery classroom in Leicester"
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-xs px-3 py-1 rounded-full text-xs font-bold text-[#3D684A] flex items-center gap-1.5 shadow-xs">
                <Building2 className="w-3.5 h-3.5" />
                <span>12 Brunswick St, Leicester</span>
              </div>
            </div>

            {/* Overlapping Bottom Circular Cutout - Wooden Toys */}
            <div className="absolute -bottom-8 left-4 sm:left-10 w-44 h-44 sm:w-52 sm:h-52 rounded-full overflow-hidden shadow-2xl border-4 border-white bg-white">
              <img
                src={IMAGES.woodenToys}
                alt="Natural wooden play materials at Byaan Daycare"
                className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Organic Green Leaves Illustration Graphic at Bottom Right */}
            <div className="absolute -bottom-6 -right-2 w-28 h-28 pointer-events-none text-[#3D684A]/30">
              <svg viewBox="0 0 100 100" fill="currentColor" className="w-full h-full">
                <path d="M50 100 C 50 60, 20 50, 0 50 C 30 50, 50 30, 50 0 C 50 30, 70 50, 100 50 C 70 50, 50 60, 50 100 Z" opacity="0.4" />
                <path d="M70 80 Q 90 60 80 40 Q 60 50 70 80 Z" fill="#3D684A" opacity="0.6" />
                <path d="M30 90 Q 10 70 20 50 Q 40 60 30 90 Z" fill="#3D684A" opacity="0.5" />
              </svg>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
