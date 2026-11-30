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

const translations = {
  "Source on GitHub ↗": "GitHub에서 소스 보기 ↗",
  "Make your GitHub cards.": "내 GitHub 카드 만들기",
  "Enter your GitHub username, choose a font, and copy the code into your profile README.": "GitHub 사용자 이름을 입력하고 글꼴을 고른 뒤, 코드를 복사해 프로필 README에 붙여 넣으세요.",
  "Card settings": "카드 설정",
  "GitHub username": "GitHub 사용자 이름",
  "Import existing cards": "기존 카드 가져오기",
  "Card URL or Markdown": "카드 URL 또는 Markdown",
  "Paste up to two Stats or Top Languages image URLs. They can be on separate lines or inside Markdown.": "Stats 또는 Top Languages 이미지 주소를 최대 두 개 붙여 넣으세요. 줄마다 입력하거나 Markdown 코드를 그대로 붙여 넣을 수 있어요.",
  "Font": "글꼴",
  "Preview the selected font on both cards.": "선택한 글꼴을 두 카드에서 미리 볼 수 있어요.",
  "Korean and game-inspired": "한글 및 게임풍 글꼴",
  "Everyday": "기본 글꼴",
  "Gmarket Sans": "G마켓 산스",
  "MapleStory · Nexon": "메이플스토리 · 넥슨",
  "Jua": "배민 주아",
  "Do Hyeon": "배민 도현",
  "Black Han Sans": "검은고딕",
  "Card theme": "카드 테마",
  "Classic": "클래식",
  "Blocks": "블록",
  "Voxel Meadow": "복셀 초원",
  "Card palette": "카드 색상",
  "Default or imported colors": "기본 또는 가져온 색상",
  "Mint": "민트",
  "Forest Night": "밤의 숲",
  "Cream": "크림",
  "Lavender": "라벤더",
  "Pixel Blue": "픽셀 블루",
  "Update preview": "미리보기 업데이트",
  "Try an example": "예시 불러오기",
  "Preview": "미리보기",
  "Preview background": "미리보기 배경",
  "Light": "라이트",
  "Dark": "다크",
  "README Markdown": "README 코드",
  "Copy README code": "README 코드 복사",
  "Enter a GitHub username such as octocat.": "octocat과 같은 GitHub 사용자 이름을 입력하세요.",
  "Enter one or two GitHub Readme Stats card URLs with a username.": "사용자 이름이 포함된 카드 URL을 한두 개 입력하세요.",
  "Check the format of your card URL.": "카드 URL 형식을 확인하세요.",
  "Loading preview…": "미리보기를 불러오는 중…",
  "A card could not load. Check the source URL or try again shortly.": "카드를 불러오지 못했어요. 원본 URL을 확인하거나 잠시 후 다시 시도하세요.",
  "Update the preview to apply your changes.": "변경 사항을 적용하려면 미리보기를 업데이트하세요.",
  "Copied to clipboard.": "클립보드에 복사했어요.",
  "Markdown selected. Press Ctrl+C or Command+C to copy.": "코드를 선택했어요. Ctrl+C 또는 Command+C를 눌러 복사하세요."
};
let language = 'en';
try {
  if (localStorage.getItem('rcf-language') === 'ko') language = 'ko';
} catch {}
const translate = value => language === 'ko' ? translations[value] ?? value : value;
const languageToggle = document.querySelector('#language-toggle');

function setLanguage() {
  document.documentElement.lang = language;
  languageToggle.textContent = language === 'ko' ? 'English' : '한국어';
  languageToggle.lang = language === 'ko' ? 'en' : 'ko';
  for (const element of document.querySelectorAll('[data-i18n]')) {
    element.textContent = translate(element.dataset.i18n);
  }
  for (const element of document.querySelectorAll('[data-i18n-attr]')) {
    element.setAttribute(element.tagName === 'OPTGROUP' ? 'label' : 'aria-label', translate(element.dataset.i18nAttr));
  }
  for (const element of [feedback, copyStatus]) {
    if (element.dataset.message) element.textContent = translate(element.dataset.message);
  }
}

function message(element, value) {
  element.dataset.message = value;
  element.textContent = translate(value);
}

languageToggle.addEventListener('click', () => {
  language = language === 'ko' ? 'en' : 'ko';
  try {
    localStorage.setItem('rcf-language', language);
  } catch {}
  setLanguage();
});
setLanguage();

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
  message(copyStatus, '');

  let cards;
  try {
    cards = readSources(importSettings.open ? source.value : cardsForUsername(username.value.trim()));
  } catch (error) {
    (importSettings.open ? source : username).setAttribute('aria-invalid', 'true');
    message(feedback, error instanceof TypeError ? 'Check the format of your card URL.' : error.message);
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
  message(feedback, 'Loading preview…');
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
      message(feedback, 'A card could not load. Check the source URL or try again shortly.');
      feedback.dataset.kind = 'error';
      return;
    }

    message(feedback, '');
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
  message(copyStatus, '');
  message(feedback, 'Update the preview to apply your changes.');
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
    message(copyStatus, 'Copied to clipboard.');
  } catch {
    output.focus();
    output.select();
    message(copyStatus, 'Markdown selected. Press Ctrl+C or Command+C to copy.');
  }
});

const initialUser = new URLSearchParams(location.search).get('user');
username.value = initialUser ?? 'gamerinl10n';
source.value = cardsForUsername('gamerinl10n');
updatePreview();
