import {
  DEFAULT_LIGHT_SKIN,
  DEFAULT_DARK_SKIN,
  isValidDarkSkin,
  isValidLightSkin,
} from './themes.js'

export const PREF_KEYS = {
  scheme: 'jianpu:scheme',
  sort: 'jianpu:sort',
  mode: 'jianpu:mode',
  skinLight: 'jianpu:skinLight',
  skinDark: 'jianpu:skinDark',
}

export const SORT_MODES = ['dictionary', 'frequency']
export const MODE_IDS = ['light', 'dark', 'system']

function read(key) {
  try {
    return window.localStorage.getItem(key)
  } catch {
    return null
  }
}

/** 读取并校验所有本地偏好；任何损坏的值都退回默认值。 */
export function loadPreferences(validSchemeIds) {
  const schemeRaw = read(PREF_KEYS.scheme)
  const sortRaw = read(PREF_KEYS.sort)
  const modeRaw = read(PREF_KEYS.mode)
  const lightRaw = read(PREF_KEYS.skinLight)
  const darkRaw = read(PREF_KEYS.skinDark)

  return {
    schemeId: validSchemeIds.includes(schemeRaw) ? schemeRaw : 'flypy',
    sortMode: SORT_MODES.includes(sortRaw) ? sortRaw : 'dictionary',
    mode: MODE_IDS.includes(modeRaw) ? modeRaw : 'light',
    skinLight: isValidLightSkin(lightRaw) ? lightRaw : DEFAULT_LIGHT_SKIN,
    skinDark: isValidDarkSkin(darkRaw) ? darkRaw : DEFAULT_DARK_SKIN,
  }
}

export function savePreference(key, value) {
  try {
    window.localStorage.setItem(key, value)
  } catch {
    // 隐私模式或存储已满时静默忽略：本次会话内仍然生效。
  }
}
