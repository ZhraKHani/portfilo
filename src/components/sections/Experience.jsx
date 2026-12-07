import { experience } from '../../data/experience';
import SectionHeader from '../ui/SectionHeader';
import Reveal from '../ui/Reveal';
import './Process.css';
import './Experience.css';

export default function Experience() {
  return (
    <section className="section process" id="experience">
      <div className="container">
        <SectionHeader
          index="03"
          eyebrow="Professional Experience"
          title="Where I’ve built"
          description="Roles focused on shipping live corporate websites with React.js and WordPress."
        />

        <ol className="process__list">
          {experience.map((job, i) => (
            <Reveal as="li" key={job.id} delay={i * 0.06} className="process__step experience__step">
              <div className="process__marker" aria-hidden="true">
                <span className="process__node" />
              </div>
              <div className="process__phase mono">{job.phase}</div>
              <div className="process__content">
                <h3 className="process__title display">{job.title}</h3>
                <p className="experience__meta mono">
                  {job.company}
                  <span aria-hidden="true"> · </span>
                  {job.location}
                </p>
                <p className="process__body text-dim">{job.body}</p>
                <ul className="experience__bullets">
                  {job.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
              <ul className="process__deliverables" aria-hidden="true">
                <li>{job.company.split('(')[0].trim()}</li>
              </ul>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
