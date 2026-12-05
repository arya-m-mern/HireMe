import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

function StudentDashboard() {
  const [applications, setApplications] = useState([]);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadApplications() {
      try {
        const token = localStorage.getItem('token');

        const response = await fetch(
          'http://localhost:5000/api/applications/my',
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || 'Could not load applications');
        }

        setApplications(data);
      } catch (error) {
        setMessage(error.message);
      } finally {
        setLoading(false);
      }
    }

    loadApplications();
  }, []);

  return (
    <div style={{ padding: '30px', maxWidth: '900px', margin: 'auto' }}>
      <h1>Student Dashboard</h1>
      <p>Welcome to your HireMe dashboard.</p>
      <Link to="/profile">
        <button>Edit My Portfolio</button>
      </Link>{' '}
      <Link to="/jobs">
        <button>Browse Jobs</button>
      </Link>
      <h2>My Applications</h2>
      {loading && <p>Loading applications...</p>}
      {message && <p role="alert">{message}</p>}
      {!loading && !message && applications.length === 0 && (
        <p>You have not applied for any jobs yet.</p>
      )}
      {applications.map(application => (
        <div
          key={application._id}
          style={{
            border: '1px solid #ddd',
            padding: '20px',
            marginBottom: '15px',
            borderRadius: '8px',
          }}
        >
          <h3>{application.job?.title || 'Job unavailable'}</h3>
          <p>Company: {application.job?.company || 'N/A'}</p>
          <p>Location: {application.job?.location || 'N/A'}</p>
          <p>
            <strong>Status: {application.status}</strong>
          </p>
          <p>Cover Note: {application.coverNote || 'None'}</p>
        </div>
      ))}
    </div>
  );
}

export default StudentDashboard;
