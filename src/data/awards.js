// Static award data, taken from https://www.wolfgangdigital.com/awards/
//
// One flat list: each award is one category win. Grouping by year and by
// award group happens when the data is displayed, so filtering only ever
// has to deal with this single array.
//
// Fields:
//   id       unique number, used as the React `key`
//   year     2024 or 2025
//   group    the awards event, e.g. "Global Search Awards" (used by the group filter)
//   category the category won, e.g. "Best Large SEO Agency" (used by the search box)
//   result   "Winner", "Nominated", etc.

export const awards = [
  // 2025
  {
    id: 1,
    year: 2025,
    group: 'Global Search Awards',
    category: 'Best Global Large Integrated Search Agency',
    result: 'Winner',
  },
  {
    id: 2,
    year: 2025,
    group: 'Global Search Awards',
    category: 'Best Use Of Search - Retail / Ecommerce (SEO): Large',
    result: 'Winner',
  },
  {
    id: 3,
    year: 2025,
    group: 'European Search Awards',
    category: 'Best Large SEO Agency',
    result: 'Winner',
  },
  {
    id: 4,
    year: 2025,
    group: 'Global Social Media Awards',
    category: 'Best Use Of Paid Social',
    result: 'Winner',
  },

  // 2024
  {
    id: 5,
    year: 2024,
    group: 'Global Search Awards',
    category: 'Best Use Of Search - B2B (SEO)',
    result: 'Winner',
  },
  {
    id: 6,
    year: 2024,
    group: 'Global Search Awards',
    category: 'Best Local Campaign (SEO)',
    result: 'Winner',
  },
  {
    id: 7,
    year: 2024,
    group: 'European Search Awards',
    category: 'Best Use Of Search - B2C (PPC)',
    result: 'Winner',
  },
  {
    id: 8,
    year: 2024,
    group: 'Digital Media Awards',
    category: 'Best Agency',
    result: 'Winner',
  },
]
