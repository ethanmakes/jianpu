import { useEffect, useRef } from 'react'
import {
  QUICK_QUERIES,
  getHitMap,
  prettyPinyin,
} from '../lib/shuangpin.js'
import { SHUANGPIN_SCHEMES } from '../data/index.js'
import MiniKeyboard from './MiniKeyboard.jsx'
import {
  ArrowRightIcon,
  CheckIcon,
  CloseIcon,
  SearchIcon,
  SparkIcon,
} from './Icons.jsx'

const keepFocus = (event) => event.preventDefault()

function QuickChips({ onPick }) {
  return (
    <div className="quick-row" aria-label="快捷示例">
      {QUICK_QUERIES.map((item) => (
        <button
          key={item}
          type="button"
          className="quick-chip"
          onMouseDown={keepFocus}
          onClick={() => onPick(item)}
        >
          {item}
        </button>
      ))}
    </div>
  )
}

function SchemeQuickSwitch({ onPickScheme }) {
  return (
    <div className="quick-row" aria-label="切换到双拼方案">
      {SHUANGPIN_SCHEMES.map((item) => (
        <button
          key={item.id}
          type="button"
          className="quick-chip quick-chip--scheme"
          onMouseDown={keepFocus}
          onClick={() => onPickScheme(item.id)}
        >
          {item.name}
        </button>
      ))}
    </div>
  )
}

export default function SearchBox({
  scheme,
  query,
  onQueryChange,
  open,
  onOpenChange,
  result,
  inputRef,
  onShowOnKeyboard,
  onPickScheme,
  page,
  isMac,
}) {
  const containerRef = useRef(null)

  useEffect(() => {
    if (!open) return undefined
    const handlePointerDown = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        onOpenChange(false)
      }
    }
    document.addEventListener('pointerdown', handlePointerDown)
    return () => document.removeEventListener('pointerdown', handlePointerDown)
  }, [open, onOpenChange])

  const handleFocus = () => onOpenChange(true)

  const handleChange = (event) => {
    onQueryChange(event.target.value)
    onOpenChange(true)
  }

  const handleKeyDown = (event) => {
    if (event.key === 'Escape') {
      event.preventDefault()
      onOpenChange(false)
      event.currentTarget.blur()
      return
    }
    if (event.key === 'Enter' && result?.status === 'ok') {
      event.preventDefault()
      if (page === 'index') onShowOnKeyboard()
      else onOpenChange(false)
    }
  }

  const clear = () => {
    onQueryChange('')
    onOpenChange(true)
    inputRef.current?.focus()
  }

  const pickQuery = (value) => {
    onQueryChange(value)
    onOpenChange(true)
  }

  const hitMap = getHitMap(result)
  const hasQuery = query.trim().length > 0
  const isWubi = scheme.kind === 'wubi'

  return (
    <div className={`search-box ${open ? 'is-open' : ''}`} ref={containerRef}>
      <div className="search-field">
        <SearchIcon size={18} className="search-field__icon" />
        <input
          ref={inputRef}
          id="global-search"
          type="text"
          className="search-field__input"
          value={query}
          onChange={handleChange}
          onFocus={handleFocus}
          onKeyDown={handleKeyDown}
          placeholder="输入拼音，如 shuang / an / ah"
          aria-label="搜索拼音或双拼码"
          aria-expanded={open}
          aria-controls="search-panel"
          aria-keyshortcuts="Meta+K Control+K"
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck="false"
          enterKeyHint="search"
        />
        {hasQuery ? (
          <button type="button" className="search-field__clear" aria-label="清空搜索" onClick={clear}>
            <CloseIcon size={15} />
          </button>
        ) : (
          <kbd className="search-field__kbd">{isMac ? '⌘ K' : 'Ctrl K'}</kbd>
        )}
      </div>

      {open ? (
        <div className="search-panel" id="search-panel" role="region" aria-label="搜索面板" aria-live="polite">
          {isWubi ? (
            <div className="search-wubi">
              <div className="search-message__head">
                <span className="search-message__icon">
                  <SearchIcon size={17} />
                </span>
                <div>
                  <strong>当前是五笔86，搜索查的是双拼编码</strong>
                  <p>切到任一双拼方案后，输入完整拼音即可看到两键答案；已输入的查询会保留。</p>
                </div>
              </div>
              <SchemeQuickSwitch onPickScheme={onPickScheme} />
            </div>
          ) : !hasQuery ? (
            <div className="search-empty">
              <div className="search-message__head">
                <span className="search-message__icon">
                  <SparkIcon size={17} />
                </span>
                <div>
                  <strong>输入完整拼音，或直接输入两键码</strong>
                  <p>完整拼音查编码；已经知道两键码时，也可以直接输入，如 ul、ah、m;。</p>
                </div>
              </div>
              <QuickChips onPick={pickQuery} />
            </div>
          ) : result.status === 'ok' ? (
            <div className="search-result">
              <div className="search-result__main">
                <div className="search-result__info">
                  <div className="search-result__query">
                    <span className="result-tag">
                      {result.kind === 'syllable'
                        ? result.viaChar
                          ? '例字'
                          : '完整拼音'
                        : '两键码'}
                    </span>
                    <span className="result-query">
                      {result.kind === 'syllable' ? result.displayPinyin : result.query.toUpperCase()}
                    </span>
                    {result.kind === 'code' ? (
                      <span className="result-eq">= {result.displayPinyin}</span>
                    ) : null}
                  </div>
                  <div className="search-result__keys">
                    {result.keys.map((key, index) => (
                      <div className="result-key-wrap" key={`${key}-${index}`}>
                        <span className="result-key" data-result-key={key}>
                          {key === ';' ? ';' : key.toUpperCase()}
                        </span>
                        <span className="result-key-label">第 {index + 1} 键</span>
                      </div>
                    ))}
                    <div className="result-code">
                      <span>{scheme.name}编码</span>
                      <strong>{result.code.toUpperCase()}</strong>
                    </div>
                  </div>
                </div>
                {result.example ? (
                  <div className="result-char" aria-label={`例字 ${result.example}`}>
                    <span>{result.example}</span>
                    <small>例字</small>
                  </div>
                ) : null}
              </div>

              <MiniKeyboard scheme={scheme} hits={hitMap} />

              <div className="search-result__foot">
                <span className="result-note">
                  {result.kind === 'code'
                    ? `两键码 ${result.query.toUpperCase()} 反查为「${result.displayPinyin}」`
                    : result.viaChar
                      ? `按「${result.viaChar}」的拼音 ${result.displayPinyin} 查询`
                      : `「${result.example || result.displayPinyin}」在${scheme.name}中的两键编码`}
                  {result.alternatives?.length
                    ? `；也可读作 ${result.alternatives.map(prettyPinyin).join('、')}`
                    : ''}
                </span>
                {page === 'index' ? (
                  <button
                    type="button"
                    className="result-action"
                    onMouseDown={keepFocus}
                    onClick={onShowOnKeyboard}
                  >
                    在键盘上查看 <ArrowRightIcon size={15} />
                  </button>
                ) : (
                  <span className="result-onboard">
                    <CheckIcon size={14} /> 键盘已高亮
                  </span>
                )}
              </div>
            </div>
          ) : result.status === 'incomplete' ? (
            <div className="search-message">
              <div className="search-message__head">
                <span className="search-message__icon">
                  <SearchIcon size={17} />
                </span>
                <div>
                  <strong>继续输入…</strong>
                  <p>{result.hint}</p>
                </div>
              </div>
              <QuickChips onPick={pickQuery} />
            </div>
          ) : (
            <div className="search-message">
              <div className="search-message__head">
                <span className="search-message__icon">
                  <SearchIcon size={17} />
                </span>
                <div>
                  <strong>没查到「{result.input}」</strong>
                  <p>{result.hint}</p>
                </div>
              </div>
              {result.cross ? (
                <div className="cross-hint">
                  <p>
                    在{result.cross.schemeName}里，
                    {result.cross.matchedAs === 'code'
                      ? `两键码 ${result.cross.codeInOther.toUpperCase()}`
                      : `拼音 ${result.cross.displayPinyin}`}
                    对应「{result.cross.char || result.cross.displayPinyin}」（
                    {result.cross.displayPinyin}）；当前方案「
                    {result.cross.char || result.cross.displayPinyin}」的编码是{' '}
                    <b>{result.cross.codeInCurrent?.toUpperCase() || '—'}</b>。
                  </p>
                  {result.cross.codeInCurrent ? (
                    <button
                      type="button"
                      className="cross-action"
                      onMouseDown={keepFocus}
                      onClick={() => pickQuery(result.cross.syllable)}
                    >
                      查「{result.cross.char || result.cross.displayPinyin}」在当前方案的编码
                    </button>
                  ) : null}
                </div>
              ) : null}
              <QuickChips onPick={pickQuery} />
            </div>
          )}
        </div>
      ) : null}
    </div>
  )
}
