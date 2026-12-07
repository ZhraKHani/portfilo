import { projects } from '../../data/projects';
import SectionHeader from '../ui/SectionHeader';
import Reveal from '../ui/Reveal';
import Tag from '../ui/Tag';
import './Work.css';

function ProjectCard({ project, large }) {
  return (
    <Reveal className={`project ${large ? 'project--lg' : ''}`}>
      <a
        href={project.href}
        className="project__link"
        target={project.href.startsWith('http') ? '_blank' : undefined}
        rel={project.href.startsWith('http') ? 'noopener noreferrer' : undefined}
      >
        <div className="project__media">
          <span className="project__index mono">{project.index}</span>
          <img
            src={project.image}
            alt={`${project.title} — ${project.category}`}
            loading="lazy"
            className="project__img"
          />
          <div className="project__overlay">
            <span className="project__view mono">
              {project.href.startsWith('http') ? 'Visit site' : 'View project'}{' '}
              <span aria-hidden="true">→</span>
            </span>
          </div>
          <div className="project__metric">
            <span className="project__metric-value display">{project.metric.value}</span>
            <span className="project__metric-label mono">{project.metric.label}</span>
          </div>
        </div>

        <div className="project__info">
          <div className="project__headline">
            <h3 className="project__title display">{project.title}</h3>
            <span className="project__year mono">{project.year}</span>
          </div>
          <p className="project__summary text-dim">{project.summary}</p>
          <div className="project__meta">
            <span className="project__client mono">{project.client}</span>
            <div className="project__tags">
              {project.tags.map((t) => (
                <Tag key={t}>{t}</Tag>
              ))}
            </div>
          </div>
        </div>
      </a>
    </Reveal>
  );
}

export default function Work() {
  return (
    <section className="section work" id="projects">
      <div className="container">
        <div className="work__head">
          <SectionHeader
            index="04"
            eyebrow="Selected Projects"
            title="Shipped work"
            description="Corporate websites built independently and collaboratively — React.js and WordPress."
          />
        </div>

        <div className="work__grid">
          {projects.map((p) => (
            <ProjectCard key={p.id} project={p} large={p.featured} />
          ))}
        </div>
      </div>
    </section>
  );
}
