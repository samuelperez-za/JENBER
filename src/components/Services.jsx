import { useState } from 'react';
import { ArrowUpRight, Check, Plus } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { services } from '../data/site';

export default function Services({ onRequest }) {
  const [openId, setOpenId] = useState(null);

  const toggle = (id) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section className="section services" id="servicios">
      <div className="container">
        <div className="services__layout">
          <aside className="services__aside">
            <SectionHeading
              index="02"
              label="Líneas de servicio"
              title={
                <>
                  Un solo aliado para cada <em>necesidad institucional.</em>
                </>
              }
              lead="Desde la organización de un evento hasta la interventoría de una obra, integramos servicios especializados para que su entidad encuentre todo en un mismo lugar."
            />

            <div className="services__note" data-reveal>
              <span className="services__note-kicker">¿Su necesidad no está en la lista?</span>
              <p>Diseñamos soluciones a la medida de su entidad.</p>
              <button
                className="btn btn--outline btn--sm"
                type="button"
                onClick={() => onRequest({ service: 'Otro' })}
              >
                Hablemos
                <ArrowUpRight size={15} strokeWidth={1.9} aria-hidden="true" />
              </button>
            </div>
          </aside>

          <div className="services__list">
            {services.map((service, index) => {
              const Icon = service.icon;
              const isOpen = openId === service.id;
              const panelId = `service-panel-${service.id}`;

              return (
                <article
                  className={`service-item ${isOpen ? 'is-open' : ''}`}
                  key={service.id}
                  data-reveal
                  style={{ '--d': `${Math.min(index, 5) * 45}ms` }}
                >
                  <div className="service-item__head">
                    <span className="service-item__num">{String(index + 1).padStart(2, '0')}</span>

                    <span className="service-item__icon">
                      <Icon size={20} strokeWidth={1.6} aria-hidden="true" />
                    </span>

                    <div className="service-item__text">
                      <h3>
                        <button
                          className="service-item__trigger"
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          onClick={() => toggle(service.id)}
                        >
                          {service.title}
                        </button>
                      </h3>
                      <p className="service-item__summary">{service.summary}</p>
                    </div>

                    <span className="service-item__count">
                      {String(service.items.length).padStart(2, '0')} servicios
                    </span>

                    <span className="service-item__toggle" aria-hidden="true">
                      <Plus size={18} strokeWidth={1.7} />
                    </span>
                  </div>

                  <div className="service-item__panel" id={panelId} inert={!isOpen}>
                    <div className="service-item__panel-inner">
                      <div className="service-item__panel-content">
                        <ul className="check-grid">
                          {service.items.map((item) => (
                            <li key={item}>
                              <span className="check-grid__mark" aria-hidden="true">
                                <Check size={11} strokeWidth={2.6} />
                              </span>
                              {item}
                            </li>
                          ))}
                        </ul>

                        <div className="service-item__actions">
                          <button
                            className="btn btn--dark btn--sm"
                            type="button"
                            onClick={() => onRequest({ service: service.formValue })}
                          >
                            Solicitar este servicio
                            <ArrowUpRight size={15} strokeWidth={1.9} aria-hidden="true" />
                          </button>
                          <span className="service-item__hint">
                            Le preparamos una propuesta a la medida.
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
