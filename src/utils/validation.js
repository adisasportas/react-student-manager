/** Returns an error message, or null when the name and score are valid. */
export function validateStudent(name, score) {
  if (!name.trim()) return 'Please enter a student name';
  const value = Number(score);
  if (score === '' || !Number.isFinite(value) || value < 0 || value > 100) {
    return 'Please enter a valid score between 0 and 100';
  }
  return null;
}

export function averageScore(students) {
  if (students.length === 0) return 0;
  return students.reduce((sum, s) => sum + s.score, 0) / students.length;
}
