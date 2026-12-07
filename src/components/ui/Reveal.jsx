import { motion, useReducedMotion } from 'framer-motion';

/**
 * Reveal — reusable scroll-triggered entrance wrapper.
 * Respects prefers-reduced-motion (renders instantly, no transform).
 *
 * props:
 *  - as: element/component to render (default motion.div)
 *  - y: initial vertical offset
 *  - delay: stagger delay in seconds
 *  - once: animate only the first time in view (default true)
 */
export default function Reveal({
  children,
  as = 'div',
  y = 28,
  delay = 0,
  once = true,
  className,
  ...rest
}) {
  const reduce = useReducedMotion();
  const MotionTag = motion[as] || motion.div;

  if (reduce) {
    const Tag = as;
    return (
      <Tag className={className} {...rest}>
        {children}
      </Tag>
    );
  }

  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </MotionTag>
  );
}
