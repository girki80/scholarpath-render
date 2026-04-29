import { NextResponse } from 'next/server';
import sql from '../../../lib/db.js';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const search = searchParams.get('search') || '';
  const level = searchParams.get('level') || '';
  const country = searchParams.get('country') || '';
  try {
    let results;
    if (search) {
      results = await sql`
        SELECT * FROM scholarships WHERE is_active=true
        AND (${level}='' OR level ILIKE ${'%'+level+'%'})
        AND (${country}='' OR country ILIKE ${'%'+country+'%'})
        AND to_tsvector('english', title||' '||COALESCE(provider,'')||' '||COALESCE(field,'')||' '||COALESCE(eligibility,''))
            @@ plainto_tsquery('english',${search})
        ORDER BY deadline ASC NULLS LAST LIMIT 50`;
    } else {
      results = await sql`
        SELECT * FROM scholarships WHERE is_active=true
        AND (${level}='' OR level ILIKE ${'%'+level+'%'})
        AND (${country}='' OR country ILIKE ${'%'+country+'%'})
        ORDER BY deadline ASC NULLS LAST LIMIT 50`;
    }
    return NextResponse.json({ scholarships: results });
  } catch (error) {
    return NextResponse.json({ error: 'Database error' }, { status: 500 });
  }
}
