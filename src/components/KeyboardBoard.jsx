import { useMemo } from 'react'
import { WUBI86 } from '../data/index.js'
import {
  KEY_ROWS,
  getKeyFinals,
  getSpecialInitials,
} from '../lib/shuangpin.js'
import Keycap from './Keycap.jsx'

export default function KeyboardBoard({
  scheme,
  hitMap = {},
  selectedWubiKey = 'g',
  onSelectWubiKey,
}) {
  const isWubi = scheme.kind === 'wubi'

  const keyFinals = useMemo(() => getKeyFinals(scheme), [scheme])
  const specialByKey = useMemo(() => {
    const map = {}
    for (const item of getSpecialInitials(scheme)) map[item.key] = item.initial
    return map
  }, [scheme])

  const renderKey = (keyChar) => {
    if (isWubi) {
      const wubi = WUBI86.keys[keyChar] || null
      return (
        <Keycap
          key={keyChar}
          keyChar={keyChar}
          mode="wubi"
          wubi={wubi}
          selected={selectedWubiKey === keyChar}
          onSelect={onSelectWubiKey}
        />
      )
    }
    return (
      <Keycap
        key={keyChar}
        keyChar={keyChar}
        finals={keyFinals[keyChar] || []}
        specialInitial={specialByKey[keyChar] || null}
        hits={hitMap[keyChar] || []}
      />
    )
  }

  return (
    <div className="kb-scroll">
      <div className="kb-inner">
        <div
          className={`kb-rows ${isWubi ? 'kb-rows--wubi' : ''}`}
          role="group"
          aria-label={isWubi ? '五笔86字根键盘' : `${scheme.name}键位图`}
        >
          <div className="kb-row">{KEY_ROWS[0].map(renderKey)}</div>
          <div className="kb-row kb-row--home">{KEY_ROWS[1].map(renderKey)}</div>
          <div className="kb-row kb-row--bottom">
            <div className="keycap keycap--spacer" aria-hidden="true">
              <span>⇧</span>
            </div>
            {KEY_ROWS[2].map(renderKey)}
            <div className="keycap keycap--spacer keycap--spacer-wide" aria-hidden="true">
              <span>Shift</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
