import { useEffect, useState } from 'react';

const API = 'http://localhost:5000';

function RecruiterDashboard() {
  const [form, setForm] = useState({
    title: '',
    company: '',
    location: '',
    type: 'Full-time',
    description: '',
    skills: '',
  });

  const [jobs, setJobs] = useState([]);
  const [selectedJob, setSelectedJob] = useState(null);
  const [applications, setApplications] = useState([]);
  const [message, setMessage] = useState('');

  const token = localStorage.getItem('token');

  let user = null;
  try {
    user = JSON.parse(localStorage.getItem('user'));
  } catch {
    user = null;
  }

  async function loadJobs() {
    try {
      const response = await fetch(`${API}/api/jobs`);
      if (!response.ok) throw new Error('Could not load jobs');

      const data = await response.json();

      setJobs(
        data.filter(job => {
          const recruiterId = job.postedBy?._id || job.postedBy;
          const possibleUserIds = [user?._id, user?.id]
  .filter(Boolean)
  .map(String);

console.log("Job:", job.title);
console.log("Recruiter ID:", recruiterId);
console.log("Logged-in IDs:", possibleUserIds);
console.log("IDs match:", possibleUserIds.includes(String(recruiterId)));

return possibleUserIds.includes(String(recruiterId));
        })
      );
    } catch (error) {
      setMessage(error.message);
    }
  }

  useEffect(() => {
    loadJobs();
  }, []);

  function change(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function postJob(e) {
    e.preventDefault();
    setMessage('');

    try {
      const response = await fetch(`${API}/api/jobs`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Could not post job');
      }

      setMessage('Job posted successfully!');
      setForm({
        title: '',
        company: '',
        location: '',
        type: 'Full-time',
        description: '',
        skills: '',
      });

      await loadJobs();
    } catch (error) {
      setMessage(error.message);
    }
  }

  async function viewApplicants(job) {
    try {
      const response = await fetch(`${API}/api/applications/job/${job._id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Could not load applicants');
      }

      setSelectedJob(job);
      setApplications(data);
    } catch (error) {
      setMessage(error.message);
    }
  }

  async function updateStatus(applicationId, status) {
    try {
      const response = await fetch(
        `${API}/api/applications/${applicationId}/status`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ status }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Status update failed');
      }

      setMessage('Application status updated!');
      if (selectedJob) await viewApplicants(selectedJob);
    } catch (error) {
      setMessage(error.message);
    }
  }

  async function deleteJob(jobId) {
    if (!window.confirm('Delete this job?')) return;

    try {
      const response = await fetch(`${API}/api/jobs/${jobId}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Delete failed');
      }

      setMessage('Job deleted!');
      setSelectedJob(null);
      setApplications([]);
      await loadJobs();
    } catch (error) {
      setMessage(error.message);
    }
  }

  return (
    <div style={{ padding: '30px', maxWidth: '950px', margin: 'auto' }}>
      <h1>Recruiter Dashboard</h1>

      <h2>Post a New Job</h2>

      <form onSubmit={postJob}>
        <input
          name="title"
          placeholder="Job Title"
          value={form.title}
          onChange={change}
          required
        />

        <input
          name="company"
          placeholder="Company"
          value={form.company}
          onChange={change}
          required
        />

        <input
          name="location"
          placeholder="Location"
          value={form.location}
          onChange={change}
          required
        />

        <select name="type" value={form.type} onChange={change}>
          <option>Full-time</option>
          <option>Part-time</option>
          <option>Internship</option>
        </select>

        <input
          name="skills"
          placeholder="Skills (React, Node.js, etc.)"
          value={form.skills}
          onChange={change}
        />

        <textarea
          name="description"
          placeholder="Job Description"
          value={form.description}
          onChange={change}
          rows="4"
          required
        />

        <button type="submit">Post Job</button>
      </form>

      <p role="status">{message}</p>

      <h2>My Posted Jobs</h2>

      {jobs.length === 0 && <p>No jobs posted yet.</p>}

      {jobs.map(job => (
        <div
          key={job._id}
          style={{
            border: '1px solid #ddd',
            padding: '15px',
            margin: '15px 0',
            borderRadius: '8px',
          }}
        >
          <h3>{job.title}</h3>
          <p>
            {job.company} - {job.location}
          </p>
          <button onClick={() => viewApplicants(job)}>View Applicants</button>{' '}
          <button onClick={() => deleteJob(job._id)}>Delete Job</button>
        </div>
      ))}

      {selectedJob && (
        <div>
          <h2>Applicants for {selectedJob.title}</h2>

          {applications.length === 0 && <p>No applications yet.</p>}

          {applications.map(application => (
            <div
              key={application._id}
              style={{
                border: '1px solid #ddd',
                padding: '15px',
                margin: '10px 0',
              }}
            >
              <h3>{application.applicant?.name}</h3>
              <p>Email: {application.applicant?.email}</p>
              <p>Skills: {application.applicant?.skills?.join(', ')}</p>
              <p>Cover Note: {application.coverNote}</p>

              {application.applicant?.resumeUrl && (
                <p>
                  <a
                    href={`${API}${application.applicant.resumeUrl}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    View Resume
                  </a>
                </p>
              )}

              <label>Application Status: </label>
              <select
                value={application.status}
                onChange={e => updateStatus(application._id, e.target.value)}
              >
                <option>Applied</option>
                <option>Reviewed</option>
                <option>Shortlisted</option>
                <option>Rejected</option>
              </select>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default RecruiterDashboard;





