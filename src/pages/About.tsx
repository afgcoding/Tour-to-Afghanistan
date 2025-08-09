import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { MapPin, Users, Award, Heart, Globe, Shield, Star } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const aboutHeroImages = [
  '/hero_video/farid-ershad-fffS2F9_qGw-unsplash.jpg',
  '/hero_video/farid-ershad-yFjNcbriorI-unsplash.jpg',
  '/hero_video/farid-ershad-kHYodJjUgzo-unsplash.jpg',
  '/hero_video/pexels-sulimansallehi-4117451.jpg',
  '/hero_video/pexels-qasimmirzaie-19127799.jpg',
  '/hero_video/pexels-qasimmirzaie-20091910.jpg',
  '/hero_video/pexels-mansour-ibrahim-218839-6050589.jpg',
  '/hero_video/pexels-qasimmirzaie-14768022.jpg',
  '/hero_video/pexels-sulimansallehi-3883319.jpg',
  '/hero_video/pexels-sulimansallehi-1484776.jpg',
  '/hero_video/pexels-mahdi-ansel-54157781-31736016.jpg',
  '/hero_video/qasim-mirzaie-izrU4buCzO4-unsplash.jpg',
  '/hero_video/patrick-hendry--HUe_KFNzqs-unsplash.jpg',
  '/hero_video/nasim-dadfar-P28_NVphFFU-unsplash.jpg'
];

// Images for CTA slider
const ctaImages = [
  '/hero_video/farid-ershad-fffS2F9_qGw-unsplash.jpg',
  '/hero_video/farid-ershad-yFjNcbriorI-unsplash.jpg',
  '/hero_video/farid-ershad-kHYodJjUgzo-unsplash.jpg',
  '/hero_video/pexels-sulimansallehi-4117451.jpg',
  '/hero_video/pexels-qasimmirzaie-19127799.jpg',
  '/hero_video/pexels-qasimmirzaie-20091910.jpg',
  '/hero_video/pexels-mansour-ibrahim-218839-6050589.jpg',
  '/hero_video/pexels-qasimmirzaie-14768022.jpg',
  '/hero_video/pexels-sulimansallehi-3883319.jpg',
  '/hero_video/pexels-sulimansallehi-1484776.jpg',
  '/hero_video/pexels-mahdi-ansel-54157781-31736016.jpg',
  '/hero_video/qasim-mirzaie-izrU4buCzO4-unsplash.jpg',
  '/hero_video/patrick-hendry--HUe_KFNzqs-unsplash.jpg',
  '/hero_video/nasim-dadfar-P28_NVphFFU-unsplash.jpg'
];

function About() {
  const navigate = useNavigate();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prevIndex) =>
        prevIndex === aboutHeroImages.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  // CTA image slider state
  const [ctaImageIndex, setCtaImageIndex] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => {
      setCtaImageIndex((prev) => prev === ctaImages.length - 1 ? 0 : prev + 1);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const stats = [
    { number: '500+', label: 'Happy Travelers', icon: Users },
    { number: '50+', label: 'Destinations', icon: MapPin },
    { number: '15+', label: 'Years Experience', icon: Award },
    { number: '98%', label: 'Satisfaction Rate', icon: Heart }
  ];

  const values = [
    {
      icon: Globe,
      title: 'Cultural Respect',
      description: 'We deeply respect and honor Afghan culture, traditions, and local communities.'
    },
    {
      icon: Shield,
      title: 'Safety First',
      description: 'Your safety is our top priority with comprehensive security measures and local expertise.'
    },
    {
      icon: Heart,
      title: 'Authentic Experiences',
      description: 'We provide genuine, immersive experiences that connect you with real Afghan life.'
    },
    {
      icon: Star,
      title: 'Excellence',
      description: 'We strive for excellence in every aspect of our service and tour experiences.'
    }
  ];

  const team = [
    {
      name: 'Ahmad Khan',
      role: 'Founder & CEO',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      bio: 'Born and raised in Kabul, Ahmad has dedicated his life to showcasing the beauty of Afghanistan to the world.',
      experience: '15+ years'
    },
    {
      name: 'Fatima Zahra',
      role: 'Head of Operations',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      bio: 'Fatima ensures every tour runs smoothly with her extensive knowledge of Afghan logistics and culture.',
      experience: '12+ years'
    },
    {
      name: 'Mohammad Hassan',
      role: 'Lead Tour Guide',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      bio: 'A certified guide with deep knowledge of Afghan history, culture, and hidden gems.',
      experience: '10+ years'
    },
    {
      name: 'Zahra Ahmadi',
      role: 'Cultural Coordinator',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      bio: 'Zahra specializes in creating authentic cultural experiences and community connections.',
      experience: '8+ years'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      {/* Hero Section - Image Slider */}
      <section className="relative min-h-[320px] md:min-h-[400px] py-20 flex items-center justify-center bg-gray-900 overflow-hidden">
        <div className="absolute inset-0 w-full h-full z-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentImageIndex}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1, ease: 'easeInOut' }}
              className="w-full h-full bg-cover bg-center bg-no-repeat"
              style={{ backgroundImage: `url(${aboutHeroImages[currentImageIndex].startsWith('/') ? aboutHeroImages[currentImageIndex] : '/' + aboutHeroImages[currentImageIndex]})` }}
            />
          </AnimatePresence>
        </div>
        <div className="absolute inset-0 z-10 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />
        <div className="relative z-20 container-max section-padding text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-white drop-shadow-lg">
            About
            <span className="text-transparent bg-gradient-to-r from-white to-afghan-gold-200 bg-clip-text"> xPlore</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto mb-6 drop-shadow">
            We're passionate about sharing the beauty, culture, and hospitality of Afghanistan with the world
          </p>
          <Button size="lg" className="btn-primary text-lg px-8 py-3" onClick={() => navigate('/about')}>
            Explore Our Story
          </Button>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-white">
        <div className="container-max section-padding">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Story</h2>
              <div className="space-y-4 text-lg text-gray-600">
                <p>
                  Founded in 2009, xPlore Afghanistan was born from a deep love for our homeland and a desire to share its incredible beauty with the world. What started as a small local tour company has grown into Afghanistan's premier travel experience provider.
                </p>
                <p>
                  We believe that Afghanistan is one of the world's most misunderstood destinations. Beyond the headlines, there lies a land of breathtaking mountains, ancient history, rich culture, and some of the most hospitable people you'll ever meet.
                </p>
                <p>
                  Our mission is to provide safe, authentic, and transformative travel experiences that not only showcase Afghanistan's beauty but also contribute to local communities and help rebuild the country's tourism industry.
                </p>
              </div>
            </div>
            <div className="relative">
              <img
                src="/hero_video/pexels-sulimansallehi-4117451.jpg"
                alt="Afghanistan landscape"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-lg">
                <div className="text-3xl font-bold text-afghan-blue-600">15+</div>
                <div className="text-gray-600">Years of Experience</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-gradient-to-r from-afghan-blue-50 to-afghan-gold-50">
        <div className="container-max section-padding">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="flex justify-center mb-4">
                  <div className="w-16 h-16 bg-afghan-blue-600 rounded-full flex items-center justify-center">
                    <stat.icon className="w-8 h-8 text-white" />
                  </div>
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">{stat.number}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-white">
        <div className="container-max section-padding">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Values</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              These core values guide everything we do and shape the experiences we create
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="text-center p-6 hover:shadow-lg transition-shadow duration-300">
                <div className="flex justify-center mb-4">
                  <div className="w-16 h-16 bg-afghan-blue-100 rounded-full flex items-center justify-center">
                    <value.icon className="w-8 h-8 text-afghan-blue-600" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Our Team */}
      <section className="py-20 bg-gray-50">
        <div className="container-max section-padding">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Meet Our Team</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Our passionate team of Afghan travel experts is here to make your journey unforgettable
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <Card key={index} className="text-center overflow-hidden hover:shadow-lg transition-shadow duration-300">
                <div className="relative">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-64 object-cover"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                    <h3 className="text-white font-bold text-lg">{member.name}</h3>
                    <p className="text-afghan-gold-200 text-sm">{member.role}</p>
                  </div>
                </div>
                <CardContent className="p-6">
                  <Badge variant="secondary" className="mb-3">
                    {member.experience} Experience
                  </Badge>
                  <p className="text-gray-600 text-sm">{member.bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="container-max section-padding">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Why Choose xPlore Afghanistan?</h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-afghan-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Shield className="w-6 h-6 text-afghan-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Safety & Security</h3>
                    <p className="text-gray-600">Comprehensive security measures and local expertise ensure your safety throughout your journey.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-afghan-gold-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Users className="w-6 h-6 text-afghan-gold-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Local Expertise</h3>
                    <p className="text-gray-600">Our team of local experts knows every corner of Afghanistan and its rich cultural heritage.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-afghan-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Heart className="w-6 h-6 text-afghan-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Authentic Experiences</h3>
                    <p className="text-gray-600">We provide genuine, immersive experiences that connect you with real Afghan life and culture.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-afghan-gold-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Award className="w-6 h-6 text-afghan-gold-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Award-Winning Service</h3>
                    <p className="text-gray-600">Recognized for excellence in tourism and cultural preservation in Afghanistan.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src="/hero_video/17ae2b2b7a502afdfd01fb45e2d6114b.jpg"
                alt="Team working"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-lg">
                <div className="text-3xl font-bold text-afghan-gold-600">98%</div>
                <div className="text-gray-600">Satisfaction Rate</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section with Image Slider */}
      <section className="relative py-20 text-white overflow-hidden">
        <div className="absolute inset-0 w-full h-full z-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={ctaImageIndex}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1, ease: 'easeInOut' }}
              className="w-full h-full bg-cover bg-center bg-no-repeat"
              style={{ backgroundImage: `url(${ctaImages[ctaImageIndex].startsWith('/') ? ctaImages[ctaImageIndex] : '/' + ctaImages[ctaImageIndex]})` }}
            />
          </AnimatePresence>
        </div>
        <div className="absolute inset-0 z-10 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
        <div className="relative z-20 container-max section-padding text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Explore Afghanistan?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Join us on an unforgettable journey through one of the world's most fascinating destinations
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="btn-secondary text-lg px-8 py-3" onClick={() => navigate('/tours')}>
              Browse Our Tours
            </Button>
            <Button size="lg" variant="outline" className="text-white border-white hover:bg-white hover:text-afghan-blue-600 text-green-500 text-lg px-8 py-3" onClick={() => navigate('/contact')}>
              Contact Us
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default About; 