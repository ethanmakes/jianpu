function displayLetter(keyChar) {
  return keyChar === ';' ? ';' : keyChar.toUpperCase()
}

export default function Keycap({
  keyChar,
  finals = [],
  specialInitial = null,
  hits = [],
  mode = 'shuangpin',
  wubi = null,
  selected = false,
  onSelect,
}) {
  const letter = displayLetter(keyChar)

  if (mode === 'wubi') {
    if (!wubi) {
      return (
        <div className="keycap keycap--punct" aria-hidden="true">
          <span className="keycap__letter">{letter}</span>
          <span className="keycap__empty">标点</span>
        </div>
      )
    }

    const isLearning = keyChar === 'z'
    const rootLabel = isLearning ? '学习键（万能键）' : `字根：${wubi.roots.join('、')}`
    return (
      <button
        type="button"
        className={[
          'keycap',
          'keycap--wubi',
          selected ? 'is-selected' : '',
          isLearning ? 'keycap--learning' : '',
        ]
          .filter(Boolean)
          .join(' ')}
        data-key={keyChar}
        data-wubi-key={keyChar}
        aria-pressed={selected}
        aria-label={`${letter} 键，${wubi.name}，${rootLabel}，口诀：${wubi.mnemonic}`}
        onClick={() => onSelect?.(keyChar)}
      >
        <span className="keycap__letter">{letter}</span>
        {isLearning ? (
          <span className="keycap__z">
            <b>学习键</b>
            <small>万能键</small>
          </span>
        ) : (
          <span className="keycap__roots">
            {wubi.roots.map((root, index) => (
              <span key={`${root}-${index}`} className={`keycap__root ${index === 0 ? 'is-name' : ''}`}>
                {root}
              </span>
            ))}
          </span>
        )}
      </button>
    )
  }

  const isHit = hits.length > 0
  const isSpecial = Boolean(specialInitial)
  const hasFinals = finals.length > 0
  const label = hasFinals
    ? `${letter} 键：${finals.map((final) => final.label).join('、')}${isSpecial ? `；特殊声母 ${specialInitial}` : ''}`
    : `${letter} 键：当前方案未使用`

  return (
    <div
      className={[
        'keycap',
        isSpecial ? 'is-special' : '',
        isHit ? 'is-hit' : '',
        !hasFinals ? 'is-empty' : '',
      ]
        .filter(Boolean)
        .join(' ')}
      data-key={keyChar}
      data-hit={isHit ? 'true' : undefined}
      aria-label={label}
    >
      {isHit ? (
        <span className="keycap__hit-badge" aria-hidden="true">
          {hits.join('·')}
        </span>
      ) : null}
      <span className="keycap__letter">{letter}</span>
      <span className="keycap__finals">
        {hasFinals ? (
          finals.map((final) => (
            <span key={final.id} className="keycap__final">
              {final.label}
            </span>
          ))
        ) : (
          <span className="keycap__empty">标点</span>
        )}
      </span>
      <span className="keycap__bottom">
        {isSpecial ? <span className="keycap__special">{specialInitial}</span> : null}
      </span>
    </div>
  )
}
