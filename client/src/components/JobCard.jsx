function JobCard({ job, onApply }) {
  return (
    <div style={{
      border: '1px solid #ddd',
      borderRadius: '10px',
      padding: '20px',
      marginTop: '15px'
    }}>
      <h3>{job.title}</h3>

      <p><strong>Company:</strong> {job.company}</p>
      <p><strong>Location:</strong> {job.location}</p>
      <p><strong>Type:</strong> {job.type}</p>
      <p><strong>Description:</strong> {job.description}</p>

      <p>
        <strong>Skills:</strong>{' '}
        {job.skillsRequired?.join(', ') || 'Not specified'}
      </p>

      <button
        type="button"
        onClick={() => onApply(job)}
        style={{
          backgroundColor: '#2563eb',
          color: 'white',
          padding: '10px 20px',
          border: 'none',
          borderRadius: '6px',
          cursor: 'pointer'
        }}
      >
        Apply Now
      </button>
    </div>
  );
}

export default JobCard;
