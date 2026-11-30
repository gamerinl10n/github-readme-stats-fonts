const upstreamHost = 'github-readme-stats.vercel.app';
const statsPath = '/api';
const languagesPath = '/api/top-langs';
const exampleColors = '&title_color=0F766E&text_color=234842&bg_color=F0FAF7&border_color=98DDCA';

const example = [
  `https://${upstreamHost}${statsPath}?username=gamerinl10n&show_icons=true&hide_rank=true${exampleColors}`,
  `https://${upstreamHost}${languagesPath}/?username=gamerinl10n&layout=compact${exampleColors}`,
].join('\n');

const editor = document.querySelector('#editor');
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
  preview.replaceChildren();
  output.value = '';
  copy.disabled = true;
  copyStatus.textContent = '';

  let cards;
  try {
    cards = readSources(source.value);
  } catch (error) {
    source.setAttribute('aria-invalid', 'true');
    feedback.textContent = error instanceof TypeError ? 'Check the format of your card URL.' : error.message;
    feedback.dataset.kind = 'error';
    preview.removeAttribute('aria-busy');
    return;
  }

  const font = new FormData(editor).get('font');
  const markdown = [];
  const results = [];
  preview.setAttribute('aria-busy', 'true');
  feedback.textContent = 'Loading preview…';
  feedback.dataset.kind = '';

  for (const { source: original, alt } of cards) {
    const url = new URL('/api/card', window.location.origin);
    url.search = new URLSearchParams({ font, src: original });
    markdown.push(`![${alt}](${url.href})`);

    const image = document.createElement('img');
    image.alt = alt;
    results.push(new Promise((resolve) => {
      image.addEventListener('load', () => resolve(true), { once: true });
      image.addEventListener('error', () => resolve(false), { once: true });
    }));
    image.src = url.href;
    preview.append(image);
  }

  const snippet = markdown.join('\n');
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
  if (event.target.name === 'font') updatePreview();
});

source.addEventListener('input', () => {
  generation++;
  source.removeAttribute('aria-invalid');
  preview.removeAttribute('aria-busy');
  output.value = '';
  copy.disabled = true;
  copyStatus.textContent = '';
  feedback.textContent = 'Update the preview to apply the new URL.';
  feedback.dataset.kind = '';
});

document.querySelector('#example').addEventListener('click', () => {
  source.value = example;
  updatePreview();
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

source.value = example;
updatePreview();
