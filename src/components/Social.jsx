import { ArrowUpRight, PawPrint } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { socialActions } from '../data/site';

export default function Social({ onRequest }) {
  return (
    <section className="section social" id="compromiso">
      <div className="social__backdrop" aria-hidden="true">
        <PawPrint />
      </div>

      <div className="container">
        <div className="social__layout">
          <div className="social__content">
            <SectionHeading
              index="05"
              label="Compromiso social"
              title={
                <>
                  Cada aporte, por pequeño que sea, puede <em>transformar vidas.</em>
                </>
              }
            />

            <div className="social__text" data-reveal>
              <p>
                En JENBER creemos que el bienestar animal es una responsabilidad compartida. Por
                eso destinamos parte de nuestros recursos a apoyar fundaciones, hogares de paso y
                organizaciones sin ánimo de lucro dedicadas al rescate, protección y cuidado de
                animales en condición de abandono o vulnerabilidad.
              </p>
              <p>
                Nuestra representante legal ha apoyado durante años a animalistas y fundaciones,
                dentro y fuera del departamento. Esa vocación de servicio hoy se fortalece a
                través de JENBER como persona jurídica: buscamos establecer alianzas con empresas,
                entidades públicas y privadas y organizaciones comprometidas con la responsabilidad
                social, para unir esfuerzos y generar un mayor impacto.
              </p>
              <p>
                Trabajamos con responsabilidad, solidaridad y amor para contribuir a una sociedad
                más consciente.
              </p>
            </div>

            <div className="social__seal" data-reveal>
              <span className="social__seal-icon">
                <PawPrint size={22} strokeWidth={1.5} aria-hidden="true" />
              </span>
              <div>
                <strong>Bienestar animal</strong>
                <span>Compromiso corporativo JENBER</span>
              </div>
            </div>
          </div>

          <div className="social__card" data-reveal>
            <div className="social__card-head">
              <span className="social__card-kicker">Nuestro compromiso en acción</span>
              <span className="social__card-index">03 / acciones</span>
            </div>

            <ul className="social__actions">
              {socialActions.map((action, index) => {
                const Icon = action.icon;
                return (
                  <li key={action.title}>
                    <span className="social__action-num">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="social__action-icon">
                      <Icon size={19} strokeWidth={1.6} aria-hidden="true" />
                    </span>
                    <div>
                      <h3>{action.title}</h3>
                      <p>{action.text}</p>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="social__card-foot">
              <p>
                Destinamos un porcentaje de nuestros esfuerzos y recursos a fundaciones, hogares
                de paso y organizaciones sin ánimo de lucro.
              </p>
              <button
                className="btn btn--dark btn--sm"
                type="button"
                onClick={() =>
                  onRequest({
                    service: 'Otro',
                    message:
                      'Quiero ser aliado en el compromiso de bienestar animal de JENBER. Los contacto para conocer cómo podemos unir esfuerzos.',
                  })
                }
              >
                Quiero ser aliado
                <ArrowUpRight size={15} strokeWidth={1.9} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
