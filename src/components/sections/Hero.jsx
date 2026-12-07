import { motion, useReducedMotion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { hero, site } from '../../data/site';
import Button from '../ui/Button';
import './Hero.css';

/* Live UTC clock for the HUD readout — small technical detail. */
function useClock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  return now.toISOString().slice(11, 19);
}

export default function Hero() {
  const reduce = useReducedMotion();
  const clock = useClock();

  const wordVariant = {
    hidden: { y: '110%', opacity: 0 },
    show: (i) => ({
      y: '0%',
      opacity: 1,
      transition: { duration: 0.9, delay: 0.15 + i * 0.09, ease: [0.22, 1, 0.36, 1] },
    }),
  };

  return (
    <section className="hero" id="top">
      {/* Technical corner frame */}
      <div className="hero__frame" aria-hidden="true">
        <span className="hero__corner hero__corner--tl" />
        <span className="hero__corner hero__corner--tr" />
        <span className="hero__corner hero__corner--bl" />
        <span className="hero__corner hero__corner--br" />
      </div>

      <div className="container hero__inner">
        <div className="hero__topline mono">
          <span>{site.location}</span>
          <span className="hero__clock">
            UTC {clock}
            <span className="hero__blink">_</span>
          </span>
        </div>

        <div className="hero__main">
          <motion.p
            className="eyebrow hero__eyebrow"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1, duration: 0.6 }}
          >
            {hero.eyebrow}
          </motion.p>

          <h1 className="hero__headline display">
            {hero.headline.map((line, i) => (
              <span className="hero__line" key={i}>
                <motion.span
                  className={`hero__word ${
                    line === hero.accentWord ? 'text-accent' : ''
                  }`}
                  custom={i}
                  variants={reduce ? undefined : wordVariant}
                  initial={reduce ? false : 'hidden'}
                  animate={reduce ? false : 'show'}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <div className="hero__bottom">
            <motion.p
              className="hero__lead text-dim"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65, duration: 0.7 }}
            >
              {hero.lead}
            </motion.p>

            <motion.div
              className="hero__actions"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.78, duration: 0.7 }}
            >
              <Button href={hero.ctaPrimary.href} size="lg" arrow>
                {hero.ctaPrimary.label}
              </Button>
              <Button href={hero.ctaSecondary.href} size="lg" variant="line">
                {hero.ctaSecondary.label}
              </Button>
            </motion.div>
          </div>
        </div>

        {/* HUD stat strip */}
        <motion.div
          className="hero__hud"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.7 }}
        >
          {hero.hud.map((s) => (
            <div className="hero__hud-item" key={s.k}>
              <span className="hero__hud-value display">{s.v}</span>
              <span className="hero__hud-key mono">{s.k}</span>
            </div>
          ))}
          <div className="hero__hud-item hero__hud-scroll">
            <span className="hero__scroll-line" aria-hidden="true" />
            <span className="mono">Scroll</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
