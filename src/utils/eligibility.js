import { hasEnded } from './date';

export function checkEligibility(voter, election, alreadyVoted) {
  if (!voter) return { ok: false, message: 'You are not registered as a voter.' };
  if (voter.accountStatus === 'Blocked') return { ok: false, message: 'Your account is blocked.' };
  if (voter.kycStatus !== 'Verified') return { ok: false, message: 'Your registration is not approved by the admin yet.' };
  if (election.status !== 'Active' || hasEnded(election.endDate)) return { ok: false, message: 'This election is not open for voting.' };
  if (alreadyVoted) return { ok: false, message: 'You have already voted in this election.' };
  return { ok: true, message: 'You are eligible to vote.' };
}
