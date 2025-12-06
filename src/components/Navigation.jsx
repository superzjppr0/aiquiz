import React from 'react';
import { useI18n } from '../i18n';

const Navigation = ({ currentPage, setCurrentPage, isDarkMode, setIsDarkMode, lang, setLang, searchQuery, setSearchQuery }) => {
  const { t } = useI18n();
  const [userAvatar, setUserAvatar] = React.useState(null);
  const [isLoggedIn, setIsLoggedIn] = React.useState(false);
  const [isSearchExpanded, setIsSearchExpanded] = React.useState(false);
  const searchInputRef = React.useRef(null);

  React.useEffect(() => {
    const user = localStorage.getItem('user');
    const userId = localStorage.getItem('userId');
    const storedAvatar = localStorage.getItem('userAvatar');
    
    if (user && userId) {
      const parsed = JSON.parse(user);
      // Ưu tiên load từ localStorage.userAvatar, fallback sang parsed.avatar
      setUserAvatar(storedAvatar || parsed.avatar);
      setIsLoggedIn(true);
    } else {
      setIsLoggedIn(false);
    }
  }, [currentPage]);

  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('userId');
    localStorage.removeItem('userAvatar');
    setIsLoggedIn(false);
    setUserAvatar(null);
    setCurrentPage('home');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand" onClick={() => setCurrentPage('home')}>
          <i className="bi bi-lightning-charge-fill"></i>
          <span>QuizMaker</span>
        </div>

        <div className="navbar-center">
          <button 
            className={`nav-link ${currentPage === 'home' ? 'active' : ''}`}
            onClick={() => setCurrentPage('home')}
          >
            <i className="bi bi-search"></i>
            {t('Community')}
          </button>
          <div className={`search-quiz-container ${isSearchExpanded ? 'expanded' : ''}`}>
            <button 
              className={`nav-link search-trigger ${currentPage === 'dashboard' ? 'active' : ''}`}
              onClick={() => {
                if (!isSearchExpanded) {
                  setIsSearchExpanded(true);
                  setTimeout(() => searchInputRef.current?.focus(), 100);
                } else {
                  setCurrentPage('dashboard');
                }
              }}
              onMouseEnter={() => {
                if (!isSearchExpanded) {
                  setIsSearchExpanded(true);
                  setTimeout(() => searchInputRef.current?.focus(), 100);
                }
              }}
            >
              <i className="bi bi-search"></i>
              {!isSearchExpanded && <span>{t('SearchQuiz') || 'Search Quiz'}</span>}
            </button>
            {isSearchExpanded && (
              <input
                ref={searchInputRef}
                type="text"
                className="search-input"
                placeholder={t('SearchSavedQuizzes') || 'Search saved quizzes...'}
                value={searchQuery || ''}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  if (currentPage !== 'dashboard') {
                    setCurrentPage('dashboard');
                  }
                }}
                onBlur={() => {
                  if (!searchQuery) {
                    setTimeout(() => setIsSearchExpanded(false), 200);
                  }
                }}
              />
            )}
          </div>
          <button 
            className={`nav-link ${currentPage === 'results' ? 'active' : ''}`}
            onClick={() => setCurrentPage('results')}
          >
            <i className="bi bi-graph-up"></i>
            {t('MyResults') || 'My Results'}
          </button>
        </div>

        <div className="navbar-actions">
          <button 
            className="btn-theme-toggle"
            onClick={() => setIsDarkMode(!isDarkMode)}
            title={isDarkMode ? 'Light mode' : 'Dark mode'}
          >
            <i className={`bi ${isDarkMode ? 'bi-sun-fill' : 'bi-moon-fill'}`}></i>
          </button>
          <div className="language-selector">
            <button className="btn-language" title={t('Language')}>
              <i className="bi bi-translate"></i>
            </button>
            <div className="language-dropdown">
              <button onClick={() => setLang('en')} className={lang === 'en' ? 'active' : ''}>
                <span className="flag">🇬🇧</span> English
              </button>
              <button onClick={() => setLang('vi')} className={lang === 'vi' ? 'active' : ''}>
                <span className="flag">🇻🇳</span> Tiếng Việt
              </button>
              <button onClick={() => setLang('ja')} className={lang === 'ja' ? 'active' : ''}>
                <span className="flag">🇯🇵</span> 日本語
              </button>
              <button onClick={() => setLang('zh')} className={lang === 'zh' ? 'active' : ''}>
                <span className="flag">🇨🇳</span> 中文
              </button>
            </div>
          </div>
          <button 
            className="btn btn-primary"
            onClick={() => setCurrentPage('create')}
          >
            <i className="bi bi-plus-lg"></i>
            {t('CreateActivityCTA')}
          </button>
          <button className="btn-upgrade">
            {t('Upgrade')}
          </button>
          {!isLoggedIn ? (
            <>
              <button className="btn-signin" onClick={() => setCurrentPage('login')}>
                {t('SignIn')}
              </button>
              <button className="btn-signup" onClick={() => setCurrentPage('register')}>
                {t('SignUp')}
              </button>
            </>
          ) : (
            <div className="account-dropdown-container">
              <button className="btn-user" title={t('MyProfile')}>
                {userAvatar ? (
                  <img src={userAvatar} alt="Profile" style={{width: '32px', height: '32px', borderRadius: '50%', objectFit: 'cover'}} />
                ) : (
                  <i className="bi bi-person-circle"></i>
                )}
              </button>
              <div className="account-dropdown">
                <button onClick={() => setCurrentPage('profile')}>
                  <i className="bi bi-person"></i> {t('MyProfile')}
                </button>
                <button onClick={() => setCurrentPage('dashboard')}>
                  <i className="bi bi-file-earmark-text"></i> {t('MyActivities')}
                </button>
                <button onClick={() => setCurrentPage('results')}>
                  <i className="bi bi-graph-up"></i> {t('MyResults')}
                </button>
                <div className="dropdown-divider"></div>
                <button onClick={handleLogout} className="logout-btn">
                  <i className="bi bi-box-arrow-right"></i> {t('Logout')}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
