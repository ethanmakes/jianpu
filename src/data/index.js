import flypy from './schemes/flypy.json' with { type: 'json' }
import ziranma from './schemes/ziranma.json' with { type: 'json' }
import sogou from './schemes/sogou.json' with { type: 'json' }
import microsoft from './schemes/microsoft.json' with { type: 'json' }
import abc from './schemes/abc.json' with { type: 'json' }
import pyjj from './schemes/pyjj.json' with { type: 'json' }
import ziguang from './schemes/ziguang.json' with { type: 'json' }
import wubi86 from './schemes/wubi86.json' with { type: 'json' }
import syllableData from './syllables.json' with { type: 'json' }
import exampleData from './examples.json' with { type: 'json' }

/** 方案顺序：小鹤（默认）→ 其余双拼 → 五笔86。 */
export const SCHEMES = [flypy, ziranma, sogou, microsoft, abc, pyjj, ziguang, wubi86]

export const SHUANGPIN_SCHEMES = SCHEMES.filter((scheme) => scheme.kind === 'shuangpin')

export const WUBI86 = wubi86

export const DEFAULT_SCHEME_ID = 'flypy'

export const SYLLABLES = syllableData.syllables

export const EXAMPLES = exampleData

export function getScheme(id) {
  return SCHEMES.find((scheme) => scheme.id === id) || flypy
}
