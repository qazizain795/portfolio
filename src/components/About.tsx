import React from 'react';

const About: React.FC = () => {
 

  return (
    <section id="about" className="about-section">
      <div className="about-container">
        <div className="about-inner">
          {/* Section Title - Centered */}
          <br/>
          <br/>
        

          <div className="about-title">
            <h2>ABOUT ME</h2>
            {/* Long Line - Make it more visible */}
            <div className="title-line"></div>
          </div>
        </div>
        <br/>
        <br/>
        <br/>
        <br/>
      
        <div className="about-content">
        
          {/* About Content  */}
          <div className="about-text">
            <div className="max-w-xl">
              <h2>
               SENIOR FULL-STACK ENGINEER & TECHNICAL ARCHITECT
             </h2>
             
              <h3>I'm a seasoned software engineer with 7+ years of expertise in developing enterprise-grade applications across diverse tech stacks and platforms.</h3>
              
              <p>
                With extensive experience in both remote and onsite environments, I specialize in building scalable B2B SaaS multi-tenant solutions using modern technologies including React, React Native, TypeScript, Next.js, Node.js, and NestJS. My full-stack proficiency spans frontend development, robust backend APIs, database architecture, and cloud infrastructure.
                
                I have successfully delivered numerous projects involving complex API integrations, payment gateways (Stripe, Plaid, Dwolla), and multiple database systems (MongoDB, MySQL, SQL Server, DynamoDB). My additional expertise in Angular, DevOps practices, and cloud platforms (AWS, Heroku) allows me to architect complete solutions that excel in both UI/UX design and internal software architecture.
              </p>
              
              <p>
               My passion lies in solving complex technical challenges, optimizing performance, and building ecosystems that drive business growth through innovative technology solutions.
                
              </p>
            </div>
          </div>

          {/* Image - Right Side - Full Width to Edge */}
          
          <div className="about-image">
            <img 
              src="/t.jpg" 
              alt="Muhammad Talha Qazi" 
              className="w-100 h-100 object-cover object-top  shadow-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
