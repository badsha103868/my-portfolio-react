import React from 'react';
import { motion } from 'framer-motion';
import { useDarkMode } from '../App';

const Contact = () => {
  const { darkMode } = useDarkMode();

  return (
    <section id="contact" className={`contact py-20 ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <div className="container mx-auto px-4">
        <motion.h2 
          className={`section-title text-4xl font-bold inline-block mx-auto mb-16 ${darkMode ? 'text-white' : 'text-black'}`}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          style={{ textShadow: darkMode ? '0 0 8px rgba(255, 255, 255, 0.5)' : '0 0 8px rgba(0, 0, 0, 0.3)' }}
        >
          CONTACT ME
        </motion.h2>
        
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h3 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-black'} mb-6`}>Get in Touch</h3>
              <p className={`${darkMode ? 'text-gray-300' : 'text-gray-600'} mb-8`}>
                Feel free to reach out to me for any questions or opportunities. I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center">
                  <div className={`w-12 h-12 rounded-full ${darkMode ? 'bg-blue-900 text-blue-300' : 'bg-blue-100 text-blue-600'} flex items-center justify-center mr-4`}>
                    <i className="fas fa-envelope text-lg"></i>
                  </div>
                  <div>
                    <h4 className={`font-semibold ${darkMode ? 'text-white' : 'text-black'}`}>Email</h4>
                    <p className={`${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>badshagolder5@gmail.com</p>
                  </div>
                </div>
                
                <div className="flex items-center">
                  <div className={`w-12 h-12 rounded-full ${darkMode ? 'bg-blue-900 text-blue-300' : 'bg-blue-100 text-blue-600'} flex items-center justify-center mr-4`}>
                    <i className="fas fa-phone text-lg"></i>
                  </div>
                  <div>
                    <h4 className={`font-semibold ${darkMode ? 'text-white' : 'text-black'}`}>Phone</h4>
                    <p className={`${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>+8801639889767</p>
                  </div>
                </div>
                
                <div className="flex items-center">
                  <div className={`w-12 h-12 rounded-full ${darkMode ? 'bg-blue-900 text-blue-300' : 'bg-blue-100 text-blue-600'} flex items-center justify-center mr-4`}>
                    <i className="fab fa-whatsapp text-lg"></i>
                  </div>
                  <div>
                    <h4 className={`font-semibold ${darkMode ? 'text-white' : 'text-black'}`}>WhatsApp</h4>
                    <p className={`${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>+8801639889767</p>
                  </div>
                </div>
              </div>
              
              <div className="mt-8">
                <h4 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-black'} mb-4`}>Follow Me</h4>
                <div className="flex space-x-4">
                  <a 
                    href="https://www.linkedin.com/in/md-badsha-golder-40398121b/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className={`w-12 h-12 rounded-full flex items-center justify-center ${darkMode ? 'bg-blue-700 text-white hover:bg-blue-600' : 'bg-blue-600 text-white hover:bg-blue-700'} transition-colors`}
                  >
                    <i className="fab fa-linkedin"></i>
                  </a>
                  <a 
                    href="https://github.com/badsha103868" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className={`w-12 h-12 rounded-full flex items-center justify-center ${darkMode ? 'bg-gray-700 text-white hover:bg-gray-600' : 'bg-gray-800 text-white hover:bg-gray-900'} transition-colors`}
                  >
                    <i className="fab fa-github"></i>
                  </a>
                  <a 
                    href="https://www.facebook.com/share/1BtE2kE8Mv/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className={`w-12 h-12 rounded-full flex items-center justify-center ${darkMode ? 'bg-blue-800 text-white hover:bg-blue-700' : 'bg-blue-800 text-white hover:bg-blue-900'} transition-colors`}
                  >
                    <i className="fab fa-facebook"></i>
                  </a>
                </div>
              </div>
            </div>
            
            <div>
              <h3 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-black'} mb-6`}>Send a Message</h3>
              <form className="space-y-6" action="https://formspree.io/f/mkoglebw" method="POST">
                <div>
                  <label htmlFor="name" className={`block ${darkMode ? 'text-gray-300' : 'text-gray-700'} mb-2 font-medium`}>Full Name</label>
                  <div className="relative">
                    <input 
                      type="text" 
                      id="name" 
                      name="name"
                      className={`w-full px-4 py-3 pl-12 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${darkMode ? 'bg-gray-700 text-white border-gray-600' : 'border border-gray-300'} transition-all duration-300`}
                      placeholder="Enter your full name"
                      required
                    />
                    <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400">
                      <i className="fas fa-user"></i>
                    </div>
                  </div>
                </div>
                
                <div>
                  <label htmlFor="email" className={`block ${darkMode ? 'text-gray-300' : 'text-gray-700'} mb-2 font-medium`}>Email Address</label>
                  <div className="relative">
                    <input 
                      type="email" 
                      id="email" 
                      name="email"
                      className={`w-full px-4 py-3 pl-12 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${darkMode ? 'bg-gray-700 text-white border-gray-600' : 'border border-gray-300'} transition-all duration-300`}
                      placeholder="Enter your email address"
                      required
                    />
                    <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400">
                      <i className="fas fa-envelope"></i>
                    </div>
                  </div>
                </div>
                
                <div>
                  <label htmlFor="message" className={`block ${darkMode ? 'text-gray-300' : 'text-gray-700'} mb-2 font-medium`}>Your Message</label>
                  <div className="relative">
                    <textarea 
                      id="message" 
                      name="message"
                      rows="5"
                      className={`w-full px-4 py-3 pl-12 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${darkMode ? 'bg-gray-700 text-white border-gray-600' : 'border border-gray-300'} transition-all duration-300`}
                      placeholder="Type your message here..."
                      required
                    ></textarea>
                    <div className="absolute left-4 top-4 text-gray-400">
                      <i className="fas fa-comment"></i>
                    </div>
                  </div>
                </div>
                
                <button 
                  type="submit"
                  className="w-full btn-professional py-3 px-6 rounded-lg font-bold transition-all duration-300"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;