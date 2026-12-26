import { getScheme } from '../data/index.js'
import MiniKeyboard from './MiniKeyboard.jsx'
import demoGif from '../assets/desktop-demo.gif'
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  BoltIcon,
  DownloadIcon,
  ExternalLinkIcon,
  GlobeIcon,
  LayersIcon,
  MonitorIcon,
  PhoneIcon,
  SparkIcon,
} from './Icons.jsx'

const RELEASE_URL = 'https://github.com/ethanmakes/jianpu-desktop/releases/tag/v1.0.1'
const DESKTOP_REPO = 'https://github.com/ethanmakes/jianpu-desktop'
const FLYPY_REPO = 'https://github.com/ethanmakes/jianpu-flypy'

const FLYPY = getScheme('flypy')
const HERO_HITS = { u: [1], l: [2] }

const HIGHLIGHTS = [
  {
    icon: MonitorIcon,
    title: '悬浮置顶，不抢焦点',
    text: '基于 NSPanel 的半透明悬浮窗，切软件、跨桌面空间、全屏 App 里都在；打字时唤出或隐藏，焦点不丢。',
  },
  {
    icon: SparkIcon,
    title: '快捷键即唤即隐',
    text: '系统级 Carbon 热键，不预设默认键位、无需辅助功能权限；也能随输入法自动显隐——切英文就藏，切回中文就回来。',
  },
  {
    icon: LayersIcon,
    title: '两种形态，各自记位置',
    text: '双拼可选「速查索引」或横向「键盘图」，五笔 86 是 25 键字根图；形态、尺寸、位置各自记住。',
  },
  {
    icon: BoltIcon,
    title: '纯原生，很轻',
    text: 'Swift + AppKit + SwiftUI 手写，不联网、零请求，.app 约 1.1 MB，方案数据离线打包。',
  },
]

const FEATURES = [
  {
    title: '悬浮窗细节',
    text: '默认鼠标穿透，点击直接落到下面的软件；需要挪位置时进入拖动模式，拖完记住。透明度 10%–100%，但文字始终高对比不透明，深色主题垫在白底上也读得清。',
  },
  {
    title: '方案与排序',
    text: '小鹤双拼（默认）、自然码、搜狗双拼、微软双拼、智能ABC、拼音加加、紫光双拼、五笔 86；字典序 / 频率序与网页版完全一致。',
  },
  {
    title: '八套皮肤',
    text: '沿用网页版六套色值（青瓷、笺纸、刊物、深靛、玄石、松烟），另加纯透明「玻璃」毛玻璃与高对比「炭橙」。',
  },
  {
    title: '跟随输入（可选）',
    text: '默认固定悬浮；切到「跟随」后，新手模式一打字就浮在输入框上方，熟练模式停顿超过阈值才出现。v1.0.1 起可勾选「手动隐藏，停止跟随」，按 Esc 只临时藏这一次，下次照常弹出。多显示器自动定位到正在打字的屏幕，只按需申请辅助功能权限，不记录输入内容。',
  },
  {
    title: '搜索小窗',
    text: '输入完整拼音（shuang、an）或两键码（ah、ul）立刻给出两键答案；呼出时自动切英文输入，关闭后还原输入法与焦点。',
  },
  {
    title: '菜单栏常驻',
    text: '启动后不占 Dock，图标常驻菜单栏；支持开机自启，主快捷键、搜索快捷键与调整位置快捷键均可自定义录制。',
  },
]

const STEPS = [
  {
    text: (
      <>
        下载 <code>jianpu-v1.0.1.zip</code> 并解压，得到 <code>键谱.app</code>。
      </>
    ),
  },
  {
    text: (
      <>
        把 <code>键谱.app</code> 拖进「应用程序」文件夹。
      </>
    ),
  },
  {
    text: (
      <>
        首次打开时右键（或 Control + 点按）选择「打开」，在弹窗里再确认一次「打开」。
      </>
    ),
  },
]

export default function DesktopPage({ onNavigate }) {
  return (
    <div className="desktop-page mx-auto w-full max-w-[1180px] px-4 pb-8 pt-4 sm:px-6 lg:px-8">
      <section className="desktop-hero" aria-labelledby="desktop-title">
        <div className="desktop-hero__copy">
          <p className="eyebrow">03 / 桌面版</p>
          <h1 id="desktop-title">
            把键谱<em>贴在屏幕上。</em>
          </h1>
          <p className="desktop-hero__desc">
            键谱的 macOS 原生桌面版：一张半透明、永远置顶的双拼 / 五笔 86 小抄。按快捷键唤出，瞄一眼，再按隐藏——不抢焦点、不打断打字、不占桌面空间。
          </p>
          <div className="desktop-hero__actions">
            <a
              className="desktop-btn desktop-btn--primary"
              href={RELEASE_URL}
              target="_blank"
              rel="noreferrer"
              data-desktop-download="true"
            >
              <DownloadIcon size={17} />
              下载 macOS 版
            </a>
            <a className="desktop-btn desktop-btn--ghost" href={DESKTOP_REPO} target="_blank" rel="noreferrer">
              查看源码
              <ExternalLinkIcon size={14} />
            </a>
          </div>
          <ul className="desktop-meta" aria-label="版本信息">
            <li>v1.0.1</li>
            <li>macOS 14+</li>
            <li>原生 Swift · 约 1.1 MB</li>
            <li>离线可用</li>
          </ul>
        </div>

        <div className="desktop-hero__art" aria-hidden="true">
          <div className="desktop-float">
            <div className="desktop-float__bar">
              <span className="desktop-float__title">键谱 · 小鹤双拼</span>
              <span className="desktop-float__chip">⌥ Space</span>
            </div>
            <MiniKeyboard scheme={FLYPY} hits={HERO_HITS} />
            <div className="desktop-float__foot">
              <span className="desktop-float__py">shuang</span>
              <i className="desktop-float__arrow">→</i>
              <b>U</b>
              <b>L</b>
              <span className="desktop-float__note">半透明 · 鼠标穿透 · 不抢焦点</span>
            </div>
          </div>
        </div>
      </section>

      <section className="desktop-section" aria-labelledby="desktop-highlights-title">
        <div className="desktop-section__head">
          <h2 className="desktop-section__title" id="desktop-highlights-title">
            特色
          </h2>
          <p className="desktop-section__sub">一张随时叫得出来的小抄，长在系统里</p>
        </div>
        <div className="desktop-highlights">
          {HIGHLIGHTS.map(({ icon: Icon, title, text }) => (
            <article className="desktop-highlight" key={title}>
              <span className="desktop-highlight__icon">
                <Icon size={18} />
              </span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="desktop-section" aria-labelledby="desktop-features-title">
        <div className="desktop-section__head">
          <h2 className="desktop-section__title" id="desktop-features-title">
            功能
          </h2>
          <p className="desktop-section__sub">与网页版同一套键位数据，八套方案、六套色值都带过来了</p>
        </div>
        <div className="desktop-features">
          {FEATURES.map((feature) => (
            <article className="desktop-feature" key={feature.title}>
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="desktop-section" aria-labelledby="desktop-shot-title">
        <div className="desktop-section__head">
          <h2 className="desktop-section__title" id="desktop-shot-title">
            截图展示
          </h2>
          <p className="desktop-section__sub">真实录屏：在编辑器里写代码时唤出悬浮键盘图</p>
        </div>
        <figure className="desktop-shot">
          <div className="desktop-shot__frame">
            <img
              src={demoGif}
              alt="键谱桌面版演示：在 Xcode 里写代码时唤出小鹤双拼悬浮键盘图，输入时按键即时高亮"
              width="960"
              height="634"
              loading="lazy"
              decoding="async"
            />
          </div>
          <figcaption>
            <span>
              <b>小鹤双拼 · 键盘图形态</b>：悬浮在编辑器上方，敲键即时高亮，不抢输入焦点。
            </span>
            <span>960 × 634 · 4.6 秒循环</span>
          </figcaption>
        </figure>
      </section>

      <section className="desktop-section" aria-labelledby="desktop-get-title">
        <div className="desktop-get">
          <div className="desktop-get__download">
            <h2 className="desktop-get__title" id="desktop-get-title">
              下载
            </h2>
            <p className="desktop-get__lead">
              当前版本 v1.0.1，需要 macOS 14.0 或更高。zip 解压即用，不用安装器。
            </p>
            <div className="desktop-get__actions">
              <a
                className="desktop-btn desktop-btn--primary"
                href={RELEASE_URL}
                target="_blank"
                rel="noreferrer"
                data-desktop-download="true"
              >
                <DownloadIcon size={17} />
                下载 macOS 版 v1.0.1
              </a>
              <a className="desktop-get__repo" href={DESKTOP_REPO} target="_blank" rel="noreferrer">
                在 GitHub 查看源码
                <ExternalLinkIcon size={13} />
              </a>
            </div>
            <p className="desktop-get__url">
              下载地址：<span>{RELEASE_URL}</span>
            </p>
          </div>

          <div className="desktop-get__install">
            <h2 className="desktop-get__title">安装说明</h2>
            <p className="desktop-get__lead">
              下载 zip 解压，把 键谱.app 拖进「应用程序」，首次右键打开。
            </p>
            <ol className="desktop-steps">
              {STEPS.map((step, index) => (
                <li className="desktop-step" key={index}>
                  <span className="desktop-step__num" aria-hidden="true">
                    {index + 1}
                  </span>
                  <p>{step.text}</p>
                </li>
              ))}
            </ol>
            <p className="desktop-get__note">
              需要 macOS 14.0 或更高。应用为 ad-hoc 签名、未做 Apple 公证，所以首次要从右键打开；之后正常双击即可。
            </p>
          </div>
        </div>
      </section>

      <section className="desktop-section" aria-labelledby="desktop-trio-title">
        <div className="desktop-section__head">
          <h2 className="desktop-section__title" id="desktop-trio-title">
            键谱三件套
          </h2>
          <p className="desktop-section__sub">同一套键位数据，网页、桌面、手机三端一致</p>
        </div>
        <div className="desktop-trio">
          <button
            type="button"
            className="desktop-trio__item"
            onClick={() => onNavigate('keyboard')}
            data-trio="web"
          >
            <span className="desktop-trio__label">
              <span>
                <GlobeIcon size={17} />
                网页版（本站）
              </span>
              <ArrowRightIcon size={16} />
            </span>
            <p>打开浏览器就能查：七套双拼 + 五笔 86、韵母索引、全局搜索，六套皮肤。</p>
            <span className="desktop-trio__meta">打开键盘页</span>
          </button>

          <a className="desktop-trio__item" href={DESKTOP_REPO} target="_blank" rel="noreferrer" data-trio="desktop">
            <span className="desktop-trio__label">
              <span>
                <MonitorIcon size={17} />
                桌面版 GitHub
              </span>
              <ArrowUpRightIcon size={16} />
            </span>
            <p>macOS 悬浮速查窗的源码、Issue 与更新日志，纯原生 Swift 编写。</p>
            <span className="desktop-trio__meta">github.com/ethanmakes/jianpu-desktop</span>
          </a>

          <a className="desktop-trio__item" href={FLYPY_REPO} target="_blank" rel="noreferrer" data-trio="mobile">
            <span className="desktop-trio__label">
              <span>
                <PhoneIcon size={17} />
                手机版 · 元书皮肤
              </span>
              <ArrowUpRightIcon size={16} />
            </span>
            <p>元书输入法的小鹤双拼皮肤：韵母直接印在键面上，深浅两套配色。</p>
            <span className="desktop-trio__meta">github.com/ethanmakes/jianpu-flypy</span>
          </a>
        </div>
      </section>
    </div>
  )
}
