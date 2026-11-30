const metrics = [['commits', 'Commits'], ['prs', 'Pull requests'], ['stars', 'Stars']];
const palette = ['#4e846c', '#8a622c', '#516d97', '#895f7c', '#8a5446', '#507875'];

export function blocksSvg(svg, kind, family) {
  const rows = [...svg.matchAll(/<text\b[^>]*\bdata-testid=(?:"([^"]+)"|'([^']+)')[^>]*>\s*([^<>]*?)\s*<\/text>/g)];
  const values = new Map(rows.map(([, id, alternate, value]) => [id ?? alternate, value]));
  const text = (x, y, value, size = 13, bold = false) =>
    '<text x="' + x + '" y="' + y + '" font-size="' + size + '" font-weight="' + (bold ? 700 : 400) + '" fill="#234739">' + value + '</text>';
  let body;
  if (kind === 'stats') {
    body = metrics.map(([id, label], i) => {
      const value = values.get(id);
      if (!/^[0-9][0-9.,\s]*[KMB]?$/i.test(value ?? '')) throw new Error('A stats value is missing.');
      const x = 23 + 128 * i;
      return '<rect x="' + x + '" y="64" width="118" height="81" rx="10" fill="#a5bca0"/>' +
        '<rect x="' + x + '" y="59" width="118" height="81" rx="10" fill="' + ['#d8ebcb', '#e5edce', '#d6eae4'][i] + '"/>' +
        text(x + 12, 97, value, 26, true) + text(x + 12, 123, label, 12);
    }).join('');
  } else {
    const languages = rows.filter(([, id, alt]) => (id ?? alt) === 'lang-name').slice(0, 6).map(([, , , value]) => {
      const match = value.match(/^(.+?)\s+([\d.]+)%$/);
      if (!match) throw new Error('A language percentage is missing.');
      return { name: match[1].replace(/&(?!amp;|lt;|gt;|quot;|apos;)/g, '&amp;'), share: Number(match[2]) };
    });
    const total = languages.reduce((sum, language) => sum + language.share, 0);
    if (!(total > 0)) throw new Error('No language statistics are available.');
    let x = 23;
    const segments = languages.map(({ share }, i) => {
      const span = share / total * 374;
      const segment = '<rect x="' + x + '" y="56" width="' + span + '" height="26" fill="' + palette[i] + '"/>';
      x += span;
      return segment;
    }).join('');
    const seams = Array.from({ length: 15 }, (_, i) =>
      '<path d="M' + (23 + (i + 1) * 374 / 16) + ' 56v26" stroke="#ffffff" stroke-opacity=".28"/>').join('');
    body = '<clipPath id="track"><rect x="23" y="56" width="374" height="26" rx="5"/></clipPath>' +
      '<g clip-path="url(#track)">' + segments + '<path d="M23 57h374" stroke="white" stroke-opacity=".3" stroke-width="4"/>' +
      '<path d="M23 80h374" stroke="#173c30" stroke-opacity=".28" stroke-width="5"/>' + seams + '</g>' +
      languages.map(({ name, share }, i) => {
        const x = 23 + (i % 2) * 192;
        const y = 106 + Math.floor(i / 2) * 19;
        return '<rect x="' + x + '" y="' + (y - 9) + '" width="9" height="9" rx="2" fill="' + palette[i] + '"/>' +
          text(x + 15, y, name + ' ' + share + '%', 12);
      }).join('');
  }
  return '<svg xmlns="http://www.w3.org/2000/svg" width="420" height="170" viewBox="0 0 420 170">' +
    '<rect width="420" height="170" rx="14" fill="#edf7ee"/><rect x=".5" y=".5" width="419" height="169" rx="13.5" fill="none" stroke="#a8c4ad"/>' +
    '<g font-family="' + family + '">' + text(23, 37, kind === 'stats' ? 'GitHub Stats' : 'Top Languages', 19, true) + body + '</g></svg>';
}
