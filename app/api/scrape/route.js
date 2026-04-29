import { NextResponse } from 'next/server';
import { scrapeAndSave } from '../../../lib/scraper.js';

export async function POST(request) {
  const { searchParams } = new URL(request.url);
  const key = searchParams.get('key');
  if (key !== process.env.SCRAPE_SECRET) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const count = await scrapeAndSave();
    return NextResponse.json({ success: true, saved: count });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
