import React from 'react';
import { Sun, Moon } from 'lucide-react';

const Header = ({ darkMode, setDarkMode }) => {
  return (
    <header className="header animate-fade-in">
      <div>
        <h1>To-Do List</h1>
        <p>Stay organized and productive</p>
      </div>
      <button 
        className="theme-toggle" 
        onClick={() => setDarkMode(!darkMode)}
        aria-label="Toggle dark mode"
      >
        {darkMode ? <Sun size={20} /> : <Moon size={20} />}
      </button>
    </header>
  );
};

export default Header;
