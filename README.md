# github-readme-stats-fonts

Readme Card Fonts customizes fonts on existing GitHub Readme Stats cards. Paste a card URL or Markdown into the editor, pick a font, and copy the new Markdown. The endpoint preserves the source card's theme and produces 420-pixel-wide PNGs with a compact minimum height.

## Run locally

Use Node.js 22 or newer.

```sh
npm ci
npm start
```

Open `http://localhost:3000`. Set `PORT` to choose another port. For README use, host the Node service at a public HTTPS address and open the editor there before copying Markdown.

## Card API

`GET /api/card?font=nunito&src=<URL-encoded card URL>`

Fonts are `inter`, `nunito`, and `mono` (JetBrains Mono). The API accepts the official GitHub Readme Stats Stats and Top Languages URLs. It retrieves and restyles the upstream SVG, rasterizes it with bundled fonts, and caches the PNG for 15 minutes. GitHub may additionally cache images on its side. Custom upstream hosts and font uploads are outside this version's scope.

Card data and source artwork come from [GitHub Readme Stats](https://github.com/anuraghazra/github-readme-stats). Font files are supplied by their respective font packages and are licensed under the SIL Open Font License.

The gamerinl10n profile cards use the [CookieRun Typeface, designed by Devsisters](https://www.cookierunfont.com/static/download/License_ko_en.pdf). The production build downloads the original font files from Devsisters.
