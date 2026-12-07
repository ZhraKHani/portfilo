import { process } from '../../data/process';
import SectionHeader from '../ui/SectionHeader';
import Reveal from '../ui/Reveal';
import './Process.css';

export default function Process() {
  return (
    <section className="section process" id="process">
      <div className="container">
        <SectionHeader
          index="03"
          eyebrow="How we work"
          title="A measured process"
          description="Four phases, each with clear deliverables and sign-off — no black boxes, no surprises."
        />

        <ol className="process__list">
          {process.map((step, i) => (
            <Reveal as="li" key={step.id} delay={i * 0.06} className="process__step">
              <div className="process__marker" aria-hidden="true">
                <span className="process__node" />
              </div>
              <div className="process__phase mono">{step.phase}</div>
              <div className="process__content">
                <h3 className="process__title display">{step.title}</h3>
                <p className="process__body text-dim">{step.body}</p>
              </div>
              <ul className="process__deliverables">
                {step.deliverables.map((d) => (
                  <li key={d} className="mono">
                    {d}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
