import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import LoadingScreen from './components/LoadingScreen';
import CourtBackground from './components/CourtBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading ? (
          <LoadingScreen key="loader" onComplete={() => setIsLoading(false)} />
        ) : (
          <div key="portfolio" className="relative min-h-screen bg-[#040814] text-slate-100 overflow-hidden font-sans">
            {/* Background elements */}
            <CourtBackground />

            {/* Header Sticky Navigation */}
            <Navbar />

            {/* Main Sections */}
            <main className="relative z-10">
              <Hero />
              <About />
              <Skills />
              <Projects />
              <Experience />
              <Achievements />
              <Contact />
            </main>

            {/* Footer and Floating Widgets */}
            <Footer />
            <ScrollToTop />
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

export default App;
