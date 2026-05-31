import { EXERCISES } from '../data/exercises';

// ─── SPLIT TEMPLATES ────────────────────────────────────────────────────────
const SPLITS = {
  full_body: {
    name: 'Full Body (3×/week)',
    days: ['Monday', 'Wednesday', 'Friday'],
    focus: [
      ['quads', 'hamstrings', 'chest', 'back', 'shoulders', 'abs'],
      ['glutes', 'hamstrings', 'chest', 'back', 'biceps', 'triceps'],
      ['quads', 'glutes', 'shoulders', 'back', 'abs', 'calves'],
    ],
    labels: ['Full Body A', 'Full Body B', 'Full Body C'],
  },
  upper_lower: {
    name: 'Upper / Lower (4×/week)',
    days: ['Monday', 'Tuesday', 'Thursday', 'Friday'],
    focus: [
      ['chest', 'back', 'shoulders', 'biceps', 'triceps'],
      ['quads', 'hamstrings', 'glutes', 'calves', 'abs'],
      ['chest', 'back', 'shoulders', 'biceps', 'triceps'],
      ['quads', 'hamstrings', 'glutes', 'calves', 'abs'],
    ],
    labels: ['Upper A (Strength)', 'Lower A (Strength)', 'Upper B (Hypertrophy)', 'Lower B (Hypertrophy)'],
  },
  ppl: {
    name: 'Push / Pull / Legs (6×/week)',
    days: ['Monday', 'Tuesday', 'Wednesday', 'Friday', 'Saturday', 'Sunday'],
    focus: [
      ['chest', 'shoulders', 'triceps'],
      ['back', 'lats', 'biceps', 'traps'],
      ['quads', 'hamstrings', 'glutes', 'calves', 'abs'],
      ['chest', 'shoulders', 'triceps'],
      ['back', 'lats', 'biceps', 'traps'],
      ['quads', 'hamstrings', 'glutes', 'calves', 'abs'],
    ],
    labels: ['Push A', 'Pull A', 'Legs A', 'Push B', 'Pull B', 'Legs B'],
  },
  bro_split: {
    name: 'Body Part Split (5×/week)',
    days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    focus: [
      ['chest', 'triceps'],
      ['back', 'lats', 'traps', 'biceps'],
      ['shoulders', 'traps'],
      ['quads', 'hamstrings', 'glutes', 'calves'],
      ['arms', 'abs'],
    ],
    labels: ['Chest & Triceps', 'Back & Biceps', 'Shoulders', 'Legs', 'Arms & Core'],
  },
};

// ─── VOLUME CONFIG ────────────────────────────────────────────────────────────
const VOLUME = {
  beginner:     { sets: [3, 3], reps: [10, 12] },
  intermediate: { sets: [3, 4], reps: [8, 12] },
  advanced:     { sets: [4, 5], reps: [6, 12] },
};

const GOAL_CONFIG = {
  strength:    { setsMulti: 1.0, repsRange: [3, 6],  rest: '3–5 min', notes: 'Focus on progressive overload. Add weight each session when you hit the top rep range.' },
  hypertrophy: { setsMulti: 1.2, repsRange: [8, 12], rest: '90 sec – 2 min', notes: 'Focus on muscle stretch and contraction. Control the eccentric (lowering) phase for 2–3s.' },
  fat_loss:    { setsMulti: 0.9, repsRange: [12, 15], rest: '45–75 sec', notes: 'Maintain intensity. Shorter rest keeps heart rate elevated for greater calorie burn.' },
  athletic:    { setsMulti: 1.0, repsRange: [6, 10], rest: '2–3 min', notes: 'Mix of strength and power work. Add explosive variations where possible.' },
  endurance:   { setsMulti: 0.8, repsRange: [15, 20], rest: '30–60 sec', notes: 'High rep ranges with moderate weight. Circuit style for days if preferred.' },
};

// ─── SELECTOR ────────────────────────────────────────────────────────────────
function pickExercise(muscles, usedIds, equipment, injuries, level, category = null) {
  const injured = injuries.flatMap(i => {
    const found = [
      { id: 'lower_back', avoids: ['dl','rdl','sdl','goodm','sqt','fsqt'] },
      { id: 'knees',      avoids: ['sqt','fsqt','blunge','hlunge','hgsqt','lp','le','sissy'] },
      { id: 'shoulders',  avoids: ['ohp','bp','ibp','dip','upr','trdip'] },
      { id: 'wrists',     avoids: ['bp','ibp','ohp','cgbp','skul','abwh'] },
      { id: 'elbows',     avoids: ['skul','cgbp','tpd','bcurl'] },
      { id: 'hips',       avoids: ['hip','dbhip','blunge','hlunge','frog','hfold'] },
    ].find(x => x.id === i);
    return found ? found.avoids : [];
  });

  const levelOrder = { beginner: 0, intermediate: 1, advanced: 2 };
  const userLevel = levelOrder[level] ?? 1;

  const candidates = EXERCISES.filter(ex => {
    if (usedIds.has(ex.id)) return false;
    if (injured.includes(ex.id)) return false;
    if (!muscles.includes(ex.muscle)) return false;
    if (equipment.length && !equipment.includes('all')) {
      if (!ex.equipment.some(e => equipment.includes(e))) return false;
    }
    if (levelOrder[ex.level] > userLevel + 1) return false;
    if (category && ex.category !== category) return false;
    return true;
  });

  if (!candidates.length) return null;
  // prefer compound first, then pick semi-randomly for variety
  const compounds = candidates.filter(e => e.category === 'compound');
  const pool = category ? candidates : (compounds.length ? compounds : candidates);
  return pool[Math.floor(Math.random() * pool.length)];
}

function buildSetsReps(level, goal) {
  const vol = VOLUME[level] ?? VOLUME.intermediate;
  const gc = GOAL_CONFIG[goal] ?? GOAL_CONFIG.hypertrophy;
  const sets = vol.sets[0] + Math.round(Math.random() * (vol.sets[1] - vol.sets[0]));
  const rlo = gc.repsRange[0], rhi = gc.repsRange[1];
  return { sets, reps: `${rlo}–${rhi}`, rir: goal === 'strength' ? '1–2 RIR' : '2–3 RIR' };
}

// ─── MAIN GENERATOR ──────────────────────────────────────────────────────────
export function generateProgram(profile) {
  const { age, weight, height, experience, goal, injuries, equipment } = profile;

  // Pick split based on experience
  let splitKey;
  if (experience === 'beginner') splitKey = 'full_body';
  else if (experience === 'intermediate') splitKey = 'upper_lower';
  else if (experience === 'advanced') splitKey = Math.random() > 0.5 ? 'ppl' : 'bro_split';
  else splitKey = 'upper_lower';

  const split = SPLITS[splitKey];
  const gc = GOAL_CONFIG[goal] ?? GOAL_CONFIG.hypertrophy;
  const usedIds = new Set();

  const workoutDays = split.focus.map((muscles, i) => {
    const exercises = [];
    const musclesCopy = [...muscles];

    // 1 compound per primary muscle group
    const primaryMuscles = musclesCopy.slice(0, Math.min(3, musclesCopy.length));
    primaryMuscles.forEach(m => {
      const ex = pickExercise([m], usedIds, equipment, injuries, experience, 'compound');
      if (ex) { exercises.push(ex); usedIds.add(ex.id); }
    });

    // Fill to 5–7 exercises with isolation
    const targetCount = experience === 'beginner' ? 5 : experience === 'advanced' ? 7 : 6;
    let attempts = 0;
    while (exercises.length < targetCount && attempts < 30) {
      attempts++;
      const m = musclesCopy[Math.floor(Math.random() * musclesCopy.length)];
      const ex = pickExercise([m], usedIds, equipment, injuries, experience);
      if (ex) { exercises.push(ex); usedIds.add(ex.id); }
    }

    return {
      id: `day-${i}`,
      day: split.days[i],
      label: split.labels[i],
      muscles: [...new Set(exercises.map(e => e.muscle))],
      exercises: exercises.map(ex => ({
        ...ex,
        ...buildSetsReps(experience, goal),
        id: ex.id,
      })),
    };
  });

  // Volume per muscle group (total weekly sets)
  const volumeMap = {};
  workoutDays.forEach(day => {
    day.exercises.forEach(ex => {
      volumeMap[ex.muscle] = (volumeMap[ex.muscle] ?? 0) + ex.sets;
      (ex.secondary ?? []).forEach(s => {
        volumeMap[s] = (volumeMap[s] ?? 0) + Math.round(ex.sets * 0.4);
      });
    });
  });

  const volumeData = Object.entries(volumeMap)
    .map(([muscle, sets]) => ({ muscle, sets }))
    .sort((a, b) => b.sets - a.sets);

  // Progression plan
  const progression = buildProgressionPlan(experience, goal);

  const bmi = weight / ((height / 100) ** 2);
  const summary = buildSummary(profile, splitKey, bmi, split.name);

  return {
    split: splitKey,
    splitName: split.name,
    goal,
    experience,
    restDays: ['Saturday', 'Sunday'].filter(d => !split.days.includes(d)),
    workoutDays,
    volumeData,
    progression,
    summary,
    goalNotes: gc.notes,
    rest: gc.rest,
  };
}

function buildProgressionPlan(experience, goal) {
  const base = [
    { week: '1–2',  focus: 'Learn the movements. Keep 3 reps in the tank. Track every set.' },
    { week: '3–4',  focus: 'Add 2.5–5 kg to compound lifts if you hit the top of your rep range.' },
    { week: '5–6',  focus: 'Intensify. Aim for last set failure or 1 RIR on isolations.' },
    { week: '7–8',  focus: 'Deload — reduce volume 40%, keep intensity. Let adaptations consolidate.' },
    { week: '9–12', focus: 'New cycle. Increase starting weights 5–10% above Week 1. Add 1 set per exercise.' },
  ];

  if (goal === 'strength') {
    base[0].focus = 'Practice movement patterns with 70–75% 1RM. Technique over weight.';
    base[2].focus = 'Work up to 85–90% 1RM on main lifts. Accessories at 3×8.';
  } else if (goal === 'fat_loss') {
    base[0].focus = 'Establish calorie deficit (300–500 kcal). Maintain protein at 2g/kg bodyweight.';
    base[2].focus = 'Keep lifting heavy to preserve muscle. Cardio 2–3×/week on rest days.';
  }

  return base;
}

function buildSummary(profile, splitKey, bmi, splitName) {
  const bmiLabel = bmi < 18.5 ? 'Underweight' : bmi < 25 ? 'Healthy' : bmi < 30 ? 'Overweight' : 'Obese';
  const protein = Math.round(profile.weight * 2.0);
  const calories = Math.round(profile.weight * 30 + (profile.goal === 'fat_loss' ? -400 : profile.goal === 'strength' ? 300 : 0));

  return {
    split: splitName,
    bmi: bmi.toFixed(1),
    bmiLabel,
    protein: `${protein}g / day`,
    calories: `~${calories} kcal / day`,
    daysPerWeek: SPLITS[splitKey].days.length,
    recommendation: profile.experience === 'beginner'
      ? 'Focus on technique for the first 4–6 weeks before chasing weight increases.'
      : profile.experience === 'advanced'
      ? 'Periodize: alternate hypertrophy and strength blocks every 8 weeks.'
      : 'Track progressive overload weekly. Add weight when you complete all reps.',
  };
}
