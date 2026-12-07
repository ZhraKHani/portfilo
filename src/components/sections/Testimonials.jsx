import { testimonials } from '../../data/testimonials';
import Reveal from '../ui/Reveal';
import './Testimonials.css';

export default function Testimonials() {
  return (
    <section className="section testimonials" id="testimonials">
      <div className="container">
        <div className="testimonials__head">
          <span className="eyebrow">Signal</span>
          <Reveal as="p" className="testimonials__lead display">
            Trusted by teams building at the edge of hardware, logistics and energy.
          </Reveal>
        </div>

        <div className="testimonials__grid">
          {testimonials.map((t, i) => (
            <Reveal key={t.id} delay={i * 0.08} className="quote">
              <span className="quote__mark" aria-hidden="true">
                “
              </span>
              <blockquote className="quote__text">{t.quote}</blockquote>
              <footer className="quote__author">
                <span className="quote__name">{t.name}</span>
                <span className="quote__role mono">{t.role}</span>
              </footer>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
