const GOALS = [
  { id: 'hypertrophy', icon: '💎', title: 'Build Muscle', subtitle: 'Hypertrophy', desc: 'Maximize muscle size through volume and progressive overload.', color: '#6c63ff', tag: 'Most Popular' },
  { id: 'strength',    icon: '⚡', title: 'Get Stronger', subtitle: 'Strength',    desc: 'Increase 1RM on compound lifts with heavy, low-rep training.', color: '#ef4444', tag: 'Power' },
  { id: 'fat_loss',    icon: '🔥', title: 'Lose Fat',     subtitle: 'Fat Loss',    desc: 'Burn calories and preserve muscle with high-intensity training.', color: '#f59e0b', tag: 'Cutting' },
  { id: 'athletic',    icon: '🏃', title: 'Athletic Performance', subtitle: 'Athletic', desc: 'Build strength, power, and endurance for sports performance.', color: '#22c55e', tag: 'Performance' },
  { id: 'endurance',   icon: '🫀', title: 'Improve Endurance', subtitle: 'Endurance', desc: 'Higher reps, shorter rest, muscular endurance focus.', color: '#14b8a6', tag: 'Cardio' },
];

export default function Step3Goals({ data, onChange }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
      {GOALS.map(g => (
        <button
          key={g.id}
          onClick={() => onChange({ ...data, goal: g.id })}
          style={{
            background: data.goal === g.id ? `${g.color}15` : 'var(--surface2)',
            border: `2px solid ${data.goal === g.id ? g.color : 'var(--border)'}`,
            borderRadius: 14,
            padding: '16px',
            cursor: 'pointer',
            textAlign: 'left',
            transition: 'all 0.2s',
            position: 'relative',
            gridColumn: g.id === 'endurance' ? '1 / -1' : undefined,
          }}
        >
          {g.tag && (
            <span style={{
              position: 'absolute', top: 10, right: 10,
              background: `${g.color}25`, color: g.color,
              borderRadius: 20, padding: '2px 8px', fontSize: 10, fontWeight: 700,
            }}>{g.tag}</span>
          )}
          <div style={{ fontSize: 28, marginBottom: 8 }}>{g.icon}</div>
          <div style={{ fontWeight: 800, fontSize: 15, color: 'var(--text)', marginBottom: 2 }}>{g.title}</div>
          <div style={{ fontSize: 11, color: g.color, fontWeight: 700, marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.5px' }}>{g.subtitle}</div>
          <div style={{ color: 'var(--muted)', fontSize: 12, lineHeight: 1.4 }}>{g.desc}</div>
          {data.goal === g.id && (
            <div style={{
              position: 'absolute', bottom: 12, right: 12,
              width: 20, height: 20,
              background: g.color,
              borderRadius: '50%',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: '#fff', fontWeight: 800, fontSize: 12,
            }}>✓</div>
          )}
        </button>
      ))}
    </div>
  );
}
