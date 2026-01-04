import React from 'react';

const AboutPage = () => {
  return (
    <div className="about-page-container">

      <div className="about-hero">
        <h1>Building the Future of <br /> <span>Portfolios</span></h1>
        <p>We are on a mission to help developers showcase their skills without the hassle of coding a website from scratch.</p>
      </div>

      <div className="about-content">
        <div className="about-text">
          <h2>Who We Are</h2>
          <p>
            PortfolioMaker is an AI-driven platform designed for students, developers, and creative professionals. 
            We understand that writing code for your own site can be time-consuming when you should be focusing on your projects.
          </p>
          <p>
            Our tool analyzes your resume logic and builds a sleek, responsive website instantly. 
            It's simple, fast, and completely free for beginners.
          </p>
          
          <div className="stats-grid">
            <div className="stat-box">
              <h3>100%</h3>
              <p>Free to Use</p>
            </div>
            <div className="stat-box">
              <h3>24/7</h3>
              <p>Available</p>
            </div>
          </div>
        </div>

        <div className="about-image">
          <img 
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
            alt="Team working" 
          />
        </div>
      </div>
    </div>
  );
};

export default AboutPage;


//srd33842_db_user
//EhRDXyWJhIeroYZB

//mongodb+srv://srd33842_db_user:EhRDXyWJhIeroYZB@portfolio.8rugmzx.mongodb.net/?appName=Portfolio