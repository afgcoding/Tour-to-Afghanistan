import { useState, useEffect, useCallback } from 'react';

export interface Destination {
  id: number;
  name: string;
  subtitle: string;
  image: string;
  duration: string;
  rating: number;
  description: string;
  price: string;
  cityValue?: string;
}

export function useDestinations() {
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchDestinations = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('http://127.0.0.1:8000/api/destinations');
      if (!res.ok) throw new Error('Failed to fetch destinations');
      const response = await res.json();
      // Handle both direct array and wrapped data structure
      const data = response.data || response;
      setDestinations(Array.isArray(data) ? data : []);
    } catch (err: any) {
      setError(err.message || 'Unknown error');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDestinations();
  }, [fetchDestinations]);

  return { destinations, loading, error, refresh: fetchDestinations };
} 