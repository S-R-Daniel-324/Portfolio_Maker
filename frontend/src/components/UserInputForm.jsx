import React, { useState } from 'react';

const UserInputForm = ({ userData, handleChange, handleImageUpload }) => {

  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    setLoading(true);
    try {
      const response = await fetch('http://localhost:3000/users', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
      });

      if (response.ok) {
        alert('Data Saved to Database 🎉');
      } else {
        alert('Failed to save data.');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Error connecting to backend.');
    }
    setLoading(false);
  };

  const styles = {
    card: {
      background: '#fff',
      padding: '20px',
      borderRadius: '12px',
      boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
      marginBottom: '20px',
      border: '1px solid #f0f0f0'
    },
    header: {
      borderBottom: '2px solid #6c63ff',
      paddingBottom: '10px',
      marginBottom: '20px',
      color: '#2d3748',
      fontSize: '1.2rem',
      fontWeight: 'bold'
    },
    label: {
      display: 'block',
      fontWeight: '600',
      marginBottom: '8px',
      color: '#4a5568',
      fontSize: '0.95rem'
    },
    input: {
      width: '100%',
      padding: '12px',
      border: '1px solid #e2e8f0',
      borderRadius: '8px',
      fontSize: '1rem',
      marginBottom: '15px',
      outline: 'none',
      fontFamily: 'inherit'
    }
  };

  return (
    <div style={{ padding: '10px' }}>
      
      {/* Page Title */}
      <div style={{ textAlign: 'center', marginBottom: '30px' }}>
        <h2 style={{ color: '#2d3748', marginBottom: '5px' }}>🚀 Build Your Portfolio</h2>
        <p style={{ color: '#718096' }}>Fill in the details and save to database.</p>
      </div>

      {/* Personal Details Section */}
      <div style={styles.card}>
        <h3 style={styles.header}>👤 Personal Details</h3>

        <div>
          <label style={styles.label}>Profile Picture</label>
          <input 
            type="file" 
            accept="image/*" 
            onChange={handleImageUpload} 
            style={{ ...styles.input, padding: '8px', background: '#f7fafc' }}
          />
        </div>

        <div>
          <label style={styles.label}>Full Name</label>
          <input 
            type="text" name="name" 
            value={userData.name || ''} onChange={handleChange} 
            placeholder="e.g. John Doe"
            style={styles.input}
          />
        </div>

        <div>
          <label style={styles.label}>Job Title / Role</label>
          <input 
            type="text" name="role" 
            value={userData.role || ''} onChange={handleChange} 
            placeholder="e.g. Full Stack Developer"
            style={styles.input}
          />
        </div>

        <div>
          <label style={styles.label}>About You</label>
          <textarea 
            name="about" 
            value={userData.about || ''} onChange={handleChange} 
            placeholder="Write a short professional bio..."
            rows="3"
            style={{ ...styles.input, fontFamily: 'inherit' }}
          />
        </div>
      </div>

      {/* Skills Section */}
      <div style={styles.card}>
        <h3 style={styles.header}>⚡ Skills</h3>
        <div>
          <label style={styles.label}>Add Skills (Comma separated)</label>
          <input 
            type="text" name="skills" 
            value={userData.skills || ''} onChange={handleChange} 
            placeholder="React, NestJS, MongoDB, Docker..."
            style={styles.input}
          />
        </div>
      </div>

      {/* Projects Section */}
      <div style={styles.card}>
        <h3 style={styles.header}>📂 Featured Projects</h3>
        
        {/* Project 1 */}
        <div style={{ marginBottom: '20px', background: '#f8fafc', padding: '15px', borderRadius: '8px' }}>
          <label style={{...styles.label, color: '#5a67d8'}}>Project 1</label>
          <input 
            type="text" name="project1Title" 
            value={userData.project1Title || ''} onChange={handleChange} 
            placeholder="Project Name"
            style={styles.input}
          />
          <textarea 
            name="project1Desc" 
            value={userData.project1Desc || ''} onChange={handleChange} 
            placeholder="Brief description..." 
            rows="2"
            style={{ ...styles.input, marginBottom: 0 }}
          />
        </div>

        {/* Project 2 */}
        <div style={{ background: '#f8fafc', padding: '15px', borderRadius: '8px' }}>
          <label style={{...styles.label, color: '#5a67d8'}}>Project 2</label>
          <input 
            type="text" name="project2Title" 
            value={userData.project2Title || ''} onChange={handleChange} 
            placeholder="Project Name"
            style={styles.input}
          />
          <textarea 
            name="project2Desc" 
            value={userData.project2Desc || ''} onChange={handleChange} 
            placeholder="Brief description..." 
            rows="2"
            style={{ ...styles.input, marginBottom: 0 }}
          />
        </div>
      </div>

      {/* Contact Section */}
      <div style={styles.card}>
        <h3 style={styles.header}>📬 Contact Links</h3>
        <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
          <div style={{ flex: 1, minWidth: '200px' }}>
            <label style={styles.label}>Email Address</label>
            <input 
              type="email" name="email" 
              value={userData.email || ''} onChange={handleChange} 
              placeholder="john@example.com"
              style={styles.input}
            />
          </div>
          <div style={{ flex: 1, minWidth: '200px' }}>
            <label style={styles.label}>LinkedIn URL</label>
            <input 
              type="text" name="linkedin" 
              value={userData.linkedin || ''} onChange={handleChange} 
              placeholder="https://linkedin.com/in/..."
              style={styles.input}
            />
          </div>
        </div>
      </div>

      {/* Save Button */}
      <button 
        onClick={handleSave}
        disabled={loading}
        style={{
          width: '100%',
          padding: '16px',
          background: loading ? '#cbd5e0' : 'linear-gradient(to right, #6c63ff, #5a52d5)',
          color: 'white',
          border: 'none',
          borderRadius: '10px',
          fontSize: '1.1rem',
          fontWeight: 'bold',
          cursor: loading ? 'not-allowed' : 'pointer',
          boxShadow: '0 4px 15px rgba(108, 99, 255, 0.4)',
          marginBottom: '50px',
          transition: 'transform 0.2s'
        }}
        onMouseOver={(e) => !loading && (e.currentTarget.style.transform = 'translateY(-2px)')}
        onMouseOut={(e) => !loading && (e.currentTarget.style.transform = 'translateY(0)')}
      >
        {loading ? 'Saving to Database... ⏳' : 'Save to Database 💾'}
      </button>

    </div>
  );
};

export default UserInputForm;