
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { MapPin, Mail } from 'lucide-react';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically handle the newsletter subscription
    console.log('Newsletter subscription:', email);
    setIsSubscribed(true);
    setEmail('');
    
    // Reset after 3 seconds
    setTimeout(() => setIsSubscribed(false), 3000);
  };

  return (
    <section className="py-20 bg-gradient-to-r from-afghan-blue-600 to-afghan-blue-700">
      <div className="container-max section-padding">
        <Card className="max-w-4xl mx-auto bg-white/95 backdrop-blur-sm rounded-3xl p-12 shadow-2xl">
          <div className="text-center">
            {/* Icon */}
            <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-afghan-gold-400 to-afghan-gold-600 rounded-full flex items-center justify-center">
              <Mail className="w-8 h-8 text-white" />
            </div>

            {/* Heading */}
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Stay Updated with
              <span className="text-transparent bg-gradient-to-r from-afghan-blue-600 to-afghan-gold-600 bg-clip-text"> Afghan Tours</span>
            </h2>

            {/* Description */}
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Get exclusive tour offers, travel tips, and updates about new destinations in Afghanistan. 
              Be the first to know about special packages and cultural events.
            </p>

            {/* Newsletter Form */}
            <form onSubmit={handleSubmit} className="max-w-md mx-auto">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1">
                  <Input
                    type="email"
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="h-12 px-4 text-base border-2 border-gray-200 focus:border-afghan-blue-500 rounded-xl"
                  />
                </div>
                <Button 
                  type="submit" 
                  size="lg"
                  className="btn-primary h-12 px-8 text-base whitespace-nowrap"
                  disabled={isSubscribed}
                >
                  {isSubscribed ? (
                    <>
                      <MapPin className="w-5 h-5 mr-2" />
                      Subscribed!
                    </>
                  ) : (
                    <>
                      <Mail className="w-5 h-5 mr-2" />
                      Subscribe Now
                    </>
                  )}
                </Button>
              </div>
            </form>

            {/* Success Message */}
            {isSubscribed && (
              <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-xl">
                <p className="text-green-700 font-medium">
                  Thank you for subscribing! You'll receive the latest updates about Afghan tours.
                </p>
              </div>
            )}

            {/* Benefits */}
            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="w-12 h-12 mx-auto mb-3 bg-afghan-blue-50 rounded-full flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-afghan-blue-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Exclusive Offers</h3>
                <p className="text-gray-600 text-sm">Get special discounts on tour packages</p>
              </div>
              <div>
                <div className="w-12 h-12 mx-auto mb-3 bg-afghan-gold-50 rounded-full flex items-center justify-center">
                  <Mail className="w-6 h-6 text-afghan-gold-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Travel Tips</h3>
                <p className="text-gray-600 text-sm">Insider knowledge for your Afghan adventure</p>
              </div>
              <div>
                <div className="w-12 h-12 mx-auto mb-3 bg-afghan-earth-50 rounded-full flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-afghan-earth-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">New Destinations</h3>
                <p className="text-gray-600 text-sm">Be first to explore newly available locations</p>
              </div>
            </div>

            {/* Privacy Note */}
            <p className="mt-8 text-sm text-gray-500">
              We respect your privacy. Unsubscribe at any time. No spam, we promise.
            </p>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default Newsletter;
