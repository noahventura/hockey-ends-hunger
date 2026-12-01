// the event page drops out of the menus in the off-season (see lib/season.js)
export const eventLink = '/upcoming-events';
export const links = [
  { to: '/upcoming-events', label: 'Nov 28 event' },
  { to: '/previous-events', label: 'Past years' },
  { to: '/about', label: 'About' },
  { to: '/sponsors', label: 'Sponsors' },
];

export const linksFor = (offseason) => (offseason ? links.filter((l) => l.to !== eventLink) : links);
