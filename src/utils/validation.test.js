import { validateStudent, averageScore } from './validation';

test('validates name and score range', () => {
  expect(validateStudent('Noa', '90')).toBeNull();
  expect(validateStudent('  ', '90')).toMatch(/name/);
  expect(validateStudent('Noa', '101')).toMatch(/score/);
  expect(validateStudent('Noa', '')).toMatch(/score/);
});

test('average score', () => {
  expect(averageScore([])).toBe(0);
  expect(averageScore([{ score: 80 }, { score: 90 }])).toBe(85);
});
