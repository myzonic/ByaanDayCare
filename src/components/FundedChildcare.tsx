import React, { useState } from 'react';
import { FUNDING_OPTIONS } from '../data/nurseryData';
import { Clock, CheckCircle2, Calculator, Sparkles, ArrowRight } from 'lucide-react';

interface FundedProps {
  onAskFundingClick: () => void;
}

export const FundedChildcare: React.FC<FundedProps> = ({ onAskFundingClick }) => {
  // Interactive Funding Eligibility Checker State
  const [childAge, setChildAge] = useState<string>('3-4');
  const [isWorking, setIsWorking] = useState<boolean>(true);

  const getFundingResult = () => {
    if (childAge === '9m-2y') {
      if (isWorking) {
        return {
          hours: '15 Free Hours',
          type: 'New National Expansion for Working Parents',
          details: 'Working parents earning over £9,518/yr can claim 15 hours funded care per week during term time.'
        };
      } else {
        return {
          hours: 'Check Support Eligibility',
          type: 'Local Authority Support',
          details: 'You may qualify if receiving specified government benefits or family support.'
        };
      }
    } else if (childAge === '2y') {
      if (isWorking) {
        return {
          hours: '15 Free Hours',
          type: 'Working Parents 2-Year Entitlement',
          details: '15 hours funded sessional childcare per week across 38 term time weeks.'
        };
      } else {
        return {
          hours: '15 Free Hours',
          type: 'Supported 2-Year-Old Funding',
          details: 'Available for 2-year-olds if receiving support benefits, Disability Living Allowance, or income support.'
        };
      }
    } else {
      // 3-4 years
      if (isWorking) {
        return {
          hours: '30 Free Hours',
          type: 'Extended Entitlement for Working Parents',
          details: 'Eligible for up to 30 free hours per week (15 Universal + 15 Extended) during term time.'
        };
      } else {
        return {
          hours: '15 Free Hours',
          type: 'Universal Entitlement for ALL 3–4 Year Olds',
          details: 'Every child aged 3 & 4 qualifies for 15 free hours automatically, no income check needed.'
        };
      }
    }
  };

  const result = getFundingResult();

  return (
    <section id="funding" className="py-16 sm:py-24 bg-[#FAF8F5] relative overflow-hidden">
      
      {/* Decorative ambient background */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-[#E2EFE5]/50 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-[#FCECE6]/50 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <span className="text-xs font-bold tracking-[0.2em] text-[#3D684A] uppercase bg-[#E2EFE5] px-3.5 py-1.5 rounded-full inline-block mb-3">
            FUNDED CHILDCARE OPTIONS
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#2C322B]">
            Could Your Child Qualify for Funded Hours?
          </h2>
          <p className="text-base text-[#686F7D] mt-3">
            At Byaan Daycare in Leicester, we support government funding options to make high-quality early learning accessible for local families.
          </p>
        </div>

        {/* 4 Funding Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {FUNDING_OPTIONS.map((opt, idx) => (
            <div
              key={idx}
              className="bg-white rounded-3xl p-6 border border-[#E8E2D9] shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="inline-block mb-3">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#3D684A] bg-[#E2EFE5] px-2.5 py-1 rounded-full">
                    {opt.badge}
                  </span>
                </div>

                <h3 className="text-2xl font-serif font-bold text-[#2C322B] mb-1">
                  {opt.title}
                </h3>
                <p className="text-xs font-bold text-[#D96B50] mb-3">
                  {opt.targetAge}
                </p>

                <p className="text-xs text-[#525866] leading-relaxed mb-4">
                  {opt.description}
                </p>
              </div>

              <div className="pt-4 border-t border-[#F0EAE1] space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-[#2C322B]">
                  <Clock className="w-4 h-4 text-[#3D684A]" />
                  <span>{opt.hours} ({opt.termType})</span>
                </div>
                <p className="text-[11px] text-[#737A87]">
                  {opt.requirements}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Eligibility Quick Checker */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#E8E2D9] shadow-lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-6 space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold text-[#3D684A] uppercase tracking-wider">
                <Calculator className="w-4 h-4" />
                <span>Instant Parent Eligibility Tool</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#2C322B]">
                Check Your Entitlement in 2 Clicks
              </h3>
              <p className="text-sm text-[#686F7D]">
                Select your child's age group and your family working status to estimate your funded hours entitlement at Byaan Daycare:
              </p>

              {/* Controls */}
              <div className="space-y-4 pt-2">
                <div>
                  <label className="block text-xs font-bold text-[#2C322B] uppercase mb-2">
                    Child's Age Group
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      onClick={() => setChildAge('9m-2y')}
                      className={`py-2.5 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        childAge === '9m-2y'
                          ? 'bg-[#3D684A] text-white shadow-xs'
                          : 'bg-[#FAF8F5] text-[#525866] border border-[#E8E2D9] hover:bg-[#F0EAE1]'
                      }`}
                    >
                      9m – 2 Years
                    </button>
                    <button
                      onClick={() => setChildAge('2y')}
                      className={`py-2.5 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        childAge === '2y'
                          ? 'bg-[#3D684A] text-white shadow-xs'
                          : 'bg-[#FAF8F5] text-[#525866] border border-[#E8E2D9] hover:bg-[#F0EAE1]'
                      }`}
                    >
                      Eligible 2-Year-Olds
                    </button>
                    <button
                      onClick={() => setChildAge('3-4')}
                      className={`py-2.5 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        childAge === '3-4'
                          ? 'bg-[#3D684A] text-white shadow-xs'
                          : 'bg-[#FAF8F5] text-[#525866] border border-[#E8E2D9] hover:bg-[#F0EAE1]'
                      }`}
                    >
                      3 – 4 Years
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#2C322B] uppercase mb-2">
                    Working Status (Both parents or single parent working)
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => setIsWorking(true)}
                      className={`py-2.5 px-4 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        isWorking
                          ? 'bg-[#3D684A] text-white shadow-xs'
                          : 'bg-[#FAF8F5] text-[#525866] border border-[#E8E2D9] hover:bg-[#F0EAE1]'
                      }`}
                    >
                      Working Family (16+ hrs/wk)
                    </button>
                    <button
                      onClick={() => setIsWorking(false)}
                      className={`py-2.5 px-4 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        !isWorking
                          ? 'bg-[#3D684A] text-white shadow-xs'
                          : 'bg-[#FAF8F5] text-[#525866] border border-[#E8E2D9] hover:bg-[#F0EAE1]'
                      }`}
                    >
                      Non-working / Supported
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Eligibility Result Box */}
            <div className="lg:col-span-6 bg-[#FAF8F5] p-6 sm:p-8 rounded-2xl border border-[#E8E2D9] text-left space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E2EFE5] text-[#3D684A] text-xs font-bold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Estimated Result</span>
              </div>

              <div className="space-y-1">
                <span className="text-3xl sm:text-4xl font-serif font-bold text-[#2C322B]">
                  {result.hours}
                </span>
                <span className="block text-sm font-bold text-[#D96B50]">
                  {result.type}
                </span>
              </div>

              <p className="text-sm text-[#525866] leading-relaxed">
                {result.details}
              </p>

              <div className="pt-3 border-t border-[#E8E2D9] flex flex-wrap items-center gap-3">
                <button
                  onClick={onAskFundingClick}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#3D684A] hover:bg-[#2F5339] text-white text-xs font-bold uppercase tracking-wider transition-all shadow cursor-pointer"
                >
                  <span>Ask About Funding</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <span className="text-xs text-[#737A87]">
                  Tel: 0116 251 2530
                </span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
