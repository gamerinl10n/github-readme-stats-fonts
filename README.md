# github-readme-stats-fonts

[한국어](README.ko.md)

Readme Card Fonts customizes fonts on existing GitHub Readme Stats cards. Paste a card URL or Markdown into the editor, pick a font, and copy the new Markdown. The endpoint preserves the source card's theme and produces 420-pixel-wide PNGs with a compact minimum height.

## How to use

1. Copy the [workflow template](examples/readme-cards.yml) into `.github/workflows/readme-cards.yml` on your profile repository's default branch. The workflow uses the repository owner's GitHub username.
2. To change the design, edit `CARD_FONT`, `CARD_THEME`, and `CARD_PALETTE` near the top of the YAML. Themes are `classic`, `blocks`, and `voxel`. Palettes are `mint`, `forest`, `cream`, `lavender`, and `blue`.
3. Wait for **Generate README cards** in the repository's **Actions** tab to finish. You can also run it from that tab. Then paste this into your profile README.

```html
<p align="center">
  <img width="47%" alt="GitHub stats" src=".github/readme-cards/stats.png">
  <img width="47%" alt="Most used languages" src=".github/readme-cards/languages.png">
</p>
```

The workflow refreshes the PNGs daily. GitHub serves the checked-in images directly. Only workflow runs contact GitHub Readme Stats for source data. The workflow needs permission to commit the images and uses GitHub's built-in token.

## Run locally

Use Node.js 22 or newer.

```sh
npm ci
bash scripts/install-public-fonts.sh
npm start
```

Open `http://localhost:3000`. Set `PORT` to choose another port. Use the workflow above to publish cards on GitHub.

## Card API

`GET /api/card?font=nunito&src=<URL-encoded card URL>`

Public font IDs are `inter`, `nunito`, `mono`, `gmarket`, `maple`, `jua`, `dohyeon`, `blackhan`, and `silkscreen`. The API accepts the official GitHub Readme Stats Stats and Top Languages URLs. It retrieves and restyles the upstream SVG, rasterizes it with bundled fonts, and caches successful PNGs. Each warm instance retains source SVGs for five minutes and rendered PNGs for 15 minutes. Vercel caches successful responses for four hours, with up to one hour of stale delivery during revalidation. Browser caching is 15 minutes. New renders are limited to eight concurrent requests per instance. GitHub can cache embeds independently. Custom upstream hosts and font uploads are outside this version's scope.

Card data and source artwork come from [GitHub Readme Stats](https://github.com/anuraghazra/github-readme-stats). Public font sources and notices are listed below.

The gamerinl10n profile cards use the [CookieRun Typeface, designed by Devsisters](https://www.cookierunfont.com/static/download/License_ko_en.pdf). The production build downloads the original font files from Devsisters.

## Public fonts

- [Gmarket Sans](https://corp.gmarket.com/fonts/) is provided by Gmarket under the SIL Open Font License.
- MapleStory Typeface © Nexon Korea Corporation. Nexon permits free use and distribution in original form, including bundling with this notice. The typeface may not be modified or sold separately. See the [full Nexon notice](https://maplestory.nexon.com/Media/Font).
- Jua, Do Hyeon, Black Han Sans, and Silkscreen are distributed under the SIL Open Font License. See the [Jua](https://github.com/google/fonts/blob/main/ofl/jua/OFL.txt), [Do Hyeon](https://github.com/google/fonts/blob/main/ofl/dohyeon/OFL.txt), [Black Han Sans](https://github.com/google/fonts/blob/main/ofl/blackhansans/OFL.txt), and [Silkscreen](https://github.com/google/fonts/blob/main/ofl/silkscreen/OFL.txt) license files. Inter, Nunito, and JetBrains Mono ship with their licenses in their font packages.
