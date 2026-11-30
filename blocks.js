const metrics = [['commits', 'Commits'], ['prs', 'Pull requests'], ['stars', 'Stars']];

export function blocksSvg(svg, kind, family, colors, voxel) {
  const [background, foreground, border, tiles, shadow, palette] = colors;
  const radius = voxel ? 0 : 10;
  const rows = [...svg.matchAll(/<text\b[^>]*\bdata-testid=(?:"([^"]+)"|'([^']+)')[^>]*>\s*([^<>]*?)\s*<\/text>/g)];
  const values = new Map(rows.map(([, id, alternate, value]) => [id ?? alternate, value]));
  const text = (x, y, value, size = 13, bold = false) =>
    '<text x="' + x + '" y="' + y + '" font-size="' + size + '" font-weight="' + (bold ? 700 : 400) + '" fill="' + foreground + '">' + value + '</text>';
  let body;
  if (kind === 'stats') {
    body = metrics.map(([id, label], i) => {
      const value = values.get(id);
      if (!/^[0-9][0-9.,\s]*[KMB]?$/i.test(value ?? '')) throw new Error('A stats value is missing.');
      const x = 23 + 128 * i;
      return '<rect x="' + x + '" y="64" width="118" height="81" rx="' + radius + '" fill="' + (voxel ? '#856449' : shadow) + '"/>' +
        '<rect x="' + x + '" y="59" width="118" height="81" rx="' + radius + '" fill="' + tiles[i] + '"/>' +
        (voxel ? '<path d="M' + x + ' 59h118v7h-18v3h-21v-3h-24v3h-17v-3h-38Z" fill="#79a651"/>' : '') +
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
    body = '<clipPath id="track"><rect x="23" y="56" width="374" height="26" rx="' + (voxel ? 0 : 5) + '"/></clipPath>' +
      '<g clip-path="url(#track)">' + segments + '<path d="M23 57h374" stroke="white" stroke-opacity=".3" stroke-width="4"/>' +
      '<path d="M23 80h374" stroke="#173c30" stroke-opacity=".28" stroke-width="5"/>' + seams + '</g>' +
      (voxel ? '<path d="M23 82h374v5H23Z" fill="#856449"/>' : '') +
      languages.map(({ name, share }, i) => {
        const x = 23 + (i % 2) * 192;
        const y = 106 + Math.floor(i / 2) * 19;
        return '<rect x="' + x + '" y="' + (y - 9) + '" width="9" height="9" rx="2" fill="' + palette[i] + '"/>' +
          text(x + 15, y, name + ' ' + share + '%', 12);
      }).join('');
  }
  return '<svg xmlns="http://www.w3.org/2000/svg" width="420" height="170" viewBox="0 0 420 170">' +
    '<rect width="420" height="170" rx="14" fill="' + background + '"/><rect x=".5" y=".5" width="419" height="169" rx="13.5" fill="none" stroke="' + border + '"/>' +
    '<g font-family="' + family + '">' + text(23, 37, kind === 'stats' ? 'GitHub Stats' : 'Top Languages', 19, true) + body + '</g></svg>';
}
