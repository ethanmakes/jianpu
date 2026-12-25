/**
 * 六套皮肤。主色值按需求逐项写死，禁止在组件里另行配色。
 * tone 决定使用浅色还是深色的派生键帽变量；版式在所有皮肤下完全一致。
 */
export const THEMES = {
  porcelain: {
    id: 'porcelain',
    name: '青瓷',
    en: 'Porcelain',
    tone: 'light',
    colors: {
      bg: '#FCFEFF',
      panel: '#E1EEF2',
      text: '#20354A',
      title: '#102D4C',
      accent: '#1954BC',
      accentHover: '#123F97',
    },
  },
  cinnabar: {
    id: 'cinnabar',
    name: '笺纸',
    en: 'Cinnabar',
    tone: 'light',
    colors: {
      bg: '#FFF4DB',
      panel: '#EDDBBA',
      text: '#443126',
      title: '#722D21',
      accent: '#9F3021',
      accentHover: '#792015',
    },
  },
  gazette: {
    id: 'gazette',
    name: '刊物',
    en: 'Gazette',
    tone: 'light',
    colors: {
      bg: '#F5F6EC',
      panel: '#D8E2D6',
      text: '#242F29',
      title: '#103F30',
      accent: '#005B40',
      accentHover: '#004431',
    },
  },
  midnight: {
    id: 'midnight',
    name: '深靛',
    en: 'Midnight',
    tone: 'dark',
    colors: {
      bg: '#182740',
      panel: '#0D172C',
      text: '#D6E3F8',
      title: '#E7F5FF',
      accent: '#7DCFFF',
      accentHover: '#ACE4FF',
    },
  },
  basalt: {
    id: 'basalt',
    name: '玄石',
    en: 'Basalt',
    tone: 'dark',
    colors: {
      bg: '#1C1E1B',
      panel: '#10110F',
      text: '#E0E3D9',
      title: '#F4F6ED',
      accent: '#B7D77D',
      accentHover: '#D2EAA5',
    },
  },
  pineink: {
    id: 'pineink',
    name: '松烟',
    en: 'Pine Ink',
    tone: 'dark',
    colors: {
      bg: '#201C18',
      panel: '#161311',
      text: '#E5DCD0',
      title: '#F5EEE4',
      accent: '#D4A36A',
      accentHover: '#E5BC89',
    },
  },
}

export const THEME_LIST = Object.values(THEMES)
export const LIGHT_THEMES = THEME_LIST.filter((theme) => theme.tone === 'light')
export const DARK_THEMES = THEME_LIST.filter((theme) => theme.tone === 'dark')

export const DEFAULT_LIGHT_SKIN = 'porcelain'
export const DEFAULT_DARK_SKIN = 'midnight'

export const MODES = [
  { id: 'light', label: '浅色' },
  { id: 'dark', label: '深色' },
  { id: 'system', label: '跟随系统' },
]

const LIGHT_IDS = new Set(LIGHT_THEMES.map((theme) => theme.id))
const DARK_IDS = new Set(DARK_THEMES.map((theme) => theme.id))

export function isValidThemeId(id) {
  return Boolean(THEMES[id])
}

export function isValidLightSkin(id) {
  return LIGHT_IDS.has(id)
}

export function isValidDarkSkin(id) {
  return DARK_IDS.has(id)
}

/**
 * 解析当前应该应用的皮肤：
 * - 浅色模式：使用记住的浅色皮肤（默认青瓷）
 * - 深色模式：使用记住的深色皮肤（默认深靛）
 * - 跟随系统：浅色固定青瓷，深色固定深靛
 */
export function resolveThemeId(mode, skinLight, skinDark, systemDark) {
  if (mode === 'system') return systemDark ? DEFAULT_DARK_SKIN : DEFAULT_LIGHT_SKIN
  if (mode === 'dark') return isValidDarkSkin(skinDark) ? skinDark : DEFAULT_DARK_SKIN
  return isValidLightSkin(skinLight) ? skinLight : DEFAULT_LIGHT_SKIN
}

/** 把皮肤写到 <html> 上；CSS 只通过 data-theme / data-tone 取变量。 */
export function applyThemeToDocument(themeId) {
  const theme = THEMES[themeId] || THEMES[DEFAULT_LIGHT_SKIN]
  const root = document.documentElement
  root.setAttribute('data-theme', theme.id)
  root.setAttribute('data-tone', theme.tone)
  root.style.colorScheme = theme.tone
  const meta = document.querySelector('meta[name="theme-color"]')
  if (meta) meta.setAttribute('content', theme.colors.bg)
}
