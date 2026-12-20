'use client';

import React, { useCallback, useRef, useState } from 'react';
import { LanguageProvider, useLanguage } from '@/context/LanguageContext';
import { SiteHeader } from '@/components/layout/SiteHeader';
import CinematicHero from '@/components/hero/CinematicHero';
import StackingAbout from '@/components/sections/StackingAbout';
import ServicesSection from '@/components/sections/ServicesSection';
import PropertiesSection from '@/components/sections/PropertiesSection';
import AmenitiesSection from '@/components/sections/AmenitiesSection';
import WhyChooseUsSection from '@/components/sections/WhyChooseUsSection';
import LocationSection from '@/components/sections/LocationSection';
import TestimonialsSection from '@/components/sections/TestimonialsSection';
import ContactSection from '@/components/sections/ContactSection';
import Footer from '@/components/sections/Footer';
import {
  FloorPlanModal,
  PropertyModal,
  ServiceModal,
} from '@/components/modals/Modals';
import { PROPERTIES, type PropertyListing } from '@/data/properties';
import type { ServiceItem } from '@/data/services';
import type { AmenityItem } from '@/data/amenities';

function AddisHeightsContent() {
  const { locale } = useLanguage();
  const [floorPlansOpen, setFloorPlansOpen] = useState(false);

  const [activeProperty, setActiveProperty] = useState<PropertyListing | null>(null);
  const [activeService, setActiveService] = useState<ServiceItem | null>(null);

  const [selectedPropertyId, setSelectedPropertyId] = useState<string>(PROPERTIES[0].id);
  const [selectedInquiryContext, setSelectedInquiryContext] = useState<string>('');

  const jumpToTimeRef = useRef<((t: number) => void) | null>(null);

  const registerJumpToTime = useCallback((fn: (t: number) => void) => {
    jumpToTimeRef.current = fn;
  }, []);

  const navigateToSection = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (!target) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
  }, []);

  const handleBookProperty = useCallback(
    (property: PropertyListing) => {
      setSelectedPropertyId(property.id);
      setSelectedInquiryContext(`${property.name[locale]} (${property.level[locale]})`);
      navigateToSection('contact');
    },
    [locale, navigateToSection]
  );

  const handleScheduleService = useCallback(
    (service: ServiceItem) => {
      setSelectedInquiryContext(
        `${service.title[locale]} — ${service.consultationPrompt[locale]}`
      );
      navigateToSection('contact');
    },
    [locale, navigateToSection]
  );

  const handleInquireAmenity = useCallback(
    (amenity: AmenityItem) => {
      setSelectedInquiryContext(`${amenity.title[locale]} (${amenity.floorLevel[locale]})`);
      navigateToSection('contact');
    },
    [locale, navigateToSection]
  );

  const handleJumpToRide = useCallback((t = 0) => {
    if (jumpToTimeRef.current) {
      jumpToTimeRef.current(t);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Single Shared Global Header across Hero + All Sections */}
      <SiteHeader
        onNavigateSection={navigateToSection}
        onJumpToTop={() => handleJumpToRide(0)}
        onOpenFloorPlans={() => setFloorPlansOpen(true)}
      />

      <main className="flex-1">
        {/* 1. Cinematic Hero */}
        <CinematicHero
          onNavigateSection={navigateToSection}
          onOpenFloorPlans={() => setFloorPlansOpen(true)}
          onRegisterJumpToTime={registerJumpToTime}
        />

        {/* 2. Stacking About Us (Immediate continuation after Cinematic Hero) */}
        <StackingAbout onContactClick={() => navigateToSection('contact')} />

        {/* Subsequent homepage sections sit above pinned card layers during outro curtain */}
        <div className="relative z-20">
          {/* 3. Our Services */}
          <ServicesSection onSelectService={(srv) => setActiveService(srv)} />

          {/* 4. Featured Properties */}
          <PropertiesSection
            onViewDetails={(prop) => setActiveProperty(prop)}
            onBookViewing={handleBookProperty}
          />

          {/* 5. Amenities */}
          <AmenitiesSection onInquireAmenity={handleInquireAmenity} />

          {/* 6. Why Choose Us */}
          <WhyChooseUsSection />

          {/* 7. Location */}
          <LocationSection
            onBookDirectionsTour={() => {
              setSelectedInquiryContext(
                locale === 'am' ? 'የአካባቢ እና የቦታ ጉብኝት ጥያቄ' : 'Location & Site Briefing Request'
              );
              navigateToSection('contact');
            }}
          />

          {/* 8. Testimonials */}
          <TestimonialsSection />

          {/* 9. Contact & Appointment Booking */}
          <ContactSection
            selectedPropertyId={selectedPropertyId}
            selectedInquiryContext={selectedInquiryContext}
            onPropertyIdChange={setSelectedPropertyId}
          />
        </div>
      </main>

      {/* 10. Footer */}
      <div className="relative z-20">
        <Footer
          onNavigateSection={navigateToSection}
          onSelectProperty={(prop) => setActiveProperty(prop)}
          onSelectService={(srv) => setActiveService(srv)}
          onReplayHero={() => handleJumpToRide(0)}
        />
      </div>

      {/* Accessible Modals */}
      <PropertyModal
        property={activeProperty}
        onClose={() => setActiveProperty(null)}
        onBookViewing={handleBookProperty}
        onJumpToRideTime={handleJumpToRide}
      />

      <ServiceModal
        service={activeService}
        onClose={() => setActiveService(null)}
        onScheduleService={handleScheduleService}
      />

      <FloorPlanModal
        open={floorPlansOpen}
        onClose={() => setFloorPlansOpen(false)}
        onJumpToRideTime={handleJumpToRide}
        onSelectProperty={(prop) => setActiveProperty(prop)}
      />
    </div>
  );
}

export default function HaldenPeaksApp() {
  return (
    <LanguageProvider>
      <AddisHeightsContent />
    </LanguageProvider>
  );
}
