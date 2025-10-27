import { HeaderNav } from '@/components/HeaderNav';
import { HeroSection } from '@/components/HeroSection';
import { MechanismExplorer } from '@/components/MechanismExplorer';
import { EnzymeAtlas } from '@/components/EnzymeAtlas';
import { ApplicationShowcase } from '@/components/ApplicationShowcase';
import { ResearchTimeline } from '@/components/ResearchTimeline';
import { ResourceLibrary } from '@/components/ResourceLibrary';
import { FooterNote } from '@/components/FooterNote';

const systemInterplays = [
  {
    title: 'Metal availability networks',
    description:
      'Cells choreograph the import, trafficking, and storage of transition metals using metallochaperones, riboswitches, and storage proteins to ensure catalytic sites are metallated with precision.',
    metrics: ['Copper efflux pumps limit oxidative stress', 'Iron-sulfur biogenesis factors assemble clusters in mitochondria']
  },
  {
    title: 'Allosteric gating of catalysis',
    description:
      'Remote ligand binding or post-translational modifications reshape protein electrostatics, tuning metal redox potential and substrate access in milliseconds.',
    metrics: ['Phosphorylation toggles laccase redox window', 'Ligand-induced reorientation observed via serial crystallography']
  },
  {
    title: 'Hybrid bioelectronic integration',
    description:
      'Engineered interfaces couple metalloenzymes to conductive polymers and nanomaterials to deliver electrons, monitor reaction states, and regenerate cofactors in situ.',
    metrics: ['Graphene interfaces boost electron transfer by 4×', 'Polymer encapsulation extends enzyme lifetime in devices']
  }
];

export default function Page() {
  return (
    <main style={{ position: 'relative', overflow: 'hidden', paddingBottom: '4rem' }}>
      <HeaderNav />
      <HeroSection />
      <MechanismExplorer />
      <section
        className="container"
        style={{
          paddingBottom: '4rem',
          display: 'grid',
          gap: '1.5rem'
        }}
      >
        <header className="flow" style={{ marginBottom: '1.25rem' }}>
          <div className="badge">Systems-level orchestration</div>
          <h2 className="section-title">Biology tunes metals with exquisite control</h2>
          <p className="section-subtitle">
            Beyond the active site, metalloenzymes rely on cellular logistics, allosteric signaling,
            and engineered interfaces to maintain catalytic throughput under changing physiological
            or industrial conditions.
          </p>
        </header>
        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' }}>
          {systemInterplays.map((interplay) => (
            <article
              key={interplay.title}
              className="glass frosted-border glow"
              style={{ padding: '1.75rem', borderRadius: '18px', display: 'grid', gap: '0.75rem' }}
            >
              <h3 style={{ margin: 0, fontSize: '1.2rem' }}>{interplay.title}</h3>
              <p style={{ margin: 0, color: 'rgba(226, 232, 240, 0.85)', lineHeight: 1.6 }}>
                {interplay.description}
              </p>
              <ul
                style={{
                  margin: 0,
                  paddingLeft: '1.1rem',
                  color: 'rgba(148, 163, 184, 0.95)',
                  lineHeight: 1.5
                }}
              >
                {interplay.metrics.map((metric) => (
                  <li key={metric} style={{ marginBottom: '0.35rem' }}>
                    {metric}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
      <EnzymeAtlas />
      <ApplicationShowcase />
      <ResearchTimeline />
      <ResourceLibrary />
      <FooterNote />
    </main>
  );
}
