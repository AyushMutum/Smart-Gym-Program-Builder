export default function Step1Personal({ data, onChange }) {
  const field = (key, val) => onChange({ ...data, [key]: val });

  const bmi = data.weight && data.height
    ? (data.weight / ((data.height / 100) ** 2)).toFixed(1)
    : null;

  const bmiColor = bmi
    ? bmi < 18.5 ? '#60a5fa' : bmi < 25 ? '#22c55e' : bmi < 30 ? '#f59e0b' : '#ef4444'
    : null;

  const bmiLabel = bmi
    ? bmi < 18.5 ? 'Underweight' : bmi < 25 ? 'Healthy Weight' : bmi < 30 ? 'Overweight' : 'Obese'
    : null;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
      <div>
        <div style={{ marginBottom: 8 }}><label>Age</label></div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <input
            type="range" min={14} max={80} value={data.age || 25}
            onChange={e => field('age', Number(e.target.value))}
            style={{ flex: 1 }}
          />
          <span style={{
            background: 'var(--accent)',
            color: '#fff',
            borderRadius: 8,
            padding: '6px 14px',
            fontWeight: 700,
            fontSize: 18,
            minWidth: 56,
            textAlign: 'center',
          }}>
            {data.age || 25}
          </span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--muted)', fontSize: 12, marginTop: 4 }}>
          <span>14</span><span>80</span>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <div>
          <div style={{ marginBottom: 8 }}><label>Height (cm)</label></div>
          <input
            className="input-field"
            type="number" min={140} max={220}
            placeholder="e.g. 175"
            value={data.height || ''}
            onChange={e => field('height', Number(e.target.value))}
          />
        </div>
        <div>
          <div style={{ marginBottom: 8 }}><label>Weight (kg)</label></div>
          <input
            className="input-field"
            type="number" min={40} max={200}
            placeholder="e.g. 75"
            value={data.weight || ''}
            onChange={e => field('weight', Number(e.target.value))}
          />
        </div>
      </div>

      {bmi && (
        <div style={{
          background: 'var(--surface2)',
          borderRadius: 12,
          padding: '16px 20px',
          display: 'flex',
          alignItems: 'center',
          gap: 16,
          border: `1px solid ${bmiColor}33`,
        }}>
          <div style={{
            width: 56, height: 56,
            borderRadius: '50%',
            background: `${bmiColor}22`,
            border: `2px solid ${bmiColor}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}>
            <span style={{ fontSize: 16, fontWeight: 800, color: bmiColor }}>{bmi}</span>
          </div>
          <div>
            <div style={{ fontWeight: 700, color: bmiColor, fontSize: 15 }}>{bmiLabel}</div>
            <div style={{ color: 'var(--muted)', fontSize: 13, marginTop: 2 }}>
              BMI {bmi} — Your program will be tailored accordingly
            </div>
          </div>
        </div>
      )}

      <div>
        <div style={{ marginBottom: 8 }}><label>Biological Sex</label></div>
        <div style={{ display: 'flex', gap: 12 }}>
          {['Male', 'Female', 'Other'].map(s => (
            <button
              key={s}
              className={`chip${data.sex === s ? ' selected' : ''}`}
              style={{ flex: 1, justifyContent: 'center' }}
              onClick={() => field('sex', s)}
            >
              {s === 'Male' ? '♂' : s === 'Female' ? '♀' : '⚧'} {s}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
