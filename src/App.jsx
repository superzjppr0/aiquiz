import React, { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import Navigation from './components/Navigation';
import Sidebar from './components/Sidebar';
import HomePage from './pages/HomePage';
import CreatePage from './pages/CreatePage';
import Dashboard from './pages/Dashboard';
import GamePage from './pages/GamePage';
import PlayQuizPage from './pages/PlayQuizPage';
import QuestionGenerator from './pages/QuestionGenerator';
import Login from './pages/Login';
import Register from './pages/Register';
import MyProfile from './pages/MyProfile';
import UsersPage from './pages/UsersPage';
import TestBackendConnection from './pages/TestBackendConnection';
import AdminPage from './pages/AdminPage';
import { I18nProvider } from './i18n';
import Footer from './components/Footer';
import ChatWidget from './components/ChatWidget';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [lang, setLang] = useState('en');
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [quizData, setQuizData] = useState({
    title: '',
    description: '',
    image: null,
    questions: []
  });

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Nếu scroll xuống và scroll > 100px
      if (currentScrollY > 100) {
        setIsScrolled(true);
        if (currentScrollY > lastScrollY) {
          setIsSidebarOpen(false); // Thu nhỏ sidebar khi scroll xuống
        }
      } else {
        setIsScrolled(false);
      }
      
      lastScrollY = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Handle /dev route
  useEffect(() => {
    const path = window.location.pathname;
    if (path === '/dev') {
      setCurrentPage('dev');
    }
  }, []);

  return (
    <I18nProvider lang={lang}>
    <div className={`app-wrapper ${isDarkMode ? 'dark-mode' : ''}`}>
      <Navigation
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        isDarkMode={isDarkMode}
        setIsDarkMode={setIsDarkMode}
        lang={lang}
        setLang={setLang}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />
      
      <div className="main-layout">
        <Sidebar 
          currentPage={currentPage} 
          setCurrentPage={setCurrentPage}
          isOpen={isSidebarOpen}
          setIsOpen={setIsSidebarOpen}
          isScrolled={isScrolled}
        />
        
        <main className={`main-content ${!isSidebarOpen ? 'collapsed' : ''}`}>
          {/* Public pages - no login required */}
          {currentPage === 'home' && <HomePage setCurrentPage={setCurrentPage} />}
          {currentPage === 'community' && <HomePage setCurrentPage={setCurrentPage} />}
          {currentPage === 'login' && <Login setCurrentPage={setCurrentPage} />}
          {currentPage === 'register' && <Register setCurrentPage={setCurrentPage} />}
          
          {/* Protected pages - require login */}
          {currentPage === 'create' && (
            localStorage.getItem('userId') ? (
              <CreatePage 
                quizData={quizData} 
                setQuizData={setQuizData}
                setCurrentPage={setCurrentPage}
              />
            ) : (
              <div style={{padding: '40px', textAlign: 'center'}}>
                <h2>🔒 Login Required</h2>
                <p>Please login to create quizzes</p>
                <button className="btn btn-primary" onClick={() => setCurrentPage('login')}>Login</button>
              </div>
            )
          )}
          {currentPage === 'game' && (
            localStorage.getItem('userId') ? <GamePage /> : <Login setCurrentPage={setCurrentPage} />
          )}
          {currentPage === 'play' && (
            localStorage.getItem('userId') ? (
              <PlayQuizPage 
                setCurrentPage={setCurrentPage}
                setEditQuizData={setQuizData}
              />
            ) : (
              <Login setCurrentPage={setCurrentPage} />
            )
          )}
          {currentPage === 'ai' && (
            localStorage.getItem('userId') ? <QuestionGenerator /> : <Login setCurrentPage={setCurrentPage} />
          )}
          {currentPage === 'profile' && (
            localStorage.getItem('userId') ? <MyProfile /> : <Login setCurrentPage={setCurrentPage} />
          )}
          {currentPage === 'dashboard' && (
            localStorage.getItem('userId') ? <Dashboard setCurrentPage={setCurrentPage} searchQuery={searchQuery} /> : <Login setCurrentPage={setCurrentPage} />
          )}
          {currentPage === 'search' && (
            localStorage.getItem('userId') ? <UsersPage /> : <Login setCurrentPage={setCurrentPage} />
          )}
          {currentPage === 'results' && (
            localStorage.getItem('userId') ? <TestBackendConnection /> : <Login setCurrentPage={setCurrentPage} />
          )}
          {currentPage === 'admin' && (
            localStorage.getItem('userId') ? <AdminPage /> : <Login setCurrentPage={setCurrentPage} />
          )}
          {currentPage === 'dev' && (
            localStorage.getItem('userId') ? <AdminPage /> : <Login setCurrentPage={setCurrentPage} />
          )}
        </main>
      </div>

      <Footer className={!isSidebarOpen ? 'collapsed' : ''} lang={lang} setLang={setLang} />
      <ChatWidget />
    </div>
    </I18nProvider>
  );
}

export default App;
