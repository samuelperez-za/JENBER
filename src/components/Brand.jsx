import { site } from '../data/site';

export default function Brand({ className = '' }) {
  return (
    <a
      className={`brand ${className}`.trim()}
      href="#inicio"
      aria-label={`${site.company}, ir al inicio`}
    >
      <span className="brand__name">JENBER</span>
      <span className="brand__rule" aria-hidden="true">
        <i />
      </span>
      <span className="brand__sub">{site.tagline}</span>
    </a>
  );
}
