import React, { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar, Clock, Users, Star, MapPin, Heart, Share2 } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle, DrawerClose } from '@/components/ui/drawer';
import { useToast } from '@/hooks/use-toast';

const provinceOptions = [
  'Kabul',
  'Herat',
  'Bamyan',
  'Mazar-e-Sharif',
  'Panjshir',
  'Jalalabad',
];

const backendBaseUrl = 'http://127.0.0.1:8000/storage/';

const Tours = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedDuration, setSelectedDuration] = useState('all');
  const { toast } = useToast();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedTour, setSelectedTour] = useState(null);
  const [form, setForm] = useState({
    province: '',
    date: '',
    guests: '1',
    package: '',
  });
  const [submitting, setSubmitting] = useState(false);

  const [tours, setTours] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchTours = async () => {
      setLoading(true);
      setError('');
      try {
        const response = await fetch('http://127.0.0.1:8000/api/tours');
        if (!response.ok) throw new Error('Failed to fetch tours');
        const responseData = await response.json();
        // Handle both direct array and wrapped data structure
        const data = responseData.data || responseData;
        setTours(Array.isArray(data) ? data : []);
      } catch (err) {
        setError('Could not load tours. Please check your backend API.');
      } finally {
        setLoading(false);
      }
    };
    fetchTours();
  }, []);

  const filteredTours = tours.filter(tour => {
    const matchesSearch = tour.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         tour.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || tour.category === selectedCategory;
    const matchesDuration = selectedDuration === 'all' || tour.duration.includes(selectedDuration);
    
    return matchesSearch && matchesCategory && matchesDuration;
  });

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'bg-green-100 text-green-800';
      case 'Moderate': return 'bg-yellow-100 text-yellow-800';
      case 'Challenging': return 'bg-orange-100 text-orange-800';
      case 'Expert': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getImageSrc = (image) => {
    if (!image) return '/placeholder.svg';
    if (image.startsWith('http://') || image.startsWith('https://') || image.startsWith('/')) {
      return image;
    }
    return backendBaseUrl + image;
  };

  const openBooking = (tour) => {
    setSelectedTour(tour);
    setForm({
      province: '',
      date: '',
      guests: '1',
      package: tour.name,
    });
    setDrawerOpen(true);
  };

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    const formData = { 
      ...form,
    };
    try {
      const response = await fetch('http://127.0.0.1:8000/api/table-bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (response.ok) {
        const result = await response.json();
        toast({
          title: 'Booking Confirmed!',
          description: `Your booking for ${form.package} was submitted successfully. We will contact you soon!`,
        });
        setDrawerOpen(false);
      } else {
        const errorData = await response.json();
        toast({
          title: 'Error',
          description: errorData.message || 'Failed to submit booking',
          variant: 'destructive',
        });
      }
    } catch (error) {
      toast({
        title: 'Network Error',
        description: 'Please make sure the backend server is running on port 8000',
        variant: 'destructive',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Hero Section - Modern with Background Image */}
      <section className="relative min-h-[320px] md:min-h-[400px] py-20 flex items-center justify-center bg-gray-900 overflow-hidden">
        <div className="absolute inset-0 w-full h-full z-0 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: "url('/hero_video/pexels-sulimansallehi-3883319.jpg')" }} />
        <div className="absolute inset-0 z-10 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />
        <div className="relative z-20 container-max section-padding text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-white drop-shadow-lg">
            Afghan Tour
            <span className="text-transparent bg-gradient-to-r from-white to-afghan-gold-200 bg-clip-text"> Packages</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto mb-6 drop-shadow">
            Experience the beauty and culture of Afghanistan with our carefully curated tour packages
          </p>
        </div>
      </section>

      {/* Filters Section */}
      <section className="py-12 bg-white">
        <div className="container-max section-padding">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex flex-col md:flex-row gap-4 flex-1">
              <div className="relative flex-1">
                <Input
                  placeholder="Search tours..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-full md:w-48">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="Cultural">Cultural</SelectItem>
                  <SelectItem value="Adventure">Adventure</SelectItem>
                  <SelectItem value="Urban">Urban</SelectItem>
                </SelectContent>
              </Select>
              <Select value={selectedDuration} onValueChange={setSelectedDuration}>
                <SelectTrigger className="w-full md:w-48">
                  <SelectValue placeholder="Duration" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Durations</SelectItem>
                  <SelectItem value="3 days">3 days</SelectItem>
                  <SelectItem value="5 days">5 days</SelectItem>
                  <SelectItem value="6 days">6 days</SelectItem>
                  <SelectItem value="7 days">7 days</SelectItem>
                  <SelectItem value="12 days">12 days</SelectItem>
                  <SelectItem value="14 days">14 days</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </section>

      {/* Tours Grid */}
      <section className="py-20">
        <div className="container-max section-padding">
          {loading && (
            <div className="text-center py-20 text-lg text-gray-500">Loading tours...</div>
          )}
          {error && (
            <div className="text-center py-20 text-lg text-red-500">{error}</div>
          )}
          {!loading && !error && (
            <>
              <div className="mb-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-2">
                  {filteredTours.length} Tours Available
                </h2>
                <p className="text-gray-600">
                  Choose from our selection of amazing tour packages
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {filteredTours.map((tour, index) => (
                  <Card 
                    key={tour.id} 
                    className={`group cursor-pointer overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 ${
                      tour.featured ? 'ring-2 ring-afghan-gold-500' : ''
                    }`}
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="relative overflow-hidden">
                      <img
                        src={getImageSrc(tour.image)}
                        alt={tour.name}
                        className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700"
                        onError={e => {
                          const target = e.target as HTMLImageElement;
                          if (target.src !== window.location.origin + '/placeholder.svg') {
                            target.src = '/placeholder.svg';
                          }
                        }}
                      />
                      {/* Gradient Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                      {/* Featured Badge */}
                      {tour.featured && (
                        <div className="absolute top-4 left-4">
                          <Badge className="bg-afghan-gold-500 text-white">
                            Featured
                          </Badge>
                        </div>
                      )}
                      {/* Price */}
                      <div className="absolute bottom-4 left-4">
                        <div className="text-white">
                          <div className="text-2xl font-bold">{tour.price}</div>
                          <div className="text-sm line-through opacity-75">{tour.originalPrice}</div>
                        </div>
                      </div>
                      {/* Rating */}
                      <div className="absolute top-4 right-4 flex items-center bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full">
                        <Star className="w-4 h-4 text-afghan-gold-500 fill-current" />
                        <span className="text-sm font-semibold ml-1">{tour.rating}</span>
                      </div>
                      {/* Action Buttons */}
                    </div>
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-3">
                        <h3 className="text-xl font-bold text-gray-900">{tour.name}</h3>
                        <Badge className={getDifficultyColor(tour.difficulty)}>
                          {tour.difficulty}
                        </Badge>
                      </div>
                      <p className="text-gray-600 mb-4 line-clamp-2">{tour.description}</p>
                      {/* Tour Details */}
                      <div className="grid grid-cols-2 gap-4 mb-4">
                        <div className="flex items-center text-gray-500">
                          <Clock className="w-4 h-4 mr-2" />
                          <span className="text-sm">{tour.duration}</span>
                        </div>
                        <div className="flex items-center text-gray-500">
                          <Users className="w-4 h-4 mr-2" />
                          <span className="text-sm">{tour.groupSize}</span>
                        </div>
                      </div>
                      {/* Highlights */}
                      <div className="mb-4">
                        <h4 className="text-sm font-semibold text-gray-900 mb-2">Highlights:</h4>
                        <div className="flex flex-wrap gap-1">
                          {tour.highlights && tour.highlights.slice(0, 3).map((highlight, idx) => (
                            <Badge key={idx} variant="secondary" className="text-xs">
                              {highlight}
                            </Badge>
                          ))}
                          {tour.highlights && tour.highlights.length > 3 && (
                            <Badge variant="secondary" className="text-xs">
                              +{tour.highlights.length - 3} more
                            </Badge>
                          )}
                        </div>
                      </div>
                      {/* Reviews */}
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center">
                          <Star className="w-4 h-4 text-afghan-gold-500 fill-current" />
                          <span className="text-sm font-semibold ml-1">{tour.rating}</span>
                          <span className="text-sm text-gray-500 ml-1">({tour.reviews} reviews)</span>
                        </div>
                      </div>
                      <Button className="w-full btn-primary group-hover:bg-afghan-blue-600 transition-colors duration-200" onClick={() => openBooking(tour)}>
                        <MapPin className="w-4 h-4 mr-2" />
                        Book This Tour
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
              {filteredTours.length === 0 && (
                <div className="text-center py-20">
                  <div className="text-gray-400 mb-4">
                    <MapPin className="w-16 h-16 mx-auto" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">No tours found</h3>
                  <p className="text-gray-600">Try adjusting your search criteria or filters</p>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      <Footer />

      <Drawer open={drawerOpen} onOpenChange={setDrawerOpen}>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>Book Tour</DrawerTitle>
            <DrawerClose className="absolute right-4 top-4" />
          </DrawerHeader>
          <form className="space-y-4 p-4" onSubmit={handleSubmit}>
            <div>
              <label className="block text-sm font-medium mb-1">Province</label>
              <Select value={form.province} onValueChange={v => handleChange('province', v)}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select province" />
                </SelectTrigger>
                <SelectContent>
                  {provinceOptions.map((prov) => (
                    <SelectItem key={prov} value={prov}>{prov}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Travel Date</label>
              <Input type="date" className="w-full" value={form.date} onChange={e => handleChange('date', e.target.value)} required />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Guests</label>
              <Select value={form.guests} onValueChange={v => handleChange('guests', v)}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Guests" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">1 Guest</SelectItem>
                  <SelectItem value="2">2 Guests</SelectItem>
                  <SelectItem value="3">3 Guests</SelectItem>
                  <SelectItem value="4+">4+ Guests</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Tour Package</label>
              <Input type="text" className="w-full" value={form.package} readOnly />
            </div>
            <Button type="submit" className="btn-primary w-full flex items-center justify-center" disabled={submitting}>
              <Calendar className="w-4 h-4 mr-2" />
              {submitting ? 'Booking...' : 'Book Now'}
            </Button>
          </form>
        </DrawerContent>
      </Drawer>
    </div>
  );
};

export default Tours; 