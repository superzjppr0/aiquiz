import React, { useState } from 'react';
import { useI18n } from '../i18n';

const Sidebar = ({ currentPage, setCurrentPage, isOpen, setIsOpen, isScrolled }) => {
  const { t } = useI18n();
  const menuItems = [
    { id: 'home', label: t('Home'), icon: 'bi-house-fill' },
    { id: 'game', label: t('Game'), icon: 'bi-controller' },
    { id: 'play', label: 'Library', icon: 'bi-book-fill' },
    { id: 'search', label: t('SearchActivity'), icon: 'bi-search' },
    { id: 'dashboard', label: t('Dashboard'), icon: 'bi-graph-up' },
    { id: 'create', label: t('CreateActivity'), icon: 'bi-plus-circle-fill' },
    { id: 'results', label: t('Results'), icon: 'bi-bar-chart-fill' },
    { id: 'community', label: t('Community'), icon: 'bi-people-fill' },
    { id: 'admin', label: t('AdminPanel') || 'Admin', icon: 'bi-shield-lock-fill' },
    { id: 'profile', label: t('MyProfile'), icon: 'bi-person-circle' },
  ];

  return (
    <aside className={`sidebar ${isOpen ? 'open' : 'collapsed'} ${isScrolled ? 'scrolled' : ''}`}>
      <div className="sidebar-header">
        <button
          className="sidebar-toggle"
          onClick={() => setIsOpen(!isOpen)}
          title={isOpen ? 'Collapse sidebar' : 'Expand sidebar'}
        >
          <i className={`bi ${isOpen ? 'bi-chevron-left' : 'bi-chevron-right'}`}></i>
        </button>
      </div>

      <nav className="sidebar-menu">
        {menuItems.map(item => (
          <button
            key={item.id}
            className={`sidebar-item ${currentPage === item.id ? 'active' : ''}`}
            onClick={() => setCurrentPage(item.id)}
            title={!isOpen ? item.label : ''}
          >
            <i className={`bi ${item.icon}`}></i>
            {isOpen && <span>{item.label}</span>}
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        <button 
          className={`sidebar-item sidebar-item-ai ${currentPage === 'ai' ? 'active' : ''}`}
          onClick={() => setCurrentPage('ai')}
          title={!isOpen ? t('AICreate') : ''}
        >
          <i className="bi bi-cpu-fill"></i>
          {isOpen && <span>{t('AICreate')}</span>}
          {isOpen && <i className="bi bi-stars ai-sparkle"></i>}
        </button>
        <button className="sidebar-item" title={!isOpen ? t('Settings') : ''}>
          <i className="bi bi-gear-fill"></i>
          {isOpen && <span>{t('Settings')}</span>}
        </button>
        <button className="sidebar-item" title={!isOpen ? t('Help') : ''}>
          <i className="bi bi-question-circle-fill"></i>
          {isOpen && <span>{t('Help')}</span>}
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
