import { ArrowUpRight } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { expertise, pillars, services, sstRoles } from '../data/site';

const facts = [
  { value: services.length, label: 'Líneas de servicio especializadas' },
  { value: sstRoles.length, label: 'Frentes de SG-SST y trabajo seguro' },
  { value: pillars.length, label: 'Pilares de gestión institucional' },
  { value: 1, label: 'Aliado integral para su entidad' },
];

export default function About() {
  return (
    <section className="section about" id="firma">
      <div className="container">
        <div className="about__layout">
          <div className="about__intro">
            <SectionHeading
              index="01"
              label="La firma"
              title={
                <>
                  Expertos en gestión pública, contratación estatal y{' '}
                  <em>control institucional.</em>
                </>
              }
            />

            <p className="about__tagline" data-reveal>
              Impulsamos una gestión pública eficiente, transparente y orientada a resultados.
            </p>

            <div className="tag-row" data-reveal>
              {expertise.map((item) => (
                <span className="tag" key={item}>
                  {item}
                </span>
              ))}
            </div>

            <a className="link-arrow" href="#servicios" data-reveal>
              Conozca nuestras líneas de servicio
              <ArrowUpRight size={16} strokeWidth={1.8} aria-hidden="true" />
            </a>
          </div>

          <div className="about__body" data-reveal>
            <p className="about__lead">
              Somos una firma de consultoría especializada en gestión pública, contratación
              estatal, revisoría fiscal, auditoría y gestión financiera, comprometida con el
              fortalecimiento institucional de entidades públicas y organizaciones privadas.
            </p>
            <p>
              Contamos con un equipo de profesionales altamente calificados y con amplia
              experiencia en la administración de procesos contractuales, planeación estratégica,
              control interno, auditoría, cumplimiento normativo y gestión financiera. Nuestro
              conocimiento de las plataformas SECOP I, SECOP II, SIA OBSERVA y la Tienda Virtual
              del Estado Colombiano nos permite brindar soluciones integrales que optimizan la
              gestión administrativa y garantizan el cumplimiento de la normativa vigente.
            </p>
            <p>
              Nuestro enfoque combina experiencia técnica, conocimiento del marco regulatorio y
              metodologías orientadas a la mejora continua, permitiendo fortalecer los procesos
              institucionales, reducir riesgos administrativos, financieros y legales, y promover
              una cultura de transparencia, eficiencia y buen gobierno.
            </p>
            <p>
              Acompañamos a nuestros clientes en la implementación de soluciones estratégicas que
              generan valor, fortalecen la toma de decisiones y contribuyen al logro de los
              objetivos institucionales, mediante un servicio caracterizado por el profesionalismo,
              la ética, la confidencialidad y la excelencia técnica.
            </p>

            <div className="about__values">
              <span>Profesionalismo</span>
              <span>Ética</span>
              <span>Confidencialidad</span>
              <span>Excelencia técnica</span>
            </div>
          </div>
        </div>

        <div className="facts" data-reveal>
          {facts.map((fact, index) => (
            <div className="fact" key={fact.label}>
              <span className="fact__index">{String(index + 1).padStart(2, '0')}</span>
              <strong className="fact__value">{String(fact.value).padStart(2, '0')}</strong>
              <span className="fact__label">{fact.label}</span>
            </div>
          ))}
        </div>

        <div className="pillars">
          {pillars.map((pillar, index) => (
            <article className="pillar" key={pillar.title} data-reveal>
              <span className="pillar__num">{String(index + 1).padStart(2, '0')}</span>
              <h3>{pillar.title}</h3>
              <p>{pillar.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
