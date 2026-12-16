import React, { useMemo } from 'react';
import { useVoting } from '../../context/AppContext';

export default function AdminAnalytics() {
  const { categories, candidates, voters } = useVoting();

  const totals = useMemo(() => {
    let votes = 0;
    for (const election of categories) votes += election.totalVotes || 0;
    let voted = 0;
    for (const voter of voters) {
      if (voter.votingStatus === 'Voted') voted += 1;
    }
    let turnout = 0;
    if (voters.length > 0) turnout = Math.round((voted / voters.length) * 100);
    const active = categories.filter((c) => c.status === 'Active').length;
    return { votes, turnout, active };
  }, [categories, voters]);

  const cards = [
    ['Registered voters', voters.length],
    ['Candidates', candidates.length],
    ['Elections', categories.length],
    ['Active elections', totals.active],
    ['Votes cast', totals.votes],
    ['Voter turnout', totals.turnout + '%'],
  ];

  return (
    <section className="feature-page">
      <h1>Election Analytics</h1>
      <div className="stat-grid">
        {cards.map(([label, value]) => (
          <div className="box" key={label}><p>{label}</p><h2>{value}</h2></div>
        ))}
      </div>
      {categories.map((election) => (
        <article className="box" key={election.id}>
          <h3>{election.name}: {election.totalVotes || 0} votes</h3>
          {candidates.filter((c) => c.category === election.name && c.status === 'Approved').map((c) => (
            <label key={c.id}>
              {c.name}: {c.votes || 0}
              <progress value={c.votes || 0} max={election.totalVotes || 1} />
            </label>
          ))}
        </article>
      ))}
    </section>
  );
}
