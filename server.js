import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { fetchCardSvg, parseCardRequest, renderCard } from './card.js';

const assets = new Map([
  ['/', ['index.html', 'text/html; charset=utf-8']],
  ['/styles.css', ['styles.css', 'text/css; charset=utf-8']],
  ['/app.js', ['app.js', 'text/javascript; charset=utf-8']],
]);
const cache = new Map();
const cacheDuration = 15 * 60 * 1000;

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
    const key = `${card.theme} ${card.palette ?? ''} ${card.font} ${card.url.href}`;
    let cached = cache.get(key);
    if (!cached || cached.expires <= Date.now()) {
      cached = {
        expires: Date.now() + cacheDuration,
        image: fetchCardSvg(card.url).then(svg => renderCard(svg, card.font, card.theme, card.kind, card.palette)),
      };
      if (cache.size >= 128 && !cache.has(key)) cache.delete(cache.keys().next().value);
      cache.set(key, cached);
    }
    try {
      return send(response, 200, 'image/png', await cached.image, 'public, max-age=900');
    } catch (error) {
      if (cache.get(key) === cached) cache.delete(key);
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
