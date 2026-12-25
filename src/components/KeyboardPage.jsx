import { useEffect, useMemo, useState } from 'react'
import { SCHEMES, WUBI86 } from '../data/index.js'
import {
  ZERO_SYLLABLES,
  getSpecialInitials,
} from '../lib/shuangpin.js'
import PageHero from './PageHero.jsx'
import SchemeSwitcher from './SchemeSwitcher.jsx'
import KeyboardBoard from './KeyboardBoard.jsx'
import SourcesBar from './SourcesBar.jsx'
import {
  ArrowRightIcon,
  CloseIcon,
  LayersIcon,
  SparkIcon,
} from './Icons.jsx'

function LegendDot({ tone }) {
  return <i className={`legend-dot legend-dot--${tone}`} aria-hidden="true" />
}

function HitBanner({ result, onClear }) {
  if (!result || result.status !== 'ok') return null
  return (
    <div className="hit-banner" role="status">
      <span className="hit-banner__label">正在查</span>
      {result.kind === 'code' ? (
        <>
          <strong className="hit-banner__pinyin">{result.query.toUpperCase()}</strong>
          <span className="hit-banner__eq">= {result.displayPinyin}</span>
        </>
      ) : (
        <strong className="hit-banner__pinyin">{result.displayPinyin}</strong>
      )}
      {result.example ? <span className="hit-banner__example">「{result.example}」</span> : null}
      <ArrowRightIcon size={15} />
      <span className="hit-banner__code">
        {result.keys.map((key, index) => (
          <span className="hit-banner__key" key={`${key}-${index}`}>
            {key === ';' ? ';' : key.toUpperCase()}
          </span>
        ))}
      </span>
      <span className="hit-banner__scheme">{result.code.toUpperCase()}</span>
      <button type="button" className="hit-banner__clear" onClick={onClear}>
        <CloseIcon size={13} /> 清除
      </button>
    </div>
  )
}

function ZeroCard({ scheme, onQueryChange }) {
  return (
    <section className="info-card info-card--zero" aria-labelledby="zero-title">
      <div className="card-head">
        <span className="card-icon">
          <SparkIcon size={18} />
        </span>
        <div>
          <h2 id="zero-title">零声母</h2>
          <p>没有声母的音节这样打 · 点一下可在键盘上高亮</p>
        </div>
      </div>
      <p className="rule-text">{scheme.zeroRule}</p>
      <div className="zero-grid">
        {ZERO_SYLLABLES.map((item) => {
          const code = scheme.zeroInitials[item.syllable]
          return (
            <button
              key={item.syllable}
              type="button"
              className="zero-item"
              onClick={() => onQueryChange(item.syllable)}
              aria-label={`${item.char}，拼音 ${item.syllable}，编码 ${code.toUpperCase()}`}
            >
              <span className="zero-item__char">{item.char}</span>
              <span className="zero-item__py">{item.syllable}</span>
              <span className="zero-item__code">{code.toUpperCase()}</span>
            </button>
          )
        })}
      </div>
    </section>
  )
}

function DetailsCard({ scheme }) {
  const special = getSpecialInitials(scheme)
  return (
    <section className="info-card" aria-labelledby="details-title">
      <div className="card-head">
        <span className="card-icon">
          <LayersIcon size={18} />
        </span>
        <div>
          <h2 id="details-title">特殊声母与细节</h2>
          <p>换方案时，这几个键最容易混</p>
        </div>
      </div>
      <div className="special-list" aria-label="特殊声母">
        {special.map((item) => (
          <span className="special-pill" key={item.initial}>
            {item.initial}
            <b>{item.key.toUpperCase()}</b>
          </span>
        ))}
      </div>
      <ul className="note-list">
        {scheme.notes.map((note) => (
          <li key={note}>{note}</li>
        ))}
      </ul>
    </section>
  )
}

function WubiDetail({ selectedKey, onSelectKey }) {
  const selected = WUBI86.keys[selectedKey] || WUBI86.keys.g
  const activeZone = WUBI86.zones.find((zone) => zone.keys.includes(selectedKey))
  const letter = selectedKey === ';' ? ';' : selectedKey.toUpperCase()

  return (
    <>
      <div className="wubi-zones" role="group" aria-label="五笔五区">
        {WUBI86.zones.map((zone) => (
          <button
            key={zone.id}
            type="button"
            className="zone-pill"
            aria-pressed={activeZone?.id === zone.id}
            onClick={() => onSelectKey(zone.keys[0])}
          >
            <b>{zone.name}</b>
            <code>{zone.keys.map((key) => key.toUpperCase()).join(' ')}</code>
          </button>
        ))}
      </div>

      <section className="wubi-detail" aria-live="polite" aria-label={`${selected.name}键字根详情`}>
        <div className="wubi-detail__top">
          <div className="wubi-detail__keycap" aria-hidden="true">
            {letter}
            <small>{selectedKey === 'z' ? '学习' : selected.name}</small>
          </div>
          <div>
            <h3 className="wubi-detail__title">
              {selected.code ? `${selected.name} · ${selected.code} 键` : 'Z · 学习键'}
            </h3>
            <p className="wubi-detail__meta">
              {selected.code
                ? `${selected.zone} · 一级简码「${selected.levelOne}」 · 键名字连按四次可打出`
                : '万能学习键，不分布字根'}
            </p>
          </div>
        </div>
        <p className="wubi-mnemonic">“{selected.mnemonic}”</p>
        {selected.roots.length ? (
          <div className="wubi-roots" aria-label="本键字根">
            {selected.roots.map((root, index) => (
              <span key={`${root}-${index}`} className={`wubi-root-chip ${index === 0 ? 'is-name' : ''}`}>
                {root}
              </span>
            ))}
          </div>
        ) : null}
        {selected.extra ? <p className="wubi-extra">{selected.extra}</p> : null}
      </section>
    </>
  )
}

export default function KeyboardPage({
  scheme,
  onPickScheme,
  hitMap,
  searchResult,
  onQueryChange,
  onClearSearch,
}) {
  const isWubi = scheme.kind === 'wubi'
  const [selectedWubiKey, setSelectedWubiKey] = useState('g')

  useEffect(() => {
    if (scheme.kind === 'wubi') setSelectedWubiKey('g')
  }, [scheme.id, scheme.kind])

  const heroTitle = isWubi ? (
    <>
      字根落在哪？<em>看这张图。</em>
    </>
  ) : (
    <>
      想不起韵母，<em>看一眼键盘。</em>
    </>
  )
  const heroDesc = isWubi
    ? '五笔 86 的 25 个键按横、竖、撇、捺、折五区排开；点击任一键帽，查看口诀与完整字根。Z 键是学习键。'
    : '三排键帽就是整张韵母表。选好方案，特殊声母用强调色标出；零声母、ü 的写法和分号键都在下面。'

  return (
    <div className="mx-auto w-full max-w-[1180px] px-4 pb-14 pt-6 sm:px-6 lg:px-8 lg:pt-8">
      <PageHero
        eyebrow="01 / 键盘"
        title={heroTitle}
        description={heroDesc}
        sealText={scheme.shortName}
      />

      <section className="scheme-block" aria-label="方案切换">
        <div className="scheme-block__head">
          <span className="scheme-block__title">方案</span>
          <span className="scheme-block__hint">选一套顺手的，下次打开还是它</span>
        </div>
        <SchemeSwitcher schemes={SCHEMES} value={scheme.id} onChange={onPickScheme} />
      </section>

      <section className="board-panel" aria-labelledby="board-title">
        <div className="board-head">
          <div className="board-title">
            <h2 id="board-title">{isWubi ? '五笔86 字根图' : scheme.name}</h2>
            <span>{isWubi ? '25 键 + Z 学习键' : scheme.tagline}</span>
          </div>
          <div className="board-legend" aria-hidden="true">
            {isWubi ? (
              <>
                <span className="legend-item">
                  <LegendDot tone="final" />字根
                </span>
                <span className="legend-item">
                  <LegendDot tone="special" />键名字根
                </span>
                <span className="legend-item">
                  <LegendDot tone="muted" />Z 学习键
                </span>
              </>
            ) : (
              <>
                <span className="legend-item">
                  <LegendDot tone="final" />韵母
                </span>
                <span className="legend-item">
                  <LegendDot tone="special" />特殊声母
                </span>
                <span className="legend-item">
                  <LegendDot tone="hit" />高亮
                </span>
              </>
            )}
          </div>
        </div>

        {!isWubi ? <HitBanner result={searchResult} onClear={onClearSearch} /> : null}

        <KeyboardBoard
          scheme={scheme}
          hitMap={isWubi ? {} : hitMap}
          selectedWubiKey={selectedWubiKey}
          onSelectWubiKey={setSelectedWubiKey}
        />

        <p className="kb-scroll-hint">
          左右滑动查看完整键盘 <ArrowRightIcon size={14} />
        </p>

        {isWubi ? (
          <WubiDetail selectedKey={selectedWubiKey} onSelectKey={setSelectedWubiKey} />
        ) : null}
      </section>

      {isWubi ? (
        <>
          <div className="info-grid info-grid--single">
            <section className="info-card" aria-labelledby="wubi-notes-title">
              <div className="card-head">
                <span className="card-icon">
                  <LayersIcon size={18} />
                </span>
                <div>
                  <h2 id="wubi-notes-title">五笔86 怎么用</h2>
                  <p>先记分区，再记每键的键名字根</p>
                </div>
              </div>
              <ul className="note-list">
                {WUBI86.notes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            </section>
          </div>
          <SourcesBar sources={WUBI86.sources} />
        </>
      ) : (
        <>
          <div className="info-grid">
            <ZeroCard scheme={scheme} onQueryChange={onQueryChange} />
            <DetailsCard scheme={scheme} />
          </div>
          <SourcesBar sources={scheme.sources} />
        </>
      )}
    </div>
  )
}
