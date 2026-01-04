import React, { useState } from 'react';

const ContactPage = () => {

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

 
const handleChange = (e) => {
  setFormData({ ...formData, [e.target.name]: e.target.value });
};

const handleSubmit = (e) => {
  e.preventDefault();
  alert("Message Sent Successfully! ✉️");

  
  setFormData({ name: '', email: '', message: '' });
};

  return (
    <div style={{ padding: '50px 20px', maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
      
      <h2 style={{ color: '#2d3748', marginBottom: '10px' }}>📬 Get in Touch</h2>
      <p style={{ color: '#718096', marginBottom: '30px' }}>Have any questions? Send me a message!</p>

      <form onSubmit={handleSubmit} style={{ background: 'white', padding: '30px', borderRadius: '10px', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }}>
        
        {/* Name Input */}
        <div style={{ marginBottom: '15px', textAlign: 'left' }}>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold', color: '#4a5568' }}>Name</label>
          <input 
            type="text" 
            name="name"
            placeholder="Your Name" 
            value={formData.name}
            onChange={handleChange}
            required
            style={{ width: '100%', padding: '12px', border: '1px solid #cbd5e0', borderRadius: '5px' }}
          />
        </div>

        {/* Email Input */}
        <div style={{ marginBottom: '15px', textAlign: 'left' }}>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold', color: '#4a5568' }}>Email</label>
          <input 
            type="email" 
            name="email"
            placeholder="Your Email" 
            value={formData.email}
            onChange={handleChange}
            required
            style={{ width: '100%', padding: '12px', border: '1px solid #cbd5e0', borderRadius: '5px' }}
          />
        </div>

        {/* Message Input */}
        <div style={{ marginBottom: '20px', textAlign: 'left' }}>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold', color: '#4a5568' }}>Message</label>
          <textarea 
            name="message"
            placeholder="Write your message here..." 
            rows="4"
            value={formData.message}
            onChange={handleChange}
            required
            style={{ width: '100%', padding: '12px', border: '1px solid #cbd5e0', borderRadius: '5px', fontFamily: 'inherit' }}
          />
        </div>

        {/* Send Button */}
        <button 
          type="submit" 
          style={{ 
            width: '100%', 
            padding: '12px', 
            background: '#6c63ff', 
            color: 'white', 
            border: 'none', 
            borderRadius: '5px', 
            fontSize: '1.1rem', 
            fontWeight: 'bold', 
            cursor: 'pointer',
            transition: 'background 0.3s'
          }}
          onMouseOver={(e) => e.target.style.background = '#5a52d5'}
          onMouseOut={(e) => e.target.style.background = '#6c63ff'}
        >
          Send Message 🚀
        </button>

      </form>
    </div>
  );
};

export default ContactPage;