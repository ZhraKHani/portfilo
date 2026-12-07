import { about, stats } from '../../data/stats';
import Counter from '../ui/Counter';
import Reveal from '../ui/Reveal';
import './About.css';

export default function About() {
  return (
    <section className="section about" id="summary">
      <div className="container about__grid">
        <div className="about__intro">
          <span className="eyebrow">{about.eyebrow}</span>
          <Reveal as="h2" className="about__heading display">
            {about.heading}
          </Reveal>
        </div>

        <div className="about__body">
          {about.body.map((p, i) => (
            <Reveal as="p" key={i} delay={i * 0.08} className="about__par text-dim">
              {p}
            </Reveal>
          ))}
        </div>
      </div>

      <div className="container about__stats">
        {stats.map((s, i) => (
          <Reveal key={s.id} delay={i * 0.08} className="about__stat">
            <span className="about__stat-value display">
              <Counter value={s.value} suffix={s.suffix} />
            </span>
            <span className="about__stat-label mono">{s.label}</span>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
