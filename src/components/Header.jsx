import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Hash, Mail, MapPin, Menu, X } from 'lucide-react';
import Brand from './Brand';
import { navItems, site } from '../data/site';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('inicio');
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleRef = useRef(null);
  const menuRef = useRef(null);
  const progressRef = useRef(null);

  useEffect(() => {
    let ticking = false;

    const update = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;

      setScrolled(y > 36);
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${ratio})`;
      }
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    // La barra de progreso depende de la altura del documento: si un panel se
    // expande o se contrae sin scroll, hay que recalcularla igualmente.
    let resizeObserver;
    if ('ResizeObserver' in window) {
      resizeObserver = new ResizeObserver(onScroll);
      resizeObserver.observe(document.body);
    } else {
      window.addEventListener('load', onScroll);
    }

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.removeEventListener('load', onScroll);
      resizeObserver?.disconnect();
    };
  }, []);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll('main section[id]'));
    if (!sections.length || !('IntersectionObserver' in window)) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-44% 0px -48% 0px', threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.classList.add('menu-open');
      const timer = window.setTimeout(() => {
        menuRef.current?.querySelector('a')?.focus();
      }, 120);
      return () => {
        window.clearTimeout(timer);
        document.body.classList.remove('menu-open');
      };
    }
    document.body.classList.remove('menu-open');
    return undefined;
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        toggleRef.current?.focus();
        return;
      }

      if (event.key !== 'Tab' || !menuRef.current) return;

      const focusables = [
        toggleRef.current,
        ...Array.from(menuRef.current.querySelectorAll('a[href], button:not([disabled])')),
      ].filter(Boolean);
      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1001px)');
    const onChange = (event) => {
      if (!event.matches) return;
      setMenuOpen(false);
      // Al volver al layout de escritorio el menú se cierra y el botón deja
      // de mostrarse; llevamos el foco a la marca para no perderlo.
      if (menuOpen) document.querySelector('.site-header .brand')?.focus();
    };
    desktop.addEventListener('change', onChange);
    return () => desktop.removeEventListener('change', onChange);
  }, [menuOpen]);

  const handleMenuNavigate = (id) => {
    setMenuOpen(false);
    // El menú móvil se vuelve `inert` al cerrarse: llevamos el foco a la
    // sección destino para que la navegación por teclado no se interrumpa.
    window.requestAnimationFrame(() => {
      const target = document.getElementById(id);
      if (!target) return;
      if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    });
  };

  return (
    <>
      <header
        className={`site-header ${scrolled ? 'is-scrolled' : ''} ${menuOpen ? 'is-menu-open' : ''}`}
      >
        <span
          className="scroll-progress"
          ref={progressRef}
          style={{ transform: 'scaleX(0)' }}
          aria-hidden="true"
        />

        <div className="utility">
          <div className="container utility__inner">
            <a className="utility__link" href={`mailto:${site.email}`}>
              <Mail size={13} strokeWidth={1.8} aria-hidden="true" />
              {site.email}
            </a>
            <div className="utility__group">
              <span>
                <MapPin size={13} strokeWidth={1.8} aria-hidden="true" />
                {site.address}
              </span>
              <span>
                <Hash size={13} strokeWidth={1.8} aria-hidden="true" />
                NIT {site.nit}
              </span>
            </div>
          </div>
        </div>

        <div className="navbar">
          <div className="container navbar__inner">
            <Brand />

            <nav className="nav" aria-label="Navegación principal">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`nav__link ${active === item.id ? 'is-active' : ''}`}
                  aria-current={active === item.id ? 'location' : undefined}
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <a className="btn btn--primary btn--sm nav__cta" href="#form-solicitud">
              Solicitar asesoría
              <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
            </a>

            <button
              className="menu-toggle"
              type="button"
              ref={toggleRef}
              aria-expanded={menuOpen}
              aria-controls="menu-movil"
              aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? (
                <X size={22} strokeWidth={1.8} aria-hidden="true" />
              ) : (
                <Menu size={22} strokeWidth={1.8} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      <div
        className={`mobile-menu ${menuOpen ? 'is-open' : ''}`}
        id="menu-movil"
        ref={menuRef}
        inert={!menuOpen}
      >
        <div className="container mobile-menu__inner">
          <nav className="mobile-menu__nav" aria-label="Navegación móvil">
            {navItems.map((item, index) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={active === item.id ? 'is-active' : undefined}
                aria-current={active === item.id ? 'location' : undefined}
                onClick={() => handleMenuNavigate(item.id)}
              >
                <span className="mobile-menu__index">{String(index + 1).padStart(2, '0')}</span>
                <span>{item.label}</span>
                <ArrowUpRight size={18} strokeWidth={1.6} aria-hidden="true" />
              </a>
            ))}
          </nav>

          <div className="mobile-menu__footer">
            <a
              className="btn btn--primary btn--block"
              href="#form-solicitud"
              onClick={() => handleMenuNavigate('form-solicitud')}
            >
              Solicitar asesoría
              <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
            </a>
            <div className="mobile-menu__contact">
              <a href={`mailto:${site.email}`}>
                jenbergestionpublicainteligent
                <wbr />@gmail.com
              </a>
              <span>{site.address}</span>
              <span>NIT {site.nit}</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
