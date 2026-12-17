# 当 AI 越来越强，人为何而努力？

[放映网页](https://zhongjt1016.github.io/after-astra/)　·　[灵巧操作对比](https://zhongjt1016.github.io/after-astra/#4)　·　[进入文章](https://zhongjt1016.github.io/after-astra/#7)

一场自然科学导引课的讨论，20 页。开场从 Astra 看懂一段网球视频讲起，经过软件开发、游戏、建筑和具身智能，回到一个学生的问题。

> AI 几秒就能解出来，我花一晚做这道题，到底值在哪里？

## 放映

| 操作 | 功能 |
| --- | --- |
| 左右方向键、Page Up / Page Down | 上一页、下一页 |
| 空格、Shift + 空格 | 前进、后退 |
| F、G | 切换全屏、页面总览 |
| Home、End、Esc | 回到开头、跳到结尾、关闭弹窗 |
| 左右滑动 | 触屏翻页 |

首页的「网络热议」可以翻看 6 个讨论案例。第 4 页点「演示与数据来源」查看评测条件。第 7 页起可以从「阅读全文」跳到当前摘录附近。网页遵循系统的减弱动态效果设置。

## 本地运行与修改

下载仓库后，直接打开 `index.html` 即可。也可以在仓库根目录运行 `python -m http.server 8000`，用浏览器打开 [本地放映](http://localhost:8000/)。放映不依赖外部脚本或字体。

- `deck.js` 组织幻灯片、案例、键盘操作和文章定位。
- `deck.css` 控制排版、响应式布局与转场。
- `models.js` 和 `artscenes.js` 绘制参数曲线、等距场景、海面、树木和天空。
- `article.js` 保存由截图转录的问答。删改段落后需要同步检查 `readAt` 和页面中的段落下标。
- `python export.py` 将现有样式、脚本和图片打包成可离线使用的 `after-astra.html`。
- `python lens.py 1450` 可重新渲染封面的球体光照与折射纹理，需安装 NumPy 和 Pillow。仓库已附渲染结果。

## 材料与评测口径

- [OpenAI 的 Astra 演示](https://openai.com/index/introducing-gpt-6-3-astra/) 和 [新京报的北京时间报道](https://www.bjnews.com.cn/detail/1797068786129375.html)。
- [Skydive 发布说明](https://openai.com/index/meet-skydive/) 与 [Josh Gruenstein 的机械臂演示](https://x.com/joshgruenstein/status/2132690652102037679)。约 5 Hz 描述界面操作指令的输出。机械臂演示、灵巧手视频与仿真评测是不同案例。
- 仿真对照摘自课堂材料《DexJoCo 与 DexJoCo-X 完整基准成功率对比大表》表 1A，参考 [PyRUA-Dex 公布的基线数据](https://dagroup-pku.github.io/PyRUA-Lean/docs/papers/pyrua-dex/)。DexPear 采用 GPT-6.3 Astra，只评测了 33 次。ACT、GR00T N1.5、π₀.₅ 各评测 1,650 次。请结合评测量、训练和输入条件理解图表。
- 结尾选自小红书「不磨叽」分享的 AI 问答《当我问 GPT 6.3 Astra，人应该怎样度过一生》。网页保留原文阅读入口。

## 许可与引用

原创程序、样式与程序化插画代码采用 [MIT 许可证](LICENSE)。文章原文及节选、品牌标志和第三方演示截图（`story*.webp`）不在这项许可范围内，相关权利归各自权利人。截图用于讨论具体案例，复用时请自行确认相关权利或替换素材。

