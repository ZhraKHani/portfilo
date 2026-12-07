import { posts } from '../../data/posts';
import SectionHeader from '../ui/SectionHeader';
import Reveal from '../ui/Reveal';
import Button from '../ui/Button';
import './Journal.css';

/* Format an ISO date into a compact, technical label. */
function formatDate(iso) {
  const d = new Date(iso);
  return d
    .toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
    .toUpperCase();
}

export default function Journal() {
  return (
    <section className="section journal" id="journal">
      <div className="container">
        <div className="journal__head">
          <SectionHeader
            index="04"
            eyebrow="Journal"
            title="Field notes"
            description="Writing on systems, performance and the craft of engineered interfaces."
          />
          <Button href="#" variant="ghost" className="journal__all" arrow>
            All entries
          </Button>
        </div>

        <div className="journal__list">
          {posts.map((post, i) => (
            <Reveal as="article" key={post.id} delay={i * 0.06} className="post">
              <a href={post.href} className="post__link">
                <span className="post__date mono">{formatDate(post.date)}</span>
                <div className="post__body">
                  <div className="post__meta">
                    <span className="post__category mono">{post.category}</span>
                    <span className="post__read mono">{post.readTime}</span>
                  </div>
                  <h3 className="post__title display">{post.title}</h3>
                  <p className="post__excerpt text-dim">{post.excerpt}</p>
                </div>
                <span className="post__arrow" aria-hidden="true">
                  →
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
