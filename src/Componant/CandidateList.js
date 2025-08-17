  import Navbar from './Navbar';
  import '../Css/CandidateList.css';
  import { useState, useEffect } from 'react';

  const CandidateList = () => {
      const [candidates, setCandidates] = useState([]);
      const [error, setError] = useState('');

      useEffect(() => {
        fetch('http://localhost:5000/api/candidatelist')
        .then((response) => {
          if(!response.ok) {
              throw new Error('Failed to fetch candidate');
          }
          return response.json();
        })
        .then((data) => setCandidates(data))
        .catch((err) => setError(err.message));
      }, []);



    return (
      <div className='list'>
      <Navbar/>
        <h1 className='candidate_h1'>Candidate List</h1>
        {error && <p>{error}</p>}
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>phone</th>
              <th>Photo</th>
            </tr>
          </thead>

          <tbody>
            {candidates.map((candidate) =>{
              console.log(candidate.photo_path); // Debugging: Check if photo_path is correct
              return (
              <tr key={candidate.id}>
                <td>{candidate.id}</td>
                <td>{candidate.name}</td>
                <td>{candidate.email}</td>
                <td>{candidate.phone}</td>
                <td>
                <img 
                src={`http://localhost:5000/upload/${candidate.photo_path}`} 
                alt={`${candidate.name}'s photo`}
                style={{ width: '100px', height: '100px', objectFit: 'cover'}}
                 />

                 </td>
              </tr>
            );
            })}
          </tbody>
        </table>
      </div>
    );
  }

  export default CandidateList;
