import { Link } from 'react-router-dom';

function PublicProfile() {
  return (
    <div style={{ padding: '40px', textAlign: 'center' }}>
      <h1>Student Public Portfolio</h1>

      <p>
        Public student portfolios will be displayed here when the public profile
        API is added.
      </p>

      <Link to="/jobs">
        <button>Explore Jobs</button>
      </Link>
    </div>
  );
}

export default PublicProfile;
