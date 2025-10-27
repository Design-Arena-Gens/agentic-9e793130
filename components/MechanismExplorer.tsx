'use client';

import { useMemo, useState } from 'react';
import { mechanisticInsights } from '@/data/metalloenzymes';

const metalPalette: Record<string, string> = {
  Fe: 'linear-gradient(135deg, rgba(248, 113, 113, 0.3), rgba(248, 113, 113, 0.12))',
  Cu: 'linear-gradient(135deg, rgba(34, 197, 94, 0.3), rgba(34, 197, 94, 0.12))',
  Zn: 'linear-gradient(135deg, rgba(129, 140, 248, 0.3), rgba(129, 140, 248, 0.12))',
  Mo: 'linear-gradient(135deg, rgba(236, 72, 153, 0.3), rgba(236, 72, 153, 0.12))'
};

export function MechanismExplorer() {
  const [selectedMetal, setSelectedMetal] = useState<string>('All');

  const insights = useMemo(() => {
    if (selectedMetal === 'All') {
      return mechanisticInsights;
    }
    return mechanisticInsights.filter((insight) => insight.metal === selectedMetal);
  }, [selectedMetal]);

  const metals = useMemo(() => ['All', 'Fe', 'Cu', 'Zn', 'Mo'], []);

  return (
    <section id="mechanisms" className="container" style={{ paddingBottom: '4rem' }}>
      <header className="flow" style={{ marginBottom: '2.5rem' }}>
        <div className="badge">Catalytic Playbook</div>
        <h2 className="section-title">Mechanistic strategies decoded</h2>
        <p className="section-subtitle">
          Filter core design principles by metal class to see how nature balances redox potential,
          proton management, and structural dynamics within active sites.
        </p>
      </header>
      <div
        role="tablist"
        aria-label="Filter mechanistic strategies by metal"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '0.75rem',
          marginBottom: '2rem'
        }}
      >
        {metals.map((metal) => {
          const isActive = metal === selectedMetal;
          return (
            <button
              key={metal}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setSelectedMetal(metal)}
              style={{
                padding: '0.55rem 1.05rem',
                borderRadius: '999px',
                border: '1px solid rgba(94, 234, 212, 0.5)',
                background: isActive
                  ? 'linear-gradient(135deg, rgba(34, 211, 238, 0.2), rgba(45, 212, 191, 0.25))'
                  : 'rgba(15, 23, 42, 0.55)',
                color: '#e2e8f0',
                fontWeight: 600,
                letterSpacing: '0.04em',
                textTransform: 'uppercase',
                fontSize: '0.82rem',
                transition: 'all 0.2s ease'
              }}
              className="glow"
            >
              {metal === 'All' ? 'Show All' : `${metal}-centered`}
            </button>
          );
        })}
      </div>
      <div
        className="grid"
        style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' }}
      >
        {insights.map((insight) => (
          <article
            key={insight.title}
            className="glass frosted-border glow"
            style={{
              padding: '1.6rem',
              borderRadius: '18px',
              minHeight: '280px',
              position: 'relative',
              overflow: 'hidden'
            }}
          >
            <div
              aria-hidden
              style={{
                position: 'absolute',
                inset: '0',
                background: metalPalette[insight.metal],
                opacity: 0.35
              }}
            />
            <div style={{ position: 'relative', zIndex: 1 }}>
              <span className="chip">{insight.metal} cluster</span>
              <h3 style={{ marginTop: '1rem', fontSize: '1.35rem', lineHeight: 1.3 }}>
                {insight.title}
              </h3>
              <p style={{ color: 'rgba(226, 232, 240, 0.85)', lineHeight: 1.6 }}>{insight.summary}</p>
              <ul
                style={{
                  marginTop: '1.25rem',
                  paddingLeft: '1.1rem',
                  color: 'rgba(148, 163, 184, 0.95)',
                  lineHeight: 1.5
                }}
              >
                {insight.highlights.map((highlight) => (
                  <li key={highlight} style={{ marginBottom: '0.4rem' }}>
                    {highlight}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
