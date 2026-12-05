import { useEffect, useState } from 'react';

const API = 'http://localhost:5000';

function Profile() {
  const [form, setForm] = useState({
    name: '',
    bio: '',
    location: '',
    skills: '',
    education: '',
    experience: '',
    github: '',
    linkedin: '',
  });

  const [resume, setResume] = useState(null);
  const [image, setImage] = useState(null);
  const [message, setMessage] = useState('');

  const token = localStorage.getItem('token');

  useEffect(() => {
    async function loadProfile() {
      try {
        const response = await fetch(`${API}/api/auth/me`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (!response.ok) throw new Error('Please login first');

        const result = await response.json();

        const user = result.user || result;

        setForm({
          name: user.name || '',
          bio: user.bio || '',
          location: user.location || '',
          skills: (user.skills || []).join(', '),
          education: Array.isArray(user.education) ? user.education.map(e => [e.degree, e.institute, e.year].filter(Boolean).join(', ')).join('; ') : (user.education || ''),
          experience: Array.isArray(user.experience) ? user.experience.map(e => [e.role, e.company, e.duration].filter(Boolean).join(', ')).join('; ') : (user.experience || ''),
          github: user.github || '',
          linkedin: user.linkedin || '',
        });
      } catch (error) {
        setMessage(error.message);
      }
    }

    if (token) loadProfile();
  }, [token]);

  function change(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function saveProfile(e) {
    e.preventDefault();

    try {
      const response = await fetch(`${API}/api/profile/update`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Update failed');
      }

      setMessage('Profile updated successfully!');
    } catch (error) {
      setMessage(error.message);
    }
  }

  async function uploadFile(file, field, endpoint) {
    if (!file) {
      setMessage('Please select a file first.');
      return;
    }

    const data = new FormData();
    data.append(field, file);

    try {
      const response = await fetch(`${API}${endpoint}`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: data,
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Upload failed');
      }

      setMessage('File uploaded successfully!');
    } catch (error) {
      setMessage(error.message);
    }
  }

  return (
    <div style={{ maxWidth: '650px', margin: '30px auto', padding: '20px' }}>
      <h1>My Student Portfolio</h1>

      <form onSubmit={saveProfile}>
        {[
          'name',
          'bio',
          'location',
          'skills',
          'education',
          'experience',
          'github',
          'linkedin',
        ].map(field => (
          <div key={field} style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', textTransform: 'capitalize' }}>
              {field}
            </label>

            {['bio', 'education', 'experience'].includes(field) ? (
              <textarea
                name={field}
                value={form[field]}
                onChange={change}
                rows="3"
                style={{ width: '100%' }}
              />
            ) : (
              <input
                name={field}
                value={form[field]}
                onChange={change}
                style={{ width: '100%' }}
              />
            )}
          </div>
        ))}

        <p>Enter skills separated by commas.</p>
        <button type="submit">Save Profile</button>
      </form>

      <hr />

      <h2>Upload Resume</h2>
      <input
        type="file"
        accept=".pdf,application/pdf"
        onChange={e => setResume(e.target.files[0])}
      />
      <button
        onClick={() => uploadFile(resume, 'resume', '/api/profile/resume')}
      >
        Upload Resume
      </button>

      <hr />

      <h2>Upload Profile Photo</h2>
      <input
        type="file"
        accept=".jpg,.jpeg,.png"
        onChange={e => setImage(e.target.files[0])}
      />
      <button
        onClick={() => uploadFile(image, 'profileImage', '/api/profile/image')}
      >
        Upload Photo
      </button>

      <p role="status">{message}</p>
    </div>
  );
}

export default Profile;


