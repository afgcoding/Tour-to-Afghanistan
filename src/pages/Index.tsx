import React from 'react';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Destinations from '@/components/Destinations';
import WhyChooseUs from '@/components/WhyChooseUs';
import PopularPackages from '@/components/PopularPackages';
import Testimonials from '@/components/Testimonials';
import Newsletter from '@/components/Newsletter';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <Destinations />
      <WhyChooseUs />
      <PopularPackages />
      <Testimonials />
      <Newsletter />
      <Footer />
    </div>
  );
};

export default Index;
