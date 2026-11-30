import test from 'node:test';
import assert from 'node:assert/strict';
import { PNG } from 'pngjs';
import { parseCardRequest, renderCard } from './card.js';

test('validates the source and preserves the selected theme', () => {
  const params = new URLSearchParams({
    font: 'nunito',
    src: 'https://github-readme-stats.vercel.app/api/top-langs/?username=gamerinl10n&bg_color=F0FAF7',
  });
  const card = parseCardRequest(`/api/card?${params}`);
  assert.equal(card.font, 'nunito');
  assert.equal(card.url.searchParams.get('bg_color'), 'F0FAF7');
  assert.equal(card.url.searchParams.get('card_width'), '420');
  params.set('src', 'https://example.com/api?username=gamerinl10n');
  assert.throws(() => parseCardRequest(`/api/card?${params}`), /official/);
});

test('bundled fonts render visibly different PNGs at the same dimensions', () => {
  const fixture = height => `<svg xmlns="http://www.w3.org/2000/svg" width="420" height="${height}">
    <style>.title { font: 700 24px 'Segoe UI', sans-serif; }</style>
    <rect width="420" height="${height}" fill="#F0FAF7"/>
    <text x="24" y="38" class="title" fill="#0F766E">GitHub Stats</text>
  </svg>`;
  const cards = ['inter', 'nunito', 'mono'].map(font => renderCard(fixture(120), font));
  const decoded = cards.map(card => PNG.sync.read(card));
  for (const card of decoded) {
    assert.deepEqual([card.width, card.height], [420, 240]);
    assert.deepEqual([...card.data.subarray(-4)], [240, 250, 247, 255]);
  }
  assert.notDeepEqual(decoded[0].data, decoded[1].data);
  assert.notDeepEqual(decoded[0].data, decoded[2].data);
  const taller = PNG.sync.read(renderCard(fixture(195), 'inter'));
  assert.deepEqual([taller.width, taller.height], [420, 240]);
});
