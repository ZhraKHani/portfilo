import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { site, nav } from '../../data/site';
import Button from '../ui/Button';
import './Navbar.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(h > 0 ? (y / h) * 100 : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock body scroll when the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <>
      <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
        <div className="nav__inner container">
          <a href="#top" className="nav__brand" onClick={() => setOpen(false)}>
            <span className="nav__mark mono">{site.brandMark}</span>
            <span className="nav__name display">{site.brand}</span>
          </a>

          <nav className="nav__links" aria-label="Primary">
            {nav.map((item) => (
              <a key={item.id} href={item.href} className="nav__link">
                <span className="nav__link-index mono">{item.index}</span>
                <span className="nav__link-label">{item.label}</span>
              </a>
            ))}
          </nav>

          <div className="nav__actions">
            <Button href="#contact" size="md" className="nav__cta">
              Contact
            </Button>
            <button
              className={`nav__burger ${open ? 'is-open' : ''}`}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
        <div className="nav__progress" style={{ width: `${progress}%` }} />
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
            exit={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <nav className="mobile-menu__nav container">
              {nav.map((item, i) => (
                <motion.a
                  key={item.id}
                  href={item.href}
                  className="mobile-menu__link display"
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.12 + i * 0.06, duration: 0.5 }}
                >
                  <span className="mono mobile-menu__index">{item.index}</span>
                  {item.label}
                </motion.a>
              ))}
            </nav>
            <div className="mobile-menu__foot container mono">
              <a href={`tel:${site.phone.replace(/\s/g, '')}`}>{site.phone}</a>
              <span>{site.location}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
