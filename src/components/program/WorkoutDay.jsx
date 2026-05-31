import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy, arrayMove } from '@dnd-kit/sortable';
import ExerciseCard from './ExerciseCard';
import { MUSCLE_COLORS } from '../../data/exercises';
import { useState } from 'react';
import { ChevronDown, ChevronUp, Dumbbell } from 'lucide-react';

export default function WorkoutDay({ day, onReorder }) {
  const [collapsed, setCollapsed] = useState(false);
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const totalSets = day.exercises.reduce((s, e) => s + e.sets, 0);
  const est = Math.round(totalSets * 2.5 + 5);

  function handleDragEnd(event) {
    const { active, over } = event;
    if (active.id !== over?.id) {
      const oldIdx = day.exercises.findIndex(e => e.id === active.id);
      const newIdx = day.exercises.findIndex(e => e.id === over.id);
      onReorder(arrayMove(day.exercises, oldIdx, newIdx));
    }
  }

  return (
    <div className="day-card fade-up">
      <div className="day-header" style={{ cursor: 'pointer' }} onClick={() => setCollapsed(c => !c)}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{
            width: 44, height: 44,
            borderRadius: 10,
            background: 'linear-gradient(135deg, var(--accent), var(--accent2))',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Dumbbell size={20} color="#fff" />
          </div>
          <div>
            <div style={{ fontWeight: 800, fontSize: 16, color: 'var(--text)' }}>{day.day}</div>
            <div style={{ color: 'var(--muted)', fontSize: 13 }}>{day.label}</div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontWeight: 700, fontSize: 14, color: 'var(--text)' }}>{day.exercises.length} exercises</div>
            <div style={{ color: 'var(--muted)', fontSize: 12 }}>~{est} min</div>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, maxWidth: 160 }}>
            {day.muscles.slice(0, 4).map(m => (
              <div key={m} style={{
                width: 10, height: 10,
                borderRadius: '50%',
                background: MUSCLE_COLORS[m] ?? '#6c63ff',
                title: m,
              }} title={m} />
            ))}
          </div>
          {collapsed ? <ChevronDown size={18} color="var(--muted)" /> : <ChevronUp size={18} color="var(--muted)" />}
        </div>
      </div>

      {!collapsed && (
        <div style={{ padding: '12px 16px', display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ display: 'flex', gap: 8, marginBottom: 4, flexWrap: 'wrap' }}>
            {day.muscles.map(m => (
              <span key={m} style={{
                background: `${MUSCLE_COLORS[m] ?? '#6c63ff'}20`,
                color: MUSCLE_COLORS[m] ?? '#6c63ff',
                borderRadius: 20, padding: '3px 10px', fontSize: 11, fontWeight: 700, textTransform: 'capitalize',
              }}>{m}</span>
            ))}
          </div>

          <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
            <SortableContext items={day.exercises.map(e => e.id)} strategy={verticalListSortingStrategy}>
              {day.exercises.map((ex, i) => (
                <ExerciseCard key={ex.id} exercise={ex} index={i} />
              ))}
            </SortableContext>
          </DndContext>

          <div style={{
            marginTop: 8,
            padding: '10px 14px',
            background: 'var(--surface2)',
            borderRadius: 10,
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: 12,
            color: 'var(--muted)',
          }}>
            <span>💡 Drag exercises to reorder</span>
            <span>{totalSets} total sets · ~{est} min</span>
          </div>
        </div>
      )}
    </div>
  );
}
