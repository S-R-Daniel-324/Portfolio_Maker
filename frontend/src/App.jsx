import React, { useState } from 'react';
import './styles/main.css';
import Navbar from './components/Navbar';
import LandingPage from './components/LandingPage';
import AuthPage from './components/AuthPage';
import AboutPage from './components/AboutPage';
import ContactPage from './components/ContactPage';
import UserInputForm from './components/UserInputForm';
import PortfolioTemplate from './components/PortfolioTemplate';
import AdminDashboard from './components/AdminDashboard';


function App() {
  const [currentView, setCurrentView] = useState('landing');
  const [isAdmin, setIsAdmin] = useState(false);

 
  const [userData, setUserData] = useState({
    name: '', role: '', about: '', email: '', linkedin: '',
    skills: '', project1Title: '', project1Desc: '',
    project2Title: '', project2Desc: '', image: null
  });
 

  const handleNavigate = (view) => {
    setCurrentView(view);
  };


  const handleLoginSuccess = (email, isAdminStatus) => {
    if (isAdminStatus) {
      setIsAdmin(true);
      setCurrentView('admin');
    } else {
      setIsAdmin(false);
      setCurrentView('editor');
    }
  };

  const handleLogout = () => {
    setIsAdmin(false);
    setCurrentView('landing');
    setUserData({
      name: '', role: '', about: '', email: '', linkedin: '',
      skills: '', project1Title: '', project1Desc: '',
      project2Title: '', project2Desc: '', image: null
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUserData(prev => ({ ...prev, [name]: value }));
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setUserData(prev => ({ ...prev, image: URL.createObjectURL(file) }));
    }
  };

  return (
    <div className="app-container">
      {currentView !== 'editor' && currentView !== 'admin' && <Navbar onNavigate={handleNavigate} />}

      {currentView === 'landing' && <LandingPage onStart={() => setCurrentView('auth')} />}
      {currentView === 'about' && <AboutPage />}
      {currentView === 'contact' && <ContactPage />}
      {currentView === 'auth' && <AuthPage onLogin={handleLoginSuccess} />}

      {currentView === 'admin' && isAdmin && (
        <AdminDashboard onLogout={handleLogout} />
      )}

      
      {currentView === 'editor' && !isAdmin && (
        <div style={{ display: 'flex', width: '100%', minHeight: '100vh' }}>
          
       
          <div style={{ 
              width: '450px', 
              background: '#ffffff', 
              borderRight: '1px solid #e0e0e0', 
              overflowY: 'auto',
              padding: '20px',
              height: '100vh',
              position: 'sticky',
              top: 0
          }}>
            <button 
              className="back-btn" 
              onClick={() => setCurrentView('landing')}
              style={{
                marginBottom: '20px', 
                padding: '8px 16px', 
                cursor: 'pointer', 
                border: '1px solid #ccc', 
                background: 'white', 
                borderRadius: '4px',
                fontSize: '0.9rem'
              }}
            >
              ← Back Home
            </button>
            
            <UserInputForm 
              userData={userData} 
              handleChange={handleChange}
              handleImageUpload={handleImageUpload}
            />
          </div>

         
          <div style={{ 
              flex: 1, 
              background: '#eef2f6',
              padding: '40px', 
              overflowY: 'auto',
              height: '100vh'
          }}>
            
            <div style={{ maxWidth: '800px', margin: '0 auto' }}>
              <PortfolioTemplate userData={userData} />
            </div>
            
          </div>
        </div>
      )}
    </div>
  );
}

export default App;