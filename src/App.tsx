import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Portfolio from './components/Portfolio';
import Contact from './components/Contact';

function App() {
  return (
    <div className="App">
      <Header />
      <main>
        <Hero />
        <About />
        <Skills />
        <Portfolio />
        <Experience />
        <Contact />
      </main>
      
      {/* Footer */}
      <footer className="footer">
        <div className="footer-container">
          <p>
            © 2025 Muhammad Talha  Qazi. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;