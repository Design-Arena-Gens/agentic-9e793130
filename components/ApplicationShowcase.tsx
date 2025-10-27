import { applicationHighlights } from '@/data/metalloenzymes';

export function ApplicationShowcase() {
  return (
    <section id="applications" className="container" style={{ paddingBottom: '4rem' }}>
      <header className="flow" style={{ marginBottom: '2.5rem' }}>
        <div className="badge">Translational impact</div>
        <h2 className="section-title">From molecular design to real-world solutions</h2>
        <p className="section-subtitle">
          Bioinspired engineering channels metalloenzyme principles into catalysts, devices, and
          therapeutics that tackle global challenges in energy, climate, and health.
        </p>
      </header>

      <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))' }}>
        {applicationHighlights.map((application) => (
          <article
            key={application.innovation}
            className="glass frosted-border glow"
            style={{ padding: '2rem', borderRadius: '22px', position: 'relative' }}
          >
            <header style={{ marginBottom: '1.25rem' }}>
              <p className="chip" style={{ marginBottom: '0.65rem' }}>
                {application.sector}
              </p>
              <h3 style={{ fontSize: '1.4rem', margin: 0 }}>{application.innovation}</h3>
            </header>
            <p style={{ color: 'rgba(226, 232, 240, 0.85)', lineHeight: 1.6 }}>
              {application.description}
            </p>
            <ul
              style={{
                marginTop: '1.35rem',
                marginBottom: 0,
                paddingLeft: '1.1rem',
                color: 'rgba(148, 163, 184, 0.95)',
                lineHeight: 1.5
              }}
            >
              {application.impactMetrics.map((metric) => (
                <li key={metric} style={{ marginBottom: '0.35rem' }}>
                  {metric}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
