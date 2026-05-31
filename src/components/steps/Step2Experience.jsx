const LEVELS = [
  {
    id: 'beginner',
    icon: '🌱',
    title: 'Beginner',
    subtitle: '0–1 year',
    desc: 'New to structured training or returning after a long break. Still learning the main lifts.',
    color: '#22c55e',
    features: ['3 days / week', 'Full Body split', 'Higher rep ranges', 'Technique focus'],
  },
  {
    id: 'intermediate',
    icon: '💪',
    title: 'Intermediate',
    subtitle: '1–3 years',
    desc: 'Comfortable with compound lifts. Progress still happens monthly but not weekly.',
    color: '#f59e0b',
    features: ['4 days / week', 'Upper / Lower split', 'Varied rep ranges', 'Progressive overload'],
  },
  {
    id: 'advanced',
    icon: '🔥',
    title: 'Advanced',
    subtitle: '3+ years',
    desc: 'Near your genetic potential. Needs periodization and higher volume to keep growing.',
    color: '#ef4444',
    features: ['5–6 days / week', 'PPL or Bro Split', 'Heavy & light days', 'Structured periodization'],
  },
];

export default function Step2Experience({ data, onChange }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {LEVELS.map(lvl => (
        <button
          key={lvl.id}
          onClick={() => onChange({ ...data, experience: lvl.id })}
          style={{
            background: data.experience === lvl.id ? `${lvl.color}15` : 'var(--surface2)',
            border: `2px solid ${data.experience === lvl.id ? lvl.color : 'var(--border)'}`,
            borderRadius: 14,
            padding: '18px 20px',
            cursor: 'pointer',
            textAlign: 'left',
            transition: 'all 0.2s',
            width: '100%',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16 }}>
            <div style={{
              fontSize: 32,
              width: 52, height: 52,
              background: `${lvl.color}20`,
              borderRadius: 12,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0,
            }}>
              {lvl.icon}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
                <span style={{ fontWeight: 800, fontSize: 17, color: 'var(--text)' }}>{lvl.title}</span>
                <span style={{
                  background: `${lvl.color}25`, color: lvl.color,
                  borderRadius: 20, padding: '2px 10px', fontSize: 12, fontWeight: 700,
                }}>{lvl.subtitle}</span>
              </div>
              <p style={{ color: 'var(--muted)', fontSize: 13, margin: '0 0 10px' }}>{lvl.desc}</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {lvl.features.map(f => (
                  <span key={f} style={{
                    background: 'var(--surface)',
                    border: '1px solid var(--border)',
                    borderRadius: 6,
                    padding: '3px 8px',
                    fontSize: 12,
                    color: 'var(--text)',
                    fontWeight: 500,
                  }}>{f}</span>
                ))}
              </div>
            </div>
            {data.experience === lvl.id && (
              <div style={{
                width: 24, height: 24,
                background: lvl.color,
                borderRadius: '50%',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0,
                color: '#fff',
                fontWeight: 800,
                fontSize: 14,
              }}>✓</div>
            )}
          </div>
        </button>
      ))}
    </div>
  );
}
