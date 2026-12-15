import { useRef } from 'react';
import { motion } from 'framer-motion';

const titleEase = [0.16, 1, 0.3, 1];

/**
 * Editorial masked word-by-word luxury title reveal with optional animated gold underline.
 */
export function AnimatedLuxuryTitle({
  text,
  as = 'h2',
  className = '',
  shimmer = false,
  accentBar = true,
  delay = 0,
}) {
  const words = String(text || '').split(' ');
  const Tag = motion[as] || motion.h2;

  return (
    <div className={`luxury-title-wrap ${accentBar ? 'has-accent-bar' : ''}`}>
      <Tag
        className={`luxury-animated-title ${shimmer ? 'is-gold-shimmer' : ''} ${className}`}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: 0.055,
              delayChildren: delay,
            },
          },
        }}
      >
        {words.map((word, idx) => (
          <span key={`${word}-${idx}`} className="title-word-mask">
            <motion.span
              className="title-word-inner"
              variants={{
                hidden: { y: '108%', opacity: 0, rotateX: 28 },
                visible: {
                  y: '0%',
                  opacity: 1,
                  rotateX: 0,
                  transition: { duration: 0.68, ease: titleEase },
                },
              }}
            >
              {word}
            </motion.span>
            {idx < words.length - 1 ? '\u00A0' : ''}
          </span>
        ))}
      </Tag>
      {accentBar && (
        <motion.span
          className="luxury-title-rule"
          aria-hidden="true"
          initial={{ scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85, delay: delay + 0.18, ease: titleEase }}
        />
      )}
    </div>
  );
}

/**
 * Interactive 3D perspective slab wrapper with live metallic gold specular glare
 * and true CSS 3D preserve-3d depth support for elevated child layers.
 */
export function Tilt3DCard({
  children,
  className = '',
  intensity = 6.5,
  as: Tag = 'div',
  ...rest
}) {
  const ref = useRef(null);

  const handleMove = (e) => {
    if (
      typeof window !== 'undefined' &&
      (window.matchMedia('(pointer: coarse)').matches ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches)
    ) {
      return;
    }
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rx = (0.5 - py) * intensity * 2;
    const ry = (px - 0.5) * intensity * 2;

    el.style.setProperty('--rx', `${rx.toFixed(2)}deg`);
    el.style.setProperty('--ry', `${ry.toFixed(2)}deg`);
    el.style.setProperty('--glare-x', `${(px * 100).toFixed(1)}%`);
    el.style.setProperty('--glare-y', `${(py * 100).toFixed(1)}%`);
    el.style.setProperty('--glare-opacity', '1');
  };

  const handleLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
    el.style.setProperty('--glare-opacity', '0');
  };

  return (
    <Tag
      ref={ref}
      className={`tilt3d-card ${className}`}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      {...rest}
    >
      <div className="tilt3d-glare" aria-hidden="true" />
      {children}
    </Tag>
  );
}

/**
 * Zero-overhead GPU-composited scenic mountain photography ambiance layer.
 * Uses pure CSS instead of a third WebGL context so the entire site stays 60fps.
 */
export function Ambient3DBackdrop() {
  return (
    <div className="ambient-scenic-layer" aria-hidden="true">
      <div className="ambient-photo-backdrop" />
      <div className="ambient-gold-glow" />
    </div>
  );
}
