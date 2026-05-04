import { NextResponse } from 'next/server';

// NEVER run this at build time
export const dynamic = 'force-dynamic';

// In-memory cache for ultra-fast repeated lookups
// Key: normalized name, Value: { name, table }
let guestCache = null;
let cacheTimestamp = 0;
const CACHE_TTL_MS = 5 * 60 * 1000; // 5 minutes

async function getGuestFromCache(name) {
  // Lazy load all guests into memory on first call
  if (!guestCache || Date.now() - cacheTimestamp > CACHE_TTL_MS) {
    const { default: dbConnect } = await import('@/lib/mongodb');
    const { default: Guest } = await import('@/models/Guest');

    const conn = await dbConnect();
    if (!conn) return null;

    const allGuests = await Guest.find({}, { name: 1, name_lower: 1, table: 1 }).lean();
    guestCache = new Map();
    for (const g of allGuests) {
      guestCache.set(g.name_lower, { name: g.name, table: g.table });
    }
    cacheTimestamp = Date.now();
  }

  return guestCache.get(name) || null;
}

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const name = searchParams.get('name');

    if (!name || name.trim() === '') {
      return NextResponse.json(
        { error: 'Please enter a name' },
        { status: 400 }
      );
    }

    const normalizedInput = name.trim().toLowerCase();

    // Ultra-fast in-memory lookup (sub-millisecond after first load)
    const exactMatch = await getGuestFromCache(normalizedInput);

    if (exactMatch) {
      return NextResponse.json(
        {
          name: exactMatch.name,
          table: exactMatch.table,
        },
        {
          // Cache this response for 1 minute in browser/CDN
          headers: {
            'Cache-Control': 'public, max-age=60, stale-while-revalidate=300',
          },
        }
      );
    }

    return NextResponse.json(
      { error: 'Guest not found' },
      { status: 404 }
    );
  } catch (error) {
    console.error('Search error:', error);
    return NextResponse.json(
      {
        error: 'Server error',
        detail: error.message || 'Unknown error',
      },
      { status: 500 }
    );
  }
}
