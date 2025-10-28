import { NextResponse } from 'next/server';
import { getBarclaysEvents } from '@/lib/ticketmaster';

export async function GET() {
  try {
    const events = await getBarclaysEvents();
    
    return NextResponse.json({
      success: true,
      count: events.length,
      events
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch events' },
      { status: 500 }
    );
  }
}

export const revalidate = 900;
