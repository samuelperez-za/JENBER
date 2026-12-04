import SectionHeading from './SectionHeading';
import { methodSteps } from '../data/site';

export default function Method() {
  return (
    <section className="section method" id="metodo">
      <div className="method__backdrop" aria-hidden="true" />
      <div className="container">
        <SectionHeading
          light
          index="03"
          label="Cómo trabajamos"
          title={
            <>
              Método, criterio y <em>control</em> en cada entrega.
            </>
          }
          lead="La mejora continua no es una etapa final: es la forma en que operamos. Cada proyecto avanza con responsables claros, evidencia documental y revisión técnica."
        />

        <div className="method__steps">
          {methodSteps.map((step, index) => {
            const Icon = step.icon;
            return (
              <article
                className="method-step"
                key={step.title}
                data-reveal
                style={{ '--d': `${index * 80}ms` }}
              >
                <div className="method-step__top">
                  <span className="method-step__num">{String(index + 1).padStart(2, '0')}</span>
                  <span className="method-step__icon">
                    <Icon size={19} strokeWidth={1.6} aria-hidden="true" />
                  </span>
                </div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            );
          })}
        </div>

        <div className="method__footer" data-reveal>
          <span>Control de calidad</span>
          <span>Confidencialidad</span>
          <span>Revisión normativa</span>
          <span>Documentación trazable</span>
        </div>
      </div>
    </section>
  );
}
