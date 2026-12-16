import { defaultEndDate, hasEnded } from '../utils/date';

test('a new election ends in the future', () => {
  expect(hasEnded(defaultEndDate())).toBe(false);
  expect(hasEnded('2020-01-01T10:00')).toBe(true);
});
