# GitHub Readme Stats Fonts

[English](README.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · **日本語**

GitHub の統計と使用言語を、プロフィール用の 2 枚の PNG カードにします。フォント、スタイル、配色を選べます。GitHub Actions が毎日画像を生成し、自分のリポジトリに保存します。

| レトロなブロック · MapleStory | ピクセルの草原 · Gmarket Sans |
| --- | --- |
| ![ミント色の統計カード](examples/blocks-maple-mint.png) | ![森の配色の言語カード](examples/voxel-gmarket-forest.png) |

## 3 ステップでプロフィールに追加

1. [ワークフローのテンプレート](examples/readme-cards.yml)を、ユーザー名と同じ名前のプロフィール用リポジトリの既定ブランチに `.github/workflows/readme-cards.yml` として保存します。
2. **Actions** で **Generate README cards** の完了を待ちます。まだ実行されていなければ **Run workflow** を押します。
3. 生成されたら、次の 2 行をプロフィールの README に貼り付けます。

```md
![GitHub の統計](.github/readme-cards/stats.png)
![よく使う言語](.github/readme-cards/languages.png)
```

左の見本に合わせるには、テンプレートで `CARD_FONT=maple`、`CARD_THEME=blocks`、`CARD_PALETTE=mint` を指定します。[全オプションとフォントの利用条件](README.md)も確認できます。

本プロジェクトのオリジナルコードは [MIT ライセンス](LICENSE)です。GitHub Readme Stats と各フォントには個別の利用条件が適用されます。
