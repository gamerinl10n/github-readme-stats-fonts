# github-readme-stats-fonts

[English](README.md) · [카드 편집기 열기](https://github-readme-stats-fonts.vercel.app/)

GitHub 프로필에 넣을 통계 카드와 사용 언어 카드를 만들어 보세요. 글꼴 9종, 카드 테마 3종, 팔레트 5종을 고를 수 있어요.

1. 편집기에서 GitHub 사용자 이름을 입력하고 **미리보기 업데이트**를 누르세요. 기존 카드 URL이나 Markdown은 **기존 카드 가져오기**에서 사용할 수 있어요.
2. 글꼴, 테마, 색상을 골라 미리보기를 확인하세요.
3. **README 코드 복사**를 누르고 GitHub 프로필 저장소의 README에 붙여 넣으세요.

편집기 오른쪽 위 **한국어** 버튼으로 표시 언어를 바꿀 수 있어요.

## 로컬 실행

Node.js 22 이상에서 실행하세요.

```sh
npm ci
bash scripts/install-public-fonts.sh
npm start
```

브라우저에서 `http://localhost:3000`을 여세요. 배포된 README에서 사용하려면 공개 HTTPS 주소가 필요해요.

## 카드 API

`GET /api/card?font=nunito&theme=blocks&palette=mint&src=<인코딩한 원본 카드 URL>`

원본은 공식 GitHub Readme Stats의 Stats 또는 Top Languages 주소를 사용해요. 자세한 글꼴 식별자, 캐시 정책, 라이선스는 [영문 README](README.md)를 참고하세요. 카드 데이터는 [GitHub Readme Stats](https://github.com/anuraghazra/github-readme-stats)에서 가져와요.
