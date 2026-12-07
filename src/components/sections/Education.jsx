import { education, development } from '../../data/education';
import SectionHeader from '../ui/SectionHeader';
import Reveal from '../ui/Reveal';
import './Education.css';

export default function Education() {
  return (
    <section className="section education" id="education">
      <div className="container">
        <SectionHeader
          index="05"
          eyebrow="Education"
          title="Learning path"
          description="Formal study in Computer Software Engineering, plus ongoing front-end development."
        />

        <div className="education__grid">
          <div className="education__col">
            <h3 className="education__label mono">Education</h3>
            <ul className="education__list">
              {education.map((item, i) => (
                <Reveal as="li" key={item.id} delay={i * 0.06} className="education__item">
                  {item.period && (
                    <span className="education__period mono">{item.period}</span>
                  )}
                  <span className="education__title display">{item.title}</span>
                  <span className="education__school text-dim">{item.school}</span>
                </Reveal>
              ))}
            </ul>
          </div>

          <div className="education__col">
            <h3 className="education__label mono">Professional Development</h3>
            <ul className="education__list">
              {development.map((item, i) => (
                <Reveal as="li" key={item.id} delay={i * 0.06} className="education__item">
                  <span className="education__title display">{item.title}</span>
                  <span className="education__school text-dim">{item.detail}</span>
                  <p className="education__note text-dim">{item.note}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
