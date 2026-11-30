# github-readme-stats-fonts

[한국어](README.ko.md) · [Open the editor](https://github-readme-stats-fonts.vercel.app/)

Readme Card Fonts customizes fonts on existing GitHub Readme Stats cards. Paste a card URL or Markdown into the editor, pick a font, and copy the new Markdown. The endpoint preserves the source card's theme and produces 420-pixel-wide PNGs with a compact minimum height.

## Run locally

Use Node.js 22 or newer.

```sh
npm ci
bash scripts/install-public-fonts.sh
npm start
```

Open `http://localhost:3000`. Set `PORT` to choose another port. For README use, host the Node service at a public HTTPS address and open the editor there before copying Markdown.

## Card API

`GET /api/card?font=nunito&src=<URL-encoded card URL>`

Public font IDs are `inter`, `nunito`, `mono`, `gmarket`, `maple`, `jua`, `dohyeon`, `blackhan`, and `silkscreen`. The API accepts the official GitHub Readme Stats Stats and Top Languages URLs. It retrieves and restyles the upstream SVG, rasterizes it with bundled fonts, and caches successful PNGs. Each warm instance retains source SVGs for five minutes and rendered PNGs for 15 minutes. Vercel caches successful responses for four hours, with up to one hour of stale delivery during revalidation. Browser caching is 15 minutes. New renders are limited to eight concurrent requests per instance. GitHub can cache embeds independently. Custom upstream hosts and font uploads are outside this version's scope.

Card data and source artwork come from [GitHub Readme Stats](https://github.com/anuraghazra/github-readme-stats). Public font sources and notices are listed below.

The gamerinl10n profile cards use the [CookieRun Typeface, designed by Devsisters](https://www.cookierunfont.com/static/download/License_ko_en.pdf). The production build downloads the original font files from Devsisters.

## Public fonts

- [Gmarket Sans](https://corp.gmarket.com/fonts/) is provided by Gmarket under the SIL Open Font License.
- MapleStory Typeface © Nexon Korea Corporation. Nexon permits free use and distribution in original form, including bundling with this notice. The typeface may not be modified or sold separately. See the [full Nexon notice](https://maplestory.nexon.com/Media/Font).
- Jua, Do Hyeon, Black Han Sans, and Silkscreen are distributed under the SIL Open Font License. See the [Jua](https://github.com/google/fonts/blob/main/ofl/jua/OFL.txt), [Do Hyeon](https://github.com/google/fonts/blob/main/ofl/dohyeon/OFL.txt), [Black Han Sans](https://github.com/google/fonts/blob/main/ofl/blackhansans/OFL.txt), and [Silkscreen](https://github.com/google/fonts/blob/main/ofl/silkscreen/OFL.txt) license files. Inter, Nunito, and JetBrains Mono ship with their licenses in their font packages.
