import React, { useState } from 'react';
import { NURSERY_INFO } from '../data/nurseryData';
import { EnquiryFormData } from '../types';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, Sparkles, Building2 } from 'lucide-react';
import confetti from 'canvas-confetti';

export const ContactEnquiry: React.FC = () => {
  const [formData, setFormData] = useState<EnquiryFormData>({
    parentName: '',
    email: '',
    phone: '',
    childAge: '15-24m',
    preferredStartDate: '',
    fundingRequirement: 'Universal 15 Hours',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);

      // Trigger celebratory confetti
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#3D684A', '#D96B50', '#E5A83B', '#6B5299']
      });
    }, 800);
  };

  return (
    <section id="contact" className="py-16 sm:py-24 bg-[#FAF8F5] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <span className="text-xs font-bold tracking-[0.2em] text-[#3D684A] uppercase bg-[#E2EFE5] px-3.5 py-1.5 rounded-full inline-block mb-3">
            ENQUIRE &amp; VISIT
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#2C322B]">
            Looking for a Nursery Place in Leicester?
          </h2>
          <p className="text-base text-[#686F7D] mt-3">
            Get in touch with Byaan Daycare to ask about availability, sessions, and funded childcare options for your child.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Contact & Location Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E8E2D9] shadow-md space-y-6">
              
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E2EFE5] text-[#3D684A] text-xs font-bold">
                <Building2 className="w-3.5 h-3.5" />
                <span>Provider: {NURSERY_INFO.provider}</span>
              </div>

              <h3 className="text-2xl font-serif font-bold text-[#2C322B]">
                Byaan Daycare Nursery
              </h3>

              <div className="space-y-5 text-sm text-[#525866]">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-2xl bg-[#E2EFE5] text-[#3D684A] flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block font-bold text-[#2C322B]">Address</span>
                    <span>{NURSERY_INFO.address.full}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-2xl bg-[#FDF3D6] text-[#B8860B] flex items-center justify-center shrink-0 mt-0.5">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block font-bold text-[#2C322B]">Telephone</span>
                    <a href={`tel:${NURSERY_INFO.contact.phone.replace(/\s+/g, '')}`} className="text-[#3D684A] hover:underline font-semibold">
                      {NURSERY_INFO.contact.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-2xl bg-[#FCECE6] text-[#D96B50] flex items-center justify-center shrink-0 mt-0.5">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block font-bold text-[#2C322B]">Email Address</span>
                    <a href={`mailto:${NURSERY_INFO.contact.email}`} className="text-[#3D684A] hover:underline font-semibold break-all">
                      {NURSERY_INFO.contact.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-2xl bg-[#EAE4F5] text-[#6B5299] flex items-center justify-center shrink-0 mt-0.5">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block font-bold text-[#2C322B]">Opening Hours</span>
                    <span>{NURSERY_INFO.hours}</span>
                    <span className="block text-xs text-[#D96B50] font-bold mt-0.5">{NURSERY_INFO.scheduleType}</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Google Maps Visual Interactive Widget */}
            <div className="bg-white rounded-3xl p-4 border border-[#E8E2D9] shadow-md overflow-hidden">
              <div className="w-full h-52 rounded-2xl bg-[#E2EFE5] relative overflow-hidden flex flex-col justify-between p-4 border border-[#CDE3D2]">
                <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#3D684A_1px,transparent_1px)] [background-size:16px_16px]" />
                
                <div className="relative z-10 flex items-center justify-between">
                  <span className="text-xs font-bold text-[#3D684A] bg-white px-3 py-1 rounded-full shadow-xs">
                    Leicester City Centre Map
                  </span>
                  <span className="text-[10px] font-bold text-[#2C322B] bg-[#FDF3D6] px-2.5 py-1 rounded-full">
                    LE1 2LP
                  </span>
                </div>

                <div className="relative z-10 text-center space-y-1 my-auto">
                  <div className="inline-flex w-10 h-10 rounded-full bg-[#3D684A] text-white items-center justify-center shadow-lg animate-bounce">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <h4 className="font-serif font-bold text-sm text-[#2C322B]">12 Brunswick Street</h4>
                  <p className="text-xs text-[#525866]">Leicester, LE1 2LP</p>
                </div>

                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('12 Brunswick Street, Leicester, LE1 2LP')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative z-10 w-full text-center py-2 rounded-xl bg-white hover:bg-[#FAF8F5] text-[#3D684A] font-bold text-xs shadow-xs transition-colors"
                >
                  Open in Google Maps
                </a>
              </div>
            </div>

          </div>

          {/* Right Professional Enquiry Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-10 border border-[#E8E2D9] shadow-lg">
            {submitted ? (
              <div className="text-center py-12 space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#E2EFE5] text-[#3D684A] flex items-center justify-center mx-auto shadow-sm">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-serif font-bold text-[#2C322B]">
                  Thank You for Your Enquiry!
                </h3>
                <p className="text-sm text-[#525866] max-w-md mx-auto">
                  We have received your enquiry for Byaan Daycare. A member of our admissions team will contact you shortly via email or phone ({formData.phone}).
                </p>
                <div className="pt-4">
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        parentName: '',
                        email: '',
                        phone: '',
                        childAge: '15-24m',
                        preferredStartDate: '',
                        fundingRequirement: 'Universal 15 Hours',
                        message: ''
                      });
                    }}
                    className="px-6 py-2.5 rounded-full bg-[#3D684A] text-white text-xs font-bold cursor-pointer"
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5 text-left">
                <div className="flex items-center gap-2 text-xs font-bold uppercase text-[#3D684A] tracking-wider mb-2">
                  <Sparkles className="w-4 h-4" />
                  <span>Direct Nursery Place Enquiry</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#2C322B] uppercase mb-1.5">
                      Parent / Guardian Name *
                    </label>
                    <input
                      type="text"
                      name="parentName"
                      required
                      value={formData.parentName}
                      onChange={handleChange}
                      placeholder="e.g. Sarah Jenkins"
                      className="w-full px-4 py-3 rounded-xl bg-[#FAF8F5] border border-[#E8E2D9] text-sm text-[#2C322B] focus:outline-none focus:border-[#3D684A]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#2C322B] uppercase mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. sarah@example.com"
                      className="w-full px-4 py-3 rounded-xl bg-[#FAF8F5] border border-[#E8E2D9] text-sm text-[#2C322B] focus:outline-none focus:border-[#3D684A]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#2C322B] uppercase mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="e.g. 07123 456789"
                      className="w-full px-4 py-3 rounded-xl bg-[#FAF8F5] border border-[#E8E2D9] text-sm text-[#2C322B] focus:outline-none focus:border-[#3D684A]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#2C322B] uppercase mb-1.5">
                      Child's Current Age *
                    </label>
                    <select
                      name="childAge"
                      value={formData.childAge}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl bg-[#FAF8F5] border border-[#E8E2D9] text-sm text-[#2C322B] focus:outline-none focus:border-[#3D684A]"
                    >
                      <option value="9-12m">9 – 12 Months</option>
                      <option value="12-24m">12 – 24 Months</option>
                      <option value="2y">2 Years Old</option>
                      <option value="3-4y">3 – 4 Years Old</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#2C322B] uppercase mb-1.5">
                      Preferred Start Date
                    </label>
                    <input
                      type="date"
                      name="preferredStartDate"
                      value={formData.preferredStartDate}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl bg-[#FAF8F5] border border-[#E8E2D9] text-sm text-[#2C322B] focus:outline-none focus:border-[#3D684A]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#2C322B] uppercase mb-1.5">
                      Funding Requirement
                    </label>
                    <select
                      name="fundingRequirement"
                      value={formData.fundingRequirement}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl bg-[#FAF8F5] border border-[#E8E2D9] text-sm text-[#2C322B] focus:outline-none focus:border-[#3D684A]"
                    >
                      <option value="15 Hours Universal">15 Free Hours (Universal 3-4s)</option>
                      <option value="30 Hours Extended">30 Free Hours (Working Parents)</option>
                      <option value="2 Year Funding">2-Year-Old Funding</option>
                      <option value="9m Working Funding">9 Months+ Working Parents</option>
                      <option value="Private Fee Paying">Private Fee Paying</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#2C322B] uppercase mb-1.5">
                    Questions or Additional Message
                  </label>
                  <textarea
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your requested days, sessions, or specific care needs..."
                    className="w-full px-4 py-3 rounded-xl bg-[#FAF8F5] border border-[#E8E2D9] text-sm text-[#2C322B] focus:outline-none focus:border-[#3D684A]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-full bg-[#3D684A] hover:bg-[#2F5339] text-white font-medium text-base transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <span>Submitting...</span>
                  ) : (
                    <>
                      <span>Send Enquiry</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
};
