'use client';

import { useState, useEffect } from 'react';
import { format, parseISO } from 'date-fns';

interface Event {
  id: string;
  name: string;
  dates: {
    start: {
      localDate: string;
      localTime?: string;
    };
  };
  classifications?: Array<{
    segment: { name: string };
  }>;
  images: Array<{ url: string }>;
  priceRanges?: Array<{
    min: number;
    max: number;
  }>;
  url: string;
}

export default function Home() {
  const [events, setEvents] = useState<Event[]>([]);
  const [filteredEvents, setFilteredEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState('all');

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const response = await fetch('/api/events');
      const data = await response.json();
      
      if (data.success) {
        setEvents(data.events);
        setFilteredEvents(data.events);
      }
    } catch (error) {
      console.error('Error fetching events:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilter = (category: string) => {
    setActiveFilter(category);
    
    if (category === 'all') {
      setFilteredEvents(events);
    } else {
      const filtered = events.filter(
        event => event.classifications?.[0]?.segment?.name === category
      );
      setFilteredEvents(filtered);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-white mx-auto mb-4"></div>
          <p className="text-white text-xl">Loading events...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900">
      <header className="bg-black/50 backdrop-blur-sm border-b border-gray-800 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-6">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-2">
              🏟️ Barclays Tonight
            </h1>
            <p className="text-xl text-gray-300">
              Your guide to what's happening at Barclays Center
            </p>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {[
            { id: 'all', label: 'All Events', count: events.length },
            { id: 'Music', label: 'Concerts', count: events.filter(e => e.classifications?.[0]?.segment?.name === 'Music').length },
            { id: 'Sports', label: 'Sports', count: events.filter(e => e.classifications?.[0]?.segment?.name === 'Sports').length },
            { id: 'Family', label: 'Family', count: events.filter(e => e.classifications?.[0]?.segment?.name === 'Family').length }
          ].map(filter => (
            <button
              key={filter.id}
              onClick={() => handleFilter(filter.id)}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-200 transform hover:scale-105 ${
                activeFilter === filter.id
                  ? 'bg-white text-black shadow-lg shadow-white/20'
                  : 'bg-gray-800 text-white hover:bg-gray-700 border-2 border-gray-700'
              }`}
            >
              {filter.label}
              <span className="ml-2 text-sm opacity-75">({filter.count})</span>
            </button>
          ))}
        </div>

        {filteredEvents.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-2xl text-gray-400">No events found in this category</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredEvents.map(event => {
              const eventDate = parseISO(event.dates.start.localDate);
              const formattedDate = format(eventDate, 'EEEE, MMMM d, yyyy');
              const category = event.classifications?.[0]?.segment?.name || 'Event';
              const priceRange = event.priceRanges?.[0];

              return (
                <div
                  key={event.id}
                  className="bg-gray-800/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-gray-700 hover:border-white/50 transition-all duration-300 hover:shadow-2xl hover:shadow-white/10 transform hover:-translate-y-2"
                >
                  <div
                    className="h-56 bg-cover bg-center relative"
                    style={{ backgroundImage: `url(${event.images[0]?.url})` }}
                  >
                    <div className="absolute top-3 right-3 bg-black/80 backdrop-blur-sm px-4 py-2 rounded-full">
                      <span className="text-white font-semibold text-sm">{category}</span>
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-2xl font-bold text-white mb-4 line-clamp-2">
                      {event.name}
                    </h3>

                    <div className="space-y-2 mb-6">
                      <div className="flex items-center text-gray-300">
                        <span className="mr-2">📅</span>
                        <span className="text-sm">{formattedDate}</span>
                      </div>

                      {event.dates.start.localTime && (
                        <div className="flex items-center text-gray-300">
                          <span className="mr-2">🕐</span>
                          <span className="text-sm">{event.dates.start.localTime}</span>
                        </div>
                      )}

                      {priceRange && (
                        <div className="flex items-center text-gray-300">
                          <span className="mr-2">💵</span>
                          <span className="text-sm font-semibold">
                            ${priceRange.min} - ${priceRange.max}
                          </span>
                        </div>
                      )}
                    </div>

                    <a
                      href={event.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block w-full text-center bg-white text-black font-bold py-3 px-6 rounded-xl hover:bg-gray-200 transition-all duration-200 transform hover:scale-105"
                    >
                      Get Tickets →
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      <footer className="bg-black/50 border-t border-gray-800 mt-20">
        <div className="container mx-auto px-4 py-8 text-center">
          <p className="text-gray-400 text-sm mb-2">
            Not affiliated with Barclays Center. Independent event guide.
          </p>
          <p className="text-gray-500 text-xs">
            Event data provided by Ticketmaster
          </p>
        </div>
      </footer>
    </div>
  );
}
