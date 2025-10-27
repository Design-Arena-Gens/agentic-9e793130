import { resourceLibrary } from '@/data/metalloenzymes';

export function ResourceLibrary() {
  return (
    <section id="resources" className="container" style={{ padding: '0 0 5rem' }}>
      <header className="flow" style={{ marginBottom: '2.5rem' }}>
        <div className="badge">Keep exploring</div>
        <h2 className="section-title">Metalloenzyme knowledge base</h2>
        <p className="section-subtitle">
          Dive deeper with curated reviews, structural repositories, and data portals that underpin
          contemporary metalloenzyme research.
        </p>
      </header>

      <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}>
        {resourceLibrary.map((resource) => (
          <a
            key={resource.title}
            href={resource.url}
            target="_blank"
            rel="noreferrer"
            className="glass frosted-border glow"
            style={{
              padding: '1.65rem',
              borderRadius: '18px',
              display: 'grid',
              gap: '0.75rem',
              color: 'inherit'
            }}
          >
            <p className="chip" style={{ width: 'fit-content' }}>
              {resource.type}
            </p>
            <div className="flow" style={{ gap: '0.35rem' }}>
              <h3 style={{ margin: 0, fontSize: '1.2rem' }}>{resource.title}</h3>
              <p style={{ margin: 0, color: 'rgba(148, 163, 184, 0.95)' }}>{resource.source}</p>
            </div>
            <span
              style={{
                fontSize: '0.85rem',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: 'rgba(94, 234, 212, 0.8)'
              }}
            >
              Visit resource ↗
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
