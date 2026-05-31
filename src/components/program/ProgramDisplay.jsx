import { useState } from 'react';
import WorkoutDay from './WorkoutDay';
import VolumeChart from './VolumeChart';
import { exportProgramPDF } from '../../utils/exportPDF';
import { Download, RotateCcw, Trophy, Target, Clock, Zap, ChevronDown, ChevronUp } from 'lucide-react';

const GOAL_ICONS = {
  hypertrophy: '💎', strength: '⚡', fat_loss: '🔥', athletic: '🏃', endurance: '🫀',
};

export default function ProgramDisplay({ program, profile, onReset }) {
  const [days, setDays] = useState(program.workoutDays);
  const [activeTab, setActiveTab] = useState('program');
  const [exporting, setExporting] = useState(false);
  const [showProgression, setShowProgression] = useState(false);

  const handleExport = async () => {
    setExporting(true);
    await new Promise(r => setTimeout(r, 200));
    exportProgramPDF({ ...program, workoutDays: days }, profile);
    setExporting(false);
  };

  const reorderDay = (dayId, exercises) => {
    setDays(days.map(d => d.id === dayId ? { ...d, exercises } : d));
  };

  const tabs = [
    { id: 'program', label: 'Workout Program' },
    { id: 'volume',  label: 'Volume Analysis' },
    { id: 'nutrition', label: 'Nutrition Guide' },
    { id: 'progression', label: 'Progression Plan' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      {/* Hero */}
      <div style={{
        background: 'linear-gradient(135deg, rgba(108,99,255,0.15), rgba(255,101,132,0.08))',
        border: '1px solid rgba(108,99,255,0.25)',
        borderRadius: 20,
        padding: '28px 32px',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', top: -40, right: -40,
          width: 200, height: 200,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(108,99,255,0.2), transparent)',
          pointerEvents: 'none',
        }} />
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
              <span style={{ fontSize: 28 }}>{GOAL_ICONS[program.goal] ?? '🏋️'}</span>
              <span style={{
                background: 'rgba(108,99,255,0.2)', color: '#a8a3ff',
                borderRadius: 20, padding: '4px 12px', fontSize: 12, fontWeight: 700,
              }}>PERSONALIZED PROGRAM</span>
            </div>
            <h2 style={{ fontSize: 28, fontWeight: 900, color: 'var(--text)', marginBottom: 6 }}>
              {program.splitName}
            </h2>
            <p style={{ color: 'var(--muted)', fontSize: 15 }}>
              Optimized for {program.goal.replace('_', ' ')} · {program.experience} level
            </p>
          </div>

          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <button className="btn-primary" onClick={handleExport} disabled={exporting}>
              <Download size={16} />
              {exporting ? 'Generating...' : 'Export PDF'}
            </button>
            <button className="btn-secondary" onClick={onReset}>
              <RotateCcw size={16} /> Rebuild
            </button>
          </div>
        </div>

        {/* Stat pills */}
        <div style={{ display: 'flex', gap: 12, marginTop: 20, flexWrap: 'wrap' }}>
          {[
            { icon: <Trophy size={14} />, label: program.summary.daysPerWeek + ' days/week', color: '#6c63ff' },
            { icon: <Clock size={14} />, label: 'Rest: ' + program.rest, color: '#f59e0b' },
            { icon: <Target size={14} />, label: 'BMI ' + program.summary.bmi, color: '#22c55e' },
            { icon: <Zap size={14} />, label: program.summary.calories + ' cal', color: '#ef4444' },
          ].map((s, i) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', gap: 6,
              background: `${s.color}15`,
              border: `1px solid ${s.color}30`,
              borderRadius: 20,
              padding: '6px 14px',
              fontSize: 13,
              fontWeight: 600,
              color: s.color,
            }}>
              {s.icon} {s.label}
            </div>
          ))}
        </div>
      </div>

      {/* Goal notes */}
      <div style={{
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        borderRadius: 14,
        padding: '14px 18px',
        display: 'flex',
        gap: 12,
        alignItems: 'flex-start',
      }}>
        <span style={{ fontSize: 20 }}>📋</span>
        <div>
          <div style={{ fontWeight: 700, color: 'var(--text)', marginBottom: 4 }}>Training Notes</div>
          <p style={{ color: 'var(--muted)', fontSize: 14, lineHeight: 1.6 }}>{program.goalNotes}</p>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: 4, background: 'var(--surface2)', borderRadius: 12, padding: 4 }}>
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            style={{
              flex: 1,
              background: activeTab === tab.id ? 'var(--surface)' : 'transparent',
              border: activeTab === tab.id ? '1px solid var(--border)' : '1px solid transparent',
              borderRadius: 9,
              padding: '9px 6px',
              cursor: 'pointer',
              fontWeight: activeTab === tab.id ? 700 : 500,
              color: activeTab === tab.id ? 'var(--text)' : 'var(--muted)',
              fontSize: 13,
              transition: 'all 0.2s',
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      {activeTab === 'program' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {days.map(day => (
            <WorkoutDay
              key={day.id}
              day={day}
              onReorder={(exs) => reorderDay(day.id, exs)}
            />
          ))}
          {program.restDays?.length > 0 && (
            <div style={{
              border: '1px dashed var(--border)',
              borderRadius: 16,
              padding: '20px 24px',
              display: 'flex', alignItems: 'center', gap: 14,
              color: 'var(--muted)',
            }}>
              <span style={{ fontSize: 24 }}>😴</span>
              <div>
                <div style={{ fontWeight: 700, color: 'var(--text)' }}>Rest Days</div>
                <div style={{ fontSize: 13 }}>Active recovery: walks, stretching, mobility work</div>
              </div>
            </div>
          )}
        </div>
      )}

      {activeTab === 'volume' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div className="glass" style={{ padding: 24 }}>
            <VolumeChart data={program.volumeData} />
          </div>
          <div style={{
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            borderRadius: 14,
            padding: 20,
          }}>
            <h3 style={{ fontWeight: 800, fontSize: 16, marginBottom: 14, color: 'var(--text)' }}>Volume Guidelines</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              {[
                { label: 'Chest', ideal: '10–20 sets/wk' },
                { label: 'Back', ideal: '10–20 sets/wk' },
                { label: 'Shoulders', ideal: '10–18 sets/wk' },
                { label: 'Biceps', ideal: '8–14 sets/wk' },
                { label: 'Triceps', ideal: '8–14 sets/wk' },
                { label: 'Quads', ideal: '10–20 sets/wk' },
                { label: 'Hamstrings', ideal: '10–16 sets/wk' },
                { label: 'Glutes', ideal: '8–16 sets/wk' },
              ].map(v => (
                <div key={v.label} style={{
                  background: 'var(--surface2)', borderRadius: 8, padding: '10px 12px',
                  display: 'flex', justifyContent: 'space-between',
                }}>
                  <span style={{ fontSize: 13, color: 'var(--text)' }}>{v.label}</span>
                  <span style={{ fontSize: 12, color: 'var(--muted)' }}>{v.ideal}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'nutrition' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            {[
              { icon: '🥩', label: 'Daily Protein', value: program.summary.protein, note: '2g per kg bodyweight', color: '#ef4444' },
              { icon: '🔥', label: 'Daily Calories', value: program.summary.calories, note: 'Adjusted for goal', color: '#f59e0b' },
              { icon: '💧', label: 'Water', value: '3–4 L / day', note: 'More on training days', color: '#60a5fa' },
              { icon: '😴', label: 'Sleep', value: '7–9 hrs / night', note: 'Critical for recovery', color: '#8b5cf6' },
            ].map(n => (
              <div key={n.label} style={{
                background: 'var(--surface)',
                border: `1px solid ${n.color}25`,
                borderRadius: 14,
                padding: '18px 20px',
              }}>
                <div style={{ fontSize: 28, marginBottom: 8 }}>{n.icon}</div>
                <div style={{ color: 'var(--muted)', fontSize: 12, marginBottom: 4 }}>{n.label}</div>
                <div style={{ fontWeight: 800, fontSize: 20, color: n.color, marginBottom: 4 }}>{n.value}</div>
                <div style={{ fontSize: 12, color: 'var(--muted)' }}>{n.note}</div>
              </div>
            ))}
          </div>

          <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: '20px 24px' }}>
            <h3 style={{ fontWeight: 800, color: 'var(--text)', marginBottom: 12 }}>Meal Timing</h3>
            {[
              { time: '60–90 min before', content: 'Complex carbs + lean protein (oats + chicken)' },
              { time: 'During workout', content: 'Water or electrolyte drink if session > 60 min' },
              { time: '30 min after', content: 'Fast protein + simple carbs (shake + banana)' },
              { time: 'Evening', content: 'Casein protein source (Greek yogurt, cottage cheese)' },
            ].map((m, i) => (
              <div key={i} style={{
                display: 'flex', gap: 14, paddingBottom: 12,
                borderBottom: i < 3 ? '1px solid var(--border)' : 'none',
                marginBottom: i < 3 ? 12 : 0,
              }}>
                <div style={{ color: 'var(--accent)', fontWeight: 700, fontSize: 12, minWidth: 120 }}>{m.time}</div>
                <div style={{ color: 'var(--muted)', fontSize: 13 }}>{m.content}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'progression' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {program.progression.map((p, i) => (
            <div key={i} style={{
              background: 'var(--surface)',
              border: '1px solid var(--border)',
              borderRadius: 14,
              padding: '18px 20px',
              display: 'flex',
              gap: 16,
              alignItems: 'flex-start',
            }}>
              <div style={{
                width: 48, height: 48,
                borderRadius: 10,
                background: 'linear-gradient(135deg, var(--accent), var(--accent2))',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0,
                fontWeight: 900, color: '#fff', fontSize: 14,
              }}>W{p.week.split('–')[0]}</div>
              <div>
                <div style={{ fontWeight: 800, color: 'var(--text)', marginBottom: 4 }}>Week {p.week}</div>
                <p style={{ color: 'var(--muted)', fontSize: 14, lineHeight: 1.6 }}>{p.focus}</p>
              </div>
            </div>
          ))}

          <div style={{
            background: 'rgba(108,99,255,0.08)',
            border: '1px solid rgba(108,99,255,0.2)',
            borderRadius: 14,
            padding: '16px 20px',
          }}>
            <div style={{ fontWeight: 700, color: 'var(--accent)', marginBottom: 6 }}>💡 Pro Tip</div>
            <p style={{ color: 'var(--muted)', fontSize: 14, lineHeight: 1.6 }}>{program.summary.recommendation}</p>
          </div>
        </div>
      )}
    </div>
  );
}
