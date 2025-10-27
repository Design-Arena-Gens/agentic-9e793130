import Link from 'next/link';

const sections = [
  { id: 'mechanisms', label: 'Catalytic Strategies' },
  { id: 'profiles', label: 'Enzyme Atlas' },
  { id: 'applications', label: 'Applications' },
  { id: 'timeline', label: 'Timeline' },
  { id: 'resources', label: 'Resources' }
];

export function HeaderNav() {
  return (
    <header
      className="glass frosted-border"
      style={{
        position: 'sticky',
        top: '1.25rem',
        zIndex: 20,
        margin: '1.5rem auto 0',
        borderRadius: '18px',
        padding: '0.85rem 1.25rem',
        width: 'min(900px, 94vw)'
      }}
    >
      <nav
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
          flexWrap: 'wrap'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
          <span
            aria-hidden
            style={{
              width: '12px',
              height: '12px',
              borderRadius: '50%',
              background:
                'radial-gradient(circle at 30% 30%, rgba(56, 189, 248, 0.95), rgba(56, 189, 248, 0))'
            }}
          />
          <p style={{ fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
            Metalloenzyme Atlas
          </p>
        </div>
        <div
          style={{
            display: 'flex',
            gap: '0.75rem',
            flexWrap: 'wrap',
            justifyContent: 'flex-end'
          }}
        >
          {sections.map((section) => (
            <Link
              key={section.id}
              href={`#${section.id}`}
              style={{
                fontSize: '0.95rem',
                fontWeight: 500,
                color: 'rgba(226, 232, 240, 0.9)',
                padding: '0.45rem 0.75rem',
                borderRadius: '10px',
                transition: 'all 0.2s ease',
                border: '1px solid transparent'
              }}
              className="glow"
            >
              {section.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
