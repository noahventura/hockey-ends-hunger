import { useSyncExternalStore } from 'react';

// From New Year's 2027 (Toronto time) the site stops talking about the Nov 28 game as news and settles into its
// off-season voice: the game becomes "our most recent game", and the event link and venue list come out.
export const OFFSEASON_FROM = Date.parse('2027-01-01T00:00:00-05:00');

const KEY = 'heh-season';
const valid = (v) => v === 'recap' || v === 'offseason';

// preview either version with ?season=offseason or ?season=recap; ?season=auto goes back to the date.
// The choice is kept for the tab, since in-site links drop the query string.
function readForced() {
  try {
    const q = new URLSearchParams(window.location.search).get('season');
    if (q === 'auto') sessionStorage.removeItem(KEY);
    else if (valid(q)) sessionStorage.setItem(KEY, q);
    const v = sessionStorage.getItem(KEY);
    return valid(v) ? v : null;
  } catch {
    return null;
  }
}

const forced = typeof window === 'undefined' ? null : readForced();
const byTime = (ms) => (ms >= OFFSEASON_FROM ? 'offseason' : 'recap');
let season = forced ?? byTime(Date.now());
const subs = new Set();

// the visitor's clock can be wrong; the server's Date header is the time on the Linode
if (!forced && typeof window !== 'undefined') {
  fetch('/', { method: 'HEAD', cache: 'no-store' })
    .then((r) => {
      const ms = Date.parse(r.headers.get('date'));
      if (Number.isNaN(ms)) return;
      const next = byTime(ms);
      if (next !== season) {
        season = next;
        subs.forEach((f) => f());
      }
    })
    .catch(() => {});
}

const subscribe = (cb) => {
  subs.add(cb);
  return () => subs.delete(cb);
};

export const useSeason = () => useSyncExternalStore(subscribe, () => season, () => season);
export const useOffseason = () => useSeason() === 'offseason';
