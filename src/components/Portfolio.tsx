import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type Project = {
  id: number;
  title: string;
  category: string;
  image: string;
  description: string;
  technologies?: string[];
  features?: string[];
  websiteUrl?: string | null;
};

const Portfolio: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<number | null>(null);

  const projects: Project[] = [
    {
      id: 1,
      title: 'Jan s Group',
      category: 'Website',
      image: '/jan.png',
      description: 'Car Buying Website Develop in Mern Stack.',
      technologies: ['MongoDb', 'React Native', 'Reactjs',  'Node js', 'ACH payments'],
      websiteUrl: 'https://janjapan.com/' 
    },
    {
      id: 2,
      title: 'Dairy Don',
      category: 'Website',    
      image: '/dairy.png',
      description: 'A dairy management system developed in Mern Stack',
      technologies: [ 'Reactjs', 'node js ', 'MongoDb', 'express js'],
      websiteUrl: 'https://dairy-don.vercel.app/' 
    },
    {
      id: 6,
      title: 'Hilal Finest Foods',
      category: 'Website',
      image: '/hff food.png',
      description: 'Hilal Finest Foods.',
      technologies: [ 'React.js', 'MongoDb', 'Express js', 'Node.js', ],
      websiteUrl: 'https://halalfinestfoods.ie/' 
    },
    {
      id: 3,
      title: 'Opening Doors ',
      category: 'Website and Application',
      image: '/opening.png',
      description: 'Opening Doors to Life',
      technologies: [ 'React Native', 'Reactjs', 'MongoDb', 'Express js', 'Node js', ],
      websiteUrl: 'https://openingdoorstolife.org/index.php'
    },
    {
      id: 4,
      title: 'Alahdin Project',
      category: 'Website',
      image: '/alahdin.png',
      description: 'A shopping Website Made in React JS and Laravel',
      technologies: [ 'Laravel', 'Bootstrap', ],
      websiteUrl: 'https://alahdeen.com/' 
    },
    {
      id: 5,
      title: 'Dish Dazzle',
      category: 'Website',
      image: '/dish.png',
      description: 'A dairy management system developed in Mern Stack',
      technologies: [ 'Reactjs', 'node js ', 'MongoDb', 'express js'],
      websiteUrl: 'https://dish-dazzle-food-app.onrender.com/' 
    },
    {
      id: 7,
      title: 'Param Hospital',
      category: 'Website',
      image: '/p.png',
      description: 'A Hospital Management System developed in Mern Stack',
      technologies: [ 'Reactjs', 'MongoDb', 'Express js', 'Node js', ],
      websiteUrl: 'https://param-hospital.vercel.app/'
    },
    {
      id: 8,
      title: 'WA web designing Agency',
      category: 'Website',
      image: '/w.png',
      description: 'A web designing agency website developed in React Js',
      technologies: ['React', 'Node.js', 'Socket.io', 'MongoDB', 'JWT'],
      websiteUrl: 'https://web-design-agency-iota.vercel.app/'
    },
    {
      id: 9,
      title: 'Xhibitir',
      category: 'Web Application',
      image: '/x.png',
      description: 'NFT Marketplace developed in Marn Stack + Blockchain',
      technologies: ['React', 'Node.js', 'Socket.io', 'MongoDB', 'JWT'],
      websiteUrl: 'https://xhibiter-nft-personal.vercel.app/'
    },
    {
      id: 10,
      title: 'Ace Mock',
      category: 'Website',
      image: '/a.png',
      description: 'Learning Platform developed in Mern Stack',
      technologies: ['React', 'Node.js', 'Socket.io', 'MongoDB', 'JWT'],
      websiteUrl:'https://acemock.vercel.app/'
    }
  ];

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const cardVariants = {
    hidden: { 
      opacity: 0, 
      y: 50,
      scale: 0.9
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6
      }
    },
    hover: {
      y: -10,
      scale: 1.02,
      transition: {
        duration: 0.3
      }
    }
  };

  const modalVariants = {
    hidden: {
      opacity: 0,
      scale: 0.8,
      y: 50
    },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        duration: 0.4
      }
    },
    exit: {
      opacity: 0,
      scale: 0.8,
      y: 50,
      transition: {
        duration: 0.3
      }
    }
  };

  const imageVariants = {
    hidden: { scale: 1.2, opacity: 0 },
    visible: { 
      scale: 1, 
      opacity: 1,
      transition: { duration: 0.6 }
    },
    hover: {
      scale: 1.1,
      transition: { duration: 0.3 }
    }
  };

  return (
    <section id="portfolio" className="portfolio-section">
      <div className="portfolio-container">
        <div className="max-w-full mx-auto">
          {/* Section Title */}
          <br/>
          <br/>

          <motion.div 
            className="portfolio-title"
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <motion.h2 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Portfolio
            </motion.h2>
            <motion.div 
              className="title-line"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1, delay: 0.6 }}
            />
            <br/>
            <br/>
            <br/>
          </motion.div>

          {/* Projects Grid */}
          <motion.div 
            className="portfolio-grid"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {projects.map((project, index) => (
              <motion.div 
                key={project.id}
                className="project-card"
                variants={cardVariants}
                whileHover="hover"
                onClick={() => setSelectedProject(project.id)}
                layout
              >
                {/* Project Image */}
                <div className="project-image">
                  <motion.img 
                    src={project.image} 
                    alt={project.title}
                    variants={imageVariants}
                    initial="hidden"
                    animate="visible"
                    whileHover="hover"
                  />
                </div>

                {/* Project Content */}
                <motion.div 
                  className="project-content"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 + 0.3 }}
                >
                  <div className="project-header">
                    <motion.h3 
                      className="project-title"
                      whileHover={{ color: "#2563eb" }}
                      transition={{ duration: 0.2 }}
                    >
                      {project.title}
                    </motion.h3>
                    {project.websiteUrl ? (
                      <motion.a
                        href={project.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="badge"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        onClick={(e) => e.stopPropagation()}
                      >
                        {project.category}
                      </motion.a>
                    ) : (
                      <motion.span 
                        className="badge"
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.2 }}
                      >
                        {project.category}
                      </motion.span>
                    )}
                  </div>
                  
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="tech-list">
                    {(project.technologies ?? []).slice(0, 3).map((tech, techIndex) => (
                      <motion.span 
                        key={techIndex}
                        className="tech-chip"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.3, delay: techIndex * 0.1 + 0.5 }}
                        whileHover={{ scale: 1.05 }}
                      >
                        {tech}
                      </motion.span>
                    ))}
                    {(project.technologies?.length ?? 0) > 3 && (
                      <span className="text-xs text-gray-500">+{(project.technologies?.length ?? 0) - 3} more</span>
                    )}
                  </div>

                  <motion.button 
                    className="primary-button"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ duration: 0.2 }}
                  >
                    View Details
                  </motion.button>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div 
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setSelectedProject(null)}
          >
            <motion.div 
              className="modal"
              variants={modalVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              onClick={(e) => e.stopPropagation()}
            >
              {(() => {
                const project = projects.find(p => p.id === selectedProject);
                if (!project) return null;
                
                return (
                  <div className="modal-body">
                    <div className="modal-actions">
                      <div>
                        <motion.h3 
                          className="modal-title"
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.4, delay: 0.2 }}
                        >
                          {project.title}
                        </motion.h3>
                        {project.websiteUrl ? (
                          <motion.a
                            href={project.websiteUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="badge"
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.4, delay: 0.3 }}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                          >
                            {project.category}
                          </motion.a>
                        ) : (
                          <motion.span 
                            className="badge"
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.4, delay: 0.3 }}
                          >
                            {project.category}
                          </motion.span>
                        )}
                      </div>
                      <motion.button
                        onClick={() => setSelectedProject(null)}
                        className="modal-close"
                        whileHover={{ scale: 1.1, rotate: 90 }}
                        whileTap={{ scale: 0.9 }}
                        transition={{ duration: 0.2 }}
                      >
                        ×
                      </motion.button>
                    </div>

                    <motion.div 
                      className="modal-image"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.1 }}
                    >
                      <img 
                        src={project.image} 
                        alt={project.title}
                      />
                    </motion.div>

                    <motion.p 
                      className="text-gray-600 leading-relaxed mb-6"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.2 }}
                    >
                      {project.description}
                    </motion.p>

                    <motion.div 
                      className="grid md:grid-cols-2 gap-6"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.3 }}
                    >
                      <div>
                        <h4 className="text-lg font-semibold text-gray-800 mb-3">Technologies Used</h4>
                        <div className="flex flex-wrap gap-2">
                          {(project.technologies ?? []).map((tech, index) => (
                            <motion.span 
                              key={index}
                              className="tech-chip"
                              initial={{ opacity: 0, scale: 0.8 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{ duration: 0.3, delay: index * 0.1 + 0.4 }}
                              whileHover={{ scale: 1.05 }}
                            >
                              {tech}
                            </motion.span>
                          ))}
                        </div>
                      </div>

                      {project.features && project.features.length > 0 && (
                        <div>
                          <h4 className="text-lg font-semibold text-gray-800 mb-3">Key Features</h4>
                          <ul className="space-y-2">
                            {project.features?.map((feature: string, index: number) => (
                              <motion.li 
                                key={index} 
                                className="flex items-center text-gray-600"
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.3, delay: index * 0.1 + 0.5 }}
                              >
                                <span className="w-2 h-2 bg-primary-600 rounded-full mr-3"></span>
                                {feature}
                              </motion.li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </motion.div>

                    {/* Visit Website Button */}
                    {project.websiteUrl && (
                      <motion.div 
                        className="mt-6 text-center"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: 0.4 }}
                      >
                        <motion.a
                          href={project.websiteUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="modal-visit"
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          transition={{ duration: 0.2 }}
                        >
                          <svg style={{ width: '20px', height: '20px', marginRight: '0.5rem' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                          </svg>
                          Visit Website
                        </motion.a>
                      </motion.div>
                    )}
                  </div>
                );
              })()}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Portfolio;
