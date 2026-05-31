import { INJURY_LIST } from '../../data/exercises';

export default function Step4Injuries({ data, onChange }) {
  const toggle = (id) => {
    const current = data.injuries || [];
    const next = current.includes(id) ? current.filter(x => x !== id) : [...current, id];
    onChange({ ...data, injuries: next });
  };

  const selected = data.injuries || [];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{
        background: 'rgba(245, 158, 11, 0.1)',
        border: '1px solid rgba(245,158,11,0.3)',
        borderRadius: 10,
        padding: '12px 16px',
        display: 'flex',
        gap: 10,
        alignItems: 'flex-start',
      }}>
        <span style={{ fontSize: 18 }}>⚠️</span>
        <p style={{ color: '#d97706', fontSize: 13, lineHeight: 1.5 }}>
          Exercises that load injured areas will be automatically replaced with safer alternatives.
          Always consult a physiotherapist for serious injuries.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        {INJURY_LIST.map(inj => {
          const active = selected.includes(inj.id);
          return (
            <button
              key={inj.id}
              onClick={() => toggle(inj.id)}
              style={{
                background: active ? 'rgba(239,68,68,0.1)' : 'var(--surface2)',
                border: `2px solid ${active ? '#ef4444' : 'var(--border)'}`,
                borderRadius: 12,
                padding: '14px 16px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                textAlign: 'left',
                transition: 'all 0.2s',
              }}
            >
              <span style={{ fontSize: 22 }}>{inj.icon}</span>
              <div>
                <div style={{ fontWeight: 700, color: active ? '#ef4444' : 'var(--text)', fontSize: 14 }}>
                  {inj.label}
                </div>
                <div style={{ color: 'var(--muted)', fontSize: 11, marginTop: 2 }}>
                  {active ? 'Exercises avoided' : 'Tap to flag'}
                </div>
              </div>
              {active && (
                <div style={{
                  marginLeft: 'auto',
                  width: 20, height: 20,
                  background: '#ef4444',
                  borderRadius: '50%',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: '#fff', fontSize: 11, fontWeight: 800,
                }}>✓</div>
              )}
            </button>
          );
        })}
      </div>

      <button
        onClick={() => onChange({ ...data, injuries: [] })}
        style={{
          background: 'transparent',
          border: '1px dashed var(--border)',
          borderRadius: 10,
          padding: '12px',
          cursor: 'pointer',
          color: 'var(--muted)',
          fontSize: 14,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 8,
        }}
      >
        ✓ No injuries — use all exercises
      </button>

      {selected.length > 0 && (
        <div style={{ color: 'var(--muted)', fontSize: 13, textAlign: 'center' }}>
          {selected.length} area{selected.length > 1 ? 's' : ''} flagged. Affected exercises will be swapped out.
        </div>
      )}
    </div>
  );
}
