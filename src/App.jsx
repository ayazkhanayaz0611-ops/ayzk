import { useEffect, useState } from 'react';
import Loader from './components/Loader';
import CustomCursor from './components/CustomCursor';
import ScrollProgress from './components/ScrollProgress';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Achievements from './components/Achievements';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Journey from './components/Journey';
import Terminal from './components/Terminal';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [loaded, setLoaded] = useState(false);
  const [dark, setDark] = useState(true);

  // Theme bootstrapping (dark by default; respect saved preference)
  useEffect(() => {
    const saved = localStorage.getItem('theme');
    if (saved === 'light') setDark(false);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  }, [dark]);

  return (
    <>
      {!loaded && <Loader onDone={() => setLoaded(true)} />}
      <CustomCursor />
      <ScrollProgress />
      <Navbar dark={dark} onToggleTheme={() => setDark((d) => !d)} />

      <main aria-label="Portfolio of Ayaz Khan">
        <Hero />
        <About />
        <Achievements />
        <Skills />
        <Projects />
        <Journey />
        <Terminal />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
