import axios from 'axios';

const API_BASE = 'https://app.ticketmaster.com/discovery/v2';
const API_KEY = process.env.TICKETMASTER_API_KEY;
const VENUE_ID = process.env.TICKETMASTER_VENUE_ID || 'KovZpZAJ6nlA';

export interface TicketmasterEvent {
  id: string;
  name: string;
  dates: {
    start: {
      localDate: string;
      localTime?: string;
      dateTime: string;
    };
  };
  classifications?: Array<{
    segment: { name: string };
    genre?: { name: string };
  }>;
  images: Array<{
    url: string;
    width: number;
    height: number;
  }>;
  priceRanges?: Array<{
    min: number;
    max: number;
    currency: string;
  }>;
  url: string;
}

export async function getBarclaysEvents(): Promise<TicketmasterEvent[]> {
  try {
    const response = await axios.get(`${API_BASE}/events.json`, {
      params: {
        venueId: VENUE_ID,
        apikey: API_KEY,
        size: 100,
        sort: 'date,asc'
      },
      timeout: 10000
    });

    return response.data._embedded?.events || [];
  } catch (error) {
    console.error('Ticketmaster API Error:', error);
    return [];
  }
}
