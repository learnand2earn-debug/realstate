import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowUp } from 'lucide-react';

export const luxuryEase = [0.22, 1, 0.36, 1];

export function ScrollReveal({
  children,
  className = '',
  delay = 0,
  direction = 'up',
  distance = 32,
  scale = 0.985,
  duration = 0.72,
}) {
  const offset =
    direction === 'up'
      ? { y: distance, x: 0 }
      : direction === 'down'
        ? { y: -distance, x: 0 }
        : direction === 'left'
          ? { x: distance, y: 0 }
          : direction === 'right'
            ? { x: -distance, y: 0 }
            : { x: 0, y: 0 };

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, ...offset, scale }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration, delay, ease: luxuryEase }}
    >
      {children}
    </motion.div>
  );
}

export function ScrollParallaxImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  intensity = 38,
}) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-intensity, intensity]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.1, 1.04, 1.1]);

  return (
    <div ref={ref} className={`scroll-parallax-frame ${className}`}>
      <motion.img
        src={src}
        alt={alt}
        className={imgClassName}
        style={{ y, scale }}
        loading="lazy"
      />
    </div>
  );
}

export function ScrollHorizontalTrack({ items, onSelect }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const x = useTransform(scrollYProgress, [0, 1], ['4%', '-14%']);
  const smoothX = useSpring(x, { stiffness: 90, damping: 24 });

  return (
    <div ref={ref} className="scroll-corridor-band" aria-label="Galiyat altitude zones">
      <motion.div className="scroll-corridor-track" style={{ x: smoothX }}>
        {items.map((item) => (
          <button
            key={item.name}
            type="button"
            className="corridor-chip corridor-chip-3d corridor-chip-photo"
            onClick={() => onSelect && onSelect(item)}
          >
            {item.image && (
              <img
                src={item.image}
                alt={item.name}
                className="corridor-chip-img"
                loading="lazy"
              />
            )}
            <div className="corridor-chip-scrim" aria-hidden="true" />
            <span className="corridor-elev">{item.elevation}</span>
            <strong>{item.name}</strong>
            <small>{item.tag}</small>
          </button>
        ))}
      </motion.div>
    </div>
  );
}

export function ScrollStickyShowcase({
  kicker,
  title,
  subtitle,
  steps,
  image,
  imageAlt,
  onAction,
  actionLabel = 'Explore Full Catalog',
}) {
  const containerRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center'],
  });
  const barScale = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  return (
    <section ref={containerRef} className="sticky-story-section container">
      <div className="sticky-story-grid">
        <div className="sticky-story-left">
          <div className="sticky-story-card">
            <span className="section-kicker">{kicker}</span>
            <h2>{title}</h2>
            <p>{subtitle}</p>

            <div className="sticky-visual-box">
              <AnimatePresence mode="wait">
                <motion.img
                  key={steps[activeIndex]?.image || image}
                  src={steps[activeIndex]?.image || image}
                  alt={steps[activeIndex]?.title || imageAlt}
                  initial={{ opacity: 0.4, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.4 }}
                  transition={{ duration: 0.45, ease: luxuryEase }}
                />
              </AnimatePresence>
              <div className="sticky-visual-caption">
                <span>{steps[activeIndex]?.step || '01'}</span>
                <strong>{steps[activeIndex]?.title}</strong>
              </div>
            </div>

            <div className="sticky-progress-wrap">
              <div className="sticky-progress-track">
                <motion.div className="sticky-progress-fill" style={{ scaleX: barScale }} />
              </div>
              {onAction && (
                <button type="button" className="button button-gold" onClick={onAction}>
                  {actionLabel}
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="sticky-story-steps">
          {steps.map((item, idx) => (
            <motion.article
              key={item.step}
              className={`sticky-step-card ${activeIndex === idx ? 'is-active' : ''}`}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.45 }}
              onViewportEnter={() => setActiveIndex(idx)}
              transition={{ duration: 0.55, ease: luxuryEase }}
            >
              <div className="sticky-step-head">
                <span className="sticky-step-num">{item.step}</span>
                <span className="sticky-step-badge">{item.badge}</span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <ul className="sticky-step-bullets">
                {item.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ScrollScaleBand({ image, kicker, title, description, stats = [], children }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const bgScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.14, 1.04, 1.12]);
  const bgY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);

  return (
    <section ref={ref} className="scroll-scale-band">
      <motion.div
        className="scroll-scale-bg"
        style={{ backgroundImage: `url('${image}')`, scale: bgScale, y: bgY }}
        aria-hidden="true"
      />
      <div className="scroll-scale-overlay" aria-hidden="true" />
      <div className="container scroll-scale-inner">
        <ScrollReveal direction="up" distance={28}>
          <span className="section-kicker">{kicker}</span>
          <h2>{title}</h2>
          <p>{description}</p>
        </ScrollReveal>

        {stats.length > 0 && (
          <div className="scroll-scale-stats">
            {stats.map((st, idx) => (
              <ScrollReveal key={st.label} delay={idx * 0.08} distance={24}>
                <div className="scroll-scale-stat-card card-3d-slab">
                  <span>{st.season}</span>
                  <strong>{st.value}</strong>
                  <p>{st.label}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}

export function ScrollToTopRing() {
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, { stiffness: 180, damping: 28 });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 360);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          className="scroll-top-ring"
          aria-label="Scroll back to top"
          initial={{ opacity: 0, scale: 0.7, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.7, y: 16 }}
          whileHover={{ scale: 1.08, y: -3 }}
          whileTap={{ scale: 0.92 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <svg viewBox="0 0 44 44" className="scroll-ring-svg" aria-hidden="true">
            <circle cx="22" cy="22" r="19" className="scroll-ring-track" />
            <motion.circle
              cx="22"
              cy="22"
              r="19"
              className="scroll-ring-fill"
              style={{ pathLength: smooth }}
            />
          </svg>
          <ArrowUp />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
