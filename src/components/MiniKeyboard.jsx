import { KEY_ROWS } from '../lib/shuangpin.js'

/** 搜索面板里的迷你键盘：让任意页面都能看到被高亮的两键。 */
export default function MiniKeyboard({ scheme, hits = {} }) {
  const isWubi = scheme.kind === 'wubi'
  const specialKeys = new Set(
    isWubi ? [] : ['zh', 'ch', 'sh'].map((initial) => scheme.specialInitials[initial]),
  )

  const renderKey = (keyChar) => {
    if (isWubi && keyChar === ';') {
      return <span key={keyChar} className="mini-key mini-key--punct" />
    }
    const order = hits[keyChar]
    const hit = Array.isArray(order) && order.length > 0
    return (
      <span
        key={keyChar}
        className={[
          'mini-key',
          specialKeys.has(keyChar) ? 'is-special' : '',
          hit ? 'is-hit' : '',
          isWubi && keyChar === 'z' ? 'is-learning' : '',
        ]
          .filter(Boolean)
          .join(' ')}
        data-mini-key={keyChar}
        data-hit={hit ? 'true' : undefined}
      >
        {keyChar === ';' ? ';' : keyChar.toUpperCase()}
        {hit ? <i className="mini-key__dot" aria-hidden="true" /> : null}
      </span>
    )
  }

  return (
    <div className="mini-kb" aria-hidden="true">
      <div className="mini-kb__row">{KEY_ROWS[0].map(renderKey)}</div>
      <div className="mini-kb__row mini-kb__row--home">{KEY_ROWS[1].map(renderKey)}</div>
      <div className="mini-kb__row mini-kb__row--bottom">
        <span className="mini-key mini-key--spacer" />
        {KEY_ROWS[2].map(renderKey)}
        <span className="mini-key mini-key--spacer mini-key--wide" />
      </div>
    </div>
  )
}
