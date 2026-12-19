[繁體中文](README.md)　·　[简体中文](README.zh-Hans.md)　·　**English**　·　[Tiếng Việt · Quốc ngữ](README.vi.md)　·　[Chữ Nôm · 𡨸喃](README.nom.md)

![悠然黑 · Yuran Han Medium 500](docs/cover.png)

# 悠然黑 Yuran Han

[Try the font](https://sanotokirisame.github.io/YuranHan/)　·　[Download both styles](https://github.com/sanotokirisame/YuranHan/releases/download/v1.030/YuranHan-1.030-Fonts.zip)　·　[Release notes](https://github.com/sanotokirisame/YuranHan/releases/tag/v1.030)

Yuran Han is a handwritten typeface that **favors traditional Han character forms** (傳承字形). It builds on [Yozai](https://github.com/lxgw/yozai-font) by LXGW, keeping its pen strokes while drawing on traditional print forms and, for some components, Japanese typographic conventions. It includes both simplified and traditional Chinese characters and a selection of Vietnamese chữ Nôm.

## What changed from Yozai?

The upper panel compares [Yozai Medium 0.868](https://github.com/lxgw/yozai-font/releases/tag/v0.868) with Yuran Han Medium 1.030 at the same size. Trace the lower strokes of 令 in 聆, 翎, 嶺 and 鈴, then look at the top of 扁 in 遍, 蝙, 編 and 篇.

![Yozai and Yuran Han side by side, with new Han characters and Vietnamese vowels](docs/comparison.png)

A dashed box in the lower panel marks a code point missing from the original font. To compare your own text, open the [type tester](https://sanotokirisame.github.io/YuranHan/) and check **對照悠哉原版**.

## Two punctuation styles

Both fonts are Medium (500) and can be installed together. In horizontal text, Bottom sets punctuation such as 。、， near the bottom of the character square. Center places it near the middle.

![Punctuation styles and samples in simplified Chinese, Japanese, Vietnamese and French](docs/specimen.png)

## Installation

1. [Download and unzip the font package](https://github.com/sanotokirisame/YuranHan/releases/download/v1.030/YuranHan-1.030-Fonts.zip). Choose `YuranHanBottom-Medium.ttf`, `YuranHanCenter-Medium.ttf` or both.
2. Remove any older version of the same family. On Windows or macOS, double-click each TTF and select Install.
3. Restart your application and look for **Yuran Han** or **悠然黑** in its font menu.

The [type tester](https://sanotokirisame.github.io/YuranHan/) lets you switch punctuation, compare with Yozai and save a PNG. Your text stays in your browser. The first custom preview or comparison may take a moment to load.

## Coverage and design

- Each style covers **36,673 Unicode code points**, including 33,326 Han characters, plus 343 ideographic variation sequences. It retains all code points in Yozai Medium 0.868 and adds 10,667.
- The design harmonizes forms of 令 and 扁, reduces the gap after Chinese punctuation and adjusts spacing around temperature symbols. Some numeric dates use compact forms in horizontal OpenType layout.
- The fonts support common text in traditional and simplified Chinese, Japanese, Vietnamese (quốc ngữ) and French. Some rare characters, chữ Nôm and variants are still missing.

When [reporting a glyph issue](https://github.com/sanotokirisame/YuranHan/issues), please include copyable text, the font style, application and operating system. Remove personal information from screenshots.

## Credits and license

[@sanotokirisame](https://github.com/sanotokirisame) maintains this independent derivative. **gpt-6.3-astra contributed to the making of this typeface.**

- Based on Y.OzFont by Y.OzVox and [Yozai](https://github.com/lxgw/yozai-font) by LXGW.
- Additional glyphs draw on [Gothic Nguyen](https://github.com/TKYKmori/Gothic-Nguyen) by MORI Takayuki, itself based on Adobe’s [Source Han Sans](https://github.com/adobe-fonts/source-han-sans).
- The process combined [HanziGen](https://github.com/wangwenho/HanziGen) by Wen-Ho Wang and Po-Chyi Su with component reconstruction and outline editing. Structural references came from CJKVI, CHISE and Yi-Bai IDS data. The poem in the tester is Wang Wei’s *Birdsong Brook* (鳥鳴澗). The Nôm sample is the opening line of Nguyễn Du’s *Truyện Kiều*, with spellings following *Bảng chữ Hán Nôm chuẩn thường dùng*.

The fonts use the **[SIL Open Font License 1.1](OFL.txt)**. Personal and commercial use, printing and embedding are allowed. Documents and images made with the fonts do not have to use the OFL.

Keep copyright notices and the full license with redistributed font files. Do not sell the font software or any component on its own. Modified fonts must stay under the OFL. Do not use reserved names for derivatives or imply endorsement by the original authors without the appropriate written permission. See [Yozai’s naming notice](https://github.com/lxgw/yozai-font#授权信息), the [upstream license](docs/fonts/Upstream-OFL.txt) and [OFL.txt](OFL.txt) for reserved names including 悠哉 and Yozai.
