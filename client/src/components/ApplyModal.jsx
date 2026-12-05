import { useState } from 'react';

function ApplyModal({ job, onClose, onSuccess }) {
  const [coverNote, setCoverNote] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
const [isError, setIsError] = useState(false);

  if (!job) {
    return null;
  }

  async function handleApply(e) {
    e.preventDefault();

    const token = localStorage.getItem('token');

    if (!token) {
      setMessage('Please login first.');
      return;
    }

    setLoading(true);
    setIsError(false);
    setMessage('');

    try {
      const response = await fetch(
        `http://localhost:5000/api/applications/apply/${job._id}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            coverNote: coverNote,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Application failed');
      }

      setMessage('Application submitted successfully!');
      setCoverNote('');

      if (onSuccess) {
        onSuccess(data);
      }
    } catch (error) {
      setIsError(true);
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        backgroundColor: 'rgba(0,0,0,0.5)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 1000,
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Apply for job"
        style={{
          backgroundColor: 'white',
          padding: '30px',
          borderRadius: '10px',
          width: '90%',
          maxWidth: '450px',
        }}
      >
        <h2>Apply for {job.title}</h2>

        <p>Company: {job.company}</p>

        <form onSubmit={handleApply}>
          <label>Cover Note</label>

          <textarea
            value={coverNote}
            onChange={e => setCoverNote(e.target.value)}
            placeholder="Write why you are suitable for this job..."
            rows="5"
            style={{
              width: '100%',
              padding: '10px',
              marginTop: '10px',
              boxSizing: 'border-box',
            }}
          />

          <div
            style={{
              display: 'flex',
              gap: '10px',
              marginTop: '15px',
            }}
          >
            <button
              type="submit"
              disabled={loading}
              style={{
                backgroundColor: '#1677ff',
                color: 'white',
                padding: '10px 15px',
                border: 'none',
                borderRadius: '5px',
              }}
            >
              {loading ? 'Applying...' : 'Submit Application'}
            </button>

            <button
              type="button"
              onClick={onClose}
              style={{
                padding: '10px 15px',
              }}
            >
              Cancel
            </button>
          </div>
        </form>

        {message && (
  <p
    role={isError ? "alert" : "status"}
    style={{
      color: isError ? "#b91c1c" : "#15803d",
      backgroundColor: isError ? "#fef2f2" : "#f0fdf4",
      padding: "12px",
      borderRadius: "6px",
      marginTop: "15px",
      fontWeight: "bold"
    }}
  >
    {message}
  </p>
)}
      </div>
    </div>
  );
}

export default ApplyModal;

