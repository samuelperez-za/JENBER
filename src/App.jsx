import { useCallback, useEffect, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import About from './components/About';
import Services from './components/Services';
import Method from './components/Method';
import Sst from './components/Sst';
import Social from './components/Social';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [preset, setPreset] = useState(null);

  useEffect(() => {
    const elements = Array.from(document.querySelectorAll('[data-reveal]'));
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduceMotion || !('IntersectionObserver' in window)) {
      elements.forEach((element) => {
        element.dataset.visible = 'true';
      });
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries, instance) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.dataset.visible = 'true';
            instance.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -7% 0px' },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  const requestService = useCallback(({ service = '', message = '' } = {}) => {
    setPreset({ service, message, nonce: Date.now() });
    const target = document.getElementById('form-solicitud');
    if (!target) return;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
  }, []);

  return (
    <>
      <a className="skip-link" href="#contenido">
        Saltar al contenido
      </a>

      <Header />

      <main id="contenido" tabIndex={-1}>
        <Hero />
        <Marquee />
        <About />
        <Services onRequest={requestService} />
        <Method />
        <Sst onRequest={requestService} />
        <Social onRequest={requestService} />
        <Contact preset={preset} />
      </main>

      <Footer />
    </>
  );
}
