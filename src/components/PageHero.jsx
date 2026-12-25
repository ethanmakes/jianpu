export default function PageHero({ eyebrow, title, description, sealText, sealCaption = '当前方案' }) {
  const sealLength = Array.from(sealText || '').length
  const sealSize = sealLength >= 4 ? 23 : sealLength === 3 ? 28 : 36

  return (
    <section className="hero">
      <div className="hero-copy">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="hero-desc">{description}</p>
      </div>
      {sealText ? (
        <div className="hero-seal" aria-label={`${sealCaption}：${sealText}`}>
          <div className="hero-seal__box" style={{ fontSize: `${sealSize}px` }}>
            {sealText}
          </div>
          <span className="hero-seal__caption">{sealCaption}</span>
        </div>
      ) : null}
    </section>
  )
}
