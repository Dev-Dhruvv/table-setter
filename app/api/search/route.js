import { NextResponse } from 'next/server';

// NEVER run this at build time
export const dynamic = 'force-dynamic';
export const fetchCache = 'force-no-store';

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

    // Lazy imports - only load at runtime when API is actually called
    const { default: dbConnect } = await import('@/lib/mongodb');
    const { default: Guest } = await import('@/models/Guest');

    const conn = await dbConnect();
    if (!conn) {
      return NextResponse.json(
        { error: 'Database connection failed. Please check server configuration.' },
        { status: 500 }
      );
    }

    const exactMatch = await Guest.findOne({ name_lower: normalizedInput });

    if (exactMatch) {
      return NextResponse.json({
        name: exactMatch.name,
        table: exactMatch.table,
      });
    }

    return NextResponse.json(
      { error: 'Guest not found' },
      { status: 404 }
    );
  } catch (error) {
    console.error('Search error:', error);
    return NextResponse.json(
      { error: 'Something went wrong' },
      { status: 500 }
    );
  }
}
