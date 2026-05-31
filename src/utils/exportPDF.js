import jsPDF from 'jspdf';

export function exportProgramPDF(program, profile) {
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  const W = 210, margin = 18;
  let y = 20;

  const accent = [108, 99, 255];
  const dark = [20, 20, 30];
  const muted = [120, 120, 140];

  // Header bar
  doc.setFillColor(...accent);
  doc.rect(0, 0, W, 14, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(11);
  doc.setFont('helvetica', 'bold');
  doc.text('SMART GYM PROGRAM BUILDER', margin, 9.5);
  doc.setFontSize(9);
  doc.setFont('helvetica', 'normal');
  doc.text(`Generated ${new Date().toLocaleDateString()}`, W - margin, 9.5, { align: 'right' });

  y = 24;

  // Title
  doc.setTextColor(...dark);
  doc.setFontSize(20);
  doc.setFont('helvetica', 'bold');
  doc.text(program.splitName, margin, y);
  y += 7;

  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(...muted);
  doc.text(`Goal: ${capitalize(program.goal.replace('_', ' '))}  •  Experience: ${capitalize(program.experience)}  •  ${program.summary.daysPerWeek} days/week`, margin, y);
  y += 5;

  // Divider
  doc.setDrawColor(...accent);
  doc.setLineWidth(0.5);
  doc.line(margin, y, W - margin, y);
  y += 6;

  // Summary box
  const summaryItems = [
    ['BMI', `${program.summary.bmi} (${program.summary.bmiLabel})`],
    ['Protein Target', program.summary.protein],
    ['Calorie Target', program.summary.calories],
    ['Rest Between Sets', program.rest],
  ];

  doc.setFillColor(240, 240, 248);
  doc.roundedRect(margin, y, W - margin * 2, 24, 3, 3, 'F');
  doc.setFontSize(9);
  summaryItems.forEach(([key, val], i) => {
    const x = margin + 6 + (i * ((W - margin * 2 - 12) / 4));
    doc.setTextColor(...muted);
    doc.setFont('helvetica', 'normal');
    doc.text(key.toUpperCase(), x, y + 8);
    doc.setTextColor(...dark);
    doc.setFont('helvetica', 'bold');
    doc.text(val, x, y + 16);
  });
  y += 30;

  // Workout Days
  program.workoutDays.forEach((day, di) => {
    // Day header
    if (y > 255) { doc.addPage(); y = 20; }

    doc.setFillColor(...accent);
    doc.roundedRect(margin, y, W - margin * 2, 10, 2, 2, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(10);
    doc.setFont('helvetica', 'bold');
    doc.text(`${day.day.toUpperCase()} — ${day.label.toUpperCase()}`, margin + 4, y + 7);
    y += 14;

    // Exercise table header
    doc.setFillColor(230, 230, 242);
    doc.rect(margin, y, W - margin * 2, 7, 'F');
    doc.setTextColor(...muted);
    doc.setFontSize(8);
    doc.setFont('helvetica', 'bold');
    const cols = [margin + 2, margin + 80, margin + 105, margin + 120, margin + 140];
    ['EXERCISE', 'MUSCLE', 'SETS', 'REPS', 'REST / NOTES'].forEach((h, i) => {
      doc.text(h, cols[i], y + 5);
    });
    y += 9;

    day.exercises.forEach((ex, ei) => {
      if (y > 270) { doc.addPage(); y = 20; }
      const bg = ei % 2 === 0 ? [252, 252, 255] : [255, 255, 255];
      doc.setFillColor(...bg);
      doc.rect(margin, y, W - margin * 2, 8, 'F');

      doc.setTextColor(...dark);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.5);
      doc.text(ex.name, cols[0], y + 5.5);
      doc.setTextColor(...muted);
      doc.text(capitalize(ex.muscle), cols[1], y + 5.5);
      doc.setTextColor(...dark);
      doc.text(String(ex.sets), cols[2], y + 5.5);
      doc.text(ex.reps, cols[3], y + 5.5);
      doc.setFontSize(7.5);
      doc.setTextColor(...muted);
      doc.text(ex.rir ?? '', cols[4], y + 5.5);
      y += 8;
    });

    y += 6;
  });

  // Progression plan
  if (y > 240) { doc.addPage(); y = 20; }
  doc.setTextColor(...dark);
  doc.setFontSize(13);
  doc.setFont('helvetica', 'bold');
  doc.text('Progression Plan', margin, y);
  y += 8;

  program.progression.forEach(p => {
    if (y > 270) { doc.addPage(); y = 20; }
    doc.setFillColor(...accent);
    doc.circle(margin + 2, y + 2, 2, 'F');
    doc.setTextColor(...accent);
    doc.setFontSize(9);
    doc.setFont('helvetica', 'bold');
    doc.text(`Week ${p.week}`, margin + 7, y + 3.5);
    doc.setTextColor(...dark);
    doc.setFont('helvetica', 'normal');
    const lines = doc.splitTextToSize(p.focus, W - margin * 2 - 50);
    doc.text(lines, margin + 35, y + 3.5);
    y += lines.length * 5 + 4;
  });

  // Footer
  doc.setFillColor(...accent);
  doc.rect(0, 290, W, 8, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(8);
  doc.setFont('helvetica', 'normal');
  doc.text('Smart Gym Program Builder  •  Always consult a professional before starting a new program.', W / 2, 295, { align: 'center' });

  doc.save(`gym-program-${program.split}.pdf`);
}

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}
