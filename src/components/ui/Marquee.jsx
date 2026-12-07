import './Marquee.css';

/**
 * Marquee — infinite horizontal ticker. Pure CSS animation (GPU-friendly).
 * Duplicates items so the loop is seamless. Pauses on hover.
 */
export default function Marquee({ items = [], separator = '/', speed = 32 }) {
  const row = (
    <div className="marquee__row" aria-hidden="false">
      {items.map((item, i) => (
        <span className="marquee__item" key={i}>
          <span className="marquee__text display">{item}</span>
          <span className="marquee__sep" aria-hidden="true">
            {separator}
          </span>
        </span>
      ))}
    </div>
  );

  return (
    <div className="marquee" style={{ '--marquee-speed': `${speed}s` }}>
      <div className="marquee__track">
        {row}
        <div className="marquee__row" aria-hidden="true">
          {items.map((item, i) => (
            <span className="marquee__item" key={`dup-${i}`}>
              <span className="marquee__text display">{item}</span>
              <span className="marquee__sep" aria-hidden="true">
                {separator}
              </span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
