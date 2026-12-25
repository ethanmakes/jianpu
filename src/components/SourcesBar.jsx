import { ExternalLinkIcon } from './Icons.jsx'

export default function SourcesBar({ sources }) {
  return (
    <div className="sources-bar">
      <span className="sources-bar__label">数据来源</span>
      <span className="sources-bar__links">
        {sources.map((source) => (
          <a
            key={source.url}
            className="source-link"
            href={source.url}
            target="_blank"
            rel="noreferrer noopener"
          >
            {source.label}
            <ExternalLinkIcon size={13} />
          </a>
        ))}
      </span>
    </div>
  )
}
