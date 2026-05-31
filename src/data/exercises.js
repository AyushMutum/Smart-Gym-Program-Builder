// Equipment tags: barbell, dumbbell, cable, machine, bodyweight, kettlebell, band
// Muscle tags: chest, back, shoulders, biceps, triceps, quads, hamstrings, glutes, calves, abs, traps, lats, forearms

export const EXERCISES = [
  // ── CHEST ──────────────────────────────────────────────────────────────
  { id: 'bp',    name: 'Barbell Bench Press',       muscle: 'chest',     secondary: ['triceps','shoulders'], equipment: ['barbell'], level: 'beginner',     category: 'compound', cues: 'Arch your back, retract scapula, drive through legs.' },
  { id: 'ibp',   name: 'Incline Barbell Press',     muscle: 'chest',     secondary: ['triceps','shoulders'], equipment: ['barbell'], level: 'beginner',     category: 'compound', cues: '30–45° incline, touch upper chest.' },
  { id: 'dbp',   name: 'Dumbbell Bench Press',      muscle: 'chest',     secondary: ['triceps','shoulders'], equipment: ['dumbbell'], level: 'beginner',    category: 'compound', cues: 'Neutral or pronated grip, full ROM.' },
  { id: 'idbp',  name: 'Incline DB Press',          muscle: 'chest',     secondary: ['triceps','shoulders'], equipment: ['dumbbell'], level: 'beginner',    category: 'compound', cues: 'Upper chest focus, elbows at 75°.' },
  { id: 'dfly',  name: 'Dumbbell Fly',              muscle: 'chest',     secondary: [],                     equipment: ['dumbbell'], level: 'beginner',    category: 'isolation', cues: 'Slight elbow bend, stretch at bottom.' },
  { id: 'cfly',  name: 'Cable Fly (Low to High)',   muscle: 'chest',     secondary: [],                     equipment: ['cable'],   level: 'beginner',     category: 'isolation', cues: 'Cross hands at top, squeeze chest.' },
  { id: 'cflyh', name: 'Cable Fly (High to Low)',   muscle: 'chest',     secondary: [],                     equipment: ['cable'],   level: 'beginner',     category: 'isolation', cues: 'Emphasises lower pec fibers.' },
  { id: 'pec',   name: 'Pec Deck Machine',          muscle: 'chest',     secondary: [],                     equipment: ['machine'], level: 'beginner',     category: 'isolation', cues: 'Controlled tempo, squeeze at peak contraction.' },
  { id: 'pu',    name: 'Push-Up',                   muscle: 'chest',     secondary: ['triceps','shoulders'], equipment: ['bodyweight'], level: 'beginner',  category: 'compound', cues: 'Full body tension, chest to floor.' },
  { id: 'dipu',  name: 'Dip (Chest Focus)',         muscle: 'chest',     secondary: ['triceps'],             equipment: ['bodyweight'], level: 'intermediate', category: 'compound', cues: 'Lean forward, flare elbows slightly.' },
  { id: 'dcp',   name: 'Decline Barbell Press',     muscle: 'chest',     secondary: ['triceps'],             equipment: ['barbell'], level: 'beginner',     category: 'compound', cues: 'Lower pec emphasis, 15–30° decline.' },
  { id: 'svp',   name: 'Smith Machine Press',       muscle: 'chest',     secondary: ['triceps','shoulders'], equipment: ['machine'], level: 'beginner',     category: 'compound', cues: 'Good for beginners learning press pattern.' },
  { id: 'lnfly', name: 'Landmine Press',            muscle: 'chest',     secondary: ['shoulders','triceps'], equipment: ['barbell'], level: 'intermediate', category: 'compound', cues: 'Single or double arm, arc path naturally.' },

  // ── BACK ───────────────────────────────────────────────────────────────
  { id: 'dl',    name: 'Conventional Deadlift',     muscle: 'back',      secondary: ['hamstrings','glutes','traps'], equipment: ['barbell'], level: 'intermediate', category: 'compound', cues: 'Bar over mid-foot, hinge, drive floor away.' },
  { id: 'rdl',   name: 'Romanian Deadlift',         muscle: 'hamstrings', secondary: ['glutes','back'],       equipment: ['barbell'], level: 'beginner',     category: 'compound', cues: 'Soft knees, push hips back, bar slides down legs.' },
  { id: 'br',    name: 'Barbell Row',               muscle: 'back',      secondary: ['biceps','traps'],      equipment: ['barbell'], level: 'beginner',     category: 'compound', cues: 'Hinge to 45°, row to lower sternum.' },
  { id: 'pu2',   name: 'Pull-Up',                   muscle: 'lats',      secondary: ['biceps','traps'],      equipment: ['bodyweight'], level: 'intermediate', category: 'compound', cues: 'Full dead hang, pull chest to bar.' },
  { id: 'lat',   name: 'Lat Pulldown',              muscle: 'lats',      secondary: ['biceps'],              equipment: ['cable'],   level: 'beginner',     category: 'compound', cues: 'Lean back slightly, pull to upper chest.' },
  { id: 'csr',   name: 'Cable Seated Row',          muscle: 'back',      secondary: ['biceps','traps'],      equipment: ['cable'],   level: 'beginner',     category: 'compound', cues: 'Chest up, row to navel, squeeze.' },
  { id: 'dbr',   name: 'Dumbbell Row',              muscle: 'back',      secondary: ['biceps'],              equipment: ['dumbbell'], level: 'beginner',    category: 'compound', cues: 'Knee on bench, row to hip, full ROM.' },
  { id: 'tbar',  name: 'T-Bar Row',                 muscle: 'back',      secondary: ['biceps','traps'],      equipment: ['barbell'], level: 'intermediate', category: 'compound', cues: 'Wide grip hits lats; close grip hits mid-back.' },
  { id: 'facep', name: 'Face Pull',                 muscle: 'traps',     secondary: ['shoulders'],           equipment: ['cable'],   level: 'beginner',     category: 'isolation', cues: 'High attachment, pull to forehead, external rotation.' },
  { id: 'shrg',  name: 'Barbell Shrug',             muscle: 'traps',     secondary: [],                     equipment: ['barbell'], level: 'beginner',     category: 'isolation', cues: 'Straight up, don\'t roll shoulders.' },
  { id: 'chin',  name: 'Chin-Up',                   muscle: 'lats',      secondary: ['biceps'],              equipment: ['bodyweight'], level: 'intermediate', category: 'compound', cues: 'Supinated grip, chest to bar.' },
  { id: 'ssrow', name: 'Single-Arm Cable Row',      muscle: 'back',      secondary: ['biceps'],              equipment: ['cable'],   level: 'beginner',     category: 'compound', cues: 'Anti-rotation challenge, good for imbalances.' },
  { id: 'goodm', name: 'Good Morning',              muscle: 'hamstrings', secondary: ['back','glutes'],       equipment: ['barbell'], level: 'advanced',     category: 'compound', cues: 'Bar on traps, hinge until parallel.' },
  { id: 'mrow',  name: 'Machine Row',               muscle: 'back',      secondary: ['biceps'],              equipment: ['machine'], level: 'beginner',     category: 'compound', cues: 'Chest pad stabilizes, focus on full contraction.' },

  // ── SHOULDERS ──────────────────────────────────────────────────────────
  { id: 'ohp',   name: 'Overhead Press (Barbell)',  muscle: 'shoulders', secondary: ['triceps','traps'],     equipment: ['barbell'], level: 'intermediate', category: 'compound', cues: 'Bar below chin, press overhead, move head through.' },
  { id: 'dbop',  name: 'Dumbbell Shoulder Press',   muscle: 'shoulders', secondary: ['triceps'],             equipment: ['dumbbell'], level: 'beginner',    category: 'compound', cues: 'Seated or standing, neutral or pronated.' },
  { id: 'lr',    name: 'Lateral Raise',             muscle: 'shoulders', secondary: [],                     equipment: ['dumbbell'], level: 'beginner',    category: 'isolation', cues: 'Slight internal rotation (pinky up), lead with elbow.' },
  { id: 'clr',   name: 'Cable Lateral Raise',       muscle: 'shoulders', secondary: [],                     equipment: ['cable'],   level: 'beginner',     category: 'isolation', cues: 'Consistent tension throughout ROM.' },
  { id: 'frd',   name: 'Front Raise',               muscle: 'shoulders', secondary: [],                     equipment: ['dumbbell'], level: 'beginner',    category: 'isolation', cues: 'Shoulder height, controlled descent.' },
  { id: 'rfly',  name: 'Rear Delt Fly',             muscle: 'shoulders', secondary: [],                     equipment: ['dumbbell'], level: 'beginner',    category: 'isolation', cues: 'Bent over, lead with elbows.' },
  { id: 'pclr',  name: 'Cable Rear Delt Fly',       muscle: 'shoulders', secondary: [],                     equipment: ['cable'],   level: 'beginner',     category: 'isolation', cues: 'Cross cables, high to low arc.' },
  { id: 'upr',   name: 'Upright Row',               muscle: 'shoulders', secondary: ['traps'],              equipment: ['barbell'], level: 'beginner',     category: 'compound', cues: 'Wide grip reduces impingement risk.' },
  { id: 'arnp',  name: 'Arnold Press',              muscle: 'shoulders', secondary: ['triceps'],             equipment: ['dumbbell'], level: 'intermediate', category: 'compound', cues: 'Rotate from neutral to pronated as you press.' },
  { id: 'mlr',   name: 'Machine Lateral Raise',     muscle: 'shoulders', secondary: [],                     equipment: ['machine'], level: 'beginner',     category: 'isolation', cues: 'Pad on forearm, consistent arc.' },

  // ── BICEPS ─────────────────────────────────────────────────────────────
  { id: 'bcurl', name: 'Barbell Curl',              muscle: 'biceps',    secondary: ['forearms'],            equipment: ['barbell'], level: 'beginner',     category: 'isolation', cues: 'Full ROM, elbows pinned, squeeze at top.' },
  { id: 'dbcurl',name: 'Dumbbell Curl',             muscle: 'biceps',    secondary: ['forearms'],            equipment: ['dumbbell'], level: 'beginner',    category: 'isolation', cues: 'Supinate at top, alternate or together.' },
  { id: 'hcurl', name: 'Hammer Curl',               muscle: 'biceps',    secondary: ['forearms','brachialis'], equipment: ['dumbbell'], level: 'beginner', category: 'isolation', cues: 'Neutral grip, hits brachialis more.' },
  { id: 'cpcurl',name: 'Cable Curl',                muscle: 'biceps',    secondary: [],                     equipment: ['cable'],   level: 'beginner',     category: 'isolation', cues: 'Consistent tension, low pulley.' },
  { id: 'prcurl',name: 'Preacher Curl',             muscle: 'biceps',    secondary: [],                     equipment: ['machine'], level: 'beginner',     category: 'isolation', cues: 'Full extension at bottom, no swinging.' },
  { id: 'incurl',name: 'Incline Dumbbell Curl',     muscle: 'biceps',    secondary: [],                     equipment: ['dumbbell'], level: 'beginner',    category: 'isolation', cues: 'Long head stretch, great for peak.' },
  { id: 'concurl', name: 'Concentration Curl',      muscle: 'biceps',    secondary: [],                     equipment: ['dumbbell'], level: 'beginner',    category: 'isolation', cues: 'Elbow on thigh, full supination.' },
  { id: 'spider',name: 'Spider Curl',               muscle: 'biceps',    secondary: [],                     equipment: ['barbell'], level: 'intermediate', category: 'isolation', cues: 'On incline bench, arms hang freely.' },

  // ── TRICEPS ────────────────────────────────────────────────────────────
  { id: 'cgbp',  name: 'Close Grip Bench Press',    muscle: 'triceps',   secondary: ['chest','shoulders'],   equipment: ['barbell'], level: 'intermediate', category: 'compound', cues: 'Hands shoulder-width, elbows tucked.' },
  { id: 'tpd',   name: 'Tricep Pushdown (Cable)',   muscle: 'triceps',   secondary: [],                     equipment: ['cable'],   level: 'beginner',     category: 'isolation', cues: 'Elbows pinned, full extension.' },
  { id: 'skul',  name: 'Skull Crushers (EZ Bar)',   muscle: 'triceps',   secondary: [],                     equipment: ['barbell'], level: 'intermediate', category: 'isolation', cues: 'Lower to forehead, extend fully.' },
  { id: 'ohe',   name: 'Overhead Tricep Extension', muscle: 'triceps',   secondary: [],                     equipment: ['dumbbell'], level: 'beginner',    category: 'isolation', cues: 'Long head stretch, full ROM.' },
  { id: 'trdip', name: 'Tricep Dip (Bench)',        muscle: 'triceps',   secondary: ['shoulders'],           equipment: ['bodyweight'], level: 'beginner', category: 'isolation', cues: 'Keep hips close to bench.' },
  { id: 'trkb',  name: 'Tricep Kickback',           muscle: 'triceps',   secondary: [],                     equipment: ['dumbbell'], level: 'beginner',    category: 'isolation', cues: 'Upper arm parallel to floor, extend fully.' },
  { id: 'diptri',name: 'Dip (Tricep Focus)',        muscle: 'triceps',   secondary: ['chest'],               equipment: ['bodyweight'], level: 'intermediate', category: 'compound', cues: 'Upright torso, elbows tucked.' },
  { id: 'cots',  name: 'Cable Overhead Extension',  muscle: 'triceps',   secondary: [],                     equipment: ['cable'],   level: 'beginner',     category: 'isolation', cues: 'High pulley, rope attachment, long head.' },

  // ── QUADS ──────────────────────────────────────────────────────────────
  { id: 'sqt',   name: 'Back Squat',                muscle: 'quads',     secondary: ['glutes','hamstrings'], equipment: ['barbell'], level: 'intermediate', category: 'compound', cues: 'Knees out, chest up, break parallel.' },
  { id: 'fsqt',  name: 'Front Squat',               muscle: 'quads',     secondary: ['glutes','core'],       equipment: ['barbell'], level: 'advanced',     category: 'compound', cues: 'Elbows high, very upright torso.' },
  { id: 'gsqt',  name: 'Goblet Squat',              muscle: 'quads',     secondary: ['glutes','core'],       equipment: ['kettlebell'], level: 'beginner', category: 'compound', cues: 'Hold at chest, knees track toes.' },
  { id: 'lp',    name: 'Leg Press',                 muscle: 'quads',     secondary: ['glutes','hamstrings'], equipment: ['machine'], level: 'beginner',     category: 'compound', cues: 'Foot position varies emphasis.' },
  { id: 'le',    name: 'Leg Extension',             muscle: 'quads',     secondary: [],                     equipment: ['machine'], level: 'beginner',     category: 'isolation', cues: 'Full extension, slow descent.' },
  { id: 'hlunge',name: 'Walking Lunge',             muscle: 'quads',     secondary: ['glutes','hamstrings'], equipment: ['dumbbell'], level: 'beginner',    category: 'compound', cues: 'Long stride, knee above ankle.' },
  { id: 'blunge',name: 'Bulgarian Split Squat',     muscle: 'quads',     secondary: ['glutes'],              equipment: ['dumbbell'], level: 'intermediate', category: 'compound', cues: 'Rear foot elevated, front leg does work.' },
  { id: 'hgsqt', name: 'Hack Squat',                muscle: 'quads',     secondary: ['glutes'],              equipment: ['machine'], level: 'beginner',     category: 'compound', cues: 'Narrow foot position for quad focus.' },
  { id: 'stpsqt',name: 'Step-Up',                   muscle: 'quads',     secondary: ['glutes'],              equipment: ['bodyweight'], level: 'beginner', category: 'compound', cues: 'Drive through heel, full hip extension.' },
  { id: 'sissy', name: 'Sissy Squat',               muscle: 'quads',     secondary: [],                     equipment: ['bodyweight'], level: 'advanced', category: 'isolation', cues: 'Knees travel forward, lean back.' },

  // ── HAMSTRINGS ─────────────────────────────────────────────────────────
  { id: 'lc',    name: 'Leg Curl (Lying)',           muscle: 'hamstrings', secondary: [],                    equipment: ['machine'], level: 'beginner',     category: 'isolation', cues: 'Full contraction, neutral hips.' },
  { id: 'sc',    name: 'Leg Curl (Seated)',          muscle: 'hamstrings', secondary: [],                    equipment: ['machine'], level: 'beginner',     category: 'isolation', cues: 'Hip flexion changes stretch at bottom.' },
  { id: 'nc',    name: 'Nordic Curl',               muscle: 'hamstrings', secondary: [],                    equipment: ['bodyweight'], level: 'advanced', category: 'isolation', cues: 'Eccentric dominant, prevents injuries.' },
  { id: 'srdl',  name: 'Single Leg RDL',            muscle: 'hamstrings', secondary: ['glutes'],            equipment: ['dumbbell'], level: 'intermediate', category: 'compound', cues: 'Hip hinge, hips stay square.' },
  { id: 'sdl',   name: 'Sumo Deadlift',             muscle: 'hamstrings', secondary: ['glutes','quads'],    equipment: ['barbell'], level: 'intermediate', category: 'compound', cues: 'Wide stance, toes out, upright torso.' },
  { id: 'glut',  name: 'Glute-Ham Raise',           muscle: 'hamstrings', secondary: ['glutes'],            equipment: ['machine'], level: 'advanced',     category: 'compound', cues: 'Controlled descent, powerful pull back.' },

  // ── GLUTES ─────────────────────────────────────────────────────────────
  { id: 'hip',   name: 'Barbell Hip Thrust',        muscle: 'glutes',    secondary: ['hamstrings'],          equipment: ['barbell'], level: 'beginner',     category: 'compound', cues: 'Shoulders on bench, bar on hips, full extension.' },
  { id: 'dbhip', name: 'Dumbbell Hip Thrust',       muscle: 'glutes',    secondary: ['hamstrings'],          equipment: ['dumbbell'], level: 'beginner',    category: 'compound', cues: 'Same as barbell, easier loading.' },
  { id: 'glbr',  name: 'Cable Glute Kickback',      muscle: 'glutes',    secondary: [],                     equipment: ['cable'],   level: 'beginner',     category: 'isolation', cues: 'Hip extension, squeeze at top.' },
  { id: 'frog',  name: 'Frog Pump',                 muscle: 'glutes',    secondary: [],                     equipment: ['bodyweight'], level: 'beginner', category: 'isolation', cues: 'Feet together, external rotation.' },
  { id: 'clamsh',name: 'Clamshell (Band)',          muscle: 'glutes',    secondary: [],                     equipment: ['band'],    level: 'beginner',     category: 'isolation', cues: 'Hip abductor focus, side lying.' },

  // ── CALVES ─────────────────────────────────────────────────────────────
  { id: 'scr',   name: 'Standing Calf Raise',       muscle: 'calves',    secondary: [],                     equipment: ['machine'], level: 'beginner',     category: 'isolation', cues: 'Full ROM, pause at stretch.' },
  { id: 'secr',  name: 'Seated Calf Raise',         muscle: 'calves',    secondary: [],                     equipment: ['machine'], level: 'beginner',     category: 'isolation', cues: 'Hits soleus (deep calf muscle).' },
  { id: 'dbscr', name: 'Dumbbell Calf Raise',       muscle: 'calves',    secondary: [],                     equipment: ['dumbbell'], level: 'beginner',    category: 'isolation', cues: 'Step edge for extra range.' },

  // ── CORE / ABS ─────────────────────────────────────────────────────────
  { id: 'cr',    name: 'Cable Crunch',              muscle: 'abs',       secondary: [],                     equipment: ['cable'],   level: 'beginner',     category: 'isolation', cues: 'Crunch down, don\'t pull with hip flexors.' },
  { id: 'plnk',  name: 'Plank',                    muscle: 'abs',       secondary: ['shoulders','back'],    equipment: ['bodyweight'], level: 'beginner', category: 'isolation', cues: 'Neutral spine, squeeze everything.' },
  { id: 'hfold', name: 'Hanging Leg Raise',         muscle: 'abs',       secondary: ['hip flexors'],         equipment: ['bodyweight'], level: 'intermediate', category: 'isolation', cues: 'Posterior pelvic tilt, controlled.' },
  { id: 'abwh',  name: 'Ab Wheel Rollout',          muscle: 'abs',       secondary: ['lats'],               equipment: ['bodyweight'], level: 'advanced', category: 'isolation', cues: 'Arms long, abs resist extension.' },
  { id: 'situp', name: 'Weighted Sit-Up',           muscle: 'abs',       secondary: [],                     equipment: ['dumbbell'], level: 'beginner',    category: 'isolation', cues: 'Plate on chest, full ROM.' },
  { id: 'crrch', name: 'Russian Twist',             muscle: 'abs',       secondary: [],                     equipment: ['dumbbell'], level: 'beginner',    category: 'isolation', cues: 'Feet off floor, rotate fully.' },
  { id: 'mtnclm',name: 'Mountain Climber',          muscle: 'abs',       secondary: ['shoulders'],           equipment: ['bodyweight'], level: 'beginner', category: 'isolation', cues: 'Hips level, fast alternate drives.' },
];

export const MUSCLE_COLORS = {
  chest:      '#ef4444',
  back:       '#3b82f6',
  lats:       '#60a5fa',
  shoulders:  '#f59e0b',
  biceps:     '#22c55e',
  triceps:    '#10b981',
  quads:      '#8b5cf6',
  hamstrings: '#a855f7',
  glutes:     '#ec4899',
  calves:     '#14b8a6',
  abs:        '#f97316',
  traps:      '#6366f1',
  forearms:   '#84cc16',
};

export const EQUIPMENT_LIST = [
  { id: 'barbell',    label: 'Barbell',      icon: '🏋️' },
  { id: 'dumbbell',   label: 'Dumbbells',    icon: '💪' },
  { id: 'cable',      label: 'Cable Machine', icon: '🔗' },
  { id: 'machine',    label: 'Machines',     icon: '⚙️' },
  { id: 'bodyweight', label: 'Bodyweight',   icon: '🤸' },
  { id: 'kettlebell', label: 'Kettlebell',   icon: '🫙' },
  { id: 'band',       label: 'Resistance Bands', icon: '🔴' },
];

export const INJURY_LIST = [
  { id: 'lower_back', label: 'Lower Back',   icon: '🔴', avoids: ['dl','rdl','sdl','goodm','sqt','fsqt'] },
  { id: 'knees',      label: 'Knees',        icon: '🦵', avoids: ['sqt','fsqt','blunge','hlunge','hgsqt','lp','le','sissy'] },
  { id: 'shoulders',  label: 'Shoulders',    icon: '🔵', avoids: ['ohp','bp','ibp','dip','upr','trdip'] },
  { id: 'wrists',     label: 'Wrists',       icon: '🟡', avoids: ['bp','ibp','ohp','cgbp','skul','abwh'] },
  { id: 'elbows',     label: 'Elbows',       icon: '🟢', avoids: ['skul','cgbp','tpd','bcurl'] },
  { id: 'hips',       label: 'Hips / Hip Flexors', icon: '🟠', avoids: ['hip','dbhip','blunge','hlunge','frog','hfold'] },
];
