import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

interface Story {
  id: number;
  title: string;
  description: string;
  content: string;
  image?: string;
  author: string;
  slug: string;
  category?: string;
  published?: boolean;
  created_at?: string;
  updated_at?: string;
}

const categories = ['All', 'Culture', 'Nature', 'Tips', 'Cities'];

const Blog = () => {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [stories, setStories] = useState<Story[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch stories from API
  useEffect(() => {
    const fetchStories = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch('http://127.0.0.1:8000/api/stories');
        if (!response.ok) throw new Error('Failed to fetch stories');
        const result = await response.json();
        // Handle the API response structure: {"data": [...]}
        const data = result.data || result;
        setStories(Array.isArray(data) ? data : []);
        console.log('Fetched stories:', data);
      } catch (err: any) {
        setError(err.message || 'Failed to load stories');
        console.error('Error fetching stories:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchStories();
  }, []);

  const filteredPosts = stories.filter(
    (post) =>
      (selectedCategory === 'All' || post.category === selectedCategory) &&
      (post.title.toLowerCase().includes(search.toLowerCase()) ||
        post.description.toLowerCase().includes(search.toLowerCase()))
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-afghan-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading stories...</p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-red-600 mb-4">Error</h2>
            <p className="text-gray-600 mb-4">{error}</p>
            <Button onClick={() => window.location.reload()}>Try Again</Button>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <section className="bg-afghan-cream py-12">
        {/* Hero Banner */}
        <div className="text-center mb-12">
          <h1 className="font-heading text-5xl text-afghan-charcoal mb-4">Discover the Spirit of Afghanistan</h1>
          <p className="font-body text-xl text-afghan-charcoal/80">Stories, guides, and insights to inspire your Afghan adventure.</p>
        </div>

      {/* Search & Filter */}
      <div className="flex flex-col md:flex-row items-center justify-between mb-8 gap-4 container-max">
        <input
          className="font-body px-4 py-2 rounded-lg border w-full md:w-1/3 focus:outline-none focus:ring-2 focus:ring-afghan-blue"
          placeholder="Search articles..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <div className="flex gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`px-4 py-2 rounded-full border font-body transition text-afghan-charcoal ${selectedCategory === cat ? 'bg-afghan-blue text-white border-afghan-blue' : 'hover:bg-afghan-blue hover:text-white'}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Blog Grid & Sidebar */}
      <div className="container-max grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Blog Grid */}
        <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredPosts.length === 0 ? (
            <div className="col-span-full text-center text-afghan-charcoal font-body">No articles found.</div>
          ) : (
            filteredPosts.map(post => (
              <div key={post.id} className="bg-white rounded-2xl shadow hover:shadow-lg transition overflow-hidden flex flex-col">
                {post.image && (
                  <img src={post.image} alt={post.title} className="w-full h-48 object-cover" />
                )}
                <div className="p-6 flex-1 flex flex-col">
                  <h2 className="font-heading text-2xl text-afghan-charcoal mb-2">{post.title}</h2>
                  <p className="font-body text-afghan-charcoal/80 mb-4">{post.description}</p>
                  {post.author && (
                    <div className="flex items-center mt-auto">
                      <span className="font-body text-sm text-afghan-charcoal">{post.author}</span>
                    </div>
                  )}
                  <Button className="mt-4 bg-afghan-orange text-white hover:bg-afghan-blue transition font-body">Read More</Button>
                </div>
              </div>
            ))
          )}
        </div>
        {/* Sidebar */}
        <aside className="hidden lg:block">
          <div className="bg-white rounded-2xl shadow p-6 mb-6">
            <h3 className="font-heading text-xl mb-4 text-afghan-charcoal">Popular Posts</h3>
            <ul className="font-body text-afghan-charcoal/80 space-y-2">
              <li>Hidden Gems of Afghanistan</li>
              <li>A Guide to Afghan Festivals</li>
              <li>Travel Safety Tips</li>
            </ul>
          </div>
          <div className="bg-white rounded-2xl shadow p-6">
            <h3 className="font-heading text-xl mb-4 text-afghan-charcoal">Newsletter</h3>
            <input className="font-body px-4 py-2 rounded-lg border w-full mb-2" placeholder="Your email..." />
            <Button className="w-full bg-afghan-orange text-white hover:bg-afghan-blue font-body">Subscribe</Button>
          </div>
        </aside>
      </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default Blog; 