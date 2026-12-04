import { ArrowUp } from 'lucide-react';
import Brand from './Brand';
import { navItems, services, site } from '../data/site';

export default function Footer() {
  const scrollToTop = () => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  };

  return (
    <footer className="footer">
      <span className="footer__watermark" aria-hidden="true">
        JENBER
      </span>

      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <Brand />
            <p>
              Consultoría especializada en gestión pública, contratación estatal, SG-SST y
              servicios institucionales integrales.
            </p>
            <span className="footer__nit">NIT {site.nit}</span>
          </div>

          <nav className="footer__col" aria-label="Navegación del pie de página">
            <h4>Navegación</h4>
            {navItems.map((item) => (
              <a href={`#${item.id}`} key={item.id}>
                {item.label}
              </a>
            ))}
          </nav>

          <nav className="footer__col" aria-label="Líneas de servicio">
            <h4>Servicios</h4>
            {services.slice(0, 6).map((service) => (
              <a href="#servicios" key={service.id}>
                {service.title}
              </a>
            ))}
          </nav>

          <div className="footer__col">
            <h4>Contacto</h4>
            <a href={`mailto:${site.email}`}>
              jenbergestionpublicainteligent
              <wbr />@gmail.com
            </a>
            <span>
              {site.addressLine1}
              <br />
              {site.addressLine2}
            </span>
            <span>
              {site.representative}
              <br />
              Representante legal
            </span>
          </div>
        </div>

        <div className="footer__bottom">
          <p>
            © {new Date().getFullYear()} {site.company}. Todos los derechos reservados.
          </p>
          <span className="footer__bottom-meta">Colombia</span>
          <button
            className="footer__top-link"
            type="button"
            onClick={scrollToTop}
          >
            Volver arriba
            <ArrowUp size={14} strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
