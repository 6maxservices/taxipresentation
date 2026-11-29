// Cached, failure-tolerant DB reads for the public site (issue #1).
//
// Public pages are ISR (`export const revalidate = 3600`) and read their data through
// these helpers, so a visitor never queries the DB directly:
// - results are kept in the Next data cache for a day (`unstable_cache`), so an hourly
//   page regeneration normally does not wake the DB either;
// - admin mutations call `revalidatePath('/', 'layout')`, which invalidates the pages
//   and (through Next's implicit path tags) this data, so edits show up at once;
// - a DB error is never cached: the helper logs it and returns the fallback, so the build
//   works without a DB and a DB outage renders the static content instead of crashing.
//   The page then refreshes on its next hourly regeneration.
import { unstable_cache } from 'next/cache';
import { prisma } from '@/lib/prisma';

const DATA_TTL = 86400; // seconds

function cachedRead(key, fn, fallback) {
  const cached = unstable_cache(fn, ['public-data', key], { revalidate: DATA_TTL });
  return async (...args) => {
    try {
      return await cached(...args);
    } catch (err) {
      console.error(`[publicData] ${key} failed, using fallback: ${err?.message ?? err}`);
      return typeof fallback === 'function' ? fallback(...args) : fallback;
    }
  };
}

export const DEFAULT_MOSAIC = [
  '/photos/7de10596-bd1c-42bf-9e88-a76f4cbc4389.jpg',
  '/photos/0b55f0ee-dce1-4e33-a9b3-39e6f9e1dbee.jpg',
  '/photos/6fd01cac-9d39-4a2a-b256-d6d9dce77acc.jpg',
  '/photos/1ea2cb4d-feb7-4581-a516-b9dcdd423211.jpg',
  '/photos/4c8caf05-1ae7-48d4-9ced-287b6f63df53.jpg',
];

// All global settings as { key: parsedValue }; {} when the DB is unavailable.
export const getSettings = cachedRead(
  'settings',
  async () => {
    const rows = await prisma.globalSetting.findMany();
    return rows.reduce((acc, row) => {
      acc[row.key] = JSON.parse(row.value);
      return acc;
    }, {});
  },
  {},
);

export const getFeaturedTours = cachedRead(
  'featured-tours',
  () => prisma.tour.findMany({ where: { isActive: true }, include: { photos: true }, take: 3 }),
  [],
);

export const getActiveTours = cachedRead(
  'active-tours',
  () =>
    prisma.tour.findMany({
      where: { isActive: true },
      orderBy: { sortOrder: 'asc' },
      include: { photos: true },
    }),
  [],
);

export const getActiveTransfers = cachedRead(
  'active-transfers',
  () => prisma.transfer.findMany({ where: { isActive: true }, orderBy: { sortOrder: 'asc' } }),
  [],
);

export const getFaqs = cachedRead('faqs', () => prisma.fAQ.findMany({ orderBy: { sortOrder: 'asc' } }), []);

// Slugs to prerender at build; [] (render on first visit) when the DB is unavailable.
export const getTourSlugs = cachedRead(
  'tour-slugs',
  async () => (await prisma.tour.findMany({ select: { slug: true } })).map((t) => t.slug),
  [],
);

// Booking form options (id/title/slug only).
export const getProductOptions = cachedRead(
  'product-options',
  async () => {
    const select = { id: true, title: true, slug: true };
    const [tours, transfers] = await Promise.all([
      prisma.tour.findMany({ where: { isActive: true }, select, orderBy: { sortOrder: 'asc' } }),
      prisma.transfer.findMany({ where: { isActive: true }, select, orderBy: { sortOrder: 'asc' } }),
    ]);
    return { tours, transfers };
  },
  null,
);

// One tour by slug (case-insensitive). Not failure-tolerant on purpose: on a DB error it
// throws, so ISR keeps serving the last good page instead of caching a false 404.
export const getTourBySlug = unstable_cache(
  async (slug) => {
    const tour = await prisma.tour.findFirst({
      where: { slug: { equals: slug.trim(), mode: 'insensitive' } },
      include: { photos: { orderBy: { sortOrder: 'asc' } } },
    });
    if (!tour) return null;
    return {
      ...tour,
      highlights: JSON.parse(tour.highlights),
      included: JSON.parse(tour.included),
      excluded: JSON.parse(tour.excluded),
    };
  },
  ['public-data', 'tour-by-slug'],
  { revalidate: DATA_TTL },
);
