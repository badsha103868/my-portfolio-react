import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useDarkMode } from '../App';

const Hero = () => {
  const { darkMode } = useDarkMode();
  const roles = ['Frontend Developer', 'MERN Stack Developer', 'Junior Web Developer'];
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(150);

  useEffect(() => {
    const currentRole = roles[currentRoleIndex];
    
    if (isDeleting) {
      // Deleting text
      if (currentText.length > 0) {
        const timeout = setTimeout(() => {
          setCurrentText(currentText.slice(0, -1));
        }, typingSpeed / 2);
        return () => clearTimeout(timeout);
      } else {
        // Finished deleting, move to next role
        setIsDeleting(false);
        setTypingSpeed(150);
        setCurrentRoleIndex((prevIndex) => (prevIndex + 1) % roles.length);
      }
    } else {
      // Typing text
      if (currentText.length < currentRole.length) {
        const timeout = setTimeout(() => {
          setCurrentText(currentRole.substring(0, currentText.length + 1));
        }, typingSpeed);
        return () => clearTimeout(timeout);
      } else {
        // Finished typing, wait then start deleting
        const timeout = setTimeout(() => {
          setIsDeleting(true);
          setTypingSpeed(100);
        }, 2000); // Wait 2 seconds before deleting
        return () => clearTimeout(timeout);
      }
    }
  }, [currentText, isDeleting, currentRoleIndex, roles, typingSpeed]);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="home" className={`hero min-h-screen flex items-center py-24 ${darkMode ? 'bg-gradient-to-br from-gray-900 to-gray-800' : 'bg-gradient-to-br from-blue-50 to-cyan-100'}`}>
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-12">
        <div className="hero-content text-center md:text-left flex-1">
          <motion.h1 
            className={`text-5xl md:text-6xl font-bold ${darkMode ? 'text-white' : 'text-black'} mb-4`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            style={{ textShadow: darkMode ? '0 0 10px rgba(255, 255, 255, 0.3)' : '0 0 10px rgba(0, 0, 0, 0.2)' }}
          >
            HI, I'M <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-600">MD BADSHA GOLDER</span>
          </motion.h1>
          <motion.h2 
            className={`text-2xl md:text-3xl font-semibold ${darkMode ? 'text-blue-400' : 'text-black'} mb-6`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.3 }}
          >
            {currentText}
            <span className={`ml-1 animate-pulse ${darkMode ? 'text-blue-400' : 'text-blue-600'}`}>|</span>
          </motion.h2>
          <p className={`text-xl ${darkMode ? 'text-gray-300' : 'text-gray-600'} mb-8 max-w-2xl`}>
            Creating beautiful, responsive web experiences with modern technologies
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <button 
              className="btn-professional bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white px-8 py-3 font-bold rounded-lg transition-all duration-300 transform hover:-translate-y-1 shadow-lg"
              onClick={() => scrollToSection('projects')}
            >
              View My Work
            </button>
            <button 
              className="btn-professional bg-gradient-to-r from-gray-700 to-gray-800 hover:from-gray-600 hover:to-gray-700 text-white font-bold py-3 px-8 rounded-lg transition-all duration-300 transform hover:-translate-y-1 shadow-lg border border-gray-600"
              onClick={() => {
                // Open Google Drive link for resume download
                window.open('https://drive.google.com/file/d/1q0aMxLQ3ORrb1_1bJvTuXuSp5n-lBnZ5/view?usp=drive_link', '_blank');
              }}
            >
              Download Resume
            </button>
          </div>
        </div>
        <div className="hero-image flex-1 flex justify-center">
          <div className="relative">
            <div className="w-64 h-64 md:w-80 md:h-80 rounded-full bg-white border-8 border-blue-500 flex items-center justify-center shadow-2xl overflow-hidden">
              <img 
                src="https://i.ibb.co/yn8PQPBf/Beauty-Plus-IMAGE-ENHANCER-1767424333049.png" 
                alt="MD BADSHA GOLDER" 
                className="w-full h-full object-cover rounded-full"
              />
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;