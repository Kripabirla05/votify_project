import React from 'react';
import { useAuth, useVoting } from '../../context/AppContext';
import { checkEligibility } from '../../utils/eligibility';

export default function Eligibility() {
  const { user } = useAuth();
  const { categories, voters, hasVotedCategory } = useVoting();
  const voter = voters.find((v) => v.email === user.email);

  return (
    <section className="feature-page">
      <h1>Eligibility Checker</h1>
      {categories.length === 0 && <p>No elections yet.</p>}
      {categories.map((election) => {
        const result = checkEligibility(voter, election, hasVotedCategory(election.name));
        return (
          <article className="box" key={election.id}>
            <h3>{election.name}</h3>
            <p>{result.ok ? '✅' : '❌'} {result.message}</p>
          </article>
        );
      })}
    </section>
  );
}
