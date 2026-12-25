import { SCHEMES, SHUANGPIN_SCHEMES, WUBI86, SYLLABLES } from '../src/data/index.js'
import {
  FINALS,
  FINAL_GROUPS,
  ZERO_SYLLABLES,
  KEY_ROWS,
  encodeSyllable,
  decodeCode,
  searchScheme,
  getIndexGroups,
  getKeyFinals,
  getSpecialInitials,
} from '../src/lib/shuangpin.js'

const failures = []
let checks = 0

function check(condition, message) {
  checks += 1
  if (!condition) failures.push(message)
}

function eq(actual, expected, message) {
  check(actual === expected, `${message}（期望 ${JSON.stringify(expected)}，实际 ${JSON.stringify(actual)}）`)
}

/** 公开来源核对后的验收对照（双拼：双 / 创 / 装 / 想 / 安 / 昂 / 啊）。 */
const EXPECTED = {
  flypy: { shuang: 'ul', chuang: 'il', zhuang: 'vl', xiang: 'xl', an: 'an', ang: 'ah', a: 'aa' },
  ziranma: { shuang: 'ud', chuang: 'id', zhuang: 'vd', xiang: 'xd', an: 'an', ang: 'ah', a: 'aa' },
  sogou: { shuang: 'ud', chuang: 'id', zhuang: 'vd', xiang: 'xd', an: 'oj', ang: 'oh', a: 'oa' },
  microsoft: { shuang: 'ud', chuang: 'id', zhuang: 'vd', xiang: 'xd', an: 'oj', ang: 'oh', a: 'oa' },
  abc: { shuang: 'vt', chuang: 'et', zhuang: 'at', xiang: 'xt', an: 'oj', ang: 'oh', a: 'oa' },
  pyjj: { shuang: 'ih', chuang: 'uh', zhuang: 'vh', xiang: 'xh', an: 'af', ang: 'ag', a: 'aa' },
  ziguang: { shuang: 'ig', chuang: 'ag', zhuang: 'ug', xiang: 'xg', an: 'or', ang: 'os', a: 'oa' },
}

const VALID_KEYS = new Set([...'abcdefghijklmnopqrstuvwxyz', ';'])
const WUBI_KEY_NAMES = {
  g: '王', f: '土', d: '大', s: '木', a: '工',
  h: '目', j: '日', k: '口', l: '田', m: '山',
  t: '禾', r: '白', e: '月', w: '人', q: '金',
  y: '言', u: '立', i: '水', o: '火', p: '之',
  n: '已', b: '子', v: '女', c: '又', x: '纟',
}
const WUBI_SAMPLE_CODES = { 双: 'ccy', 创: 'wbjh', 装: 'ufye', 想: 'shnu', 安: 'pvf' }

check(SCHEMES.length === 8, '应有 7 套双拼 + 1 套五笔，共 8 套方案')
check(SHUANGPIN_SCHEMES.length === 7, '双拼方案应为 7 套')
eq(SHUANGPIN_SCHEMES[0].id, 'flypy', '默认方案应为小鹤双拼')

for (const scheme of SHUANGPIN_SCHEMES) {
  const label = scheme.name
  check(Array.isArray(scheme.sources) && scheme.sources.length >= 2, `${label}：应至少注明两个公开来源`)
  for (const source of scheme.sources || []) {
    check(/^https?:\/\//.test(source.url), `${label}：来源链接应为 http(s) URL（${source.url}）`)
    check(Boolean(source.label), `${label}：来源应有说明文字`)
  }
  check(Boolean(scheme.zeroRule), `${label}：应写明零声母规则`)
  check(scheme.notes?.length >= 2, `${label}：应包含细节说明`)

  for (const initial of ['zh', 'ch', 'sh']) {
    check(VALID_KEYS.has(scheme.specialInitials[initial]), `${label}：特殊声母 ${initial} 的键位无效`)
  }
  for (const final of FINALS) {
    check(VALID_KEYS.has(scheme.finals[final.id]), `${label}：韵母 ${final.id} 缺少有效键位`)
  }
  for (const zero of ZERO_SYLLABLES) {
    const code = scheme.zeroInitials[zero.syllable]
    check(typeof code === 'string' && code.length === 2, `${label}：零声母 ${zero.syllable} 缺少两键编码`)
  }
  eq(Object.keys(scheme.zeroInitials).length, 12, `${label}：零声母数量`)

  // 样例与验收对照
  for (const [pinyin, code] of Object.entries(EXPECTED[scheme.id])) {
    eq(encodeSyllable(scheme, pinyin), code, `${label}：${pinyin} 的编码`)
  }
  for (const sample of scheme.samples || []) {
    eq(sample.code, EXPECTED[scheme.id][sample.pinyin], `${label}：数据文件样例「${sample.char}」`)
  }
  check((scheme.samples || []).length >= 5, `${label}：数据文件应至少包含 5 个验收样例`)

  // 全部合法音节可编码、可反查
  for (const syllable of SYLLABLES) {
    const code = encodeSyllable(scheme, syllable)
    check(typeof code === 'string' && code.length === 2, `${label}：音节 ${syllable} 无法编码`)
    if (code) {
      check(decodeCode(scheme, code).includes(syllable), `${label}：${syllable} → ${code} 无法反查`)
    }
  }

  // 键盘与索引
  const keyFinals = getKeyFinals(scheme)
  for (const final of FINALS) {
    check(keyFinals[scheme.finals[final.id]].some((item) => item.id === final.id), `${label}：键盘键位未包含韵母 ${final.id}`)
  }
  const groups = getIndexGroups(scheme, 'dictionary')
  check(groups.length === FINAL_GROUPS.length, `${label}：索引分组数量`)
  const totalRows = groups.reduce((sum, group) => sum + group.rows.length, 0)
  eq(totalRows, FINALS.length, `${label}：索引韵母总数`)
  for (const group of groups) {
    for (const row of group.rows) {
      eq(row.key, scheme.finals[row.id], `${label}：索引 ${row.id} 的键位`)
    }
  }
  const special = getSpecialInitials(scheme)
  check(special.length === 3 && special.every((item) => item.key), `${label}：特殊声母索引`)
}

// 搜索行为
const byId = Object.fromEntries(SHUANGPIN_SCHEMES.map((scheme) => [scheme.id, scheme]))
const search = (id, query) => searchScheme(byId[id], query)

for (const scheme of SHUANGPIN_SCHEMES) {
  const shuang = search(scheme.id, 'shuang')
  eq(shuang.status, 'ok', `${scheme.name}：搜索 shuang 应有结果`)
  eq(shuang.code, EXPECTED[scheme.id].shuang, `${scheme.name}：搜索 shuang`)
  eq(shuang.example, '双', `${scheme.name}：搜索 shuang 的例字`)
  const an = search(scheme.id, 'an')
  eq(an.code, EXPECTED[scheme.id].an, `${scheme.name}：搜索 an`)
  eq(an.example, '安', `${scheme.name}：搜索 an 的例字`)
}
eq(search('flypy', 'ah').status, 'ok', '小鹤：搜索 ah 应有结果')
eq(search('flypy', 'ah').syllable, 'ang', '小鹤：ah 对应 ang')
eq(search('flypy', 'ah').example, '昂', '小鹤：ah 对应昂')
eq(search('flypy', 'aa').syllable, 'a', '小鹤：aa 对应 a')
eq(search('flypy', 'ul').syllable, 'shuang', '小鹤：ul 反查 shuang')
eq(search('flypy', 'sh').status, 'incomplete', '小鹤：sh 视为未输完，而不是两键码')
eq(search('microsoft', 'ming').code, 'm;', '微软：ming 使用分号键')
eq(search('microsoft', 'lv').code, 'ly', '微软：ü 用 Y 键')
eq(search('sogou', 'lv').code, 'ly', '搜狗：ü 用 Y 键')
eq(search('pyjj', 'en').code, 'er', '拼音加加：恩 en → er')
eq(search('pyjj', 'er').code, 'eq', '拼音加加：二 er → eq')
eq(search('pyjj', 'er').example, '二', '拼音加加：er 优先按完整拼音')
eq(search('microsoft', 'ah').status, 'not-found', '微软：ah 不是有效两键码')
eq(search('microsoft', 'ah').cross?.syllable, 'ang', '微软：ah 应提示其他方案中的含义')
eq(search('microsoft', 'ah').cross?.codeInCurrent, 'oh', '微软：应提示当前方案昂的编码')
eq(search('ziguang', 'chuang').code, 'ag', '紫光：chuang → ag')
eq(search('abc', 'zhuang').code, 'at', '智能ABC：zhuang → at')
eq(search('flypy', 'shuāng').code, 'ul', '应忽略声调')
eq(search('flypy', 'lü').code, 'lv', '小鹤：lü → lv')
eq(search('microsoft', 'lü').code, 'ly', '微软：lü → ly')
eq(search('flypy', '双').code, 'ul', '应支持输入例字查询')

// 频率序 / 字典序
const flypy = byId.flypy
const freq = getIndexGroups(flypy, 'frequency')
const dict = getIndexGroups(flypy, 'dictionary')
const freqU = freq.find((group) => group.id === 'u').rows.map((row) => row.id)
const dictU = dict.find((group) => group.id === 'u').rows.map((row) => row.id)
eq(freqU[0], 'uang', '频率序：u 组首位应为 uang')
eq(freqU[freqU.length - 1], 'u', '频率序：u 组末位应为单字母 u')
check(freqU.indexOf('ue') < freqU.indexOf('ü') && freqU.indexOf('ü') < freqU.indexOf('üe'), '频率序：ue < ü < üe')
check(dictU.join(',') === 'u,ua,uai,uan,uang,ue,ui,un,uo,ü,üe', `字典序：u 组顺序异常（${dictU.join(',')}）`)
check(JSON.stringify(freqU) !== JSON.stringify(dictU), '字典序与频率序应有可见差异')
const freqI = freq.find((group) => group.id === 'i').rows.map((row) => row.id)
eq(freqI.slice(0, 4).join(','), 'iang,ian,iao,ing', '频率序：i 组前四位')
const freqA = freq.find((group) => group.id === 'a').rows.map((row) => row.id)
eq(freqA.join(','), 'ang,an,ai,ao,a', '频率序：a 组顺序')

// 键盘行
eq(KEY_ROWS.map((row) => row.length).join(','), '10,10,7', '键盘三排键数')
check(KEY_ROWS[1].includes(';'), '键盘应显示分号键')

// 五笔86
eq(Object.keys(WUBI86.keys).length, 26, '五笔86：应有 26 个键位条目（25 键 + Z）')
for (const [key, name] of Object.entries(WUBI_KEY_NAMES)) {
  const item = WUBI86.keys[key]
  check(Boolean(item), `五笔86：缺少 ${key.toUpperCase()} 键`)
  if (!item) continue
  eq(item.name, name, `五笔86：${key.toUpperCase()} 键名`)
  check(item.roots.length >= 2, `五笔86：${key.toUpperCase()} 键应列出字根`)
  check(item.roots[0] === name, `五笔86：${key.toUpperCase()} 键首个字根应为键名`)
  check(Boolean(item.mnemonic), `五笔86：${key.toUpperCase()} 键应有口诀`)
  check(Boolean(item.code), `五笔86：${key.toUpperCase()} 键应有区位码`)
}
eq(WUBI86.keys.z.name, '学习键', '五笔86：Z 键应为学习键')
eq(WUBI86.keys.z.roots.length, 0, '五笔86：Z 键不应分布字根')
const zoneKeys = WUBI86.zones.flatMap((zone) => zone.keys)
eq(zoneKeys.length, 25, '五笔86：五区应覆盖 25 个键')
check(new Set(zoneKeys).size === 25 && zoneKeys.every((key) => key !== 'z'), '五笔86：分区键位应无重复且不含 Z')
for (const sample of WUBI86.samples) {
  eq(sample.code, WUBI_SAMPLE_CODES[sample.char], `五笔86：样例「${sample.char}」全码`)
}
check(WUBI86.sources.length >= 3, '五笔86：应注明公开来源')

if (failures.length) {
  console.error(`\n✗ 数据校验失败：${failures.length} / ${checks} 项未通过`)
  for (const failure of failures) console.error(`  - ${failure}`)
  process.exit(1)
}

console.log(`✓ 数据校验通过：${checks} 项检查`)
console.log(`  双拼方案：${SHUANGPIN_SCHEMES.map((scheme) => scheme.name).join('、')}`)
console.log(`  五笔方案：${WUBI86.name}（25 键 + Z 学习键）`)
console.log('  验收抽样（双 / 创 / 装 / 想 / 安 / 昂 / 啊）：')
for (const scheme of SHUANGPIN_SCHEMES) {
  const e = EXPECTED[scheme.id]
  console.log(`    ${scheme.name.padEnd(6, '　')} ${e.shuang.toUpperCase()} / ${e.chuang.toUpperCase()} / ${e.zhuang.toUpperCase()} / ${e.xiang.toUpperCase()} / ${e.an.toUpperCase()} / ${e.ang.toUpperCase()} / ${e.a.toUpperCase()}`)
}
console.log(`    五笔86    ${WUBI86.samples.map((sample) => sample.code.toUpperCase()).join(' / ')}（全码）`)
