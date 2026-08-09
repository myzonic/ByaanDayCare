import React, { useState } from 'react';
import { GALLERY_ITEMS } from '../data/nurseryData';
import { GalleryItem } from '../types';
import { X, ZoomIn, Sparkles } from 'lucide-react';

export const LifeAtByaan: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('All');
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);

  const categories = ['All', 'Learning', 'Playing', 'Exploring', 'Growing'];

  const filteredItems = activeTab === 'All'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((item) => item.category === activeTab);

  return (
    <section id="gallery" className="py-16 sm:py-24 bg-[#FCFAF7] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-xs font-bold tracking-[0.2em] text-[#3D684A] uppercase bg-[#E2EFE5] px-3.5 py-1.5 rounded-full inline-block mb-3">
            LIFE AT BYAAN
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#2C322B]">
            Moments of Joy, Discovery &amp; Friendship
          </h2>
          <p className="text-base text-[#686F7D] mt-3">
            Take a glimpse into daily activities, play spaces, and learning experiences at Byaan Daycare.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                activeTab === cat
                  ? 'bg-[#3D684A] text-white shadow-xs'
                  : 'bg-white text-[#525866] border border-[#E8E2D9] hover:bg-[#F5F0E6]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Asymmetric Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedImage(item)}
              className="group relative bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-[#E8E2D9] cursor-pointer"
            >
              <div className="relative w-full aspect-[4/3] overflow-hidden bg-[#E2EFE5]">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="w-11 h-11 rounded-full bg-white/90 text-[#3D684A] flex items-center justify-center shadow-lg transform scale-75 group-hover:scale-100 transition-transform">
                    <ZoomIn className="w-5 h-5" />
                  </div>
                </div>
                <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-xs px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-[#3D684A]">
                  {item.category}
                </div>
              </div>

              <div className="p-4 sm:p-5">
                <h3 className="font-serif font-bold text-lg text-[#2C322B]">
                  {item.title}
                </h3>
                <p className="text-xs text-[#737A87] mt-1 line-clamp-2">
                  {item.caption}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Viewer */}
      {selectedImage && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="relative max-w-4xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl border border-[#E8E2D9]">
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black transition-colors cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="w-full max-h-[70vh] bg-black flex items-center justify-center overflow-hidden">
              <img
                src={selectedImage.imageUrl}
                alt={selectedImage.title}
                className="max-h-[70vh] w-auto object-contain"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="p-6 bg-white text-left">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E2EFE5] text-[#3D684A] text-xs font-bold uppercase mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{selectedImage.category}</span>
              </div>
              <h3 className="text-2xl font-serif font-bold text-[#2C322B]">
                {selectedImage.title}
              </h3>
              <p className="text-sm text-[#525866] mt-1">
                {selectedImage.caption}
              </p>
            </div>
          </div>
        </div>
      )}

    </section>
  );
};
