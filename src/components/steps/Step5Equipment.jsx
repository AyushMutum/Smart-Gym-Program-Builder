import { EQUIPMENT_LIST } from '../../data/exercises';

export default function Step5Equipment({ data, onChange }) {
  const toggle = (id) => {
    if (id === 'all') {
      onChange({ ...data, equipment: ['all'] });
      return;
    }
    const current = (data.equipment || []).filter(e => e !== 'all');
    const next = current.includes(id) ? current.filter(x => x !== id) : [...current, id];
    onChange({ ...data, equipment: next });
  };

  const selected = data.equipment || [];
  const isAll = selected.includes('all');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <p style={{ color: 'var(--muted)', fontSize: 14, marginBottom: 4 }}>
        Select everything available to you. We'll only program exercises you can actually do.
      </p>

      {/* Full Gym shortcut */}
      <button
        onClick={() => toggle('all')}
        style={{
          background: isAll ? 'rgba(108,99,255,0.15)' : 'var(--surface2)',
          border: `2px solid ${isAll ? 'var(--accent)' : 'var(--border)'}`,
          borderRadius: 14,
          padding: '16px 20px',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: 14,
          textAlign: 'left',
          transition: 'all 0.2s',
          width: '100%',
        }}
      >
        <span style={{ fontSize: 28 }}>🏢</span>
        <div>
          <div style={{ fontWeight: 800, color: 'var(--text)', fontSize: 15 }}>Full Gym Access</div>
          <div style={{ color: 'var(--muted)', fontSize: 13, marginTop: 2 }}>All equipment available — best program variety</div>
        </div>
        {isAll && (
          <div style={{
            marginLeft: 'auto',
            width: 24, height: 24,
            background: 'var(--accent)',
            borderRadius: '50%',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#fff', fontWeight: 800, fontSize: 14,
          }}>✓</div>
        )}
      </button>

      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        color: 'var(--muted)',
        fontSize: 12,
        fontWeight: 600,
        textTransform: 'uppercase',
        letterSpacing: '0.5px',
      }}>
        <div style={{ flex: 1, height: 1, background: 'var(--border)' }} />
        OR SELECT INDIVIDUAL EQUIPMENT
        <div style={{ flex: 1, height: 1, background: 'var(--border)' }} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        {EQUIPMENT_LIST.map(eq => {
          const active = !isAll && selected.includes(eq.id);
          return (
            <button
              key={eq.id}
              onClick={() => !isAll && toggle(eq.id)}
              disabled={isAll}
              style={{
                background: active ? 'rgba(108,99,255,0.12)' : 'var(--surface2)',
                border: `2px solid ${active ? 'var(--accent)' : 'var(--border)'}`,
                borderRadius: 12,
                padding: '14px 16px',
                cursor: isAll ? 'not-allowed' : 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                textAlign: 'left',
                transition: 'all 0.2s',
                opacity: isAll ? 0.4 : 1,
              }}
            >
              <span style={{ fontSize: 22 }}>{eq.icon}</span>
              <span style={{ fontWeight: 600, color: active ? '#a8a3ff' : 'var(--text)', fontSize: 14 }}>{eq.label}</span>
              {active && (
                <span style={{ marginLeft: 'auto', color: 'var(--accent)', fontSize: 16 }}>✓</span>
              )}
            </button>
          );
        })}
      </div>

      {!isAll && selected.length === 0 && (
        <div style={{
          background: 'rgba(239,68,68,0.08)',
          border: '1px solid rgba(239,68,68,0.2)',
          borderRadius: 10,
          padding: '10px 14px',
          color: '#ef4444',
          fontSize: 13,
          textAlign: 'center',
        }}>
          Select at least one equipment type or choose Full Gym
        </div>
      )}

      {!isAll && selected.length > 0 && (
        <div style={{ color: 'var(--muted)', fontSize: 13, textAlign: 'center' }}>
          {selected.length} equipment type{selected.length > 1 ? 's' : ''} selected
        </div>
      )}
    </div>
  );
}
