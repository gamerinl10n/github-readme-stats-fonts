# GitHub Readme Stats Fonts

**English** · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [日本語](README.ja.md)

**[Add the cards to your profile](#how-to-use)** · [Preview the workflow](examples/readme-cards.yml)

## Compare fonts

| MapleStory | Silkscreen |
| --- | --- |
| ![MapleStory typeface on mint Blocks stats](examples/blocks-maple-mint.png) | ![Silkscreen typeface on mint Blocks stats](examples/blocks-silkscreen-mint.png) |

## Compare themes and palettes

| Classic · Cream | Voxel Meadow · Forest Night |
| --- | --- |
| ![Gmarket Sans in Cream Classic languages](examples/classic-gmarket-cream.png) | ![Gmarket Sans in Forest Night Voxel Meadow languages](examples/voxel-gmarket-forest.png) |

Customize your GitHub stats and language cards with 9 fonts, 3 styles, and 5 palettes. GitHub Actions refreshes both cards daily.

## How to use

1. Add the [workflow template](examples/readme-cards.yml) to your profile repository’s default branch as `.github/workflows/readme-cards.yml`.
2. In **Actions**, wait for **Generate README cards** to finish. If it hasn’t started, select **Run workflow**.
3. Paste this into your profile README.

```html
<p align="center">
  <img width="47%" alt="GitHub stats" src=".github/readme-cards/stats.png">
  <img width="47%" alt="Most used languages" src=".github/readme-cards/languages.png">
</p>
```

<details>
<summary>Customize the cards</summary>

Edit the settings at the top of the workflow file.

| Setting | Options |
| --- | --- |
| `CARD_FONT` | `inter`, `nunito`, `mono`, `gmarket`, `maple`, `jua`, `dohyeon`, `blackhan`, `silkscreen` |
| `CARD_THEME` | `classic`, `blocks`, `voxel` |
| `CARD_PALETTE` | `mint`, `forest`, `cream`, `lavender`, `blue` |

</details>

## License

This project's original code is licensed under the [MIT License](LICENSE). Card data comes from [GitHub Readme Stats](https://github.com/anuraghazra/github-readme-stats), which has its [own MIT license](https://github.com/anuraghazra/github-readme-stats/blob/master/LICENSE). Fonts follow their respective terms. The profile-only CookieRun Typeface follows the [Devsisters license](https://www.cookierunfont.com/static/download/License_ko_en.pdf).

## Public fonts

- [Gmarket Sans](https://corp.gmarket.com/fonts/) is provided by Gmarket under the SIL Open Font License.
- MapleStory Typeface © Nexon Korea Corporation. Nexon permits free use and distribution in original form, including bundling with this notice. The typeface may not be modified or sold separately. See the [full Nexon notice](https://maplestory.nexon.com/Media/Font).
- Jua, Do Hyeon, Black Han Sans, and Silkscreen are distributed under the SIL Open Font License. See the [Jua](https://github.com/google/fonts/blob/main/ofl/jua/OFL.txt), [Do Hyeon](https://github.com/google/fonts/blob/main/ofl/dohyeon/OFL.txt), [Black Han Sans](https://github.com/google/fonts/blob/main/ofl/blackhansans/OFL.txt), and [Silkscreen](https://github.com/google/fonts/blob/main/ofl/silkscreen/OFL.txt) license files. Inter, Nunito, and JetBrains Mono ship with their licenses in their font packages.
