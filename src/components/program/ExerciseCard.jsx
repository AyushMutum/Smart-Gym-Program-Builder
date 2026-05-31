import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { MUSCLE_COLORS } from '../../data/exercises';
import { GripVertical, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';

export default function ExerciseCard({ exercise, index }) {
  const [expanded, setExpanded] = useState(false);
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: exercise.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const color = MUSCLE_COLORS[exercise.muscle] ?? '#6c63ff';

  const typeColor = exercise.category === 'compound'
    ? { bg: 'rgba(108,99,255,0.15)', text: '#a8a3ff' }
    : { bg: 'rgba(34,197,94,0.12)', text: '#22c55e' };

  return (
    <div ref={setNodeRef} style={style} className="exercise-row">
      <span
        className="drag-handle"
        {...attributes}
        {...listeners}
        style={{ flexShrink: 0, cursor: 'grab' }}
      >
        <GripVertical size={16} />
      </span>

      <div style={{
        width: 32, height: 32,
        borderRadius: 8,
        background: `${color}20`,
        border: `1.5px solid ${color}50`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexShrink: 0,
        fontSize: 12, fontWeight: 800, color,
      }}>
        {index + 1}
      </div>

      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <span style={{ fontWeight: 700, fontSize: 14, color: 'var(--text)' }}>{exercise.name}</span>
          <span style={{
            background: typeColor.bg, color: typeColor.text,
            borderRadius: 4, padding: '1px 6px', fontSize: 10, fontWeight: 700, textTransform: 'uppercase',
          }}>{exercise.category}</span>
        </div>
        <div style={{ color: 'var(--muted)', fontSize: 12, marginTop: 2, textTransform: 'capitalize' }}>
          {exercise.muscle}
          {exercise.secondary?.length > 0 && (
            <span style={{ color: 'var(--border)' }}> + {exercise.secondary.slice(0, 2).join(', ')}</span>
          )}
        </div>
        {expanded && exercise.cues && (
          <div style={{
            marginTop: 8,
            background: 'var(--surface)',
            borderRadius: 8,
            padding: '8px 10px',
            fontSize: 12,
            color: 'var(--muted)',
            borderLeft: `3px solid ${color}`,
          }}>
            💡 {exercise.cues}
          </div>
        )}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexShrink: 0 }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontWeight: 800, fontSize: 16, color: 'var(--accent)' }}>{exercise.sets}</div>
          <div style={{ color: 'var(--muted)', fontSize: 10, fontWeight: 600, textTransform: 'uppercase' }}>sets</div>
        </div>
        <div style={{ width: 1, height: 28, background: 'var(--border)' }} />
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontWeight: 800, fontSize: 14, color: 'var(--text)' }}>{exercise.reps}</div>
          <div style={{ color: 'var(--muted)', fontSize: 10, fontWeight: 600, textTransform: 'uppercase' }}>reps</div>
        </div>
        <div style={{ width: 1, height: 28, background: 'var(--border)' }} />
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontWeight: 700, fontSize: 11, color: '#f59e0b' }}>{exercise.rir}</div>
          <div style={{ color: 'var(--muted)', fontSize: 10, fontWeight: 600, textTransform: 'uppercase' }}>effort</div>
        </div>

        <button
          onClick={() => setExpanded(e => !e)}
          style={{
            background: 'none', border: 'none', cursor: 'pointer',
            color: 'var(--muted)', padding: 4, borderRadius: 6,
            display: 'flex', alignItems: 'center',
          }}
        >
          {expanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
        </button>
      </div>
    </div>
  );
}
