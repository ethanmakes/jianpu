import { useMemo } from 'react'
import { SCHEMES, WUBI86 } from '../data/index.js'
import {
  FINALS,
  getIndexGroups,
  getSpecialInitials,
} from '../lib/shuangpin.js'
import SchemeSwitcher from './SchemeSwitcher.jsx'
import SourcesBar from './SourcesBar.jsx'
import { ArrowRightIcon } from './Icons.jsx'

// 三列密排，按列依次读：a、e ｜ i、o ｜ u·ü；窄屏按 DOM 顺序 a、e、i、o、u 单列排开。
const COLUMN_LAYOUT = [
  ['a', 'e'],
  ['i', 'o'],
  ['u'],
]

function WubiEmpty({ onNavigateKeyboard }) {
  return (
    <section className="wubi-empty" aria-labelledby="wubi-empty-title">
      <div>
        <p className="eyebrow">字根方案</p>
        <h2 id="wubi-empty-title">五笔86 没有韵母索引</h2>
        <p className="wubi-empty__desc">
          它按字根取码，不按声母、韵母拆字。想看每个键上有哪些字根，去键盘页的字根图；点击键帽还能看口诀与完整字根。
        </p>
        <button type="button" className="primary-btn" onClick={onNavigateKeyboard}>
          查看五笔字根图 <ArrowRightIcon size={16} />
        </button>
      </div>
      <div className="wubi-zone-list" aria-label="五笔五区">
        {WUBI86.zones.map((zone) => (
          <div className="wubi-zone-row" key={zone.id}>
            <span className="wubi-zone-row__id">{zone.id}</span>
            <b>{zone.name}</b>
            <code>{zone.keys.map((key) => key.toUpperCase()).join(' ')}</code>
            <span className="wubi-zone-row__names">
              {zone.keys.map((key) => WUBI86.keys[key].name).join(' · ')}
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}

function IndexCard({ group }) {
  return (
    <section className="index-card" aria-labelledby={`group-${group.id}`}>
      <div className="index-card__head">
        <h2 className="index-card__title" id={`group-${group.id}`}>
          <span className="index-card__letter" aria-hidden="true">
            {group.label}
          </span>
          组
        </h2>
        <span className="index-card__count">{group.rows.length}</span>
      </div>
      <div className="index-rows">
        {group.rows.map((row) => {
          const keyText = row.key === ';' ? ';' : row.key.toUpperCase()
          return (
            <div
              className="index-row"
              key={row.id}
              data-final={row.id}
              data-key={row.key}
            >
              <span className="final-label">{row.label}</span>
              {row.note ? <span className="final-note">{row.note}</span> : null}
              <span className="index-row__leader" aria-hidden="true" />
              <span
                className="index-key"
                aria-label={`${row.label} 对应 ${row.key === ';' ? '分号' : row.key.toUpperCase()} 键`}
              >
                {keyText}
              </span>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default function IndexPage({
  scheme,
  onPickScheme,
  sortMode,
  onSortChange,
  onNavigateKeyboard,
  search,
}) {
  const isWubi = scheme.kind === 'wubi'
  const groups = useMemo(() => getIndexGroups(scheme, sortMode), [scheme, sortMode])
  const special = getSpecialInitials(scheme)

  return (
    <div className="mx-auto w-full max-w-[1180px] px-4 pb-4 pt-3 sm:px-6 lg:px-8">
      <section className="index-toolbar" aria-label="索引工具栏">
        <SchemeSwitcher schemes={SCHEMES} value={scheme.id} onChange={onPickScheme} />
        {isWubi ? null : (
          <div className="segmented" role="group" aria-label="排序方式">
            <button
              type="button"
              aria-pressed={sortMode === 'dictionary'}
              onClick={() => onSortChange('dictionary')}
            >
              字典序
            </button>
            <button
              type="button"
              aria-pressed={sortMode === 'frequency'}
              onClick={() => onSortChange('frequency')}
            >
              频率序
            </button>
          </div>
        )}
        {search ? <div className="index-search">{search}</div> : null}
      </section>

      {isWubi ? (
        <WubiEmpty onNavigateKeyboard={onNavigateKeyboard} />
      ) : (
        <>
          <section className="special-strip" aria-labelledby="special-title">
            <h2 id="special-title" className="special-strip__title">
              特殊声母
            </h2>
            <div className="special-strip__items">
              {special.map((item) => (
                <div className="special-item" key={item.initial} data-special={item.initial}>
                  <span className="special-item__initial">{item.initial}</span>
                  <span className="special-item__arrow" aria-hidden="true">
                    →
                  </span>
                  <span className="special-item__key">{item.key.toUpperCase()}</span>
                </div>
              ))}
            </div>
            <span className="special-strip__note">其余 20 个声母按字母本身取键</span>
            <span className="special-strip__count">
              {FINALS.length} 个韵母 · 3 个特殊声母
            </span>
          </section>

          <div className="index-columns">
            {COLUMN_LAYOUT.map((ids) => (
              <div className="index-col" key={ids.join('-')}>
                {ids.map((id) => {
                  const group = groups.find((item) => item.id === id)
                  return group ? <IndexCard key={group.id} group={group} /> : null
                })}
              </div>
            ))}
          </div>

          <SourcesBar sources={scheme.sources} />
        </>
      )}
    </div>
  )
}
