import React from 'react';

const PortfolioTemplate = ({ userData }) => {
  
  
  const skillsList = userData.skills 
    ? userData.skills.split(',').map(skill => skill.trim()).filter(skill => skill !== '') 
    : [];

  return (
    <div style={{ padding: '20px', fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif", color: '#2d3748' }}>
      
      {/* Header Section */}
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        {userData.image && (
          <img 
            src={userData.image} 
            alt="Profile" 
            style={{ width: '150px', height: '150px', borderRadius: '50%', objectFit: 'cover', border: '4px solid #e2e8f0', marginBottom: '15px' }}
          />
        )}
        <h1 style={{ margin: '0', fontSize: '2.5rem', color: '#2b6cb0' }}>{userData.name || 'Your Name'}</h1>
        <h3 style={{ margin: '10px 0', color: '#718096', fontWeight: '400' }}>{userData.role || 'Job Title'}</h3>
        
        <div style={{ marginTop: '10px', fontSize: '0.9rem' }}>
          {userData.email && <span style={{ marginRight: '15px' }}>📧 {userData.email}</span>}
          {userData.linkedin && <a href={userData.linkedin} target="_blank" rel="noreferrer" style={{ color: '#3182ce', textDecoration: 'none' }}>🔗 LinkedIn Profile</a>}
        </div>
      </div>

      {/* About Section */}
      <div style={{ marginBottom: '30px' }}>
        <h3 style={{ borderBottom: '3px solid #6c63ff', paddingBottom: '5px', display: 'inline-block', marginBottom: '15px' }}>
          About Me
        </h3>
        <p style={{ lineHeight: '1.6', color: '#4a5568', whiteSpace: 'pre-wrap' }}>
          {userData.about || 'Write something about yourself...'}
        </p>
      </div>

      {/* Skills Section (Updated Design) */}
      <div style={{ marginBottom: '30px' }}>
        <h3 style={{ borderBottom: '3px solid #6c63ff', paddingBottom: '5px', display: 'inline-block', marginBottom: '15px' }}>
          Skills
        </h3>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
          {skillsList.length > 0 ? (
            skillsList.map((skill, index) => (
              <span key={index} style={{
                background: '#4a5568', 
                color: 'white',         
                padding: '6px 14px',
                borderRadius: '20px',  
                fontSize: '0.9rem',
                fontWeight: '500',
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
              }}>
                {skill}
              </span>
            ))
          ) : (
            <p style={{ color: '#a0aec0', fontStyle: 'italic' }}>No skills added yet.</p>
          )}
        </div>
      </div>

      {/* Projects Section */}
      <div style={{ marginBottom: '30px' }}>
        <h3 style={{ borderBottom: '3px solid #6c63ff', paddingBottom: '5px', display: 'inline-block', marginBottom: '15px' }}>
          Projects
        </h3>
        
        <div style={{ marginBottom: '20px' }}>
          <h4 style={{ margin: '0 0 5px 0', color: '#2d3748', fontSize: '1.2rem' }}>
            {userData.project1Title || 'Project 1'}
          </h4>
          <p style={{ margin: '0', color: '#4a5568', lineHeight: '1.5' }}>
            {userData.project1Desc || 'Description of your first project...'}
          </p>
        </div>

        <div>
          <h4 style={{ margin: '0 0 5px 0', color: '#2d3748', fontSize: '1.2rem' }}>
            {userData.project2Title || 'Project 2'}
          </h4>
          <p style={{ margin: '0', color: '#4a5568', lineHeight: '1.5' }}>
            {userData.project2Desc || 'Description of your second project...'}
          </p>
        </div>
      </div>

    </div>
  );
};

export default PortfolioTemplate;