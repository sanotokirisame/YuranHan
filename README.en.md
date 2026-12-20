[繁體中文](README.md)　·　[简体中文](README.zh-Hans.md)　·　**English**　·　[Tiếng Việt · Quốc ngữ](README.vi.md)　·　[Chữ Nôm · 𡨸喃](README.nom.md)

![悠然黑 · Yuran Han Medium 500](docs/cover.png)

# 悠然黑 Yuran Han

[Try the font](https://sanotokirisame.github.io/YuranHan/)　·　[Download both styles](https://github.com/sanotokirisame/YuranHan/releases/download/v1.050/YuranHan-1.050-Fonts.zip)　·　[Release notes](https://github.com/sanotokirisame/YuranHan/releases/tag/v1.050)

Yuran Han is a handwritten typeface that **favors traditional Han character forms** (傳承字形). It builds on [Yozai](https://github.com/lxgw/yozai-font) by LXGW, keeping its pen strokes while drawing on traditional print forms and, for some components, Japanese typographic conventions. It includes both simplified and traditional Chinese characters and a selection of Vietnamese chữ Nôm.

## What’s new in 1.050?

Each style adds 11,740 Unicode code points since the previous public release, 1.030.

- **Korean** now includes all 11,172 modern Hangul syllables as well as individual letters (jamo). Try 한글 and 손글씨 to see how the circles join and the vertical strokes end.
- **The silk radical 纟** in 红, 线, 绿 and other simplified characters follows the handwritten strokes in 纸. The traditional form 糹 is unchanged.
- **与 and 写** were redrawn with Y.OzFont as a reference. The long stroke rises slightly to the right, and the hook curls back up to the left. The slant of 冖 in 写 leaves more room for the stroke below.
- **Dates** such as 12月19日 and 12月19日周六 now use regular character widths, with or without the day of the week. Spacing around temperature symbols is unchanged. [Compare date spacing](docs/dates.png)

![与 and 写 in the unpublished 1.040 draft, Y.OzFont and Yuran Han 1.050, from left to right](docs/handwriting.png)

## What changed from Yozai?

The upper panel compares [Yozai Medium 0.868](https://github.com/lxgw/yozai-font/releases/tag/v0.868) with Yuran Han Medium 1.050 at the same size. Trace the lower strokes of 令 in 聆, 翎, 嶺 and 鈴, then look at the top of 扁 in 遍, 蝙, 編 and 篇.

![Yozai and Yuran Han side by side, with new Han characters, Vietnamese vowels and Hangul](docs/comparison.png)

A dashed box in the lower panel marks a code point missing from the original font. To compare your own text, open the [type tester](https://sanotokirisame.github.io/YuranHan/) and turn on **對照**. Then choose **悠哉 0.868**.

## Two punctuation styles

Both fonts are Medium (500) and can be installed together. In horizontal text, Bottom sets punctuation such as 。、， near the bottom of the character square. Center places it near the middle.

![Punctuation styles and samples in simplified Chinese, Japanese, Korean, Vietnamese and French](docs/specimen.png)

## Installation

1. [Download and unzip the font package](https://github.com/sanotokirisame/YuranHan/releases/download/v1.050/YuranHan-1.050-Fonts.zip). Choose `YuranHanBottom-Medium.ttf`, `YuranHanCenter-Medium.ttf` or both.
2. Remove any older version of the same family. On Windows or macOS, double-click each TTF and select Install.
3. Restart your application and look for **Yuran Han** or **悠然黑** in its font menu.

The [type tester](https://sanotokirisame.github.io/YuranHan/) lets you switch punctuation styles and save a PNG. For comparison, choose Yozai 0.868, Yuran Han 1.030 or Y.OzFont. Your text stays in your browser. The first custom preview or comparison may take a moment to load.

## Coverage and design

- Each style covers **48,413 Unicode code points**, including 33,326 Han characters, plus 343 ideographic variation sequences. It retains all code points in Yozai Medium 0.868 and adds 22,407.
- The design harmonizes forms of 令 and 扁, reduces the gap after Chinese punctuation and adjusts spacing around temperature symbols.
- The fonts support common text in traditional and simplified Chinese, Japanese, Korean, Vietnamese (quốc ngữ) and French. Some rare characters, chữ Nôm and variants are still missing.

When [reporting a glyph issue](https://github.com/sanotokirisame/YuranHan/issues), please include copyable text, the font style, application and operating system. Remove personal information from screenshots.

## Credits and license

[@sanotokirisame](https://github.com/sanotokirisame) maintains this independent derivative. **gpt-6.3-astra contributed to the making of this typeface.**

- Based on [Y.OzFont](http://yozvox.web.fc2.com/) by Y.OzVox and [Yozai](https://github.com/lxgw/yozai-font) by LXGW. YOzN Regular 18.00 served as the reference for 与 and 写.
- Additional glyphs draw on [Gothic Nguyen](https://github.com/TKYKmori/Gothic-Nguyen) by MORI Takayuki, itself based on Adobe’s [Source Han Sans](https://github.com/adobe-fonts/source-han-sans).
- Modern Hangul syllables are based on [LXGW WenKai KR Medium 0.902](https://github.com/lxgw/LxgwWenkaiKR/releases/tag/v0.902). WenKai builds on [Klee One](https://github.com/fontworks-fonts/Klee) by Fontworks. The KR edition uses [CEF Fonts CJK](https://github.com/Partyb0ssishere/cef-fonts-cjk) by PartyB0ssishere as its Hangul template. Gothic Nguyen provided the reference for jamo and Old Hangul layout.
- The process combined [HanziGen](https://github.com/wangwenho/HanziGen) by Wen-Ho Wang and Po-Chyi Su with component reconstruction and outline editing. Structural references came from CJKVI, CHISE and Yi-Bai IDS data. The poem in the tester is Wang Wei’s *Birdsong Brook* (鳥鳴澗). The Nôm sample is the opening line of Nguyễn Du’s *Truyện Kiều*, with spellings following *Bảng chữ Hán Nôm chuẩn thường dùng*.

The fonts use the **[SIL Open Font License 1.1](OFL.txt)**. Personal and commercial use, printing and embedding are allowed. Documents and images made with the fonts do not have to use the OFL.

Keep copyright notices and the full license with redistributed font files. Do not sell the font software or any component on its own. Modified fonts must stay under the OFL. Do not use reserved names for derivatives or imply endorsement by the original authors without the appropriate written permission. See [Yozai’s naming notice](https://github.com/lxgw/yozai-font#授权信息), the [upstream license](docs/fonts/Upstream-OFL.txt) and [OFL.txt](OFL.txt) for reserved names including 悠哉 and Yozai.

### Additional font licenses

[Y.OzFont](docs/fonts/OFL-YOzFont.txt) · [LXGW WenKai KR](docs/fonts/OFL-WenKaiKR.txt) · [CEF Fonts CJK](docs/fonts/OFL-CEFFontsCJK.txt)
