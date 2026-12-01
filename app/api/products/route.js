import { NextResponse } from 'next/server';
import { getProductOptions } from '@/lib/publicData';

export const dynamic = 'force-dynamic';

// The booking form calls this on every visit; the options come from the shared data cache
// (issue #1) instead of the DB. Admin edits invalidate it via revalidatePath('/', 'layout').
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const type = searchParams.get('type');
  const options = await getProductOptions();
  if (!options) {
    return NextResponse.json({ error: 'Failed to fetch products' }, { status: 500 });
  }
  if (type === 'DAY_TOUR') return NextResponse.json({ success: true, tours: options.tours });
  if (type === 'TRANSFER') return NextResponse.json({ success: true, transfers: options.transfers });
  return NextResponse.json(options);
}
