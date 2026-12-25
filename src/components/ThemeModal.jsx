import { useEffect, useRef } from 'react'
import {
  DARK_THEMES,
  LIGHT_THEMES,
  MODES,
  THEMES,
} from '../lib/themes.js'
import {
  CheckIcon,
  CloseIcon,
  MonitorIcon,
  MoonIcon,
  SunIcon,
} from './Icons.jsx'

const MODE_ICONS = {
  light: SunIcon,
  dark: MoonIcon,
  system: MonitorIcon,
}

function SkinPreview({ theme }) {
  const { bg, panel, text, title, accent, accentHover } = theme.colors
  return (
    <div className="skin-preview" style={{ background: bg, borderColor: `${text}22` }} aria-hidden="true">
      <div className="skin-preview__bar">
        <span className="skin-preview__dot" style={{ background: accent }} />
        <span className="skin-preview__line" style={{ background: title, width: '34%' }} />
        <span className="skin-preview__line" style={{ background: text, opacity: 0.35, width: '18%' }} />
      </div>
      <div className="skin-preview__panel" style={{ background: panel }}>
        <span className="skin-preview__key" style={{ background: bg, boxShadow: `0 1px 0 ${text}33` }} />
        <span className="skin-preview__key" style={{ background: accent, boxShadow: `0 1px 0 ${accentHover}` }} />
        <span className="skin-preview__key" style={{ background: bg, boxShadow: `0 1px 0 ${text}33` }} />
        <span className="skin-preview__line" style={{ background: text, opacity: 0.4, width: '28%', marginLeft: 'auto' }} />
      </div>
    </div>
  )
}

function SkinGroup({ title, themes, activeThemeId, onPickSkin }) {
  return (
    <div className="skin-group">
      <div className="skin-group__label">
        {title}
        <span>{themes.length} 套</span>
      </div>
      <div className="skin-grid">
        {themes.map((theme) => {
          const active = theme.id === activeThemeId
          return (
            <button
              key={theme.id}
              type="button"
              className="skin-card"
              aria-pressed={active}
              onClick={() => onPickSkin(theme.id)}
            >
              <SkinPreview theme={theme} />
              <span className="skin-card__name">
                <span className="skin-card__cn">{theme.name}</span>
                <span className="skin-card__en">{theme.en}</span>
              </span>
              {active ? (
                <span className="skin-card__check" aria-hidden="true">
                  <CheckIcon size={13} />
                </span>
              ) : null}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default function ThemeModal({
  open,
  onClose,
  mode,
  onModeChange,
  skinLight,
  skinDark,
  activeThemeId,
  onPickSkin,
  systemDark,
}) {
  const closeRef = useRef(null)

  useEffect(() => {
    if (!open) return undefined
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 30)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
      window.clearTimeout(focusTimer)
    }
  }, [open, onClose])

  if (!open) return null

  const activeTheme = THEMES[activeThemeId]
  const modeHint =
    mode === 'system'
      ? `跟随系统：当前系统为${systemDark ? '深色' : '浅色'}，使用「${activeTheme.name}」；浅色固定青瓷，深色固定深靛。`
      : mode === 'light'
        ? `浅色模式：使用记住的浅色皮肤「${THEMES[skinLight].name}」。`
        : `深色模式：使用记住的深色皮肤「${THEMES[skinDark].name}」。`

  return (
    <div
      className="modal-backdrop"
      data-theme-modal="true"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        className="theme-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="theme-modal-title"
      >
        <div className="theme-modal__head">
          <div>
            <p className="eyebrow">外观</p>
            <h2 id="theme-modal-title">换一套皮肤</h2>
          </div>
          <button ref={closeRef} type="button" className="icon-btn" onClick={onClose} aria-label="关闭外观设置">
            <CloseIcon size={18} />
          </button>
        </div>

        <section className="theme-section" aria-labelledby="mode-section-title">
          <div className="theme-section__head">
            <h3 id="mode-section-title">明暗模式</h3>
            <p>{modeHint}</p>
          </div>
          <div className="mode-switch" role="group" aria-label="明暗模式">
            {MODES.map((item) => {
              const Icon = MODE_ICONS[item.id]
              const active = mode === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  className="mode-switch__btn"
                  aria-pressed={active}
                  onClick={() => onModeChange(item.id)}
                >
                  <Icon size={16} />
                  {item.label}
                </button>
              )
            })}
          </div>
        </section>

        <section className="theme-section" aria-labelledby="skin-section-title">
          <div className="theme-section__head">
            <h3 id="skin-section-title">皮肤</h3>
            <p>只换颜色，不换版式。点选任一皮肤会切到对应的明暗模式。</p>
          </div>
          <SkinGroup
            title="浅色"
            themes={LIGHT_THEMES}
            activeThemeId={activeThemeId}
            onPickSkin={onPickSkin}
          />
          <SkinGroup
            title="深色"
            themes={DARK_THEMES}
            activeThemeId={activeThemeId}
            onPickSkin={onPickSkin}
          />
        </section>

        <p className="theme-modal__foot">皮肤与模式会保存在本机，下次打开保持上次的选择。</p>
      </div>
    </div>
  )
}
