export default function ProjectArt({ type, Icon }) {
  return (
    <div className={`project-art project-art--${type}`}>
      <div className="art-grid" />
      <div className="art-ring ring-one" />
      <div className="art-ring ring-two" />

      {type === 'sales' && (
        <div className="art-bars" aria-hidden="true">
          <span style={{ '--h': '38%' }} />
          <span style={{ '--h': '62%' }} />
          <span style={{ '--h': '48%' }} />
          <span style={{ '--h': '82%' }} />
          <span style={{ '--h': '70%' }} />
        </div>
      )}

      {type === 'student' && (
        <svg className="art-network" viewBox="0 0 220 120" aria-hidden="true">
          <g stroke="rgba(174,186,255,0.28)" strokeWidth="1.2">
            <line x1="36" y1="30" x2="110" y2="22" />
            <line x1="36" y1="30" x2="110" y2="60" />
            <line x1="36" y1="90" x2="110" y2="60" />
            <line x1="36" y1="90" x2="110" y2="98" />
            <line x1="110" y1="22" x2="184" y2="60" />
            <line x1="110" y1="60" x2="184" y2="60" />
            <line x1="110" y1="98" x2="184" y2="60" />
          </g>
          <g fill="#aebaff">
            <circle cx="36" cy="30" r="3.5" />
            <circle cx="36" cy="90" r="3.5" />
            <circle cx="110" cy="22" r="3.5" />
            <circle cx="110" cy="60" r="4" fill="#8ef0e3" />
            <circle cx="110" cy="98" r="3.5" />
            <circle cx="184" cy="60" r="4.5" fill="#d8e0ff" />
          </g>
        </svg>
      )}

      {type === 'loan' && (
        <div className="art-radar" aria-hidden="true">
          <span className="radar-sweep" />
          <span className="radar-dot dot-a" />
          <span className="radar-dot dot-b" />
        </div>
      )}

      <div className="art-icon">
        <Icon size={32} strokeWidth={1.35} />
      </div>
      <span className="art-orbit-dot" />
    </div>
  )
}
