import { enzymeProfiles } from '@/data/metalloenzymes';

function formatCofactorLabel(label: string) {
  if (label.includes(',')) {
    return label.split(',').map((token) => token.trim()).join(' · ');
  }
  return label;
}

export function EnzymeAtlas() {
  return (
    <section id="profiles" className="container" style={{ paddingBottom: '4rem' }}>
      <header className="flow" style={{ marginBottom: '2.5rem' }}>
        <div className="badge">Comparative enzymology</div>
        <h2 className="section-title">Representative metalloenzyme architectures</h2>
        <p className="section-subtitle">
          Survey high-impact catalysts spanning nitrogen cycling, respiration, carbon management, and
          anaerobic metabolism. Each profile captures the metal scaffold, key partners, and
          structural identifiers for deeper exploration.
        </p>
      </header>

      <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}>
        {enzymeProfiles.map((enzyme) => (
          <article
            key={enzyme.name}
            className="glass frosted-border glow"
            style={{
              padding: '1.85rem',
              borderRadius: '20px',
              position: 'relative',
              overflow: 'hidden'
            }}
          >
            <div style={{ position: 'relative', zIndex: 1 }} className="flow">
              <header style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                <span className="chip">
                  Metal cofactor: <strong>{formatCofactorLabel(enzyme.metalCofactor)}</strong>
                </span>
                <h3 style={{ fontSize: '1.3rem', margin: 0 }}>{enzyme.name}</h3>
                <p style={{ color: 'rgba(148, 163, 184, 0.95)', margin: 0 }}>{enzyme.organism}</p>
              </header>
              <p style={{ color: 'rgba(226, 232, 240, 0.85)', lineHeight: 1.6 }}>{enzyme.description}</p>
              <div>
                <p style={{ fontWeight: 600, marginBottom: '0.4rem' }}>Pathways</p>
                <ul style={{ margin: 0, paddingLeft: '1.15rem', color: 'rgba(148, 163, 184, 0.95)' }}>
                  {enzyme.pathways.map((pathway) => (
                    <li key={pathway} style={{ marginBottom: '0.25rem' }}>
                      {pathway}
                    </li>
                  ))}
                </ul>
              </div>
              <p style={{ margin: 0, fontSize: '0.9rem', color: 'rgba(226, 232, 240, 0.75)' }}>
                Redox partner: <strong>{enzyme.redoxPartner}</strong>
              </p>
              {enzyme.structureId ? (
                <p style={{ margin: 0, fontSize: '0.85rem', color: 'rgba(148, 163, 184, 0.9)' }}>
                  Structure: <span style={{ letterSpacing: '0.02em' }}>{enzyme.structureId}</span>
                </p>
              ) : null}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
