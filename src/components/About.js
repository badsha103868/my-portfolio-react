import React from 'react';
import { motion } from 'framer-motion';
import { useDarkMode } from '../App';

const About = () => {
  const { darkMode } = useDarkMode();

  return (
    <section id="about" className={`about py-20 ${darkMode ? 'bg-gray-900 text-white' : 'bg-white text-gray-800'}`}>
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <motion.h2 
            className={`section-title text-4xl font-bold inline-block ${darkMode ? 'text-white' : 'text-black'}`}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            style={{ textShadow: darkMode ? '0 0 8px rgba(255, 255, 255, 0.5)' : '0 0 8px rgba(0, 0, 0, 0.3)' }}
          >
            ABOUT ME
          </motion.h2>
        </div>
        
        <div className="flex flex-col lg:flex-row items-center gap-12 max-w-6xl mx-auto">
          <div className="lg:w-1/3 flex justify-center">
            <div className="relative">
              <div className="w-64 h-64 rounded-full overflow-hidden border-4 border-blue-500 shadow-xl">
                <img 
                  src="https://i.ibb.co/yn8PQPBf/Beauty-Plus-IMAGE-ENHANCER-1767424333049.png" 
                  alt="MD BADSHA GOLDER" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
          
          <div className={`lg:w-2/3 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
            <h3 className="text-2xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-600">Full Stack Developer</h3>
            <p className="leading-relaxed text-lg mb-4">
              I'm MD BADSHA GOLDER, a dedicated Full Stack Developer with a passion for creating beautiful, responsive web applications. I specialize in frontend development using React, JavaScript, HTML, CSS, and Tailwind CSS, while also having experience with backend technologies like Node.js, Express.js, and MongoDB. My expertise includes building fully responsive real-world web applications, implementing authentication systems, and managing CRUD operations.
            </p>
            <p className="leading-relaxed text-lg">
              I'm passionate about continuous learning, solving complex problems, and creating user-friendly interfaces. My goal is to contribute to impactful projects that make a difference.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div>
                <span className={`${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Problem Solving</span>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 bg-purple-500 rounded-full mr-2"></div>
                <span className={`${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Team Collaboration</span>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 bg-teal-500 rounded-full mr-2"></div>
                <span className={`${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Continuous Learning</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className={`mt-16 max-w-4xl mx-auto ${darkMode ? 'bg-gray-800' : 'bg-gray-100'} p-6 rounded-xl`}>
          <h3 className={`text-2xl font-bold mb-6 text-center ${darkMode ? 'text-white' : 'text-black'}`}>Education</h3>
          <div className="space-y-6">
            <div className={`p-4 rounded-lg ${darkMode ? 'bg-gray-700' : 'bg-white'} shadow`}>
              <h4 className="text-xl font-bold">Bsc (Hons) Geography and Environmental Science</h4>
              <p className="font-semibold">2021 - Present (4th Year)</p>
              <p className="font-semibold">Govt. Brajalal College, Khulna</p>
            </div>
            
            <div className={`p-4 rounded-lg ${darkMode ? 'bg-gray-700' : 'bg-white'} shadow`}>
              <h4 className="text-xl font-bold">HSC (Science)</h4>
              <p className="font-semibold">R.K.B.K HarishChandra Collegiate Institution</p>
              <p className="text-gray-600"></p>
            </div>
            
            <div className={`p-4 rounded-lg ${darkMode ? 'bg-gray-700' : 'bg-white'} shadow`}>
              <h4 className="text-xl font-bold">SSC (Science)</h4>
              <p className="font-semibold">R.K.B.K Harishchandra Collegiate Institution</p>
              <p className="text-gray-600"></p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;