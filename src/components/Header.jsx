import { PaletteIcon } from './Icons.jsx'

const MODE_LABEL = {
  light: '浅色',
  dark: '深色',
  system: '跟随系统',
}

export default function Header({
  page,
  onNavigate,
  search,
  onOpenTheme,
  theme,
  mode,
}) {
  return (
    <header className="site-header">
      <div
        className={`header-inner mx-auto w-full max-w-[1180px] px-4 sm:px-6 lg:px-8 ${
          search ? '' : 'header-inner--solo'
        }`}
      >
        <button type="button" className="brand" onClick={() => onNavigate('keyboard')} aria-label="键谱，回到键盘页">
          <span className="brand-mark" aria-hidden="true">
            谱
          </span>
          <span className="brand-text">
            <span className="brand-name">键谱</span>
            <span className="brand-sub">双拼 · 五笔 键位手册</span>
          </span>
        </button>

        <nav className="nav-tabs" aria-label="主导航">
          <button
            type="button"
            className="nav-tab"
            aria-current={page === 'keyboard' ? 'page' : undefined}
            aria-pressed={page === 'keyboard'}
            onClick={() => onNavigate('keyboard')}
          >
            键盘
          </button>
          <button
            type="button"
            className="nav-tab"
            aria-current={page === 'index' ? 'page' : undefined}
            aria-pressed={page === 'index'}
            onClick={() => onNavigate('index')}
          >
            韵母索引
          </button>
          <button
            type="button"
            className="nav-tab"
            aria-current={page === 'desktop' ? 'page' : undefined}
            aria-pressed={page === 'desktop'}
            onClick={() => onNavigate('desktop')}
          >
            桌面版
          </button>
        </nav>

        {search ? <div className="header-search">{search}</div> : null}

        <button type="button" className="appearance-btn" onClick={onOpenTheme} aria-label="打开外观与皮肤设置">
          <span
            className="appearance-btn__swatch"
            aria-hidden="true"
            style={{
              background: `linear-gradient(135deg, ${theme.colors.accent} 0 54%, ${theme.colors.panel} 54% 100%)`,
            }}
          />
          <span className="appearance-btn__label">
            {theme.name}
            <span className="appearance-btn__mode"> · {MODE_LABEL[mode]}</span>
          </span>
          <PaletteIcon size={16} className="appearance-btn__icon" />
        </button>
      </div>
    </header>
  )
}
