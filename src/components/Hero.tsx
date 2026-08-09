import React, { useEffect, useRef } from 'react';
import { ArrowRight, Calendar, Sparkles } from 'lucide-react';
import { IMAGES } from '../data/nurseryData';
import gsap from 'gsap';

interface HeroProps {
  onEnquireClick: () => void;
  onExploreClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onEnquireClick, onExploreClick }) => {
  const heroRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (textRef.current) {
        gsap.from(textRef.current.children, {
          y: 25,
          opacity: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power2.out',
        });
      }

      if (imageRef.current) {
        gsap.from(imageRef.current, {
          scale: 0.94,
          opacity: 0,
          duration: 1,
          delay: 0.2,
          ease: 'power2.out',
        });
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative pt-28 pb-12 md:pt-36 md:pb-20 overflow-hidden bg-[#FAF8F5]"
    >
      {/* Background soft ambient shapes */}
      <div className="absolute top-10 left-10 w-72 h-72 rounded-full bg-[#FCECE6]/50 blur-3xl -z-10" />
      <div className="absolute top-40 right-10 w-96 h-96 rounded-full bg-[#E2EFE5]/40 blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Text Column */}
          <div ref={textRef} className="lg:col-span-6 space-y-6 text-left">
            
            {/* Location & Status Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E2EFE5] text-[#3D684A] text-xs font-semibold tracking-wide">
              <Sparkles className="w-3.5 h-3.5 text-[#3D684A]" />
              <span>Private Nursery in Leicester City Centre</span>
            </div>

            {/* Headline matching user image typography */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-[#2C322B] leading-[1.15] tracking-tight">
              A Safe Place to <br />
              <span className="text-[#3D684A] italic font-serif">Learn, Grow &amp;</span> <br />
              Belong.
            </h1>

            {/* Supporting Text */}
            <p className="text-base sm:text-lg text-[#525866] leading-relaxed max-w-xl font-normal">
              Quality early years care in the heart of Leicester, providing a welcoming and nurturing environment for children from 9 months to 4 years and beyond.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={onEnquireClick}
                className="inline-flex items-center gap-3 px-6 py-3.5 rounded-full bg-[#3D684A] hover:bg-[#2F5339] text-white font-medium text-sm sm:text-base transition-all shadow-md hover:shadow-lg cursor-pointer group"
              >
                <span>Enquire About a Place</span>
                <div className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
                  <ArrowRight className="w-4 h-4 text-white" />
                </div>
              </button>

              <button
                onClick={onExploreClick}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white border border-[#E0D8CC] hover:bg-[#F5F0E6] text-[#2C322B] font-medium text-sm sm:text-base transition-all shadow-xs cursor-pointer"
              >
                <span>Explore Our Nursery</span>
              </button>
            </div>

            {/* Quick Specs bullets */}
            <div className="pt-4 flex items-center gap-6 text-xs sm:text-sm font-medium text-[#525866]">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#D96B50]" />
                <span>9 Months to 4 Years</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#3D684A]" />
                <span>Leicester LE1 2LP</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#B8860B]" />
                <span>Funded Places Available</span>
              </div>
            </div>
          </div>

          {/* Right Image Composition Matching Reference Layout */}
          <div ref={imageRef} className="lg:col-span-6 relative flex justify-center">
            
            {/* Background Organic Arch Blob */}
            <div className="absolute inset-0 bg-[#E2EFE5]/70 rounded-[120px_120px_100px_40px] transform rotate-2 scale-105 -z-10" />

            {/* Gold Decorative Dots Pattern */}
            <div className="absolute -top-3 -right-2 grid grid-cols-4 gap-1.5 p-2 z-10">
              {[...Array(12)].map((_, i) => (
                <span key={i} className="w-2 h-2 rounded-full bg-[#E5A83B]" />
              ))}
            </div>

            {/* Main Arch Frame Container */}
            <div className="relative w-full max-w-md sm:max-w-lg aspect-[4/3] rounded-[110px_110px_90px_30px] overflow-hidden shadow-xl border-4 border-white bg-white">
              <img
                src={IMAGES.heroChild}
                alt="Toddler girl playing with wooden stacking block toys at Byaan Daycare"
                className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Floating Badge: Term Time Only (Soft Peach Pill) */}
            <div className="absolute -bottom-4 left-6 sm:left-12 bg-[#FCECE6] border border-[#F2D6CB] p-3 rounded-3xl shadow-lg flex flex-col items-center justify-center text-center w-24 animate-float">
              <div className="w-8 h-8 rounded-full bg-[#D96B50]/15 flex items-center justify-center text-[#D96B50] mb-1">
                <Calendar className="w-4 h-4" />
              </div>
              <span className="text-[11px] font-bold text-[#2C322B] leading-tight">Term</span>
              <span className="text-[10px] font-semibold text-[#D96B50] leading-tight">Time Only</span>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
