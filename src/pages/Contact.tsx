import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { MapPin, Phone, Mail, Clock, MessageCircle, Send } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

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

const Contact = () => {
  const navigate = useNavigate();
  const [ctaImageIndex, setCtaImageIndex] = React.useState(0);
  React.useEffect(() => {
    const timer = setInterval(() => {
      setCtaImageIndex((prev) => prev === ctaImages.length - 1 ? 0 : prev + 1);
    }, 5000);
    return () => clearInterval(timer);
  }, []);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    inquiryType: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');
  const [submitError, setSubmitError] = useState('');

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitMessage('');
    setSubmitError('');
    
    try {
      const response = await fetch('http://127.0.0.1:8000/api/contacts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (response.ok) {
        setSubmitMessage('Your message has been sent successfully! We will contact you soon.');
        setFormData({
          name: '',
          email: '',
          phone: '',
          subject: '',
          message: '',
          inquiryType: ''
        });
      } else {
        const errorData = await response.json();
        setSubmitError(errorData.message || 'Failed to send your message. Please try again.');
      }
    } catch (error) {
      setSubmitError('Network error. Please check your connection or try again later.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Visit Us',
      details: ['Kabul, Afghanistan', 'Main Office: Street 15, District 1'],
      color: 'text-afghan-blue-600'
    },
    {
      icon: Phone,
      title: 'Call Us',
      details: ['+93 70 123 4567', '+93 70 987 6543'],
      color: 'text-afghan-gold-600'
    },
    {
      icon: Mail,
      title: 'Email Us',
      details: ['info@xplore-afghanistan.com', 'bookings@xplore-afghanistan.com'],
      color: 'text-afghan-blue-600'
    },
    {
      icon: Clock,
      title: 'Business Hours',
      details: ['Monday - Friday: 9:00 AM - 6:00 PM', 'Saturday: 9:00 AM - 4:00 PM'],
      color: 'text-afghan-gold-600'
    }
  ];

  const faqs = [
    {
      question: 'Is it safe to travel to Afghanistan?',
      answer: 'We prioritize your safety above all else. Our tours are carefully planned with comprehensive security measures, local expertise, and up-to-date information about current conditions.'
    },
    {
      question: 'What documents do I need to visit Afghanistan?',
      answer: 'You will need a valid passport and an Afghan visa. We can assist you with the visa application process and provide guidance on required documentation.'
    },
    {
      question: 'What is included in your tour packages?',
      answer: 'Our tour packages typically include accommodation, transportation, meals, local guides, and entrance fees to attractions. Specific inclusions vary by package.'
    },
    {
      question: 'Can I customize my tour itinerary?',
      answer: 'Yes! We offer customizable tours to meet your specific interests and requirements. Contact us to discuss your preferences.'
    },
    {
      question: 'What is the best time to visit Afghanistan?',
      answer: 'The best time to visit depends on your destination. Spring (March-May) and Fall (September-November) generally offer the most pleasant weather for most regions.'
    },
    {
      question: 'Do you provide airport transfers?',
      answer: 'Yes, we provide airport transfers as part of our tour packages. We ensure safe and comfortable transportation from the moment you arrive.'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Hero Section */}
      <section className="relative min-h-[320px] md:min-h-[400px] py-20 flex items-center justify-center bg-gray-900 overflow-hidden">
        <div className="absolute inset-0 w-full h-full z-0 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: "url('/hero_video/pexels-sulimansallehi-4117451.jpg')" }} />
        <div className="absolute inset-0 z-10 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />
        <div className="relative z-20 container-max section-padding text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-white drop-shadow-lg">Contact Us</h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto mb-6 drop-shadow">We'd love to hear from you! Reach out with your questions, comments, or booking inquiries.</p>
          <Button size="lg" className="btn-primary text-lg px-8 py-3" onClick={() => navigate('/tours')}>
            Browse Our Tours
          </Button>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-20 bg-white">
        <div className="container-max section-padding">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {contactInfo.map((info, index) => (
              <Card key={index} className="text-center p-6 hover:shadow-lg transition-shadow duration-300">
                <div className="flex justify-center mb-4">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center">
                    <info.icon className={`w-8 h-8 ${info.color}`} />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{info.title}</h3>
                <div className="space-y-1">
                  {info.details.map((detail, idx) => (
                    <p key={idx} className="text-gray-600">{detail}</p>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Map */}
      <section className="py-20">
        <div className="container-max section-padding">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Send Us a Message</h2>
              <p className="text-gray-600 mb-8">
                Have questions about our tours or need help planning your trip? Fill out the form below and we'll get back to you within 24 hours.
              </p>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                {submitMessage && (
                  <div className="text-green-600 text-center font-semibold">{submitMessage}</div>
                )}
                {submitError && (
                  <div className="text-red-600 text-center font-semibold">{submitError}</div>
                )}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name *
                    </label>
                    <Input
                      required
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      placeholder="Enter your full name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address *
                    </label>
                    <Input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      placeholder="Enter your email"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number
                    </label>
                    <Input
                      value={formData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      placeholder="Enter your phone number"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Inquiry Type *
                    </label>
                    <Select value={formData.inquiryType} onValueChange={(value) => handleInputChange('inquiryType', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select inquiry type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="general">General Inquiry</SelectItem>
                        <SelectItem value="booking">Tour Booking</SelectItem>
                        <SelectItem value="custom">Custom Tour</SelectItem>
                        <SelectItem value="support">Customer Support</SelectItem>
                        <SelectItem value="partnership">Partnership</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Subject *
                  </label>
                  <Input
                    required
                    value={formData.subject}
                    onChange={(e) => handleInputChange('subject', e.target.value)}
                    placeholder="Enter subject"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Message *
                  </label>
                  <Textarea
                    required
                    value={formData.message}
                    onChange={(e) => handleInputChange('message', e.target.value)}
                    placeholder="Tell us about your inquiry..."
                    rows={6}
                  />
                </div>

                <Button 
                  type="submit" 
                  className="w-full btn-primary text-lg py-3"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4 mr-2" />
                      Send Message
                    </>
                  )}
                </Button>
              </form>
            </div>

            {/* Map & Additional Info */}
            <div className="space-y-8">
              {/* Map Placeholder */}
              <Card className="overflow-hidden">
                <div className="h-64 bg-gray-200 flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600">Interactive Map Coming Soon</p>
                    <p className="text-sm text-gray-500">Kabul, Afghanistan</p>
                  </div>
                </div>
              </Card>

              {/* Quick Contact */}
              <Card className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Need Immediate Assistance?</h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <Phone className="w-5 h-5 text-afghan-blue-600" />
                    <div>
                      <div className="font-semibold">Call Us</div>
                      <div className="text-gray-600">+93 70 123 4567</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <MessageCircle className="w-5 h-5 text-afghan-gold-600" />
                    <div>
                      <div className="font-semibold">WhatsApp</div>
                      <div className="text-gray-600">+93 70 123 4567</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Mail className="w-5 h-5 text-afghan-blue-600" />
                    <div>
                      <div className="font-semibold">Email</div>
                      <div className="text-gray-600">info@xplore-afghanistan.com</div>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="container-max section-padding">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Find answers to common questions about traveling to Afghanistan
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {faqs.map((faq, index) => (
              <Card key={index} className="p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-3">{faq.question}</h3>
                <p className="text-gray-600">{faq.answer}</p>
              </Card>
            ))}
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
          <h2 className="text-4xl font-bold mb-6">Ready to Start Your Journey?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Don't wait to experience the beauty and culture of Afghanistan. Contact us today to begin planning your adventure.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="btn-secondary text-lg px-8 py-3" onClick={() => navigate('/tours')}>
              Browse Our Tours
            </Button>
            <Button size="lg" variant="outline" className="text-white border-white hover:bg-white hover:text-afghan-blue-600 text-lg px-8 py-3" onClick={() => navigate('/public/hero_video/placeholder.svg')}>
              Download Brochure
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact; 