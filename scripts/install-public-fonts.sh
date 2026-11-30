#!/usr/bin/env bash
set -euo pipefail
temp="$(mktemp -d)"
trap 'rm -rf "$temp"' EXIT
mkdir -p card-fonts
download() {
  curl --fail --silent --show-error --location --retry 2 --max-time 30 "$1" --output "$2"
  printf '%s  %s\n' "$3" "$2" | sha256sum --check
}

download https://corp.gmarket.com/fonts/GmarketSansTTF.zip "$temp/gmarket.zip" a2cc0ab9eb3bc868a6f2affd89fa1d4718cb6e1226dcb695b05d0d2ff417ae02
unzip -p "$temp/gmarket.zip" GmarketSansTTFMedium.ttf > card-fonts/GmarketSans-Medium.ttf
unzip -p "$temp/gmarket.zip" GmarketSansTTFBold.ttf > card-fonts/GmarketSans-Bold.ttf

download https://ssl.nexon.com/s2/Game/Maplestory/Maple2013/image/data/MaplestoryFont_TTF.zip "$temp/maple.zip" 4aaa464d6d7a31d3f3d23dddeefada69064300087b5ea5ebc575952594b5755a
unzip -p "$temp/maple.zip" 'Maplestory Light.ttf' > card-fonts/Maplestory-Light.ttf
unzip -p "$temp/maple.zip" 'Maplestory Bold.ttf' > card-fonts/Maplestory-Bold.ttf

download https://raw.githubusercontent.com/google/fonts/main/ofl/jua/Jua-Regular.ttf card-fonts/Jua.ttf 769677aef240bfc3b9965f2b50748075bff885e6c6992fc591a3fb268279f898
download https://raw.githubusercontent.com/google/fonts/main/ofl/dohyeon/DoHyeon-Regular.ttf card-fonts/DoHyeon.ttf 35644be7f28e0a68a447b1f7af351dcde5674b870f24f7b5f43e26d00b4ab653
download https://raw.githubusercontent.com/google/fonts/main/ofl/blackhansans/BlackHanSans-Regular.ttf card-fonts/BlackHanSans.ttf 31960809284026681774a8e52dc19ebcad26cf69b0ad9d560f288296fbb52739
download https://raw.githubusercontent.com/google/fonts/main/ofl/silkscreen/Silkscreen-Regular.ttf card-fonts/Silkscreen.ttf c845473330b94c2079ce9af01c51ac8ba2d99c24f4d14c039843bbb8e642ebd8
