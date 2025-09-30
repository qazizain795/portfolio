import React from 'react';

const Experience: React.FC = () => {
  const experiences = [
    {
      period: '2021 - Present',
      title: '  Senior Web Developer',
      company: 'KK IT Solutions PVT LTD',
      location: 'Multan, Pakistan',
      image: '/t.jpg',
      description: ' Built reusable, maintainable UI components using React.js and JSX, reducing development time by 30,  Created responsive interfaces with React, Tailwind CSS, and custom styles, leading to a 20% increase in user engagement. Participated in peer code reviews and pair programming sessions, ensuring code quality and consistency across a team of 10+ developers. Completed 10+ advanced training modules on modern React.js architecture and performance optimization, directly contributing to a 20% increase in project delivery speed'
    },
    {
      period: '03/2020 - 02/2021',
      title: 'Web Developer',
      company: 'SOFT LOGIX ',
      location: 'Lahore,Pakistan',
      image: '/heroo.jpg',
      description: ' Developed 20+ modular UI components using React and Tailwind CSS, improving design consistency and reducing front-end development time by 30%.  Built responsive layouts and reusable components with Tailwind CSS, accelerating page load times by 25% and improving mobile UX scores by 40%.• Converted Figma wireframes into WCAG-compliant, pixel-perfect HTML/CSS/JS interfaces, increasing accessibility compliance and reducing design QA feedback by 50%.  Delivered a full-featured e-commerce web app with advanced cart and checkout functionalities, contributing to a 15% sales increase for the client'
    },
    {
      period: '02/2018 - 02/2020',
      title: 'Web Developer',
      company: 'MUX TECNOLOGIES',
      location: 'Lahore, Pakistan',
      image: '/t.jpg',
      description: 'Web Developer Developed responsive web applications using React.js and Redux, improving performance by 25%. Collaborated with back-end developers to integrate RESTful APIs and GraphQL endpoints, improving data fetching efficiency by 35%. Utilized Git for version control and participated in code reviews to ensure code quality within a team of 8 developers Conducted unit and integration testing with Jest and React Testing Library, achieving 90% test coverage Mentored 3 junior developers and conducted 40+ code reviews, leading to a 35% reduction in bug reports and improved onboarding efficiency.'
    },
  ];

  return (
    <section id="experience" className="section experience-section">
      <div className="container">
        <div className="experience-wrapper">
          {/* Section Title */}
          <br/>
          <br/>
          
          <div className="section-title">
            <h2>EXPERIENCE</h2>
            {/* Long Line */}
            <div className="title-line"></div>
          </div>
          <br/>
          <br/>
          <b/>
          <br/>

          {/* Timeline */}
          <div className="timeline">
            {/* Timeline Line (via ::before) */}

            {/* Experience Items */}
            <div className="timeline-items">
              {experiences.map((exp, index) => (
                <div key={index} className={`timeline-item ${index % 2 === 0 ? '' : 'reverse'}`}>
                  {/* Timeline Image */}
                  <div className="timeline-marker">
                    <img 
                      src={exp.image}
                      alt="Timeline marker" 
                    />
                  </div>
                  
                  {/* Content */}
                  <div className={`timeline-content ${index % 2 === 0 ? 'right' : 'left'}`}>
                    <div className="mb-4">
                      <span className="timeline-period">
                        {exp.period}
                      </span>
                    </div>
                    <h3 className="timeline-title">{exp.title}</h3>
                    <p className="timeline-company">{exp.company}</p>
                    <p className="timeline-location">{exp.location}</p>
                    <p className="timeline-description">{exp.description}</p>
                  </div>
                  
                  {/* Empty space for the other side */}
                  <div className="timeline-spacer"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
