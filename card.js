import { createRequire } from 'node:module';
import { Resvg } from '@resvg/resvg-js';
import { PNG } from 'pngjs';
import { blocksSvg } from './blocks.js';
import { palettes } from './palettes.js';

const require = createRequire(import.meta.url);
const fonts = new Map([
  ['gmarket', { family: 'Gmarket Sans TTF', files: () => [
    require.resolve('./card-fonts/GmarketSans-Medium.ttf'),
    require.resolve('./card-fonts/GmarketSans-Bold.ttf'),
  ] }],
  ['maple', { family: 'Maplestory', files: () => [
    require.resolve('./card-fonts/Maplestory-Light.ttf'),
    require.resolve('./card-fonts/Maplestory-Bold.ttf'),
  ] }],
  ['jua', { family: 'Jua', files: () => [
    require.resolve('./card-fonts/Jua.ttf'),
  ] }],
  ['dohyeon', { family: 'Do Hyeon', files: () => [
    require.resolve('./card-fonts/DoHyeon.ttf'),
  ] }],
  ['blackhan', { family: 'Black Han Sans', files: () => [
    require.resolve('./card-fonts/BlackHanSans.ttf'),
  ] }],
  ['silkscreen', { family: 'Silkscreen', files: () => [
    require.resolve('./card-fonts/Silkscreen.ttf'),
  ] }],
  ['cookierun', { family: 'CookieRun', files: () => [
    require.resolve('./card-fonts/CookieRun-Regular.ttf'),
    require.resolve('./card-fonts/CookieRun-Bold.ttf'),
  ] }],
  ['inter', { family: 'Inter', files: () => [
    require.resolve('@expo-google-fonts/inter/400Regular/Inter_400Regular.ttf'),
    require.resolve('@expo-google-fonts/inter/600SemiBold/Inter_600SemiBold.ttf'),
    require.resolve('@expo-google-fonts/inter/700Bold/Inter_700Bold.ttf'),
  ] }],
  ['nunito', { family: 'Nunito', files: () => [
    require.resolve('@expo-google-fonts/nunito/400Regular/Nunito_400Regular.ttf'),
    require.resolve('@expo-google-fonts/nunito/600SemiBold/Nunito_600SemiBold.ttf'),
    require.resolve('@expo-google-fonts/nunito/700Bold/Nunito_700Bold.ttf'),
  ] }],
  ['mono', { family: 'JetBrains Mono', files: () => [
    require.resolve('@expo-google-fonts/jetbrains-mono/400Regular/JetBrainsMono_400Regular.ttf'),
    require.resolve('@expo-google-fonts/jetbrains-mono/600SemiBold/JetBrainsMono_600SemiBold.ttf'),
    require.resolve('@expo-google-fonts/jetbrains-mono/700Bold/JetBrainsMono_700Bold.ttf'),
  ] }],
]);

const upstreamHost = 'https://github-readme-stats.vercel.app';
const paths = new Map([['/api', '/api'], ['/api/top-langs', '/api/top-langs/']]);
const maxSourceBytes = 128 * 1024;
const width = 420;
const maxHeight = 240;
const compactHeight = 170;

export function parseCardRequest(requestUrl) {
  const params = new URL(requestUrl, 'http://localhost').searchParams;
  const source = params.get('src');
  const theme = params.get('theme') ?? 'classic';
  if (!['classic', 'blocks', 'voxel'].includes(theme)) throw new Error('Choose a supported theme.');
  const palette = params.get('palette');
  if (palette && !palettes.has(palette)) throw new Error('Choose a supported card palette.');
  const font = params.get('font') ?? 'inter';
  if (!fonts.has(font)) throw new Error('Choose a supported font.');
  if (!source || source.length > 2400) throw new Error('Paste a GitHub Readme Stats card URL.');

  const url = URL.parse(source);
  const path = url && paths.get(url.pathname.replace(/\/$/, ''));
  if (!path || url.origin !== upstreamHost || url.username || url.password || url.hash) {
    throw new Error('Use an official GitHub Readme Stats Stats or Top Languages URL.');
  }
  if (!/^[a-z0-9](?:[a-z0-9-]{0,38})$/i.test(url.searchParams.get('username') ?? '')) {
    throw new Error('The card URL needs a GitHub username.');
  }

  if (font === 'cookierun' && url.searchParams.get('username').toLowerCase() !== 'gamerinl10n') {
    throw new Error('CookieRun is available on the gamerinl10n profile.');
  }

  url.pathname = path;
  url.searchParams.set('disable_animations', 'true');
  url.searchParams.set('card_width', String(width));
  url.searchParams.set('hide_border', 'true');
  url.searchParams.set('border_radius', '0');
  const kind = path === '/api' ? 'stats' : 'languages';
  if (theme !== 'classic' && kind === 'languages') {
    url.searchParams.set('layout', 'compact');
    url.searchParams.set('langs_count', String(Math.min(6, Math.max(1, Number(url.searchParams.get('langs_count')) || 6))));
  }
  if (theme !== 'classic' && kind === 'stats') url.searchParams.delete('hide');
  if (theme === 'classic' && palette) {
    const [background, foreground, border] = palettes.get(palette);
    for (const [key, color] of Object.entries({
      bg_color: background, title_color: foreground, text_color: foreground,
      icon_color: foreground, border_color: border,
    })) url.searchParams.set(key, color.slice(1));
  }
  return { url, font, theme, kind, palette };
}

export async function fetchCardSvg(url) {
  const response = await fetch(url, {
    redirect: 'error',
    signal: AbortSignal.timeout(8000),
    headers: { Accept: 'image/svg+xml' },
  });
  if (!response.ok || !response.headers.get('content-type')?.startsWith('image/svg+xml')) {
    await response.body?.cancel();
    throw new Error('GitHub Readme Stats did not return a card.');
  }

  const chunks = [];
  let length = 0;
  for await (const chunk of response.body) {
    length += chunk.length;
    if (length > maxSourceBytes) throw new Error('The source card is too large.');
    chunks.push(chunk);
  }
  return Buffer.concat(chunks).toString('utf8');
}

export function renderCard(svg, font, theme = 'classic', kind, palette) {
  // Rasterize the official card locally. It has no reason to load external resources.
  if (!/^\s*<svg\b/i.test(svg) || /<!DOCTYPE|<!ENTITY|<(?:[\w.-]+:)?(?:image|use|script|foreignObject)\b|\bhref\s*=\s*['"](?!#)|@import|url\(\s*['"]?(?!#)/i.test(svg)) {
    throw new Error('The upstream SVG uses an unsupported resource.');
  }
  if (/Something went wrong|Could not resolve to a User|maximum retry/i.test(svg)) {
    throw new Error('GitHub Readme Stats could not load this account.');
  }
  const { family, files } = fonts.get(font);
  const fontFiles = files();
  if (theme !== 'classic') {
    return new Resvg(blocksSvg(svg, kind, family, palettes.get(palette ?? 'mint'), theme === 'voxel'), {
      fitTo: { mode: 'zoom', value: 2 },
      font: { fontFiles, loadSystemFonts: false, defaultFontFamily: family },
    }).render().asPng();
  }
  let restyled = svg
    .replace(/(\.stagger\s*\{[^}]*?opacity\s*:\s*)0\b/g, (_, prefix) => `${prefix}1`)
    .replace(/font-family\s*:[^;}]+/gi, `font-family: '${family}'`)
    .replace(/(\bfont\s*:\s*[^;}]*?\d+(?:\.\d+)?px(?:\/[^\s;]+)?\s+)[^;}]+/gi, `$1'${family}'`);
  if (font === 'cookierun') {
    const labels = new Map([
      ['Total Stars Earned:', 'Stars'],
      ['Total Commits (last year):', 'Commits · past year'],
      ['Total PRs:', 'Pull requests'],
      ['Total Issues:', 'Issues'],
      ['Contributed to (last year):', 'Repos contributed to · past year'],
    ]);
    const languageColors = new Map([
      ['#3572a5', '#79a8c0'],
      ['#f1e05a', '#bc9d58'],
      ['#563d7c', '#937ba9'],
      ['#663399', '#937ba9'],
      ['#e34c26', '#ce9486'],
      ['#89e051', '#72a06a'],
    ]);
    restyled = restyled
      .replace(/<text\b[^>]*>[\s\S]*?<\/text>/g, text => {
        const label = text.match(/>([^<>]+)<\/text>$/)?.[1].trim();
        const title = /data-testid="card-title"/.test(text);
        const value = /data-testid="(?:stars|commits|prs|issues|contribs)"/.test(text);
        const rule = title ? 'font-size:17px;font-weight:700' :
          value ? 'font-size:14px;font-weight:700' : 'font-size:13px;font-weight:400';
        const styled = text.replace(/^<text\b[^>]*>/, tag => {
          const aligned = value ? tag.replace(/\bx="[\d.]+"/, 'x="265"') : tag;
          if (/\bstyle="/.test(aligned)) {
            return aligned.replace(/\bstyle="([^"]*)"/, (_, style) => `style="${style};${rule}"`);
          }
          return aligned.slice(0, -1) + ` style="${rule}">`;
        });
        return labels.has(label) ? styled.replace(label, labels.get(label)) : styled;
      })
      .replace(/#[0-9a-f]{6}\b/gi, color => languageColors.get(color.toLowerCase()) ?? color);
  }
  const natural = new Resvg(restyled, {
    font: { fontFiles, loadSystemFonts: false, defaultFontFamily: family },
  });
  const scale = font === 'cookierun' ? 2 : 1;
  const ratio = scale * Math.min(1, width / natural.width, maxHeight / natural.height);
  const rendered = ratio === 1 ? natural.render() : new Resvg(restyled, {
    fitTo: { mode: 'zoom', value: ratio },
    font: { fontFiles, loadSystemFonts: false, defaultFontFamily: family },
  }).render();
  const card = PNG.sync.read(rendered.asPng());

  // Extend the card's own background below its content to keep both card types aligned.
  const height = Math.max(compactHeight * scale, card.height);
  const outputWidth = width * scale;
  const output = new PNG({ width: outputWidth, height });
  const originX = Math.floor((outputWidth - card.width) / 2);
  const backgroundRow = Math.max(0, card.height - 5 * scale);
  const bottom = backgroundRow * card.width * 4;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < outputWidth; x++) {
      const sourceX = x - originX;
      const inside = sourceX >= 0 && sourceX < card.width && y < card.height - 2 * scale;
      const backgroundX = Math.min(card.width - 2, Math.max(1, sourceX));
      const sample = inside ? (y * card.width + sourceX) * 4 : bottom + backgroundX * 4;
      card.data.copy(output.data, (y * outputWidth + x) * 4, sample, sample + 4);
    }
  }
  const radius = 14 * scale;
  for (let y = 0; y < radius; y++) {
    for (let x = 0; x < radius; x++) {
      const distance = Math.hypot(radius - x - 0.5, radius - y - 0.5);
      const coverage = Math.max(0, Math.min(1, radius + 0.5 - distance));
      for (const row of [y, height - y - 1]) {
        for (const column of [x, outputWidth - x - 1]) {
          const alpha = (row * outputWidth + column) * 4 + 3;
          output.data[alpha] = Math.round(output.data[alpha] * coverage);
        }
      }
    }
  }
  return PNG.sync.write(output);
}
