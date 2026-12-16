import reducer, { voteCast, candidateApproved } from '../store/votingSlice';

const base = () => ({
  categories: [{ id: 'c1', name: 'President', totalVotes: 0 }],
  candidates: [{ id: 'k1', category: 'President', status: 'Pending', votes: 0 }],
  voters: [{ id: 'v1', votingStatus: 'Not Voted' }],
  voterHistory: [],
  announcements: [],
});

test('approving a candidate updates the category count', () => {
  const state = reducer(base(), candidateApproved('k1'));
  expect(state.candidates[0].status).toBe('Approved');
  expect(state.categories[0].candidatesCount).toBe(1);
});

test('casting a vote updates candidate, category, voter and history together', () => {
  const state = reducer(base(), voteCast({
    categoryName: 'President', candidateId: 'k1', voterId: 'v1', historyEntry: { id: 'h1' },
  }));
  expect(state.candidates[0].votes).toBe(1);
  expect(state.categories[0].totalVotes).toBe(1);
  expect(state.voters[0].votingStatus).toBe('Voted');
  expect(state.voterHistory).toHaveLength(1);
});
