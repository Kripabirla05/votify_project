import { validateDob, calculateAge } from '../utils/age';

test('validates date of birth input', () => {
  expect(validateDob('', 18)).toBe('Date of birth is required');
  expect(validateDob('2020-01-01', 18)).toMatch(/at least 18/);
  expect(validateDob('1995-01-01', 18)).toBeNull();
  expect(calculateAge('not-a-date')).toBeNull();
});
