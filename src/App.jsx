import { useRef, useState } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin';

import Preloader from './components/Preloader.jsx';
import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import Marquee from './components/Marquee.jsx';
import About from './components/About.jsx';
import Experience from './components/Experience.jsx';
import Projects from './components/Projects.jsx';
import Certs from './components/Certs.jsx';
import Contact from './components/Contact.jsx';

gsap.registerPlugin(ScrollTrigger, SplitText, ScrambleTextPlugin, useGSAP);

export default function App() {
  const [loaded, setLoaded] = useState(false);
  const mainRef = useRef(null);

  return (
    <div className="grain">
      {!loaded && <Preloader onDone={() => setLoaded(true)} />}
      <Nav visible={loaded} />
      <main ref={mainRef}>
        <Hero start={loaded} />
        <Marquee />
        <About />
        <Experience />
        <Projects />
        <Certs />
        <Contact />
      </main>
    </div>
  );
}
