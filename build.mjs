// Builds the published site from index.html: one file per page, each with its own
// title, description, canonical address and structured data, plus a sitemap and robots.txt.
// To change a page's wording, edit index.html. To change how it reads in Google, edit PAGES below.
import { readFileSync, writeFileSync, rmSync, mkdirSync, cpSync } from 'node:fs';

const SITE = 'https://taylorwoodevents.co.uk';
const PAGES = {
  'home': ['Wedding and Event Planners in Nottinghamshire · Taylor Wood Events',
    'Taylor Wood Events plans and styles weddings, private celebrations and corporate events across Nottinghamshire, Leicestershire, Lincolnshire and Derbyshire.'],
  'weddings': ['Wedding Planners in Nottinghamshire · Taylor Wood Events',
    'Full, partial and on the day wedding planning across Nottinghamshire, Leicestershire, Lincolnshire and Derbyshire. Destination weddings by arrangement.'],
  'celebrations': ['Private Party Planners in Nottinghamshire · Taylor Wood Events',
    'Dinner parties, milestone birthdays, anniversaries and murder mystery evenings, planned, styled and hosted for you across the East Midlands.'],
  'corporate': ['Corporate Event Planners in the East Midlands · Taylor Wood Events',
    'Christmas and summer parties, client dinners and away days, planned end to end for businesses in Nottingham, Leicester, Lincoln, Derby and beyond.'],
  'gifts': ['Luxury Celebration Hampers, Hand Delivered · Taylor Wood Events',
    'Celebration hampers packed by hand in willow, sealed with our monogram and delivered across Nottinghamshire, Lincolnshire and Leicestershire.'],
  'whats-on': ['Afternoon Teas and Murder Mystery Events 2027 · Taylor Wood Events',
    'Afternoon teas, murder mystery evenings, a tea dance and more across Nottinghamshire in 2027. See the dates, book seats or register your interest.'],
  'about': ['About Us · Taylor Wood Events',
    'Meet the two founders of Taylor Wood Events, an independent event design and management company in Nottinghamshire.'],
  'enquire': ['Make an Enquiry · Taylor Wood Events',
    'Tell us about your wedding, celebration or corporate event in Nottinghamshire, Leicestershire, Lincolnshire or Derbyshire.'],
  'booking-terms': ['Booking Terms · Taylor Wood Events', 'Booking terms for Taylor Wood Events ticketed events.'],
  'privacy': ['Privacy Policy · Taylor Wood Events', 'How Taylor Wood Events looks after your information.'],
};

const business = {
  '@type': 'ProfessionalService', '@id': SITE + '/#business',
  name: 'Taylor Wood Events', legalName: 'Taylor Wood Group Ltd', url: SITE + '/',
  description: PAGES.home[1], logo: SITE + '/images/og-image.png', image: SITE + '/images/og-image.png',
  telephone: '+441156544151', email: 'hello@taylorwoodevents.co.uk',
  address: { '@type': 'PostalAddress', addressRegion: 'Nottinghamshire', addressCountry: 'GB' },
  areaServed: ['Nottinghamshire', 'Leicestershire', 'Lincolnshire', 'Derbyshire'].map(name => ({ '@type': 'AdministrativeArea', name })),
  openingHoursSpecification: [
    { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '08:00', closes: '17:30' },
    { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Saturday', opens: '08:00', closes: '14:00' }],
  sameAs: ['https://www.instagram.com/taylorwoodevents/', 'https://www.facebook.com/profile.php?id=61597049198941', 'https://www.tiktok.com/@taylorwoodevents'],
};
// Only events with a confirmed venue belong here. Add the others as venues are confirmed.
// When an event sells out, change InStock to SoldOut.
const tickets = 'https://buytickets.at/taylorwoodevents/2571260';
const events = [{
  '@type': 'Event', name: 'Galentine’s Prosecco Afternoon Tea',
  description: 'A single sitting of afternoon tea. The prosecco ticket includes half a bottle of prosecco each, or choose the alcohol free ticket. A drinks bar runs throughout the afternoon. Places are limited.',
  startDate: '2027-02-13T13:30:00+00:00', endDate: '2027-02-13T16:30:00+00:00',
  eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode', eventStatus: 'https://schema.org/EventScheduled',
  image: SITE + '/images/og-image.png', organizer: { '@id': SITE + '/#business' },
  location: { '@type': 'Place', name: 'Thurgarton Village Hall', address: { '@type': 'PostalAddress', addressLocality: 'Thurgarton', addressRegion: 'Nottinghamshire', addressCountry: 'GB' } },
  offers: [['With prosecco', '42'], ['Alcohol free', '34']].map(([name, price]) => ({ '@type': 'Offer', name, price, priceCurrency: 'GBP', url: tickets,
    availability: 'https://schema.org/InStock', validFrom: '2026-12-21T18:00:00+00:00' })),
}];

const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
const swap = (html, find, put) => {
  if (!find.test(html)) throw new Error('Not found in index.html: ' + find);
  return html.replace(find, () => put);
};
const source = readFileSync('index.html', 'utf8');
const section = /<section (?:class="pg" id="pg-([a-z-]+)"|id="parked-[a-z-]+")[^>]*>[\s\S]*?<\/section>\n?/g;
const found = [...source.matchAll(section)].map(m => m[1]).filter(Boolean);
if (found.sort().join() !== Object.keys(PAGES).sort().join()) throw new Error('Pages in index.html and build.mjs differ: ' + found);

rmSync('_site', { recursive: true, force: true });
mkdirSync('_site');
cpSync('images', '_site/images', { recursive: true });
for (const [id, [title, description]] of Object.entries(PAGES)) {
  const url = SITE + (id === 'home' ? '/' : '/' + id);
  const data = { '@context': 'https://schema.org', '@graph': [business, ...(id === 'whats-on' ? events : [])] };
  let html = source.replace(section, (all, name) => name === id ? all.replace(/^(<section[^>]*?) hidden>/, '$1>') : '');
  html = swap(html, /<title>.*?<\/title>/, `<title>${esc(title)}</title>\n<script type="application/ld+json">${JSON.stringify(data)}</script>`);
  html = swap(html, /<meta name="description" content="[^"]*">/, `<meta name="description" content="${esc(description)}">`);
  html = swap(html, /<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${url}">`);
  html = swap(html, /<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="${url}">`);
  if (id !== 'home') {
    html = swap(html, /<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${esc(title)}">`);
    html = swap(html, /<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${esc(description)}">`);
  }
  writeFileSync(`_site/${id === 'home' ? 'index' : id}.html`, html);
}
writeFileSync('_site/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
writeFileSync('_site/sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  Object.keys(PAGES).map(id => `<url><loc>${SITE}${id === 'home' ? '/' : '/' + id}</loc></url>`).join('\n') + '\n</urlset>\n');
