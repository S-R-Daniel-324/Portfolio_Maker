import React, { useState } from 'react';

const AuthPage = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
   
    if (email === 'admin@gmail.com' && password === '123456') {
      onLogin(email, true); 
    } else {
     
      if (email.trim() !== '') {
        onLogin(email, false); 
      } else {
        alert("Please enter an email!");
      }
    }
  };

  return (
    <div style={{ 
      height: '100vh', 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center', 
      background: '#f4f6f8' 
    }}>
      <div style={{ 
        background: 'white', 
        padding: '40px', 
        borderRadius: '10px', 
        boxShadow: '0 4px 15px rgba(0,0,0,0.1)', 
        width: '350px',
        textAlign: 'center'
      }}>
        <h2 style={{ color: '#2d3748', marginBottom: '20px' }}>🔐 Login</h2>
        
        <form onSubmit={handleSubmit}>
          {/* Email Input */}
          <div style={{ marginBottom: '15px', textAlign: 'left' }}>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Email</label>
            <input 
              type="email" 
              placeholder="Enter your email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '5px' }}
              required
            />
          </div>

          {/* Password Input */}
          <div style={{ marginBottom: '20px', textAlign: 'left' }}>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Password</label>
            <input 
              type="password" 
              placeholder="Enter password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '5px' }}
            />
            <small style={{ color: '#888' }}>(User can type anything, Admin must perform specific pass)</small>
          </div>

          <button 
            type="submit" 
            style={{ 
              width: '100%', 
              padding: '12px', 
              background: '#6c63ff', 
              color: 'white', 
              border: 'none', 
              borderRadius: '5px', 
              fontSize: '1rem', 
              cursor: 'pointer' 
            }}
          >
            Login 🚀
          </button>
        </form>
      </div>
    </div>
  );
};

export default AuthPage;