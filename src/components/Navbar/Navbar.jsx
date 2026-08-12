import React from 'react';
import { Brain, LayoutDashboard, Compass, Moon, Sun, Plus, FileText } from 'lucide-react';
import './Navbar.css';

const Navbar = ({ activePage, setActivePage, theme, toggleTheme, onNewMap }) => {
  return (
    <header className="app-navbar">
      <div className="navbar-left">
        <div className="navbar-logo" onClick={() => setActivePage('dashboard')}>
          <div className="logo-icon-bg">
            <Brain className="logo-icon" size={24} />
          </div>
          <div className="logo-text-group">
            <span className="logo-title">Mind Mapping Studio</span>
            <span className="logo-badge">PRO</span>
          </div>
        </div>

        <nav className="navbar-links">
          <button
            className={`nav-item ${activePage === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActivePage('dashboard')}
          >
            <LayoutDashboard size={18} />
            <span>Dashboard</span>
          </button>
          <button
            className={`nav-item ${activePage === 'templates' ? 'active' : ''}`}
            onClick={() => setActivePage('templates')}
          >
            <Compass size={18} />
            <span>Templates</span>
          </button>
        </nav>
      </div>

      <div className="navbar-right">
        <button className="btn-new-map" onClick={onNewMap}>
          <Plus size={18} />
          <span>New Mind Map</span>
        </button>

        <button className="btn-theme-toggle" onClick={toggleTheme} title="Toggle Dark/Light Mode">
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>
    </header>
  );
};

export default Navbar;
