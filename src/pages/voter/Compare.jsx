import React, { useState } from 'react';
import { useVoting } from '../../context/AppContext';

const fields = [
  ['name', 'Name'],
  ['party', 'Party / Affiliation'],
  ['qualification', 'Qualification'],
  ['experience', 'Experience'],
  ['manifesto', 'Manifesto'],
  ['promises', 'Campaign Promises'],
];

export default function Compare() {
  const { categories, candidates } = useVoting();
  const [election, setElection] = useState('');
  const [firstId, setFirstId] = useState('');
  const [secondId, setSecondId] = useState('');

  const options = candidates.filter((c) => c.category === election && c.status === 'Approved');
  const first = options.find((c) => c.id === firstId);
  const second = options.find((c) => c.id === secondId);

  function changeElection(event) {
    setElection(event.target.value);
    setFirstId('');
    setSecondId('');
  }

  function picker(label, value, setValue, otherId) {
    return (
      <select className="form-select" aria-label={label} value={value} onChange={(e) => setValue(e.target.value)}>
        <option value="">{label}</option>
        {options.map((c) => <option key={c.id} value={c.id} disabled={c.id === otherId}>{c.name}</option>)}
      </select>
    );
  }

  return (
    <section className="feature-page">
      <h1>Compare Candidates</h1>
      <div className="row">
        <select className="form-select" aria-label="Election" value={election} onChange={changeElection}>
          <option value="">Choose election</option>
          {categories.map((c) => <option key={c.id}>{c.name}</option>)}
        </select>
        {picker('First candidate', firstId, setFirstId, secondId)}
        {picker('Second candidate', secondId, setSecondId, firstId)}
      </div>
      {election && options.length < 2 && <p>This election needs at least two approved candidates.</p>}
      {first && second && (
        <div className="table-scroll">
          <table className="simple-table">
            <tbody>
              {fields.map(([key, label]) => (
                <tr key={key}>
                  <th scope="row">{label}</th>
                  <td>{first[key] || 'Not provided'}</td>
                  <td>{second[key] || 'Not provided'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
