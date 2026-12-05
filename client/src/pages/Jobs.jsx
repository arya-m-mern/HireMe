import { useEffect, useState } from 'react';
import JobCard from '../components/JobCard';
import ApplyModal from '../components/ApplyModal';

function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState('');
  const [selectedJob, setSelectedJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function loadJobs() {
    setLoading(true);
    setError('');

    try {
      const response = await fetch(
        'http://localhost:5000/api/jobs',
        { cache: 'no-store' }
      );

      if (!response.ok) {
        throw new Error('Could not load jobs');
      }

      const data = await response.json();

      if (!Array.isArray(data)) {
        throw new Error('Invalid jobs response');
      }

      setJobs(data);
    } catch (err) {
      setError(err.message);
      setJobs([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadJobs();
  }, []);

  const filteredJobs = jobs.filter(job => {
    const keyword = search.trim().toLowerCase();

    return (
      (job.title || '').toLowerCase().includes(keyword) ||
      (job.company || '').toLowerCase().includes(keyword) ||
      (job.location || '').toLowerCase().includes(keyword)
    );
  });

  return (
    <div style={{
      maxWidth: '900px',
      margin: '30px auto',
      padding: '15px'
    }}>
      <h1>Available Jobs</h1>

      <p>Total Jobs: {jobs.length}</p>

      <input
        placeholder="Search by job, company or location"
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      <button onClick={loadJobs}>
        Refresh Jobs
      </button>

      {loading && <p>Loading jobs...</p>}

      {error && <p role="alert">{error}</p>}

      {!loading && !error && filteredJobs.length === 0 && (
        <p>No matching jobs available.</p>
      )}

      {filteredJobs.map(job => (
        <JobCard
          key={job._id}
          job={job}
          onApply={setSelectedJob}
        />
      ))}

      {selectedJob && (
        <ApplyModal
          job={selectedJob}
          onClose={() => setSelectedJob(null)}
          onSuccess={() => {
            alert('Application submitted successfully!');
            setSelectedJob(null);
          }}
        />
      )}
    </div>
  );
}

export default Jobs;
