export function FooterNote() {
  return (
    <footer
      className="container"
      style={{
        paddingBottom: '3rem',
        paddingTop: '2rem',
        borderTop: '1px solid rgba(148, 163, 184, 0.25)',
        display: 'flex',
        flexWrap: 'wrap',
        gap: '0.75rem',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}
    >
      <p style={{ margin: 0, color: 'rgba(148, 163, 184, 0.9)', fontSize: '0.85rem' }}>
        Crafted to celebrate the catalytic versatility of metalloenzymes.
      </p>
      <p style={{ margin: 0, color: 'rgba(148, 163, 184, 0.9)', fontSize: '0.85rem' }}>
        Data curated from peer-reviewed literature and structural repositories.
      </p>
    </footer>
  );
}
