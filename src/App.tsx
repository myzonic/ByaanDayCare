import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { InfoStrip } from './components/InfoStrip';
import { AboutSection } from './components/AboutSection';
import { WhyChooseUs } from './components/WhyChooseUs';
import { ChildcareSection } from './components/ChildcareSection';
import { FundedChildcare } from './components/FundedChildcare';
import { LifeAtByaan } from './components/LifeAtByaan';
import { DayAtByaan } from './components/DayAtByaan';
import { ParentInfoAccordion } from './components/ParentInfoAccordion';
import { ContactEnquiry } from './components/ContactEnquiry';
import { Footer } from './components/Footer';
import { BottomNavStrip } from './components/BottomNavStrip';

export default function App() {
  const scrollToContact = () => {
    const contactElement = document.getElementById('contact');
    if (contactElement) {
      contactElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const scrollToWhyUs = () => {
    const element = document.getElementById('why-us');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#2C322B] flex flex-col font-sans selection:bg-[#3D684A] selection:text-white">
      {/* Navigation Header */}
      <Header onEnquireClick={scrollToContact} />

      {/* Main Content Sections */}
      <main className="flex-grow">
        {/* 1. Hero Section */}
        <Hero
          onEnquireClick={scrollToContact}
          onExploreClick={scrollToWhyUs}
        />

        {/* 2. Quick Information Bar */}
        <InfoStrip />

        {/* 3. About Byaan Daycare */}
        <AboutSection onDiscoverClick={scrollToWhyUs} />

        {/* 4. Why Families Choose Us */}
        <WhyChooseUs />

        {/* 5. Our Childcare Age Groups */}
        <ChildcareSection onEnquireClick={scrollToContact} />

        {/* 6. Funded Childcare & Eligibility Calculator */}
        <FundedChildcare onAskFundingClick={scrollToContact} />

        {/* 7. Life At Byaan Gallery */}
        <LifeAtByaan />

        {/* 8. A Day at Byaan Interactive Timeline */}
        <DayAtByaan />

        {/* 9. Parent Information Accordion / FAQ */}
        <ParentInfoAccordion />

        {/* 10. Contact & Enquiry Form */}
        <ContactEnquiry />
      </main>

      {/* Footer */}
      <Footer />

      {/* Mobile Sticky Contact & Quick Bar */}
      <BottomNavStrip onEnquireClick={scrollToContact} />
    </div>
  );
}
