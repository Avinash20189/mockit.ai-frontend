import React from 'react';
import { Sparkles, Sun, Moon, Wand2, LayoutDashboard, Layers } from 'lucide-react';

export default function Navbar({ activePage, setActivePage, theme, toggleTheme, toggleProfileDropdown, user }) {
  return (
    <div className="floating-nav-wrapper">
      <nav className="floating-nav">
        <div className="nav-brand" onClick={() => setActivePage('studio')}>
          <div className="logo-icon">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <span className="logo-text">
            MockIt <span className="gradient-text">AI</span>
          </span>
        </div>

        <div className="nav-links">
          <button
            className={`nav-link ${activePage === 'studio' ? 'active' : ''}`}
            onClick={() => setActivePage('studio')}
          >
            <Wand2 className="w-4 h-4" />
            <span>Studio</span>
          </button>

          <button
            className={`nav-link ${activePage === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActivePage('dashboard')}
          >
            <LayoutDashboard className="w-4 h-4" />
            <span>Dashboard</span>
          </button>

          <button
            className={`nav-link ${activePage === 'flashcards' ? 'active' : ''}`}
            onClick={() => setActivePage('flashcards')}
          >
            <Layers className="w-4 h-4" />
            <span>Flashcards</span>
          </button>
        </div>

        <div className="nav-actions">
          <button className="icon-btn" onClick={toggleTheme} title="Toggle theme">
            {theme === 'dark' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
          </button>

          <div
            className="user-avatar"
            onClick={(e) => {
              e.stopPropagation();
              toggleProfileDropdown();
            }}
            title="Profile & Settings"
          >
            {user?.initials || 'JS'}
          </div>
        </div>
      </nav>
    </div>
  );
}
