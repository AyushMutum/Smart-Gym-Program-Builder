const STEPS = [
  { label: 'About You', icon: '👤' },
  { label: 'Experience', icon: '💪' },
  { label: 'Your Goal', icon: '🎯' },
  { label: 'Injuries', icon: '🛡️' },
  { label: 'Equipment', icon: '🏋️' },
];

export default function StepIndicator({ current }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 32 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 0 }}>
        {STEPS.map((step, i) => {
          const done = i < current;
          const active = i === current;
          return (
            <div key={i} style={{ display: 'flex', alignItems: 'center' }}>
              <div style={{
                width: 36, height: 36,
                borderRadius: '50%',
                background: done ? 'var(--accent)' : active ? 'linear-gradient(135deg, #6c63ff, #9c94ff)' : 'var(--surface2)',
                border: active ? 'none' : done ? 'none' : '1.5px solid var(--border)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: done ? 14 : 16,
                fontWeight: 800,
                color: active || done ? '#fff' : 'var(--muted)',
                boxShadow: active ? '0 0 0 4px rgba(108,99,255,0.2)' : 'none',
                transition: 'all 0.3s',
                flexShrink: 0,
              }}>
                {done ? '✓' : step.icon}
              </div>
              {i < STEPS.length - 1 && (
                <div style={{
                  width: 40, height: 2,
                  background: i < current ? 'var(--accent)' : 'var(--border)',
                  transition: 'background 0.3s',
                }} />
              )}
            </div>
          );
        })}
      </div>

      <div style={{ textAlign: 'center' }}>
        <span style={{ color: 'var(--muted)', fontSize: 13 }}>
          Step {current + 1} of {STEPS.length} ·{' '}
        </span>
        <span style={{ fontWeight: 700, color: 'var(--text)', fontSize: 13 }}>
          {STEPS[current].label}
        </span>
      </div>

      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${((current + 1) / STEPS.length) * 100}%` }} />
      </div>
    </div>
  );
}
