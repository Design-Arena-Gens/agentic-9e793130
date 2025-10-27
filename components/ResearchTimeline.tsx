import { researchMilestones } from '@/data/metalloenzymes';

export function ResearchTimeline() {
  return (
    <section id="timeline" className="container" style={{ paddingBottom: '4rem' }}>
      <header className="flow" style={{ marginBottom: '2.5rem' }}>
        <div className="badge">Discovery timeline</div>
        <h2 className="section-title">Milestones in metalloenzyme science</h2>
        <p className="section-subtitle">
          Key breakthroughs that expanded our ability to visualize, quantify, and redesign metal
          cofactors within biological catalysts.
        </p>
      </header>

      <ol
        style={{
          listStyle: 'none',
          margin: 0,
          padding: 0,
          display: 'grid',
          gap: '1.5rem'
        }}
      >
        {researchMilestones.map((milestone, index) => (
          <li
            key={milestone.title}
            className="glass frosted-border"
            style={{
              position: 'relative',
              padding: '1.75rem',
              borderRadius: '18px',
              display: 'grid',
              gap: '0.75rem'
            }}
          >
            <div
              aria-hidden
              style={{
                position: 'absolute',
                top: index === 0 ? '1rem' : '-1.5rem',
                left: '1.5rem',
                bottom: index === researchMilestones.length - 1 ? '1rem' : '-1.5rem',
                width: '3px',
                background:
                  'linear-gradient(180deg, rgba(59, 130, 246, 0.35), rgba(20, 184, 166, 0.35))'
              }}
            />
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.35rem 0.65rem',
                borderRadius: '999px',
                background: 'rgba(30, 64, 175, 0.3)',
                width: 'fit-content'
              }}
            >
              <span
                aria-hidden
                style={{
                  display: 'block',
                  width: '8px',
                  height: '8px',
                  borderRadius: '999px',
                  background: '#60a5fa'
                }}
              />
              <strong>{milestone.year}</strong>
            </div>
            <div className="flow" style={{ gap: '0.35rem' }}>
              <h3 style={{ margin: 0, fontSize: '1.25rem' }}>{milestone.title}</h3>
              <p style={{ margin: 0, color: 'rgba(226, 232, 240, 0.85)', lineHeight: 1.6 }}>
                {milestone.description}
              </p>
              <p style={{ margin: 0, fontSize: '0.9rem', color: 'rgba(125, 211, 252, 0.85)' }}>
                Toolkit: {milestone.methods.join(' • ')}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
