# GitHub Readme Stats Fonts

[English](README.md) · [한국어](README.ko.md) · **简体中文** · [日本語](README.ja.md)

为 GitHub 个人主页生成两张 PNG 卡片：GitHub 统计和常用语言。可以选择字体、样式和配色。GitHub Actions 每日生成图片并保存到你自己的仓库。

| 复古方块 · MapleStory | 像素草地 · Gmarket Sans |
| --- | --- |
| ![薄荷色统计卡](examples/blocks-maple-mint.png) | ![森林配色的语言卡](examples/voxel-gmarket-forest.png) |

## 三步添加到个人主页

1. 将[工作流模板](examples/readme-cards.yml)保存到个人主页仓库默认分支的 `.github/workflows/readme-cards.yml`。个人主页仓库与 GitHub 用户名同名。
2. 打开 **Actions**，等待 **Generate README cards** 完成。如未开始，点击 **Run workflow**。
3. 生成后，将下面两行粘贴到个人主页 README。

```md
![GitHub 统计](.github/readme-cards/stats.png)
![常用语言](.github/readme-cards/languages.png)
```

想做出和左侧示例一样的卡片，可在模板中设置 `CARD_FONT=maple`、`CARD_THEME=blocks`、`CARD_PALETTE=mint`。查看[全部选项和字体许可](README.md)。

项目原创代码采用 [MIT 许可证](LICENSE)。GitHub Readme Stats 和各字体遵循各自的许可。
