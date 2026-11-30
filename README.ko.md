# github-readme-stats-fonts

[English](README.md)

GitHub 프로필에 넣을 통계 카드와 사용 언어 카드를 만들어 보세요. 글꼴 9종, 카드 테마 3종, 팔레트 5종을 고를 수 있어요.

## 사용 방법

1. [워크플로 템플릿](examples/readme-cards.yml)을 복사해 프로필 저장소의 기본 브랜치에 `.github/workflows/readme-cards.yml`로 추가하세요. 저장소 소유자의 GitHub 아이디를 자동으로 사용해요.
2. 디자인을 바꾸려면 파일 위쪽의 `CARD_FONT`, `CARD_THEME`, `CARD_PALETTE` 값을 수정하세요. 테마는 `classic`, `blocks`, `voxel`, 팔레트는 `mint`, `forest`, `cream`, `lavender`, `blue` 중에서 고를 수 있어요.
3. 저장소의 **Actions** 탭에서 **Generate README cards**가 완료되면 아래 코드를 프로필 README에 붙여 넣으세요. Actions 탭에서 수동 실행도 가능해요.

```html
<p align="center">
  <img width="47%" alt="GitHub stats" src=".github/readme-cards/stats.png">
  <img width="47%" alt="Most used languages" src=".github/readme-cards/languages.png">
</p>
```

워크플로가 매일 PNG를 갱신하고, 방문자에게는 GitHub가 저장소에 올라간 이미지를 제공해요. 원본 통계는 워크플로를 실행할 때만 GitHub Readme Stats에서 가져와요. 이미지 커밋에는 GitHub가 제공하는 기본 토큰을 사용해요.

## 로컬 실행

Node.js 22 이상에서 실행하세요.

```sh
npm ci
bash scripts/install-public-fonts.sh
npm start
```

브라우저에서 `http://localhost:3000`을 여세요. 프로필에 카드를 게시하려면 위 워크플로를 사용하세요.

## 카드 API

`GET /api/card?font=nunito&theme=blocks&palette=mint&src=<인코딩한 원본 카드 URL>`

원본은 공식 GitHub Readme Stats의 Stats 또는 Top Languages 주소를 사용해요. 자세한 글꼴 식별자, 캐시 정책, 라이선스는 [영문 README](README.md)를 참고하세요. 카드 데이터는 [GitHub Readme Stats](https://github.com/anuraghazra/github-readme-stats)에서 가져와요.
