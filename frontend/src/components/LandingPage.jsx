import React from 'react';

const LandingPage = ({ onStart }) => {
  return (
    <div className="landing-container">
 
      <div className="landing-hero">
        <div className="hero-text">
          <h1>Build Your Dream Portfolio with <span>AI</span></h1>
          <p>
            No coding required. Just enter your details, or upload your resume, 
            and let our AI generate a professional website for you in seconds.
          </p>
          <button className="cta-btn" onClick={onStart}>Create Portfolio Now 🚀</button>
        </div>
        <div className="hero-image">
     
          <img 
            src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
            alt="Web Development" 
          />
        </div>
      </div>


      <div className="features-section">
        <h2>Why Choose Us?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="icon">📄</div>
            <h3>Resume to Website</h3>
            <p>Upload your CV and watch it turn into a website instantly.</p>
          </div>
          <div className="feature-card">
            <div className="icon">⚡</div>
            <h3>Instant Live Preview</h3>
            <p>See changes in real-time as you type or edit your details.</p>
          </div>
          <div className="feature-card">
            <div className="icon">🎨</div>
            <h3>Modern Designs</h3>
            <p>Choose from professional templates tailored for developers.</p>
          </div>
        </div>
      </div>

      <footer className="landing-footer">
        <p>© 2025 PortfolioMaker. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default LandingPage;