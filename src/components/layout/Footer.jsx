import { site, nav, socials } from '../../data/site';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <a href="#top" className="footer__logo display">
            {site.brand}
          </a>
          <p className="text-dim footer__tag">{site.tagline}</p>
          <p className="mono footer__loc">{site.location}</p>
        </div>

        <div className="footer__col">
          <span className="footer__label mono">Index</span>
          <ul>
            {nav.map((item) => (
              <li key={item.id}>
                <a href={item.href}>
                  <span className="mono footer__idx">{item.index}</span> {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer__col">
          <span className="footer__label mono">Channels</span>
          <ul>
            {socials.map((s) => (
              <li key={s.label}>
                <a href={s.href}>
                  {s.label} <span className="text-dim footer__handle">{s.handle}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer__col footer__col--contact">
          <span className="footer__label mono">Direct</span>
          <a href={`tel:${site.phone.replace(/\s/g, '')}`} className="footer__email display">
            {site.phone}
          </a>
        </div>
      </div>

      <div className="container footer__bar">
        <span className="mono">© {year} {site.brand}</span>
        <span className="mono">{site.tagline}</span>
        <span className="mono footer__coord">{site.location}</span>
      </div>
    </footer>
  );
}
