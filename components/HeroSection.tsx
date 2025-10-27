export function HeroSection() {
  return (
    <section
      className="container"
      style={{ paddingTop: '6rem', paddingBottom: '4.5rem', position: 'relative' }}
    >
      <div className="background-lines" aria-hidden />
      <div style={{ position: 'relative', zIndex: 2 }}>
        <div className="badge">Frontier Biocatalysis</div>
        <h1
          style={{
            fontSize: 'clamp(2.5rem, 3vw + 2rem, 4.75rem)',
            lineHeight: 1.1,
            margin: '1.2rem 0',
            maxWidth: '18ch'
          }}
        >
          Mapping the catalytic intelligence of metalloenzymes.
        </h1>
        <p
          style={{
            fontSize: 'clamp(1.05rem, 1.2vw + 1rem, 1.4rem)',
            color: 'rgba(226, 232, 240, 0.8)',
            maxWidth: '65ch',
            lineHeight: 1.6
          }}
        >
          Investigate how metal cofactors and protein scaffolds co-design the most sophisticated
          catalysts in nature. Navigate curated reaction mechanisms, structural motifs, and emerging
          applications from synthetic biology to clean energy.
        </p>
        <div
          style={{
            display: 'flex',
            gap: '1rem',
            marginTop: '2.5rem',
            flexWrap: 'wrap'
          }}
        >
          <a
            href="#mechanisms"
            className="glow"
            style={{
              padding: '0.95rem 1.5rem',
              borderRadius: '14px',
              background:
                'linear-gradient(135deg, rgba(37, 99, 235, 0.9), rgba(59, 130, 246, 0.7))',
              color: '#f8fafc',
              fontWeight: 600,
              letterSpacing: '0.04em',
              border: '1px solid rgba(148, 163, 184, 0.25)'
            }}
          >
            Explore Catalytic Strategies
          </a>
          <a
            href="#resources"
            style={{
              padding: '0.95rem 1.5rem',
              borderRadius: '14px',
              border: '1px solid rgba(148, 163, 184, 0.35)',
              color: 'rgba(226, 232, 240, 0.95)',
              fontWeight: 500
            }}
          >
            Access Research Library
          </a>
        </div>
      </div>
    </section>
  );
}
