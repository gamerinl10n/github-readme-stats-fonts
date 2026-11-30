# GitHub Readme Stats Fonts

[English](README.md)

<p align="center">
  <img width="47%" alt="파스텔 블록으로 표현한 GitHub 통계 카드" src="examples/stats.png">
  <img width="47%" alt="블록 막대로 표현한 사용 언어 카드" src="examples/languages.png">
</p>

글꼴 9종, 스타일 3종, 팔레트 5종으로 GitHub 프로필 카드를 꾸밀 수 있어요. GitHub Actions가 두 카드를 매일 갱신해요.

## 사용 방법

1. [워크플로 템플릿](examples/readme-cards.yml)을 내 프로필 저장소에 `.github/workflows/readme-cards.yml`로 추가하세요.
2. **Actions** 탭에서 **Generate README cards** 실행이 끝날 때까지 기다리세요.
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

카드 데이터는 [GitHub Readme Stats](https://github.com/anuraghazra/github-readme-stats)에서 가져와요. 글꼴 출처와 사용 조건은 [영문 README](README.md#public-fonts)를 참고하세요.
