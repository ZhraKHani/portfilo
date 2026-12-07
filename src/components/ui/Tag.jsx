import './Tag.css';

/** Tag — small monospace pill used for categories / tech labels. */
export default function Tag({ children, accent = false }) {
  return <span className={`tag ${accent ? 'tag--accent' : ''}`}>{children}</span>;
}
