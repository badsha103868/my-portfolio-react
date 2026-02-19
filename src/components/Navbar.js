import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useDarkMode } from '../App';

const Navbar = () => {
  const { darkMode, setDarkMode } = useDarkMode();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: 'smooth'
      });
      closeMenu();
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''} fixed top-0 w-full ${darkMode ? 'bg-gray-900' : 'bg-white'} bg-opacity-90 backdrop-blur-sm z-50 py-4 shadow-md transition-all duration-300 ${scrolled ? 'py-2 shadow-lg' : 'py-4'}`}>
        <div className="container mx-auto px-4 flex justify-between items-center">
          <motion.div 
            className={`text-xl font-bold ${darkMode ? 'text-blue-400' : 'text-blue-600'}`}
            whileHover={{ scale: 1.1, y: -2 }}
            transition={{ type: 'spring', stiffness: 300 }}
          >
            <a href="#home" onClick={(e) => { e.preventDefault(); scrollToSection('home'); }}>BADSHA</a>
          </motion.div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            <motion.a 
              href="#home" 
              className={`nav-link ${darkMode ? 'text-gray-300 hover:text-blue-400' : 'text-gray-700 hover:text-blue-600'} font-medium transition-colors duration-300 link-professional`}
              onClick={(e) => { e.preventDefault(); scrollToSection('home'); }}
              whileHover={{ y: -2, scale: 1.05 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              Home
            </motion.a>
            <motion.a 
              href="#about" 
              className={`nav-link ${darkMode ? 'text-gray-300 hover:text-blue-400' : 'text-gray-700 hover:text-blue-600'} font-medium transition-colors duration-300 link-professional`}
              onClick={(e) => { e.preventDefault(); scrollToSection('about'); }}
              whileHover={{ y: -2, scale: 1.05 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              About
            </motion.a>
            <motion.a 
              href="#skills" 
              className={`nav-link ${darkMode ? 'text-gray-300 hover:text-blue-400' : 'text-gray-700 hover:text-blue-600'} font-medium transition-colors duration-300 link-professional`}
              onClick={(e) => { e.preventDefault(); scrollToSection('skills'); }}
              whileHover={{ y: -2, scale: 1.05 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              Skills
            </motion.a>
            <motion.a 
              href="#projects" 
              className={`nav-link ${darkMode ? 'text-gray-300 hover:text-blue-400' : 'text-gray-700 hover:text-blue-600'} font-medium transition-colors duration-300 link-professional`}
              onClick={(e) => { e.preventDefault(); scrollToSection('projects'); }}
              whileHover={{ y: -2, scale: 1.05 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              Projects
            </motion.a>
            <motion.a 
              href="#contact" 
              className={`nav-link ${darkMode ? 'text-gray-300 hover:text-blue-400' : 'text-gray-700 hover:text-blue-600'} font-medium transition-colors duration-300 link-professional`}
              onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }}
              whileHover={{ y: -2, scale: 1.05 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              Contact
            </motion.a>
          </div>
          
          {/* Desktop Dark Mode Toggle */}
          <div className="hidden md:flex items-center">
            <motion.button 
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2 rounded-full ${darkMode ? 'text-yellow-300' : 'text-gray-700'}`}
              whileHover={{ scale: 1.1, rotate: 5 }}
              whileTap={{ scale: 0.9 }}
            >
              {darkMode ? '☀️' : '🌙'}
            </motion.button>
          </div>
          
          {/* Dark Mode Toggle and Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-2">
            <motion.button 
              onClick={() => setDarkMode(!darkMode)}
              className={`p-1 rounded-full ${darkMode ? 'text-yellow-300' : 'text-gray-700'}`}
              whileHover={{ scale: 1.1, rotate: 5 }}
              whileTap={{ scale: 0.9 }}
            >
              {darkMode ? '☀️' : '🌙'}
            </motion.button>
            <motion.button 
              onClick={toggleMenu}
              className={`text-gray-700 focus:outline-none ${darkMode ? 'text-gray-300' : ''}`}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <svg 
                className={`w-6 h-6 transition-transform ${isMenuOpen ? 'rotate-90' : ''}`} 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24" 
                xmlns="http://www.w3.org/2000/svg"
              >
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </motion.button>
          </div>
        </div>
        
        {/* Mobile Menu */}
        <div className={`md:hidden fixed top-16 left-0 w-full ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-lg transition-all duration-300 ease-in-out ${isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}>
          <div className="container mx-auto px-4 py-4 flex flex-col space-y-4">
            <motion.a 
              href="#home" 
              className={`block py-2 ${darkMode ? 'text-gray-300 hover:text-blue-400' : 'text-gray-700 hover:text-blue-600'} font-medium transition-colors duration-300 link-professional`} 
              onClick={(e) => { e.preventDefault(); scrollToSection('home'); closeMenu(); }}
              whileHover={{ x: 5, scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              Home
            </motion.a>
            <motion.a 
              href="#about" 
              className={`block py-2 ${darkMode ? 'text-gray-300 hover:text-blue-400' : 'text-gray-700 hover:text-blue-600'} font-medium transition-colors duration-300 link-professional`} 
              onClick={(e) => { e.preventDefault(); scrollToSection('about'); closeMenu(); }}
              whileHover={{ x: 5, scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              About
            </motion.a>
            <motion.a 
              href="#skills" 
              className={`block py-2 ${darkMode ? 'text-gray-300 hover:text-blue-400' : 'text-gray-700 hover:text-blue-600'} font-medium transition-colors duration-300 link-professional`} 
              onClick={(e) => { e.preventDefault(); scrollToSection('skills'); closeMenu(); }}
              whileHover={{ x: 5, scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              Skills
            </motion.a>
            <motion.a 
              href="#projects" 
              className={`block py-2 ${darkMode ? 'text-gray-300 hover:text-blue-400' : 'text-gray-700 hover:text-blue-600'} font-medium transition-colors duration-300 link-professional`} 
              onClick={(e) => { e.preventDefault(); scrollToSection('projects'); closeMenu(); }}
              whileHover={{ x: 5, scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              Projects
            </motion.a>
            <motion.a 
              href="#contact" 
              className={`block py-2 ${darkMode ? 'text-gray-300 hover:text-blue-400' : 'text-gray-700 hover:text-blue-600'} font-medium transition-colors duration-300 link-professional`} 
              onClick={(e) => { e.preventDefault(); scrollToSection('contact'); closeMenu(); }}
              whileHover={{ x: 5, scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              Contact
            </motion.a>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;