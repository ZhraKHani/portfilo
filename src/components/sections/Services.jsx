import { services } from '../../data/services';
import SectionHeader from '../ui/SectionHeader';
import Reveal from '../ui/Reveal';
import './Services.css';

export default function Services() {
  return (
    <section className="section services" id="skills">
      <div className="container">
        <SectionHeader
          index="02"
          eyebrow="Technical Skills"
          title="What I work with"
          description="Languages, frameworks, design tools, and CMS experience used to ship production websites."
        />

        <div className="services__grid">
          {services.map((s, i) => (
            <Reveal key={s.id} delay={(i % 2) * 0.08} className="service-card">
              <div className="service-card__top">
                <span className="service-card__no mono">{s.no}</span>
                <span className="service-card__plus" aria-hidden="true">
                  +
                </span>
              </div>
              <h3 className="service-card__title display">{s.title}</h3>
              <p className="service-card__body text-dim">{s.body}</p>
              <ul className="service-card__items">
                {s.items.map((item) => (
                  <li key={item} className="mono">
                    <span className="service-card__tick" aria-hidden="true">
                      ▸
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
