# 键谱 · 双拼与五笔 86 键位手册

给所有人用的双拼与五笔键位速查站。打开就能查：三排键帽看韵母、韵母索引反着查、输入拼音直接给两键答案。
纯静态、无后端、免登录；方案、排序、皮肤记在本机 `localStorage` 里。

本站是「键谱三件套」里的**网页版**，同一套键位数据还做成了 macOS 桌面版与手机版元书皮肤，见下方[相关项目](#键谱三件套相关项目)；站内第三页「桌面版」也专门介绍桌面版并给出下载入口。

## 键谱三件套（相关项目）

| 形态 | 仓库 / 地址 | 说明 |
| --- | --- | --- |
| 网页版（本站） | 当前仓库 `ethanmakes/jianpu` | 浏览器打开即用，零安装；键盘页、韵母索引、桌面版介绍页 |
| 桌面版 | [ethanmakes/jianpu-desktop](https://github.com/ethanmakes/jianpu-desktop) | macOS 原生悬浮速查窗：置顶不抢焦点、快捷键即唤即隐、速查索引 / 横向键盘图双形态、8 套方案与 8 套皮肤、离线可用；[下载 v1.0.1](https://github.com/ethanmakes/jianpu-desktop/releases/tag/v1.0.1)（macOS 14+） |
| 手机版 · 元书皮肤 | [ethanmakes/jianpu-flypy](https://github.com/ethanmakes/jianpu-flypy) | 元书输入法的小鹤双拼皮肤：韵母直接印在键帽上 |

![键谱桌面版演示：Xcode 写代码时唤出小鹤双拼键盘图并高亮按键](src/assets/desktop-demo.gif)

> 桌面版用 Swift + AppKit / SwiftUI 写成，约 1.1 MB、零网络请求；本站 `src/assets/desktop-demo.gif` 即取自桌面版仓库的演示图。

## 快速开始

```bash
pnpm install
pnpm dev        # 本地开发
pnpm build      # 产出纯静态文件到 dist/
pnpm preview    # 预览构建结果
pnpm verify     # 校验键位数据、编码与索引逻辑（7138 项检查）
```

技术栈：Vite + React + Tailwind CSS（`@tailwindcss/vite`），不用任何 UI 组件库，组件与全部样式均为手写。
`vite.config.js` 设了 `base: './'`，`dist/` 可放在任意子路径下直接托管。

## 功能

| 页面 / 能力 | 说明 |
| --- | --- |
| 键盘页（首页） | 三排字母键平视图：键帽大字为字母、下方标韵母；`zh / ch / sh` 所在键用强调色标出；切换方案即刷新键位，并记住选择；标题与键帽收紧，1080p 下键盘图与零声母/细节卡一屏可见 |
| 五笔 86 字根图 | 选中五笔 86 后显示 25 键字根（横竖撇捺折五区），Z 为学习键；点任一键帽看口诀、完整字根与补充说明 |
| 韵母索引页 | 顶部只留一行工具栏（方案切换、排序切换、搜索框），无大标题与说明文；只列韵母与特殊声母：左边韵母、右边键位（`uang → L`）；特殊声母按当前方案置顶成一条紧凑条；韵母按首字母分 a / e / i / o / u·ü 五组，三列密排，组内可切字典序 / 频率序；行高与字号按视口高度自适应，34 个韵母 + 3 个特殊声母在 1080p 铺满一屏且不滚动 |
| 全局搜索 | 每页都有搜索框；`Cmd+K`（Windows / Linux `Ctrl+K`）随时唤出并聚焦；输入完整拼音（`shuang`、`an`）或两键码（`ah`）直接给答案，并在键盘图上高亮对应两键；合法前缀（如 `sh`）提示未输完；当前方案查不到时给出跨方案提示；五笔 86 下提示并可一键切回双拼 |
| 六套皮肤 | 青瓷、笺纸、刊物（浅色）；深靛、玄石、松烟（深色）。浅色 / 深色 / 跟随系统三种模式，浅色与深色皮肤分别记忆；只换颜色不换版式 |
| 桌面版页 | 导航第三项「桌面版」：大标题与介绍、特色 4 条、功能 6 条、演示图（`src/assets/desktop-demo.gif`，960×634）、下载按钮直达 [Release v1.0.1](https://github.com/ethanmakes/jianpu-desktop/releases/tag/v1.0.1)、三步安装说明（zip 解压 → 把 键谱.app 拖进「应用程序」→ 首次右键打开，需 macOS 14+）、底部键谱三件套入口；页头保留搜索框，不影响键盘页与索引页 |
| 响应式 | 手机宽度下键盘图横向滚动、索引页单列；副屏常驻友好（信息密度适中、字号够大） |

### 零声母规则（各方案不同，已在页面逐套写明）

- 小鹤 / 自然码：单字母重复（`aa / oo / ee`），双字母保持全拼（`an / ai`），昂 `ah`、鞥 `eg`。
- 搜狗 / 微软 / 智能ABC / 紫光：零声母统一加 `O`（啊 `oa`、安 `oj` 或 `or`、昂 `oh` 或 `os`）。
- 拼音加加：零声母取「首字母 + 韵母键」（啊 `aa`、安 `af`、昂 `ag`）。

### 细节约定

- `ü` 在多数方案落 `v` 键（`女 nv`、`绿 lv`、`略 lve`）；微软与搜狗 `ü → Y`、`üe → T`；紫光 `üe → N`、智能ABC `üe → M`、拼音加加 `üe → X`。
- 微软 / 搜狗 / 紫光的 `ing` 在分号键 `;`。
- 索引页同时列出 `ue` 与 `üe`（两者同键），分别对应 `j/q/x` 后与 `n/l` 后的写法。
- 频率序分组顺序固定 a / e / i / o / u·ü，只在**各组内部**按 `uang、iang、ian、iao、ing、ang、eng、ong、an、en、ai、ei、ao、ou、ie、in、iu、ui、un、uo、ia、ua、uai、uan、ue、ü、üe` 的先后排。

## 数据来源与核对

每套方案的数据文件（`src/data/schemes/*.json`）里的 `sources` 字段就写着来源链接，页面底部也会显示。

### 双拼：七套

| 方案 | 主要来源（Rime 方案） | 交叉核对 |
| --- | --- | --- |
| 小鹤双拼 `flypy` | [double_pinyin_flypy.schema.yaml](https://github.com/rime/rime-double-pinyin/blob/master/double_pinyin_flypy.schema.yaml) | [ulpb：小鹤双拼](https://ulpb.app/schemes/xiaohe/) |
| 自然码 `ziranma` | [double_pinyin.schema.yaml](https://github.com/rime/rime-double-pinyin/blob/master/double_pinyin.schema.yaml) | [ulpb：自然码](https://ulpb.app/schemes/ziranma/) |
| 搜狗双拼 `sogou` | [雾凇拼音 double_pinyin_sogou.schema.yaml](https://github.com/iDvel/rime-ice/blob/main/double_pinyin_sogou.schema.yaml) | [ulpb：搜狗双拼](https://ulpb.app/schemes/sogou/) |
| 微软双拼 `microsoft` | [double_pinyin_mspy.schema.yaml](https://github.com/rime/rime-double-pinyin/blob/master/double_pinyin_mspy.schema.yaml) | [ulpb：微软双拼](https://ulpb.app/schemes/microsoft/) |
| 智能ABC `abc` | [double_pinyin_abc.schema.yaml](https://github.com/rime/rime-double-pinyin/blob/master/double_pinyin_abc.schema.yaml) | [ulpb：智能ABC](https://ulpb.app/schemes/zhinengabc/) |
| 拼音加加 `pyjj` | [double_pinyin_pyjj.schema.yaml](https://github.com/rime/rime-double-pinyin/blob/master/double_pinyin_pyjj.schema.yaml) | [ulpb：拼音加加](https://ulpb.app/schemes/pinyinjiajia/) |
| 紫光双拼 `ziguang` | [雾凇拼音 double_pinyin_ziguang.schema.yaml](https://github.com/iDvel/rime-ice/blob/main/double_pinyin_ziguang.schema.yaml) | [ulpb：紫光双拼](https://ulpb.app/schemes/ziguang/) |

核对方式（不是凭记忆填的）：

1. 用 `rime/rime-luna-pinyin` 的 `luna_pinyin.dict.yaml` 提取出 422 个合法单音节；
2. 写了一个 Rime `algebra` 规则模拟器，逐套解析各方案 YAML 的 `erase / derive / xform / xlit`，对 422 个音节逐个算出编码；
3. 与 ulpb 公开对照页的韵母表、零声母表、特殊声母表互相比对：**七套方案差异均为 0**（仅 `lo / luo` 天然同码）。

### 五笔 86

- [百度百科：五笔字根（86 版口诀）](https://baike.baidu.com/item/%E4%BA%94%E7%AC%94%E5%AD%97%E6%A0%B9/4909526)
- [KeySpell：五笔字根表（86 版）](https://www.keyspell.top/wubi-zigen/)
- [wubi86-practice：`data/rootmap.js`（25 键字根表）](https://github.com/PatientCP99/wubi86-practice/blob/main/data/rootmap.js)
- [Rime 五笔 86 码表](https://github.com/rime/rime-wubi/blob/master/wubi86.dict.yaml)（校验样例字全码）
- 交叉参考：`igugyj/wubiVirtualKeyboard` 的 `roots-table.tsv`、`konbar/wubi-lex`、`BryanAdamss/wubi-course`

### 抽样编码对照表

每套方案抽 5 个字（双、创、装、想、安）再补两个零声母例字（昂、啊）：

| 方案 | 双 | 创 | 装 | 想 | 安 | 昂 | 啊 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 小鹤双拼 | UL | IL | VL | XL | AN | AH | AA |
| 自然码 | UD | ID | VD | XD | AN | AH | AA |
| 搜狗双拼 | UD | ID | VD | XD | OJ | OH | OA |
| 微软双拼 | UD | ID | VD | XD | OJ | OH | OA |
| 智能ABC | VT | ET | AT | XT | OJ | OH | OA |
| 拼音加加 | IH | UH | VH | XH | AF | AG | AA |
| 紫光双拼 | IG | AG | UG | XG | OR | OS | OA |
| 五笔86（全码） | CCY | WBJH | UFYE | SHNU | PVF | JQB | KBSK |

`pnpm verify` 会把这张表打印出来，并同时核对：八套来源链接齐全、422 个音节在七套方案里都能编码且能反查、索引分组与两种排序、搜索行为（含跨方案提示）、五笔 25 键名与样例码。

## 六套皮肤色值

色值写死在 `src/lib/themes.js` 与 `src/index.css` 的 `html[data-theme=...]` 变量里，其余颜色一律由这六个变量用 `color-mix()` 派生。

| 皮肤 | 模式 | 底 | 面板 | 文字 | 标题 | 强调 | 悬停 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 青瓷 Porcelain | 浅（默认） | `#FCFEFF` | `#E1EEF2` | `#20354A` | `#102D4C` | `#1954BC` | `#123F97` |
| 笺纸 Cinnabar | 浅 | `#FFF4DB` | `#EDDBBA` | `#443126` | `#722D21` | `#9F3021` | `#792015` |
| 刊物 Gazette | 浅 | `#F5F6EC` | `#D8E2D6` | `#242F29` | `#103F30` | `#005B40` | `#004431` |
| 深靛 Midnight | 深（默认） | `#182740` | `#0D172C` | `#D6E3F8` | `#E7F5FF` | `#7DCFFF` | `#ACE4FF` |
| 玄石 Basalt | 深 | `#1C1E1B` | `#10110F` | `#E0E3D9` | `#F4F6ED` | `#B7D77D` | `#D2EAA5` |
| 松烟 Pine Ink | 深 | `#201C18` | `#161311` | `#E5DCD0` | `#F5EEE4` | `#D4A36A` | `#E5BC89` |

跟随系统时，浅色固定用青瓷、深色固定用深靛；`index.html` 里有一段首帧恢复脚本，刷新不会闪一下默认皮肤。

## 本地存储键

| 键 | 值 |
| --- | --- |
| `jianpu:scheme` | 当前方案 id（默认 `flypy`） |
| `jianpu:sort` | `dictionary` / `frequency` |
| `jianpu:mode` | `light` / `dark` / `system` |
| `jianpu:skinLight` | 浅色模式记住的皮肤 id |
| `jianpu:skinDark` | 深色模式记住的皮肤 id |

## 目录结构

```
index.html                 首帧皮肤恢复脚本 + 挂载点
src/
  App.jsx                  应用壳：页面切换、偏好持久化、Cmd/Ctrl+K 监听
  index.css                全部样式（主题变量、键帽、索引、弹窗、响应式）
  components/              Header / SearchBox / KeyboardPage / IndexPage / DesktopPage / ThemeModal 等手写组件
  assets/desktop-demo.gif  桌面版页演示图（构建时由 Vite 打包）
  lib/
    shuangpin.js           键位表、编码、索引分组、搜索与反查
    themes.js              六套皮肤与解析规则
    storage.js             localStorage 读写
    useSystemDark.js       订阅 prefers-color-scheme
  data/
    schemes/*.json         七套双拼 + 五笔 86 数据（含来源链接）
    syllables.json         422 个合法音节
    examples.json          拼音 → 例字
scripts/verify-data.mjs    数据与逻辑校验
```

## 不做的事

拼音全拼、小众方案（国标 / 小浪 / 键道）、登录 / 后端 / 数据库、练习模式——都不在范围内。

## 开源协议

[MIT](LICENSE) © 2026 Ethan
