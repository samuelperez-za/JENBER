import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, ShieldCheck } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { sstRoles } from '../data/site';

export default function Sst({ onRequest }) {
  const [activeId, setActiveId] = useState(sstRoles[0].id);
  const [orientation, setOrientation] = useState('vertical');
  const tabRefs = useRef({});

  useEffect(() => {
    const media = window.matchMedia('(max-width: 1000px)');
    const sync = () => setOrientation(media.matches ? 'horizontal' : 'vertical');
    sync();
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, []);

  const activate = (id) => {
    setActiveId(id);
    window.requestAnimationFrame(() => tabRefs.current[id]?.focus());
  };

  const onKeyDown = (event) => {
    const current = sstRoles.findIndex((role) => role.id === activeId);
    const isHorizontal = orientation === 'horizontal';
    const nextKey = isHorizontal ? 'ArrowRight' : 'ArrowDown';
    const previousKey = isHorizontal ? 'ArrowLeft' : 'ArrowUp';
    let next = null;

    if (event.key === nextKey) {
      next = (current + 1) % sstRoles.length;
    } else if (event.key === previousKey) {
      next = (current - 1 + sstRoles.length) % sstRoles.length;
    } else if (event.key === 'Home') {
      next = 0;
    } else if (event.key === 'End') {
      next = sstRoles.length - 1;
    }

    if (next !== null) {
      event.preventDefault();
      activate(sstRoles[next].id);
    }
  };

  return (
    <section className="section sst" id="sst">
      <div className="container">
        <div className="sst__head">
          <SectionHeading
            index="04"
            label="Seguridad y Salud en el Trabajo"
            title={
              <>
                Especialistas en <span className="nowrap">SG-SST</span>, alturas y{' '}
                <em>espacios confinados.</em>
              </>
            }
            lead="Diseñamos, implementamos y auditamos sistemas de gestión que protegen a las personas y aseguran el cumplimiento de la normatividad colombiana vigente."
          />

          <div className="sst__seal" data-reveal aria-hidden="true">
            <ShieldCheck size={26} strokeWidth={1.4} />
            <span>SG-SST</span>
            <small>Cumplimiento normativo</small>
          </div>
        </div>

        <div className="sst__layout">
          <div
            className="sst-tabs"
            role="tablist"
            aria-label="Especialidades en Seguridad y Salud en el Trabajo"
            aria-orientation={orientation}
            onKeyDown={onKeyDown}
          >
            {sstRoles.map((role, index) => {
              const Icon = role.icon;
              const isActive = activeId === role.id;
              return (
                <button
                  className="sst-tab"
                  type="button"
                  role="tab"
                  id={`sst-tab-${role.id}`}
                  aria-selected={isActive}
                  aria-controls={`sst-panel-${role.id}`}
                  tabIndex={isActive ? 0 : -1}
                  key={role.id}
                  ref={(node) => {
                    tabRefs.current[role.id] = node;
                  }}
                  onClick={() => setActiveId(role.id)}
                >
                  <span className="sst-tab__num">{String(index + 1).padStart(2, '0')}</span>
                  <span className="sst-tab__icon">
                    <Icon size={18} strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <span className="sst-tab__body">
                    <span className="sst-tab__label">{role.tab}</span>
                    <span className="sst-tab__meta">{role.items.length} responsabilidades</span>
                  </span>
                  <ArrowRight className="sst-tab__arrow" size={16} strokeWidth={1.8} aria-hidden="true" />
                </button>
              );
            })}
          </div>

          <div className="sst-panels">
            {sstRoles.map((role, index) => {
              const Icon = role.icon;
              const isActive = activeId === role.id;
              return (
                <div
                  className="sst-panel"
                  key={role.id}
                  id={`sst-panel-${role.id}`}
                  role="tabpanel"
                  aria-labelledby={`sst-tab-${role.id}`}
                  tabIndex={0}
                  hidden={!isActive}
                >
                  <div className="sst-panel__head">
                    <span className="sst-panel__icon">
                      <Icon size={24} strokeWidth={1.5} aria-hidden="true" />
                    </span>
                    <div className="sst-panel__intro">
                      <span className="sst-panel__kicker">
                        Frente {String(index + 1).padStart(2, '0')} / 05
                      </span>
                      <h3>{role.title}</h3>
                      <p>{role.lead}</p>
                    </div>
                    <span className="sst-panel__count">
                      <strong>{role.items.length}</strong>
                      <small>responsabilidades</small>
                    </span>
                  </div>

                  <ul className="sst-list">
                    {role.items.map((item) => (
                      <li key={item}>
                        <span className="sst-list__mark" aria-hidden="true">
                          <Check size={11} strokeWidth={2.6} />
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className="sst-panel__footer">
                    <p>Normatividad vigente, evidencia documental y seguimiento.</p>
                    <button
                      className="btn btn--primary btn--sm"
                      type="button"
                      onClick={() => onRequest({ service: role.formValue })}
                    >
                      Solicitar este frente
                      <ArrowUpRight size={15} strokeWidth={1.9} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
