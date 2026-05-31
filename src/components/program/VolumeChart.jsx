import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { MUSCLE_COLORS } from '../../data/exercises';

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  return (
    <div style={{
      background: 'var(--surface)',
      border: '1px solid var(--border)',
      borderRadius: 10,
      padding: '10px 14px',
      boxShadow: '0 8px 24px rgba(0,0,0,0.3)',
    }}>
      <div style={{ fontWeight: 700, color: 'var(--text)', textTransform: 'capitalize', marginBottom: 4 }}>{d.muscle}</div>
      <div style={{ color: 'var(--accent)', fontWeight: 800, fontSize: 18 }}>{d.sets} sets</div>
      <div style={{ color: 'var(--muted)', fontSize: 12 }}>weekly volume</div>
    </div>
  );
};

export default function VolumeChart({ data }) {
  const IDEAL = { chest: 12, back: 14, lats: 10, shoulders: 12, biceps: 10, triceps: 10, quads: 12, hamstrings: 10, glutes: 10, calves: 8, abs: 8 };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <h3 style={{ fontWeight: 800, fontSize: 18, color: 'var(--text)' }}>Weekly Volume Per Muscle</h3>
        <span style={{ color: 'var(--muted)', fontSize: 12 }}>Sets</span>
      </div>

      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={data} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
          <XAxis
            dataKey="muscle"
            tick={{ fontSize: 10, fill: 'var(--muted)', textTransform: 'capitalize' }}
            axisLine={false}
            tickLine={false}
            interval={0}
            angle={-30}
            textAnchor="end"
            height={48}
          />
          <YAxis tick={{ fontSize: 10, fill: 'var(--muted)' }} axisLine={false} tickLine={false} />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(108,99,255,0.08)' }} />
          <Bar dataKey="sets" radius={[6, 6, 0, 0]}>
            {data.map((entry, i) => (
              <Cell
                key={i}
                fill={MUSCLE_COLORS[entry.muscle] ?? '#6c63ff'}
                fillOpacity={0.9}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>

      {/* Legend dots */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        {data.map(d => (
          <div key={d.muscle} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
            <div style={{
              width: 8, height: 8, borderRadius: '50%',
              background: MUSCLE_COLORS[d.muscle] ?? '#6c63ff',
            }} />
            <span style={{ fontSize: 11, color: 'var(--muted)', textTransform: 'capitalize' }}>{d.muscle}</span>
            <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--text)' }}>{d.sets}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
