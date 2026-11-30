const upstreamHost = 'github-readme-stats.vercel.app';
const statsPath = '/api';
const languagesPath = '/api/top-langs';
const colors = '&title_color=275044&text_color=35594E&icon_color=62917A&bg_color=ECF8F2&border_color=98DDCA';

function cardsForUsername(username) {
  if (!/^[a-z0-9](?:[a-z0-9-]{0,37}[a-z0-9])?$/i.test(username)) {
    throw new Error('Enter a GitHub username such as octocat.');
  }
  return [
    `https://${upstreamHost}${statsPath}?username=${username}&show_icons=true&hide_rank=true&line_height=20${colors}`,
    `https://${upstreamHost}${languagesPath}/?username=${username}&layout=compact&langs_count=6${colors}`,
  ].join('\n');
}

const editor = document.querySelector('#editor');
const username = document.querySelector('#username');
const importSettings = document.querySelector('#import-settings');
const source = document.querySelector('#source');
const preview = document.querySelector('#preview');
const feedback = document.querySelector('#preview-status');
const output = document.querySelector('#markdown');
const copy = document.querySelector('#copy');
const copyStatus = document.querySelector('#copy-status');

let generation = 0;

function readSources(value) {
  const matches = value.trim().match(/https:\/\/[^\s)>\x22']+/g) ?? [];
  const cards = new Map();

  for (const match of matches) {
    const url = new URL(match.replaceAll('&amp;', '&').replaceAll('\\&', '&'));
    const path = url.pathname.replace(/\/$/, '');
    if (url.origin !== `https://${upstreamHost}` || url.username || url.password) continue;
    if (![statsPath, languagesPath].includes(path) || !url.searchParams.get('username')) continue;

    url.hash = '';
    cards.set(url.href, {
      source: url.href,
      alt: path === statsPath ? 'GitHub stats' : 'Most used languages',
    });
  }

  if (cards.size < 1 || cards.size > 2) {
    throw new Error('Enter one or two GitHub Readme Stats card URLs with a username.');
  }

  return [...cards.values()];
}

function updatePreview() {
  const currentGeneration = ++generation;
  source.removeAttribute('aria-invalid');
  username.removeAttribute('aria-invalid');
  preview.replaceChildren();
  output.value = '';
  copy.disabled = true;
  copyStatus.textContent = '';

  let cards;
  try {
    cards = readSources(importSettings.open ? source.value : cardsForUsername(username.value.trim()));
  } catch (error) {
    (importSettings.open ? source : username).setAttribute('aria-invalid', 'true');
    feedback.textContent = error instanceof TypeError ? 'Check the format of your card URL.' : error.message;
    feedback.dataset.kind = 'error';
    preview.removeAttribute('aria-busy');
    return;
  }

  const settings = new FormData(editor);
  const font = settings.get('font');
  const theme = settings.get('theme');
  const palette = settings.get('palette');
  const markdown = [];
  const results = [];
  preview.setAttribute('aria-busy', 'true');
  feedback.textContent = 'Loading preview…';
  feedback.dataset.kind = '';

  for (const { source: original, alt } of cards) {
    const url = new URL('/api/card', window.location.origin);
    const params = new URLSearchParams({ font, theme, src: original });
    if (palette) params.set('palette', palette);
    url.search = params;
    markdown.push(cards.length === 1 ? `![${alt}](${url.href})` :
      `  <img width="47%" alt="${alt}" src="${url.href.replaceAll('&', '&amp;')}">`);

    const image = document.createElement('img');
    image.alt = alt;
    results.push(new Promise((resolve) => {
      image.addEventListener('load', () => resolve(true), { once: true });
      image.addEventListener('error', () => resolve(false), { once: true });
    }));
    image.src = url.href;
    preview.append(image);
  }

  const snippet = cards.length === 1 ? markdown[0] :
    ['<p align="center">', ...markdown, '</p>'].join('\n');
  Promise.all(results).then((loaded) => {
    if (currentGeneration !== generation) return;

    preview.removeAttribute('aria-busy');
    if (!loaded.every(Boolean)) {
      feedback.textContent = 'A card could not load. Check the source URL or try again shortly.';
      feedback.dataset.kind = 'error';
      return;
    }

    feedback.textContent = '';
    output.value = snippet;
    copy.disabled = false;
  });
}

editor.addEventListener('submit', (event) => {
  event.preventDefault();
  updatePreview();
});
editor.addEventListener('change', (event) => {
  if (['font', 'theme', 'palette'].includes(event.target.name)) updatePreview();
});

function clearOutput() {
  generation++;
  source.removeAttribute('aria-invalid');
  preview.removeAttribute('aria-busy');
  output.value = '';
  copy.disabled = true;
  copyStatus.textContent = '';
  feedback.textContent = 'Update the preview to apply your changes.';
  feedback.dataset.kind = '';
}
source.addEventListener('input', clearOutput);
username.addEventListener('input', clearOutput);
importSettings.addEventListener('toggle', clearOutput);

document.querySelector('#example').addEventListener('click', () => {
  importSettings.open = false;
  username.value = 'octocat';
  source.value = '';
  requestAnimationFrame(updatePreview);
});

const appearanceButtons = document.querySelectorAll('[data-appearance]');
for (const button of appearanceButtons) {
  button.addEventListener('click', () => {
    preview.dataset.theme = button.dataset.appearance;
    for (const option of appearanceButtons) option.setAttribute('aria-pressed', String(option === button));
  });
}

copy.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(output.value);
    copyStatus.textContent = 'Copied to clipboard.';
  } catch {
    output.focus();
    output.select();
    copyStatus.textContent = 'Markdown selected. Press Ctrl+C or Command+C to copy.';
  }
});

const initialUser = new URLSearchParams(location.search).get('user');
username.value = initialUser ?? 'gamerinl10n';
source.value = cardsForUsername('gamerinl10n');
updatePreview();
