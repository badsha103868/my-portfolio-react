import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useDarkMode } from '../App';

const Projects = () => {
  const { darkMode } = useDarkMode();
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = [
    {
      id: 1,
      title: 'ContestHub',
      description: 'Contest Hub is a modern contest management platform where users can participate in contests, track their performance, and win prizes. The platform provides both user and admin dashboards, ensuring smooth contest management and participation experience. The site is fully responsive and works seamlessly on mobile, tablet, and desktop.',
      image: 'https://i.ibb.co/VYbHRmH1/Contest-hub.png',
      technologies: ['React', 'Node', 'MongoDB', 'Tailwind', 'JS'],
      liveLink: 'https://contest-hub-d2b82.web.app/',
      githubLink: 'https://github.com/badsha103868/contest-hub-client-a11',
      challenges: 'Implementing real-time contest tracking and ensuring seamless performance across different devices while maintaining data consistency between user and admin dashboards.',
      improvements: 'Add more advanced analytics features, implement AI-based performance recommendations, and enhance the mobile app experience with a dedicated native application.',
      type: 'Full Stack'
    },
    {
      id: 2,
      title: 'Krishi Farm (Full stack)',
      description: 'Krishi Farm is a modern agriculture-focused web application where users can explore, manage, and trade crops efficiently. The platform is designed to help farmers, buyers, and agricultural experts connect through a seamless digital experience. Features include user role-based dashboard and crop management system.',
      image: 'https://i.ibb.co/fdpPC2tK/krishi-farm.png',
      technologies: ['React', 'Node', 'MongoDB', 'Express', 'Tailwind', 'JS'],
      liveLink: 'https://krishi-farm-a10-client.netlify.app/',
      githubLink: 'https://github.com/badsha103868/krishi-farm-a10-client',
      challenges: 'Implementing role-based access control, managing complex crop data relationships, and ensuring secure user authentication for different user types.',
      improvements: 'Add more advanced analytics for crop performance, implement a recommendation system for crop selection, and enhance the mobile app experience.',
      type: 'Full Stack'
    },
    {
      id: 3,
      title: 'GreenNEst',
      description: 'Green Nest Project is your go-to platform for bringing nature indoors. We help users discover and buy indoor plants tailored to their personal preferences, space, and lifestyle. By combining convenience with greenery, we make it easy for everyone to create a healthier, more vibrant living space. Our mission is to inspire a love for plants while promoting a sustainable and eco-friendly lifestyle.',
      image: 'https://i.ibb.co/5xT57VP2/Green-nest.png',
      technologies: ['React', 'Tailwind', 'JS'],
      liveLink: 'https://my-green-nest-web-a09.netlify.app/',
      githubLink: 'https://github.com/badsha103868/my-green-nest-a09',
      challenges: 'Creating an intuitive user interface for plant discovery, implementing a responsive design that works across all devices, and optimizing for fast loading times with large image galleries.',
      improvements: 'Add plant care reminder features, integrate with plant care APIs, and implement a personalization algorithm based on user preferences.',
      type: 'Frontend'
    }
  ];

  const openProjectDetails = (project) => {
    setSelectedProject(project);
  };

  const closeProjectDetails = () => {
    setSelectedProject(null);
  };

  return (
    <section id="projects" className={`projects py-20 ${darkMode ? 'bg-gray-900' : 'bg-white'}`}>
      <div className="container mx-auto px-4">
        <motion.h2 
          className={`section-title text-4xl font-bold inline-block mx-auto mb-16 ${darkMode ? 'text-white' : 'text-black'}`}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          style={{ textShadow: darkMode ? '0 0 8px rgba(255, 255, 255, 0.5)' : '0 0 8px rgba(0, 0, 0, 0.3)' }}
        >
          PROJECTS
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {projects.map((project) => (
            <div key={project.id} className={`project-card ${darkMode ? 'bg-gray-800' : 'bg-card'} shadow-card rounded-xl overflow-hidden transition-all duration-300 card-hover ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
              <div className="project-image">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-48 object-cover transition-transform duration-500 hover:scale-110"
                />
              </div>
              <div className={`project-info p-6 ${darkMode ? 'text-white' : 'text-gray-800'}`}>
                <div className="flex justify-between items-start mb-2">
                  <h3 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-black'} mb-0`}>{project.title}</h3>
                  <span className={`text-xs px-3 py-1 rounded-full ${darkMode ? 'bg-gradient-to-r from-blue-900 to-purple-900 text-blue-200' : 'bg-gradient-to-r from-blue-100 to-purple-100 text-blue-800'} font-medium`}>
                    {project.type}
                  </span>
                </div>
                <p className={`${darkMode ? 'text-gray-300' : 'text-gray-600'} mb-4`}>
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, techIndex) => (
                    <span key={techIndex} className={`text-sm font-medium px-3 py-1 rounded-full ${darkMode ? 'bg-gradient-to-r from-blue-900/50 to-purple-900/50 text-blue-200 border border-blue-700' : 'bg-gradient-to-r from-blue-100/50 to-purple-100/50 text-blue-800 border border-blue-200'} border`}>
                      {tech}
                    </span>
                  ))}
                </div>
                <button 
                  className="btn-professional bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white px-6 py-2 rounded-lg font-medium transition-colors duration-300"
                  onClick={() => openProjectDetails(project)}
                >
                  View More Details
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Project Details Modal */}
        {selectedProject && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className={`rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto ${darkMode ? 'bg-gray-800 text-white' : 'bg-white text-gray-800'}`}>
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <h3 className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-black'}`}>{selectedProject.title}</h3>
                  <button 
                    onClick={closeProjectDetails}
                    className={`text-2xl ${darkMode ? 'text-gray-300 hover:text-white' : 'text-gray-500 hover:text-gray-700'}`}
                  >
                    &times;
                  </button>
                </div>
                
                <img 
                  src={selectedProject.image} 
                  alt={selectedProject.title} 
                  className="w-full h-64 object-cover rounded-lg mb-6"
                />
                
                <p className={`text-lg ${darkMode ? 'text-gray-300' : 'text-gray-700'} mb-6 ${darkMode ? 'text-white' : 'text-gray-700'}`}>
                  {selectedProject.description}
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-black'} mb-3`}>Technologies Used</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.technologies.map((tech, index) => (
                        <span key={index} className={`font-medium px-3 py-1 rounded-full ${darkMode ? 'bg-blue-900 text-blue-200' : 'bg-blue-100 text-blue-800'}`}>
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h4 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-black'} mb-3`}>Links</h4>
                    <div className="flex flex-col gap-2">
                      <a 
                        href={selectedProject.liveLink} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className={`${darkMode ? 'text-blue-400 hover:text-blue-300' : 'text-blue-600 hover:text-blue-800'} underline`}
                      >
                        Live Project Link
                      </a>
                      <a 
                        href={selectedProject.githubLink} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className={`${darkMode ? 'text-blue-400 hover:text-blue-300' : 'text-blue-600 hover:text-blue-800'} underline`}
                      >
                        GitHub Repository
                      </a>
                    </div>
                  </div>
                  
                  <div>
                    <h4 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-black'} mb-3`}>Challenges Faced</h4>
                    <p className={`${darkMode ? 'text-gray-300' : 'text-gray-700'} ${darkMode ? 'text-white' : 'text-gray-700'}`}>
                      {selectedProject.challenges}
                    </p>
                  </div>
                  
                  <div>
                    <h4 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-black'} mb-3`}>Future Improvements</h4>
                    <p className={`${darkMode ? 'text-gray-300' : 'text-gray-700'} ${darkMode ? 'text-white' : 'text-gray-700'}`}>
                      {selectedProject.improvements}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;