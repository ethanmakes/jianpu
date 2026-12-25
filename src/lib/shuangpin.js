import { SHUANGPIN_SCHEMES, SYLLABLES, EXAMPLES } from '../data/index.js'

/** 三排键位（分号键仅在部分方案里承载 ing，但始终显示在键盘上）。 */
export const KEY_ROWS = [
  ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'],
  ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', ';'],
  ['z', 'x', 'c', 'v', 'b', 'n', 'm'],
]

export const SPECIAL_INITIALS = [
  { initial: 'zh', label: 'zh' },
  { initial: 'ch', label: 'ch' },
  { initial: 'sh', label: 'sh' },
]

export const FINAL_GROUPS = [
  { id: 'a', label: 'a', title: 'a 组', hint: 'a 开头' },
  { id: 'e', label: 'e', title: 'e 组', hint: 'e 开头' },
  { id: 'i', label: 'i', title: 'i 组', hint: 'i 开头' },
  { id: 'o', label: 'o', title: 'o 组', hint: 'o 开头' },
  { id: 'u', label: 'u · ü', title: 'u · ü 组', hint: 'u / ü 开头' },
]

/**
 * 索引页的 34 个韵母条目。
 * rank 为频率序：严格按需求给出的高频顺序，随后补 iong、单字母韵母与 er。
 * ue 与 üe 都保留：ue 用于 j/q/x/y 后（学 xue），üe 用于 n/l 后（略 lüe），两者键位相同。
 */
export const FINALS = [
  { id: 'uang', label: 'uang', group: 'u', rank: 1 },
  { id: 'iang', label: 'iang', group: 'i', rank: 2 },
  { id: 'ian', label: 'ian', group: 'i', rank: 3 },
  { id: 'iao', label: 'iao', group: 'i', rank: 4 },
  { id: 'ing', label: 'ing', group: 'i', rank: 5 },
  { id: 'ang', label: 'ang', group: 'a', rank: 6 },
  { id: 'eng', label: 'eng', group: 'e', rank: 7 },
  { id: 'ong', label: 'ong', group: 'o', rank: 8 },
  { id: 'an', label: 'an', group: 'a', rank: 9 },
  { id: 'en', label: 'en', group: 'e', rank: 10 },
  { id: 'ai', label: 'ai', group: 'a', rank: 11 },
  { id: 'ei', label: 'ei', group: 'e', rank: 12 },
  { id: 'ao', label: 'ao', group: 'a', rank: 13 },
  { id: 'ou', label: 'ou', group: 'o', rank: 14 },
  { id: 'ie', label: 'ie', group: 'i', rank: 15 },
  { id: 'in', label: 'in', group: 'i', rank: 16 },
  { id: 'iu', label: 'iu', group: 'i', rank: 17 },
  { id: 'ui', label: 'ui', group: 'u', rank: 18 },
  { id: 'un', label: 'un', group: 'u', rank: 19 },
  { id: 'uo', label: 'uo', group: 'u', rank: 20 },
  { id: 'ia', label: 'ia', group: 'i', rank: 21 },
  { id: 'ua', label: 'ua', group: 'u', rank: 22 },
  { id: 'uai', label: 'uai', group: 'u', rank: 23 },
  { id: 'uan', label: 'uan', group: 'u', rank: 24 },
  { id: 'ue', label: 'ue', group: 'u', rank: 25, note: 'j / q / x / y 后' },
  { id: 'ü', label: 'ü', group: 'u', rank: 26, note: 'n / l 后，键盘写作 v' },
  { id: 'üe', label: 'üe', group: 'u', rank: 27, note: 'n / l 后，键盘写作 ve' },
  { id: 'iong', label: 'iong', group: 'i', rank: 28 },
  { id: 'a', label: 'a', group: 'a', rank: 29 },
  { id: 'o', label: 'o', group: 'o', rank: 30 },
  { id: 'e', label: 'e', group: 'e', rank: 31 },
  { id: 'i', label: 'i', group: 'i', rank: 32 },
  { id: 'u', label: 'u', group: 'u', rank: 33 },
  { id: 'er', label: 'er', group: 'e', rank: 34 },
]

export const FINAL_BY_ID = Object.fromEntries(FINALS.map((final) => [final.id, final]))

/** 零声母音节的例字（用于键盘页的零声母卡片与搜索结果）。 */
export const ZERO_SYLLABLES = [
  { syllable: 'a', char: '啊' },
  { syllable: 'ai', char: '爱' },
  { syllable: 'an', char: '安' },
  { syllable: 'ang', char: '昂' },
  { syllable: 'ao', char: '奥' },
  { syllable: 'e', char: '鹅' },
  { syllable: 'ei', char: '诶' },
  { syllable: 'en', char: '恩' },
  { syllable: 'eng', char: '鞥' },
  { syllable: 'er', char: '二' },
  { syllable: 'o', char: '哦' },
  { syllable: 'ou', char: '欧' },
]

/** 同一键上多个韵母的展示顺序：复合韵母在前，单字母韵母收尾。 */
const KEYBOARD_ORDER = [
  'uo', 'ue', 'üe', 'ui', 'ing', 'uai', 'iang', 'uang', 'ong', 'iong', 'ia', 'ua',
  'ai', 'ei', 'ao', 'ou', 'an', 'en', 'ang', 'eng', 'er',
  'ian', 'iao', 'iu', 'ie', 'in', 'un', 'uan',
  'a', 'o', 'e', 'i', 'u', 'ü',
]
const KEYBOARD_RANK = new Map(KEYBOARD_ORDER.map((id, index) => [id, index]))

const NORMAL_INITIALS = new Set('bpmfdtnlgkhjqxrzcsyw'.split(''))

const SPECIAL_INITIAL_KEYS = ['zh', 'ch', 'sh']

/** 键盘上每个键承载的韵母（含分号键；无韵母的键返回空数组）。 */
export function getKeyFinals(scheme) {
  const map = {}
  const allKeys = [...'abcdefghijklmnopqrstuvwxyz', ';']
  for (const key of allKeys) map[key] = []
  if (!scheme || scheme.kind !== 'shuangpin') return map
  for (const final of FINALS) {
    const key = scheme.finals[final.id]
    if (key && map[key]) map[key].push(final)
  }
  for (const key of allKeys) {
    map[key].sort((a, b) => (KEYBOARD_RANK.get(a.id) ?? 99) - (KEYBOARD_RANK.get(b.id) ?? 99))
  }
  return map
}

export function getSpecialInitials(scheme) {
  if (!scheme || scheme.kind !== 'shuangpin') return []
  return SPECIAL_INITIALS.map(({ initial }) => ({ initial, key: scheme.specialInitials[initial] }))
}

/** 索引页：按首字母分组，并按字典序或频率序排列。 */
export function getIndexGroups(scheme, sortMode = 'dictionary') {
  if (!scheme || scheme.kind !== 'shuangpin') return []
  return FINAL_GROUPS.map((group) => {
    const rows = FINALS.filter((final) => final.group === group.id).map((final) => ({
      ...final,
      key: scheme.finals[final.id],
    }))
    if (sortMode === 'frequency') {
      rows.sort((a, b) => a.rank - b.rank)
    } else {
      rows.sort((a, b) => dictionaryKey(a.label).localeCompare(dictionaryKey(b.label)))
    }
    return { ...group, rows }
  })
}

function dictionaryKey(label) {
  // 把 ü 当作 v 参与排序，保证 u < ü 且 üe 紧跟在 ü 之后。
  return label.replace(/ü/g, 'v')
}

/** 把 Rime 拼写（nv / lve / ju）显示成带 ü 的拼音。 */
export function prettyPinyin(syllable) {
  if (!syllable) return ''
  return syllable.replace(/v/g, 'ü')
}

/**
 * 编码一个完整音节（声母 + 韵母，或零声母）。
 * 输入使用 Rime 拼写：nv / lv / nve / lve / ju / jue / juan / jun / yu / yue / yuan / yun。
 */
export function encodeSyllable(scheme, syllable) {
  if (!scheme || scheme.kind !== 'shuangpin' || !syllable) return null
  const s = String(syllable).toLowerCase()

  if (Object.prototype.hasOwnProperty.call(scheme.zeroInitials, s)) {
    return scheme.zeroInitials[s]
  }

  for (const initial of SPECIAL_INITIAL_KEYS) {
    if (s.startsWith(initial)) {
      const final = normalizeFinalSpelling(s.slice(initial.length))
      if (final && scheme.finals[final]) {
        return scheme.specialInitials[initial] + scheme.finals[final]
      }
      return null
    }
  }

  const initial = s[0]
  const final = normalizeFinalSpelling(s.slice(1))
  if (NORMAL_INITIALS.has(initial) && final && scheme.finals[final]) {
    return initial + scheme.finals[final]
  }
  return null
}

function normalizeFinalSpelling(final) {
  if (final === 'v') return 'ü'
  if (final === 've') return 'üe'
  return final
}

/** 合法音节表 + ü 的 v 拼写别名。 */
const SYLLABLE_ALIASES = (() => {
  const aliases = Object.create(null)
  const base = new Set(SYLLABLES)
  for (const syllable of SYLLABLES) aliases[syllable] = syllable

  // j/q/x/y 后的 ü 写成 v：jv → ju、jve → jue、jvan → juan、jvn → jun。
  const stems = ['j', 'q', 'x', 'y']
  const tails = [
    ['v', 'u'],
    ['ve', 'ue'],
    ['van', 'uan'],
    ['vn', 'un'],
  ]
  for (const stem of stems) {
    for (const [from, to] of tails) {
      const alias = stem + from
      const canonical = stem + to
      if (base.has(canonical)) aliases[alias] = canonical
    }
  }
  return aliases
})()

const SYLLABLE_KEYS = Object.keys(SYLLABLE_ALIASES)

/** 所有合法音节（含别名）的真前缀集合，用于区分「还没输完」与「两键码」。 */
const SYLLABLE_PREFIXES = (() => {
  const prefixes = new Set()
  for (const syllable of SYLLABLE_KEYS) {
    for (let index = 1; index < syllable.length; index += 1) {
      prefixes.add(syllable.slice(0, index))
    }
  }
  return prefixes
})()

const CHAR_TO_SYLLABLE = Object.fromEntries(
  Object.entries(EXAMPLES).map(([syllable, char]) => [char, syllable]),
)

/**
 * 归一化搜索输入：忽略大小写、声调、空格与隔音符；ü / u: 统一写成 v。
 */
export function normalizeSearchInput(raw) {
  return String(raw ?? '')
    .trim()
    .toLowerCase()
    .replace(/ü/g, 'v')
    .replace(/u:/g, 'v')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[\s'’·]/g, '')
}

const reverseCache = new Map()

/** 两键码 → 可能的音节列表（按方案缓存）。 */
export function decodeCode(scheme, code) {
  if (!scheme || scheme.kind !== 'shuangpin' || !code) return []
  let map = reverseCache.get(scheme.id)
  if (!map) {
    map = new Map()
    const seen = new Set()
    for (const canonical of Object.values(SYLLABLE_ALIASES)) {
      if (seen.has(canonical)) continue
      seen.add(canonical)
      const encoded = encodeSyllable(scheme, canonical)
      if (!encoded) continue
      const list = map.get(encoded) || []
      list.push(canonical)
      map.set(encoded, list)
    }
    reverseCache.set(scheme.id, map)
  }
  return map.get(code) || []
}

function crossSchemeHint(scheme, normalized) {
  if (!normalized) return null
  for (const other of SHUANGPIN_SCHEMES) {
    if (other.id === scheme.id) continue
    let syllable = null
    let matchedAs = null

    const canonical = SYLLABLE_ALIASES[normalized]
    if (canonical) {
      syllable = canonical
      matchedAs = 'syllable'
    } else if (normalized.length === 2) {
      const decoded = decodeCode(other, normalized)
      if (decoded.length) {
        syllable = decoded[0]
        matchedAs = 'code'
      }
    }
    if (!syllable) continue

    const currentCode = encodeSyllable(scheme, syllable)
    return {
      schemeId: other.id,
      schemeName: other.name,
      syllable,
      displayPinyin: prettyPinyin(syllable),
      char: EXAMPLES[syllable] || null,
      matchedAs,
      codeInOther: matchedAs === 'code' ? normalized : encodeSyllable(other, syllable),
      codeInCurrent: currentCode,
    }
  }
  return null
}

/**
 * 全局搜索：优先按完整拼音查；不是完整拼音时，再按当前方案的两键码反查。
 * 返回统一结构，UI 只负责展示。
 */
export function searchScheme(scheme, rawQuery) {
  const raw = String(rawQuery ?? '').trim()
  if (!scheme || scheme.kind !== 'shuangpin') {
    return { status: scheme?.kind === 'wubi' ? 'wubi' : 'empty', input: raw }
  }
  if (!raw) return { status: 'empty', input: '' }

  // 彩蛋：直接输入例字（如「双」）时，按它的拼音查询。
  let effective = raw
  let viaChar = null
  if (raw.length === 1 && CHAR_TO_SYLLABLE[raw]) {
    effective = CHAR_TO_SYLLABLE[raw]
    viaChar = raw
  }

  const query = normalizeSearchInput(effective)
  if (!query) return { status: 'empty', input: raw }

  // 1）完整拼音优先（an 是「安」，而不是反查其他码）。
  const canonical = SYLLABLE_ALIASES[query]
  if (canonical) {
    const code = encodeSyllable(scheme, canonical)
    if (code) {
      return {
        status: 'ok',
        kind: 'syllable',
        input: raw,
        query,
        viaChar,
        syllable: canonical,
        displayPinyin: prettyPinyin(canonical),
        example: EXAMPLES[canonical] || viaChar || null,
        code,
        keys: [code[0], code[1]],
        alternatives: [],
      }
    }
  }

  // 2）两键码反查（如 ah → ang、ul → shuang、m; → ming）。
  if (query.length === 2) {
    if (SYLLABLE_PREFIXES.has(query)) {
      return {
        status: 'incomplete',
        input: raw,
        query,
        hint: '再输入一个字母，补全拼音。',
      }
    }
    const decoded = decodeCode(scheme, query)
    if (decoded.length) {
      const primary = decoded[0]
      return {
        status: 'ok',
        kind: 'code',
        input: raw,
        query,
        viaChar: null,
        syllable: primary,
        displayPinyin: decoded.map(prettyPinyin).join(' / '),
        example: EXAMPLES[primary] || null,
        code: query,
        keys: [query[0], query[1]],
        alternatives: decoded.slice(1),
      }
    }
    return {
      status: 'not-found',
      input: raw,
      query,
      hint: '这个两键码在当前方案里没有对应音节。',
      cross: crossSchemeHint(scheme, query),
    }
  }

  if (SYLLABLE_PREFIXES.has(query)) {
    return {
      status: 'incomplete',
      input: raw,
      query,
      hint: '继续输入完整拼音，例如 shuang、chuang、an。',
    }
  }

  return {
    status: 'not-found',
    input: raw,
    query,
    hint: '没有找到这个拼音或两键码。',
    cross: crossSchemeHint(scheme, query),
  }
}

/** 把搜索结果整理成 { keyChar: [第1键, 第2键] } 供键盘高亮。 */
export function getHitMap(result) {
  const hits = {}
  if (!result || result.status !== 'ok') return hits
  result.keys.forEach((key, index) => {
    if (!hits[key]) hits[key] = []
    hits[key].push(index + 1)
  })
  return hits
}

/** 快捷示例：任何双拼方案下都能直接点的完整拼音。 */
export const QUICK_QUERIES = ['shuang', 'chuang', 'zhuang', 'xiang', 'an', 'ang', 'ah']
