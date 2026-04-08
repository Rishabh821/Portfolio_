import { lazy, Suspense } from 'react';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';

// High-priority sections are loaded normally, others are lazy-loaded
const About = lazy(() => import('./sections/About'));
const Projects = lazy(() => import('./sections/Projects'));
const Skills = lazy(() => import('./sections/Skills'));
const Experience = lazy(() => import('./sections/Experience'));
const Contact = lazy(() => import('./sections/Contact'));
const Footer = lazy(() => import('./components/Footer'));

const LoadingFallback = () => (
  <div className="h-screen w-full bg-background flex items-center justify-center">
    <div className="w-12 h-12 rounded-full border-2 border-primary/20 border-t-primary animate-spin" />
  </div>
);

function App() {
  return (
    <main className="min-h-screen bg-background text-zinc-400 selection:bg-primary/30 overflow-x-hidden">
      <Navbar />
      <Hero />
      <Suspense fallback={<LoadingFallback />}>
        <div className="space-y-0 relative">
          <About />
          <Projects />
          <Skills />
          <Experience />
          <Contact />
          <Footer />
        </div>
      </Suspense>
    </main>
  );
}

export default App;
