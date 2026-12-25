export default function SchemeSwitcher({ schemes, value, onChange, label = '切换输入方案' }) {
  return (
    <div className="scheme-rail" role="group" aria-label={label}>
      {schemes.map((scheme) => {
        const active = scheme.id === value
        const tag = scheme.id === 'flypy' ? '默认' : scheme.kind === 'wubi' ? '字根' : null
        return (
          <button
            key={scheme.id}
            type="button"
            className="scheme-chip"
            aria-pressed={active}
            onClick={() => onChange(scheme.id)}
          >
            <span>{scheme.name}</span>
            {tag ? <span className="scheme-chip__tag">{tag}</span> : null}
          </button>
        )
      })}
    </div>
  )
}
