import { checkEligibility } from '../utils/eligibility';

const voter = { kycStatus: 'Verified', accountStatus: 'Active' };
const election = { status: 'Active', endDate: '2099-01-01T10:00' };

test('allows a verified voter and blocks a second vote', () => {
  expect(checkEligibility(voter, election, false).ok).toBe(true);
  expect(checkEligibility(voter, election, true).message).toMatch(/already voted/);
  expect(checkEligibility(undefined, election, false).ok).toBe(false);
});
