import React from 'react';
import resumePdf from '../pdf/tahla.pdf';

const Hero: React.FC = () => {
  return (
    <section id="home" className="hero">
      {/* Background Image */}
      <div className="hero-bg">
        <img 
          src="/header.png" 
          alt="Background"
        />
      </div>
      
      <div className="hero-inner">
        <div className="hero-content">
          {/* Main Heading */}
          <h1 className="hero-title">
            HI I'M <br/>
            <span>
              MUHAMMAD TALHA QAZI
            </span>
          </h1>

          {/* Subtitle */}
          <p className="hero-subtitle">
            Transforming ideas into powerful web applications. I specialize in building scalable, 
            secure solutions that deliver exceptional user experiences and drive business growth.
          </p>

          {/* Download Resume Button */}
          <div>
            <a 
              href={resumePdf}
              download="Muhammad_Talha_Qazi.pdf"
              className="hero-button"
            >
              <span className="mr-4">
                Download Resume
              </span>
              <svg className="inline-block" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
