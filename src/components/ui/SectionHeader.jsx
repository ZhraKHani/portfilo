import Reveal from './Reveal';
import './SectionHeader.css';

/**
 * SectionHeader — consistent section intro used across the page.
 * props: index (e.g. "02"), eyebrow, title, description, align
 */
export default function SectionHeader({
  index,
  eyebrow,
  title,
  description,
  align = 'left',
}) {
  return (
    <header className={`section-header section-header--${align}`}>
      <div className="section-header__top">
        {index && <span className="section-header__index mono">[ {index} ]</span>}
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      </div>
      <Reveal as="h2" className="section-header__title display">
        {title}
      </Reveal>
      {description && (
        <Reveal as="p" delay={0.08} className="section-header__desc text-dim">
          {description}
        </Reveal>
      )}
    </header>
  );
}
