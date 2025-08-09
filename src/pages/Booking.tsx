import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar, MapPin, Clock, Star, ArrowLeft } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useNavigate } from 'react-router-dom';

const provinceDetails = {
  Kabul: {
    name: 'Kabul',
    description: 'Kabul, the vibrant capital of Afghanistan, offers a unique blend of ancient history and modern culture. Explore bustling bazaars, historic mosques, and scenic mountain views.',
    attractions: ["Babur's Gardens", 'National Museum', 'Shah-Do Shamshira Mosque', 'Bala Hissar Fortress'],
    image: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    map: 'https://www.openstreetmap.org/export/embed.html?bbox=69.0762%2C34.4826%2C69.3131%2C34.6176&layer=mapnik',
  },
  Herat: {
    name: 'Herat',
    description: 'Herat, the Pearl of Khorasan, is known for its stunning citadel, ancient mosques, and vibrant arts scene.',
    attractions: ['Herat Citadel', 'Friday Mosque', 'Gawhar Shad Mausoleum', 'Pottery Workshops'],
    image: 'https://images.unsplash.com/photo-1426604966848-d7adac402bff?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    map: 'https://www.openstreetmap.org/export/embed.html?bbox=62.1500%2C34.3300%2C62.2500%2C34.4000&layer=mapnik',
  },
  Bamyan: {
    name: 'Bamyan',
    description: 'Bamyan is famous for its ancient Buddha statues and the breathtaking Band-e-Amir lakes.',
    attractions: ['Buddha Niches', 'Band-e-Amir National Park', 'Shahr-e Gholghola', 'Dragon Valley'],
    image: 'https://images.unsplash.com/photo-1482938289607-e9573fc25ebb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    map: 'https://www.openstreetmap.org/export/embed.html?bbox=67.8000%2C34.8000%2C67.9000%2C34.9000&layer=mapnik',
  },
  'Mazar-e-Sharif': {
    name: 'Mazar-e-Sharif',
    description: 'Mazar-e-Sharif is home to the stunning Blue Mosque and vibrant Nowruz celebrations.',
    attractions: ['Blue Mosque', 'Balkh Ancient City', 'Nowruz Festival', 'Shrine of Hazrat Ali'],
    image: 'https://images.unsplash.com/photo-1466442929976-97f336a657be?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    map: 'https://www.openstreetmap.org/export/embed.html?bbox=67.0600%2C36.7000%2C67.1700%2C36.7500&layer=mapnik',
  },
  Panjshir: {
    name: 'Panjshir Valley',
    description: 'Panjshir Valley is renowned for its breathtaking mountain scenery and pristine landscapes.',
    attractions: ['Valley Views', 'River Walks', 'Local Villages', 'Massoud Memorial'],
    image: 'https://images.unsplash.com/photo-1472396961693-142e6e269027?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    map: 'https://www.openstreetmap.org/export/embed.html?bbox=69.8000%2C35.3000%2C70.0000%2C35.5000&layer=mapnik',
  },
  Jalalabad: {
    name: 'Jalalabad',
    description: 'Jalalabad is known for its lush gardens, warm climate, and beautiful scenery.',
    attractions: ['Gardens', 'Kama District', 'Darunta Dam', 'Local Bazaars'],
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    map: 'https://www.openstreetmap.org/export/embed.html?bbox=70.4000%2C34.4000%2C70.5000%2C34.5000&layer=mapnik',
  },
};

const provinceParamToKey = {
  kabul: 'Kabul',
  herat: 'Herat',
  bamyan: 'Bamyan',
  mazar: 'Mazar-e-Sharif',
  'mazar-e-sharif': 'Mazar-e-Sharif',
  panjshir: 'Panjshir',
  jalalabad: 'Jalalabad',
};

const Booking = () => {
  const { destinationName } = useParams();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [destination, setDestination] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({
    province: '',
    date: '',
    guests: '1',
    package: '',
  });
  const [submitted, setSubmitted] = useState(false);

  // Fetch destination data based on the name in URL
  useEffect(() => {
    const fetchDestination = async () => {
      try {
        const response = await fetch('http://127.0.0.1:8000/api/destinations');
        if (!response.ok) throw new Error('Failed to fetch destinations');
        const data = await response.json();
        const destinations = data.data || data;
        
        // Find the destination by name (case-insensitive)
        const decodedName = decodeURIComponent(destinationName || '');
        const foundDestination = destinations.find((dest: any) => 
          dest.name.toLowerCase() === decodedName.toLowerCase()
        );
        
        if (foundDestination) {
          setDestination(foundDestination);
          setForm(prev => ({ ...prev, province: foundDestination.name }));
        } else {
          setError('Destination not found');
        }
      } catch (err: any) {
        setError(err.message || 'Failed to load destination');
      } finally {
        setLoading(false);
      }
    };

    if (destinationName) {
      fetchDestination();
    }
  }, [destinationName]);

  const handleChange = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const formData = {
      province: destination?.name || form.province,
      date: form.date,
      guests: form.guests,
      package: form.package,
    };

    try {
      const response = await fetch('http://127.0.0.1:8000/api/table-bookings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        const result = await response.json();
        toast({
          title: 'Booking Confirmed!',
          description: `Your booking for ${destination?.name} was submitted successfully. We will contact you soon!`,
        });
        setSubmitted(true);
      } else {
        const errorData = await response.json();
        toast({
          title: 'Error',
          description: errorData.message || 'Failed to submit booking',
          variant: 'destructive',
        });
      }
    } catch (error: any) {
      toast({
        title: 'Network Error',
        description: 'Please make sure the backend server is running on port 8000',
        variant: 'destructive',
      });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-afghan-blue-50 to-afghan-gold-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-afghan-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading destination details...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-afghan-blue-50 to-afghan-gold-50">
        <Card className="max-w-md w-full p-8 text-center">
          <h2 className="text-2xl font-bold mb-4 text-red-600">Error</h2>
          <p className="mb-6 text-gray-600">{error}</p>
          <Button className="btn-primary w-full" onClick={() => navigate('/destinations')}>
            Back to Destinations
          </Button>
        </Card>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-afghan-blue-50 to-afghan-gold-50 p-4">
        <Card className="max-w-md w-full p-8 text-center">
          <h2 className="text-3xl font-bold mb-4 text-afghan-blue-700">Booking Confirmed!</h2>
          <p className="mb-6">Thank you for booking your tour to <span className="font-semibold">{destination?.name}</span>! We will contact you soon with more details.</p>
          <Button className="btn-primary w-full" onClick={() => setSubmitted(false)}>Book Another Tour</Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-afghan-blue-50 to-afghan-gold-50 p-4">
      <div className="max-w-5xl mx-auto">
        {/* Back Button */}
        <Button 
          variant="outline" 
          className="mb-6 flex items-center gap-2"
          onClick={() => navigate('/destinations')}
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Destinations
        </Button>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          {/* Destination Details */}
          <Card className="overflow-hidden">
            <div className="relative">
              <img 
                src={destination?.image || '/placeholder.svg'} 
                alt={destination?.name} 
                className="w-full h-64 object-cover"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = '/placeholder.svg';
                }}
              />
              {/* Price Badge */}
              <div className="absolute top-4 left-4">
                <span className="bg-afghan-gold-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  {destination?.price}
                </span>
              </div>
              {/* Rating */}
              <div className="absolute top-4 right-4 flex items-center bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full">
                <Star className="w-4 h-4 text-afghan-gold-500 fill-current" />
                <span className="text-sm font-semibold ml-1">{destination?.rating}</span>
              </div>
            </div>
            <CardContent className="p-6">
              <h2 className="text-2xl font-bold mb-2 text-afghan-blue-700">{destination?.name}</h2>
              <p className="text-afghan-blue-600 font-medium mb-3">{destination?.subtitle}</p>
              <p className="mb-4 text-gray-700">{destination?.description}</p>
              
              {/* Duration */}
              <div className="flex items-center text-gray-500 mb-4">
                <Clock className="w-4 h-4 mr-2" />
                <span className="text-sm">{destination?.duration}</span>
              </div>
              
              {/* Location */}
              <div className="flex items-center text-gray-500 mb-4">
                <MapPin className="w-4 h-4 mr-2" />
                <span className="text-sm">{destination?.cityValue || destination?.name}</span>
              </div>
            </CardContent>
          </Card>
          
          {/* Booking Form */}
          <Card className="p-6">
            <h2 className="text-xl font-bold mb-4 text-afghan-blue-700">Book Your Tour</h2>
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div>
                <label className="block text-sm font-medium mb-1">Destination</label>
                <Input 
                  type="text" 
                  className="w-full" 
                  value={destination?.name || ''} 
                  disabled 
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Travel Date</label>
                <Input 
                  type="date" 
                  className="w-full" 
                  value={form.date} 
                  onChange={e => handleChange('date', e.target.value)} 
                  required 
                />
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
                <Input 
                  type="text" 
                  className="w-full" 
                  placeholder={`e.g. ${destination?.name} Explorer`} 
                  value={form.package} 
                  onChange={e => handleChange('package', e.target.value)} 
                  required 
                />
              </div>
              <Button type="submit" className="btn-primary w-full flex items-center justify-center">
                <Calendar className="w-4 h-4 mr-2" />
                Book Now
              </Button>
            </form>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Booking; 