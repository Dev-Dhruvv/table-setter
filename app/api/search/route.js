import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Guest from '@/models/Guest';

// Force dynamic rendering - never statically generate this API route at build time
export const dynamic = 'force-dynamic';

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

    // Lazy DB connection - only runs at runtime
    await dbConnect();

    // Exact match only
    const exactMatch = await Guest.findOne({ name_lower: normalizedInput });

    if (exactMatch) {
      return NextResponse.json({
        name: exactMatch.name,
        table: exactMatch.table,
      });
    }

    // No match found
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
