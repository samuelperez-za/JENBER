import { marqueeItems } from '../data/site';

export default function Marquee() {
  const items = [...marqueeItems, ...marqueeItems];

  return (
    <section className="marquee-band" aria-label="Capacidades y plataformas">
      <div className="marquee">
        <div className="marquee__track">
          {items.map((item, index) => (
            <span
              className="marquee__item"
              key={`${item}-${index}`}
              aria-hidden={index >= marqueeItems.length ? 'true' : undefined}
            >
              <i aria-hidden="true" />
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
