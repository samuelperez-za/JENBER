import { useRef } from 'react';
import {
  Archive,
  ArrowRight,
  ArrowUpRight,
  Check,
  Landmark,
  ShieldCheck,
  Sparkle,
  Sparkles,
} from 'lucide-react';
import { site } from '../data/site';

const capabilities = [
  { icon: Landmark, title: 'Gestión pública y contratación estatal', meta: 'SECOP I · II' },
  { icon: ShieldCheck, title: 'Sistema de Gestión de SST', meta: 'SG-SST' },
  { icon: Archive, title: 'Gestión documental y archivo', meta: 'TRD' },
  { icon: Sparkles, title: 'Eventos, obras y suministros', meta: 'Operación' },
];

export default function Hero() {
  const visualRef = useRef(null);

  const handlePointerMove = (event) => {
    if (!visualRef.current) return;
    if (event.pointerType === 'touch') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = visualRef.current.getBoundingClientRect();
    const px = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
    const py = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    visualRef.current.style.setProperty('--px', px.toFixed(3));
    visualRef.current.style.setProperty('--py', py.toFixed(3));
  };

  const resetPointer = () => {
    if (!visualRef.current) return;
    visualRef.current.style.setProperty('--px', '0');
    visualRef.current.style.setProperty('--py', '0');
  };

  return (
    <section className="hero" id="inicio">
      <div className="hero__backdrop" aria-hidden="true">
        <div className="hero__grid-lines" />
        <div className="hero__glow hero__glow--one" />
        <div className="hero__glow hero__glow--two" />
        <span className="hero__watermark">J</span>
      </div>

      <div className="container hero__inner">
        <div className="hero__content">
          <p className="eyebrow eyebrow--light" data-reveal>
            <span className="eyebrow__index">00</span>
            <span className="eyebrow__line" aria-hidden="true" />
            <span>Consultoría integral · Sector público y privado</span>
          </p>

          <h1 data-reveal>
            Gestión pública <em>inteligente</em>,{' '}
            <span className="hero__h1-line">resultados que transforman.</span>
          </h1>

          <p className="hero__lead" data-reveal>
            Firma de consultoría especializada en contratación estatal, control institucional,
            seguridad y salud en el trabajo y servicios institucionales integrales. Un solo aliado
            para decidir mejor, cumplir más y operar sin fricción.
          </p>

          <div className="hero__actions" data-reveal>
            <a className="btn btn--primary" href="#form-solicitud">
              Solicitar asesoría
              <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
            </a>
            <a className="btn btn--ghost" href="#servicios">
              Explorar servicios
              <ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" />
            </a>
          </div>

          <ul className="hero__meta" data-reveal>
            <li>
              <Check size={14} strokeWidth={2.2} aria-hidden="true" />
              NIT {site.nit}
            </li>
            <li>
              <Check size={14} strokeWidth={2.2} aria-hidden="true" />
              SECOP I · II · SIA OBSERVA
            </li>
            <li>
              <Check size={14} strokeWidth={2.2} aria-hidden="true" />
              Ética · Confidencialidad
            </li>
          </ul>
        </div>

        <div
          className="hero__visual"
          ref={visualRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={resetPointer}
          aria-hidden="true"
        >
          <div className="hero__halo" />
          <div className="hero__orbit-wrap">
            <svg className="hero__orbit" viewBox="0 0 220 220">
              <defs>
                <path
                  id="hero-orbit-path"
                  d="M110,110 m-84,0 a84,84 0 1,1 168,0 a84,84 0 1,1 -168,0"
                />
              </defs>
              <text className="hero__orbit-text">
                <textPath href="#hero-orbit-path" startOffset="0">
                  GESTIÓN PÚBLICA · CONTRATACIÓN ESTATAL · SG-SST · SERVICIOS ·
                </textPath>
              </text>
              <g className="hero__orbit-center">
                <circle cx="110" cy="110" r="25" />
                <rect x="104" y="104" width="12" height="12" />
              </g>
            </svg>
          </div>

          <div className="hero-float hero-float--a">
            <span className="hero-float__label">NIT</span>
            <strong>{site.nit}</strong>
            <span className="hero-float__meta">Persona jurídica</span>
          </div>

          <div className="hero-float hero-float--b">
            <span className="hero-float__label">Plataformas</span>
            <strong>SECOP I · II</strong>
            <span className="hero-float__meta">SIA OBSERVA · TVEC</span>
          </div>

          <div className="hero-panel">
            <div className="hero-panel__head">
              <span className="hero-panel__monogram">J</span>
              <span className="hero-panel__kicker">Perfil corporativo</span>
              <Sparkle className="hero-panel__spark" size={15} strokeWidth={1.6} aria-hidden="true" />
            </div>

            <p className="hero-panel__title">Un aliado integral para la gestión institucional.</p>

            <ul className="hero-panel__list">
              {capabilities.map((capability) => {
                const Icon = capability.icon;
                return (
                  <li key={capability.title}>
                    <span className="hero-panel__icon">
                      <Icon size={16} strokeWidth={1.7} />
                    </span>
                    <span className="hero-panel__cap">{capability.title}</span>
                    <span className="hero-panel__meta">{capability.meta}</span>
                  </li>
                );
              })}
            </ul>

            <div className="hero-panel__foot">
              <span>Ética</span>
              <span>Confidencialidad</span>
              <span>Excelencia técnica</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
