import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { fetchCardSvg, parseCardRequest, renderCard } from './card.js';

const assets = new Map([
  ['/', ['index.html', 'text/html; charset=utf-8']],
  ['/styles.css', ['styles.css', 'text/css; charset=utf-8']],
  ['/app.js', ['app.js', 'text/javascript; charset=utf-8']],
]);
const sourceCache = new Map();
const imageCache = new Map();
const minute = 60_000;
const maxActiveRenders = 8;
let activeRenders = 0;

function remember(cache, key, lifetime, load) {
  const current = cache.get(key);
  if (current && current.expires > Date.now()) return current.promise;

  const entry = { expires: Infinity, promise: null };
  entry.promise = Promise.resolve().then(load).then(result => {
    entry.expires = Date.now() + lifetime;
    return result;
  }, error => {
    if (cache.get(key) === entry) cache.delete(key);
    throw error;
  });
  if (cache.size >= 128 && !cache.has(key)) cache.delete(cache.keys().next().value);
  cache.set(key, entry);
  return entry.promise;
}

function send(response, status, contentType, body, cacheControl = 'no-store') {
  response.writeHead(status, {
    'Content-Type': contentType,
    'Cache-Control': cacheControl,
    'X-Content-Type-Options': 'nosniff',
  });
  response.end(body);
}

const server = createServer(async (request, response) => {
  if (request.method !== 'GET') {
    response.setHeader('Allow', 'GET');
    return send(response, 405, 'text/plain', 'Use GET.');
  }
  const address = new URL(request.url, 'http://localhost');
  if (address.pathname === '/api/card') {
    let card;
    try {
      card = parseCardRequest(request.url);
    } catch (error) {
      return send(response, 400, 'text/plain', error.message);
    }
    card.url.searchParams.sort();
    const sourceKey = card.url.href;
    const key = JSON.stringify([sourceKey, card.theme, card.palette, card.font]);
    const cached = imageCache.get(key);
    if ((!cached || cached.expires <= Date.now()) && activeRenders >= maxActiveRenders) {
      response.setHeader('Retry-After', '5');
      return send(response, 503, 'text/plain', 'Card renderer is busy. Try again shortly.');
    }
    try {
      const image = await remember(imageCache, key, 15 * minute, async () => {
        activeRenders++;
        try {
          const svg = await remember(sourceCache, sourceKey, 5 * minute, () => fetchCardSvg(card.url));
          return renderCard(svg, card.font, card.theme, card.kind, card.palette);
        } finally {
          activeRenders--;
        }
      });
      response.setHeader('Vercel-CDN-Cache-Control', 'public, s-maxage=14400, stale-while-revalidate=3600');
      return send(response, 200, 'image/png', image, 'public, max-age=900');
    } catch (error) {
      console.error('Card rendering failed:', error.message);
      return send(response, 502, 'text/plain', 'The source card could not be rendered. Try the original URL or retry shortly.');
    }
  }

  const asset = assets.get(address.pathname);
  if (!asset) return send(response, 404, 'text/plain', 'Page not found.');
  try {
    const content = await readFile(new URL(`./public/${asset[0]}`, import.meta.url));
    return send(response, 200, asset[1], content);
  } catch (error) {
    console.error('Static file unavailable:', error.message);
    return send(response, 500, 'text/plain', 'The editor could not load.');
  }
});

server.listen(process.env.PORT ?? 3000, () => console.log(`Readme Card Fonts listening on ${server.address().port}`));
