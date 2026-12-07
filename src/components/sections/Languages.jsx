import { languages } from '../../data/education';
import SectionHeader from '../ui/SectionHeader';
import Reveal from '../ui/Reveal';
import './Languages.css';

export default function Languages() {
  return (
    <section className="section languages" id="languages">
      <div className="container">
        <SectionHeader
          index="06"
          eyebrow="Languages"
          title="How I communicate"
          description="Spoken languages for local work and international collaboration."
        />

        <ul className="languages__grid">
          {languages.map((lang, i) => (
            <Reveal as="li" key={lang.id} delay={i * 0.08} className="languages__card">
              <span className="languages__index mono">0{i + 1}</span>
              <span className="languages__name display">{lang.name}</span>
              <span className="languages__level mono">{lang.level}</span>
              <span className="languages__bar" aria-hidden="true">
                <span
                  className={`languages__fill languages__fill--${lang.id}`}
                />
              </span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
