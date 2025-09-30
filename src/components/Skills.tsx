import React from 'react';
import { motion, type Variants } from 'framer-motion';

const Skills: React.FC = () => {
  const skills = [
    // Frontend Technologies
    { name: 'JAVASCRIPT', percentage: 98 },
    { name: 'REACT.JS', percentage: 98 },
    { name: 'TYPESCRIPT', percentage: 95 },
    { name: 'ANGULAR', percentage: 80 },
    { name: 'NEXT.JS', percentage: 90 },
    { name: 'REACT NATIVE', percentage: 80 },
    { name: 'REDUX/ZUSTAND', percentage: 90 },
   
    
    // Backend Technologies
    { name: 'NODE.JS', percentage: 97 },
    { name: 'EXPRESS.JS', percentage: 95 },
    { name: 'NEST.JS', percentage: 95 },
    { name: 'PHP', percentage: 75 },
    { name: 'LARAVEL', percentage: 75 },
    { name: 'MONGODB', percentage: 95 },
    { name: 'MYSQL/SQLITE', percentage: 90 },
    { name: 'POSTGRESQL', percentage: 90 },
    { name: 'GRAPHQL', percentage: 90 },
    { name: 'PAYMENT PROCESSING', percentage: 85 },
    { name: 'JWT/OAUTH', percentage: 95 },
    { name: 'MICROSERVICES', percentage: 97 },
    { name: 'WEB SOCKET', percentage: 90 },
    { name: 'TESTING & SYSTEM TOOLS', percentage: 90 },  
    { name: 'CLOUD/DEVOPS', percentage: 80 }
  ];

  // Animation variants
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const skillVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  const progressVariants: Variants = {
    hidden: { width: 0 },
    visible: (percentage: number) => ({
      width: `${percentage}%`,
      transition: { duration: 1.5, delay: 0.3 }
    })
  };

  const percentageVariants: Variants = {
    hidden: { opacity: 0, scale: 0.5 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5, delay: 1.0 }
    }
  };

  return (
    <section id="skills" className="skills-section">
      <div className="skills-container">
        <div className="w-full mx-auto">
          {/* Section Title */}
          <motion.div 
            className="skills-title"
            initial={{ opacity: 0, y: -30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <motion.h2 
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              SKILLS
            </motion.h2>
            <motion.div 
              className="title-line"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              transition={{ duration: 1, delay: 0.4 }}
              viewport={{ once: true }}
            />
          </motion.div>

          {/* Skills Grid */}
          <motion.div
            className="skills-grid"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {skills.map((skill, index) => (
              <motion.div 
                key={index} 
                className="skill-item"
                variants={skillVariants}
              >
                <div className="skill-row">
                  <motion.h3 
                    className="skill-name"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    {skill.name}
                  </motion.h3>
                  <motion.span 
                    className="skill-percentage"
                    variants={percentageVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    custom={skill.percentage}
                  >
                    {skill.percentage}%
                  </motion.span>
                </div>
                
                {/* Progress Bar */}
                <div className="progress">
                  <motion.div 
                    className="progress-bar"
                    variants={progressVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    custom={skill.percentage}
                  >
                    {/* Shimmer effect */}
                    <motion.div
                      className="progress-shimmer"
                      initial={{ x: '-100%' }}
                      animate={{ x: '200%' }}
                      transition={{ duration: 1.5, delay: 0.5 }}
                    />
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
