import React from 'react';
import { motion } from 'framer-motion';
import { useDarkMode } from '../App';
import { FaCode, FaServer, FaTools, FaPuzzlePiece, FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs, FaDatabase, FaGithub, FaGitAlt, FaFire, FaRocket, FaMobileAlt, FaPalette, FaCheckCircle, FaCodeBranch, FaTerminal, FaCloud, FaGlobe, FaGithubSquare } from 'react-icons/fa';
import { IoLogoNodejs } from 'react-icons/io5';

const Skills = () => {
  const { darkMode } = useDarkMode();
  
  const frontendSkills = [
    'HTML', 'CSS', 'JavaScript', 'React', 'Tailwind CSS'
  ];

  const backendSkills = [
    'Node.js', 'Express.js', 'MongoDB'
  ];

  const toolsSkills = [
    'Git', 'GitHub', 'VS Code', 'Firebase', 'Netlify', 'Vercel'
  ];

  const otherSkills = [
    'C++', 'Responsive Design', 'UI/UX', 'Testing', 'Agile', 'Framer Motion'
  ];

  const getSkillIcon = (skill) => {
    const skillLower = skill.toLowerCase();
    if (skillLower.includes('html')) return <FaHtml5 className="inline mr-2 text-orange-500 text-xl" />;
    if (skillLower.includes('css')) return <FaCss3Alt className="inline mr-2 text-blue-500 text-xl" />;
    if (skillLower.includes('javascript') || skillLower.includes('js')) return <FaJs className="inline mr-2 text-yellow-500 text-xl" />;
    if (skillLower.includes('react')) return <FaReact className="inline mr-2 text-blue-400 text-xl" />;
    if (skillLower.includes('node')) return <IoLogoNodejs className="inline mr-2 text-green-500 text-xl" />;
    if (skillLower.includes('express')) return <FaServer className="inline mr-2 text-green-600 text-xl" />;
    if (skillLower.includes('mongo') || skillLower.includes('database')) return <FaDatabase className="inline mr-2 text-green-600 text-xl" />;
    if (skillLower.includes('git')) return <FaGitAlt className="inline mr-2 text-orange-600 text-xl" />;
    if (skillLower.includes('github')) return <FaGithub className="inline mr-2 text-gray-800 text-xl" />;
    if (skillLower.includes('vs code') || skillLower.includes('code')) return <FaCodeBranch className="inline mr-2 text-blue-600 text-xl" />;
    if (skillLower.includes('firebase')) return <FaFire className="inline mr-2 text-red-500 text-xl" />;
    if (skillLower.includes('netlify')) return <FaCloud className="inline mr-2 text-blue-400 text-xl" />;
    if (skillLower.includes('vercel')) return <FaGlobe className="inline mr-2 text-black text-xl" />;
    if (skillLower.includes('c++')) return <FaTerminal className="inline mr-2 text-blue-700 text-xl" />;
    if (skillLower.includes('ui') || skillLower.includes('ux')) return <FaPalette className="inline mr-2 text-pink-500 text-xl" />;
    if (skillLower.includes('mobile') || skillLower.includes('responsive')) return <FaMobileAlt className="inline mr-2 text-blue-600 text-xl" />;
    return <FaCheckCircle className="inline mr-2 text-green-500 text-xl" />;
  };

  const renderSkillCategory = (title, skills, color, icon) => (
    <div className="mb-12 p-6 rounded-xl transition-all duration-300 hover:shadow-xl" style={{
      background: darkMode ? 'linear-gradient(145deg, #1f2937, #111827)' : 'linear-gradient(145deg, #ffffff, #f9fafb)',
      boxShadow: darkMode ? '0 10px 25px rgba(0, 0, 0, 0.4)' : '0 5px 20px rgba(0, 0, 0, 0.08)',
      border: darkMode ? '1px solid #374151' : '1px solid #e5e7eb'
    }}>
      <div className="flex items-center mb-6">
        <div className={`p-3 rounded-full mr-4 ${darkMode ? 'bg-gray-800 text-blue-400' : 'bg-blue-50 text-blue-600'}`}>
          {icon}
        </div>
        <h3 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>
          {title}
        </h3>
      </div>
      <div className="flex flex-wrap gap-3">
        {skills.map((skill, index) => (
          <div 
            key={index} 
            className={`flex items-center font-medium py-2 px-4 rounded-full transition-all duration-300 transform hover:scale-105 ${darkMode ? 'bg-gray-700 text-blue-300 hover:bg-gray-600' : 'bg-white text-blue-800 hover:bg-blue-50'} border ${darkMode ? 'border-gray-600' : 'border-blue-200'} shadow-sm`}
          >
            {getSkillIcon(skill)}
            {skill}
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <section id="skills" className={`skills py-20 ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <div className="container mx-auto px-4">
        <motion.h2 
          className={`section-title text-4xl font-bold inline-block mx-auto mb-16 ${darkMode ? 'text-white' : 'text-black'}`}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          style={{ textShadow: darkMode ? '0 0 8px rgba(255, 255, 255, 0.5)' : '0 0 8px rgba(0, 0, 0, 0.3)' }}
        >
          SKILLS
        </motion.h2>
        <div className="max-w-5xl mx-auto">
          {renderSkillCategory('Frontend', frontendSkills, 'bg-blue-500', <FaCode className="text-blue-500 text-2xl" />)}
          {renderSkillCategory('Backend', backendSkills, 'bg-green-500', <FaServer className="text-green-500 text-2xl" />)}
          {renderSkillCategory('Tools & Others', toolsSkills, 'bg-purple-500', <FaTools className="text-purple-500 text-2xl" />)}
          {renderSkillCategory('Other', otherSkills, 'bg-yellow-500', <FaPuzzlePiece className="text-yellow-500 text-2xl" />)}
        </div>
      </div>
    </section>
  );
};

export default Skills;