# GitHub Readme Stats Fonts

[English](README.md) · **한국어** · [简体中文](README.zh-CN.md) · [日本語](README.ja.md)

**[내 프로필에 카드 넣기](#사용-방법)** · [워크플로 템플릿](examples/readme-cards.yml)

## 글꼴 비교

| 메이플스토리 | Silkscreen |
| --- | --- |
| ![메이플스토리 글꼴로 만든 민트 블록 통계](examples/blocks-maple-mint.png) | ![Silkscreen 글꼴로 만든 민트 블록 통계](examples/blocks-silkscreen-mint.png) |

## 테마와 색상 비교

| 클래식 · 크림 | 복셀 초원 · 밤의 숲 |
| --- | --- |
| ![G마켓 산스 크림 클래식 언어 카드](examples/classic-gmarket-cream.png) | ![G마켓 산스 밤의 숲 복셀 초원 언어 카드](examples/voxel-gmarket-forest.png) |

글꼴 9종, 스타일 3종, 팔레트 5종으로 GitHub 프로필 카드를 꾸밀 수 있어요. GitHub Actions가 두 카드를 매일 갱신해요.

## 사용 방법

1. [워크플로 템플릿](examples/readme-cards.yml)을 내 프로필 저장소의 기본 브랜치에 `.github/workflows/readme-cards.yml`로 추가하세요.
2. **Actions** 탭에서 **Generate README cards** 실행이 끝날 때까지 기다리세요. 실행이 시작되지 않으면 **Run workflow**를 누르세요.
3. 아래 코드를 프로필 README에 붙여 넣으세요.

```html
<p align="center">
  <img width="47%" alt="GitHub 통계" src=".github/readme-cards/stats.png">
  <img width="47%" alt="가장 많이 사용한 언어" src=".github/readme-cards/languages.png">
</p>
```

<details>
<summary>카드 꾸미기</summary>

워크플로 파일 위쪽의 설정을 바꾸면 돼요.

| 설정 | 선택지 |
| --- | --- |
| `CARD_FONT` | `inter`, `nunito`, `mono`, `gmarket`, `maple`, `jua`, `dohyeon`, `blackhan`, `silkscreen` |
| `CARD_THEME` | `classic`, `blocks`, `voxel` |
| `CARD_PALETTE` | `mint`, `forest`, `cream`, `lavender`, `blue` |

</details>

## 라이선스

이 프로젝트에서 작성한 코드는 [MIT 라이선스](LICENSE)를 따릅니다. 카드 데이터는 별도의 [MIT 라이선스](https://github.com/anuraghazra/github-readme-stats/blob/master/LICENSE)를 적용하는 [GitHub Readme Stats](https://github.com/anuraghazra/github-readme-stats)에서 가져와요. 글꼴은 [각 배포처의 사용 조건](README.md#public-fonts)을 따르며, 개인 프로필에 사용한 쿠키런 글꼴의 조건은 [데브시스터즈 라이선스](https://www.cookierunfont.com/static/download/License_ko_en.pdf)에서 확인할 수 있어요.
