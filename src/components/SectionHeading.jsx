export default function SectionHeading({ index, label, title, lead, light = false, className = '' }) {
  return (
    <div className={`section-heading ${light ? 'is-light' : ''} ${className}`.trim()}>
      <p className="eyebrow" data-reveal>
        <span className="eyebrow__index">{index}</span>
        <span className="eyebrow__line" aria-hidden="true" />
        <span>{label}</span>
      </p>
      <h2 data-reveal style={{ transitionDelay: '70ms' }}>
        {title}
      </h2>
      {lead ? (
        <p className="section-heading__lead" data-reveal style={{ transitionDelay: '140ms' }}>
          {lead}
        </p>
      ) : null}
    </div>
  );
}
