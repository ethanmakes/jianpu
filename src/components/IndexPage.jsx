import { useMemo } from 'react'
import { SCHEMES, WUBI86 } from '../data/index.js'
import {
  FINALS,
  getIndexGroups,
  getSpecialInitials,
} from '../lib/shuangpin.js'
import PageHero from './PageHero.jsx'
import SchemeSwitcher from './SchemeSwitcher.jsx'
import SourcesBar from './SourcesBar.jsx'
import {
  ArrowRightIcon,
  LayersIcon,
  SparkIcon,
} from './Icons.jsx'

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

export default function IndexPage({
  scheme,
  onPickScheme,
  sortMode,
  onSortChange,
  onNavigateKeyboard,
}) {
  const isWubi = scheme.kind === 'wubi'
  const groups = useMemo(() => getIndexGroups(scheme, sortMode), [scheme, sortMode])
  const special = getSpecialInitials(scheme)

  return (
    <div className="mx-auto w-full max-w-[1180px] px-4 pb-14 pt-6 sm:px-6 lg:px-8 lg:pt-8">
      <PageHero
        eyebrow="02 / 韵母索引"
        title={
          <>
            想不起韵母？<em>从这边查。</em>
          </>
        }
        description="左边是韵母，右边是答案。换一套方案，所有键位会跟着一起变；排序可以按字典，也可以按使用频率。"
        sealText={scheme.shortName}
      />

      <section className="index-controls" aria-label="索引筛选与排序">
        <div className="control-row">
          <span className="control-label">方案</span>
          <SchemeSwitcher schemes={SCHEMES} value={scheme.id} onChange={onPickScheme} />
        </div>
        {isWubi ? (
          <div className="control-row">
            <span className="control-label">提示</span>
            <span className="control-hint">五笔86 没有韵母索引，切回任一双拼方案即可查看。</span>
          </div>
        ) : (
          <div className="control-row">
            <span className="control-label">排序</span>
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
            <span className="control-hint">
              {sortMode === 'dictionary'
                ? '按拼音字母排列，像翻字典；分组顺序固定为 a / e / i / o / u·ü。'
                : '高频韵母在同组内靠前：uang、iang、ian、iao、ing… 单字母韵母收尾。'}
            </span>
            <span className="control-count">{FINALS.length} 个韵母 · 3 个特殊声母</span>
          </div>
        )}
      </section>

      {isWubi ? (
        <WubiEmpty onNavigateKeyboard={onNavigateKeyboard} />
      ) : (
        <>
          <section className="special-card" aria-labelledby="special-title">
            <div className="special-head">
              <div>
                <h2 id="special-title">特殊声母</h2>
                <p>置顶一组 · 先记这三个，其余声母就是字母本身</p>
              </div>
              <span className="special-count">3 个</span>
            </div>
            <div className="special-grid">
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
            <p className="special-foot">其余 20 个单字母声母直接按字母本身取键；特殊声母用强调色标出。</p>
          </section>

          <div className="index-columns">
            {groups.map((group) => (
              <section className="index-card" key={group.id} aria-labelledby={`group-${group.id}`}>
                <div className="index-card__head">
                  <span className="index-card__letter" aria-hidden="true">
                    {group.id === 'u' ? 'u·ü' : group.id}
                  </span>
                  <div>
                    <h2 className="index-card__title" id={`group-${group.id}`}>
                      {group.title}
                    </h2>
                    <p className="index-card__hint">{group.hint}</p>
                  </div>
                  <span className="index-card__count">{group.rows.length} 个</span>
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
                        <div className="index-row__final">
                          <span className="final-label">{row.label}</span>
                          {row.note ? <span className="final-note">{row.note}</span> : null}
                        </div>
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
            ))}
          </div>

          <div className="index-notes">
            <section className="info-card" aria-labelledby="index-note-1">
              <div className="card-head">
                <span className="card-icon">
                  <SparkIcon size={18} />
                </span>
                <div>
                  <h2 id="index-note-1">ü 与零声母</h2>
                  <p>几条容易写错的规则</p>
                </div>
              </div>
              <ul className="note-list">
                <li>零声母：{scheme.zeroRule}</li>
                <li>
                  ü 的写法：n / l 后的 ü 在键盘上写作 v（女 nv、绿 lv）；üe 写作 ve（略 lve）。
                </li>
                <li>
                  j / q / x / y 后的 u 仍按 u、ue、uan、un 的键位取码，例如 学 xue、全 quan、军 jun。
                </li>
              </ul>
            </section>
            <section className="info-card" aria-labelledby="index-note-2">
              <div className="card-head">
                <span className="card-icon">
                  <LayersIcon size={18} />
                </span>
                <div>
                  <h2 id="index-note-2">本方案细节</h2>
                  <p>
                    {scheme.name} · {scheme.tagline}
                  </p>
                </div>
              </div>
              <ul className="note-list">
                {scheme.notes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            </section>
          </div>

          <SourcesBar sources={scheme.sources} />
        </>
      )}
    </div>
  )
}
