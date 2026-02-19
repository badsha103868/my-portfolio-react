import React from 'react';
import { useDarkMode } from '../App';

const Footer = () => {
  const { darkMode } = useDarkMode();

  return (
    <footer className={`py-8 mt-16 ${darkMode ? 'bg-gray-900' : 'bg-gray-100'}`}>
      <div className="container mx-auto px-4">
        <div className="text-center">
          <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>© 2023 MD BADSHA GOLDER. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;