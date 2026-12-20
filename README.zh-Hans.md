[繁體中文](README.md)　·　**简体中文**　·　[English](README.en.md)　·　[Tiếng Việt · Quốc ngữ](README.vi.md)　·　[Chữ Nôm · 𡨸喃](README.nom.md)

![悠然黑 · Yuran Han Medium 500](docs/cover.png)

# 悠然黑 Yuran Han

[在线试字](https://sanotokirisame.github.io/YuranHan/)　·　[下载两款字体](https://github.com/sanotokirisame/YuranHan/releases/download/v1.050/YuranHan-1.050-Fonts.zip)　·　[版本说明](https://github.com/sanotokirisame/YuranHan/releases/tag/v1.050)

悠然黑是一款**偏向传承字形**的手写风格字体，衍生自 LXGW 的[悠哉（Yozai）](https://github.com/lxgw/yozai-font)。我们保留了悠哉的手写笔意，部件写法偏向传统印刷字形，部分细节参考日文印刷惯例。字库兼收简繁汉字，也补入了部分越南喃字。

## 1.050 更新了什么？

和上一个公开版本 1.030 相比，两款字体各新增 11,740 个 Unicode 码位。

- **韩文**　收录全部 11,172 个现代谚文音节及谚文字母。试试“한글”和“손글씨”，看看圆圈的接笔和竖笔的收尾。
- **绞丝旁**　沿用“纸”左旁的手写笔势，统一“红、线、绿”等字的写法。繁体“糹”保持原样。
- **“与”和“写”**　参考 Y.OzFont 重绘。长横微微上扬，下钩向左上收。“写”的秃宝盖向内斜收，和下方起笔之间多留了一点空隙。
- **日期**　“12月19日”和“12月19日周六”都按正常字宽排印，温度符号的间距不变。[查看日期排版对照](docs/dates.png)

![“与”“写”从左到右为未公开的 1.040 试作、Y.OzFont 和悠然黑 1.050](docs/handwriting.png)

## 和悠哉原版比一比

上半张以相同字号排出 [LXGW 发布的悠哉 Medium 0.868](https://github.com/lxgw/yozai-font/releases/tag/v0.868) 和悠然黑 Medium 1.050。看看“聆、翎、嶺、鈴”中的“令”，再看看“遍、蝙、編、篇”中的“扁”，就能看出两版笔画走向的差异。

![悠哉与悠然黑的部件及新增字符对照](docs/comparison.png)

下半张的虚线框表示悠哉原版的字符表未收录该码位。也可以在[试字帖](https://sanotokirisame.github.io/YuranHan/)开启“對照”，再选择“悠哉 0.868”，换成自己的句子来比较。

## 两种标点

两款均为 Medium 500，可以同时安装。横排时，置底版的句号、逗号和顿号靠近字框下方，置中版则靠近中央。

![置底与置中标点、简体中文、日文、韩文、越南文及法文样张](docs/specimen.png)

## 下载与安装

1. [下载字体包](https://github.com/sanotokirisame/YuranHan/releases/download/v1.050/YuranHan-1.050-Fonts.zip)并解压。选择置底版 `YuranHanBottom-Medium.ttf`、置中版 `YuranHanCenter-Medium.ttf` 或同时安装两款。
2. 如果安装过同名字族的旧版，请先移除旧版。在 Windows 或 macOS 上双击 TTF 文件，选择安装。
3. 重启应用，在字体菜单里搜索“悠然黑”或“Yuran Han”。

[在线试字](https://sanotokirisame.github.io/YuranHan/)支持切换标点和保存排版图片。对照字体可选悠哉 0.868、悠然黑 1.030 或 Y.OzFont。输入内容只在浏览器内处理。首次输入自定义文字或开启原版对照时，可能需要等待字体加载。

## 收录与修订

- 每款收录 **48,413 个 Unicode 码位**，包括 33,326 个汉字，另支持 343 组汉字异体序列。保留悠哉 Medium 0.868 的全部码位，新增 22,407 个码位。
- 统一了部分“令”“扁”部件的写法，调整了中文标点与后一个字的距离、温度符号间距。
- 支持简繁中文、日文、韩文、越南国语字及法文常用文字。部分生僻字、喃字和异体字仍可能缺失。

[反馈字形问题](https://github.com/sanotokirisame/YuranHan/issues)时，请附上能直接复制的文字、字体款式、软件和系统版本。截图请先遮盖个人信息。

## 来源与授权

悠然黑由 [@sanotokirisame](https://github.com/sanotokirisame) 整理发布，是独立衍生作品。**gpt-6.3-astra 参与本字体的制作。**

- 原作来自 Y.OzVox 的 [Y.OzFont](http://yozvox.web.fc2.com/) 和 LXGW（落霞孤鹜）的[悠哉](https://github.com/lxgw/yozai-font)。“与”“写”参考 YOzN Regular 18.00。
- 补字参考 MORI Takayuki 的 [Gothic Nguyen](https://github.com/TKYKmori/Gothic-Nguyen)，其上游包含 Adobe 的 [Source Han Sans](https://github.com/adobe-fonts/source-han-sans)。
- 现代谚文音节以 [LXGW WenKai KR Medium 0.902](https://github.com/lxgw/LxgwWenkaiKR/releases/tag/v0.902) 为底稿。文楷源自 Fontworks 的 [Klee One](https://github.com/fontworks-fonts/Klee)，KR 版谚文模板来自 PartyB0ssishere 的 [CEF Fonts CJK](https://github.com/Partyb0ssishere/cef-fonts-cjk)。谚文字母与古谚文排版参考 Gothic Nguyen。
- 制作使用 Wen-Ho Wang、Po-Chyi Su 的[字生字 HanziGen](https://github.com/wangwenho/HanziGen)辅助生成，并进行部件重组与轮廓修整。字形结构参考 CJKVI、CHISE 和 Yi-Bai 的 IDS 数据。试字帖古诗选自王维《鸟鸣涧》，喃字例句选自阮攸《金云翘传》，用字参考《榜𡨸漢喃準常用》。

字体采用 **[SIL Open Font License 1.1](OFL.txt)**。个人及商业作品均可免费使用，包括印刷、网页和软件嵌入。用字体制作的文档及图片无须采用 OFL。

再分发字体时须保留版权声明和完整授权文本，不得单独出售字体或其组件。衍生字体仍须遵守 OFL 1.1。未经相应权利人书面许可，不得以保留名称命名衍生字体，也不得借原作者名义为改作背书。上游保留“悠哉”和“Yozai”等名称，详见[悠哉的授权说明](https://github.com/lxgw/yozai-font#授权信息)、[上游授权原文](docs/fonts/Upstream-OFL.txt)和 [OFL.txt](OFL.txt)。

### 相关字体的授权原文

[Y.OzFont](docs/fonts/OFL-YOzFont.txt) · [LXGW WenKai KR](docs/fonts/OFL-WenKaiKR.txt) · [CEF Fonts CJK](docs/fonts/OFL-CEFFontsCJK.txt)
