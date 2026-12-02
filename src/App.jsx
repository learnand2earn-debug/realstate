import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Bath,
  BedDouble,
  Building2,
  Calendar,
  Check,
  ChevronDown,
  Clock,
  Crown,
  DollarSign,
  Gem,
  Handshake,
  Headset,
  Heart,
  House,
  KeyRound,
  Mail,
  MapPin,
  Maximize2,
  Menu,
  MessageCircle,
  Phone,
  Play,
  Search,
  Send,
  Shield,
  ShieldCheck,
  Sparkles,
  Star,
  UserRound,
  X,
} from 'lucide-react';
import {
  agents,
  articles,
  initialAffiliateReferrals,
  initialAffiliates,
  initialAppointments,
  initialClientDocuments,
  initialLeads,
  initialPayoutHistory,
  initialProperties,
  testimonials,
} from './data/siteData';
import {
  AboutPage,
  ContactPage,
  LegalPage,
  PropertiesPage,
  ServicesPage,
} from './components/Pages';
import { PortalWorkspace } from './components/Portals';

const features = [
  { icon: House, title: 'Trusted Agency', subtitle: '7+ Years' },
  { icon: ShieldCheck, title: '100% Secure', subtitle: 'Transactions' },
  { icon: Handshake, title: 'Expert Agents', subtitle: 'Professional Support' },
  { icon: Gem, title: 'Premium Properties', subtitle: 'Best Deals' },
  { icon: Headset, title: '24/7 Support', subtitle: 'Always Here' },
];

const ease = [0.22, 1, 0.36, 1];

function usePersistedState(key, initialValue) {
  const [state, setState] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved ? JSON.parse(saved) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(state));
    } catch {}
  }, [key, state]);

  return [state, setState];
}

function Logo({ onClick }) {
  return (
    <motion.a
      className="logo"
      href="#home"
      aria-label="W Holdings Real Estate home"
      onClick={(e) => {
        if (onClick) {
          e.preventDefault();
          onClick();
        }
      }}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      transition={{ duration: 0.25, ease }}
    >
      <img src="/images/logo.png" alt="W Holdings" className="logo-img" />
    </motion.a>
  );
}

function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });
  return <motion.div className="scroll-progress-bar" style={{ scaleX }} aria-hidden="true" />;
}

function Navbar({
  activePage,
  onNavigate,
  onOpenPortal,
  onConsultation,
  favoriteCount,
  onToggleFavoritesOnly,
  favoritesOnly,
}) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const close = () => setOpen(false);

  const navGo = (page, sectionId) => {
    close();
    onNavigate(page, sectionId);
  };

  const portalGo = (role) => {
    close();
    onOpenPortal(role);
  };

  return (
    <motion.header
      className={`navbar ${scrolled ? 'is-scrolled' : ''}`}
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease }}
    >
      <div className="nav-inner container">
        <Logo onClick={() => navGo('home')} />

        <nav className={`nav-links ${open ? 'is-open' : ''}`} aria-label="Main navigation">
          <a
            className={activePage === 'home' ? 'active' : ''}
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              navGo('home');
            }}
          >
            Home
          </a>

          <div className="nav-dropdown">
            <a
              className={activePage === 'properties' ? 'active' : ''}
              href="#properties"
              onClick={(e) => {
                e.preventDefault();
                navGo('properties');
              }}
            >
              Properties <ChevronDown />
            </a>
            <div className="dropdown-menu">
              <a
                href="#properties-catalog"
                onClick={(e) => {
                  e.preventDefault();
                  navGo('properties');
                }}
              >
                Full Property Catalog
              </a>
              <a
                href="#properties"
                onClick={(e) => {
                  e.preventDefault();
                  navGo('home', 'properties');
                }}
              >
                Featured Residences
              </a>
              <a
                href="#search"
                onClick={(e) => {
                  e.preventDefault();
                  navGo('home', 'search');
                }}
              >
                Quick Search
              </a>
            </div>
          </div>

          <a
            className={activePage === 'services' ? 'active' : ''}
            href="#services"
            onClick={(e) => {
              e.preventDefault();
              navGo('services');
            }}
          >
            Services
          </a>

          <a
            className={activePage === 'about' ? 'active' : ''}
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              navGo('about');
            }}
          >
            About
          </a>

          <a
            href="#blog"
            onClick={(e) => {
              e.preventDefault();
              navGo('home', 'blog');
            }}
          >
            Insights
          </a>

          <a
            className={activePage === 'contact' ? 'active' : ''}
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              navGo('contact');
            }}
          >
            Contact
          </a>

          <div className="nav-dropdown">
            <a
              className={activePage === 'portal' ? 'active' : 'nav-portal-trigger'}
              href="#portal"
              onClick={(e) => {
                e.preventDefault();
                portalGo('client');
              }}
            >
              Portals <ChevronDown />
            </a>
            <div className="dropdown-menu dropdown-portals">
              <a
                href="#client-portal"
                onClick={(e) => {
                  e.preventDefault();
                  portalGo('client');
                }}
              >
                <KeyRound style={{ width: '13px', height: '13px' }} /> Client Portal
              </a>
              <a
                href="#affiliate-portal"
                onClick={(e) => {
                  e.preventDefault();
                  portalGo('affiliate');
                }}
              >
                <Handshake style={{ width: '13px', height: '13px' }} /> Affiliate Portal
              </a>
              <a
                href="#admin-portal"
                onClick={(e) => {
                  e.preventDefault();
                  portalGo('admin');
                }}
              >
                <Shield style={{ width: '13px', height: '13px' }} /> Admin Portal
              </a>
            </div>
          </div>

          <div className="mobile-nav-actions">
            <div className="mobile-portal-grid">
              <button type="button" className="button button-outline" onClick={() => portalGo('client')}>
                Client Portal
              </button>
              <button type="button" className="button button-outline" onClick={() => portalGo('affiliate')}>
                Affiliate Portal
              </button>
              <button type="button" className="button button-outline" onClick={() => portalGo('admin')}>
                Admin Portal
              </button>
            </div>
            <a className="phone-link" href="tel:+923146801274">
              <Phone /> +92 314 6801274
            </a>
            <button
              className="button button-gold"
              onClick={() => {
                close();
                onConsultation();
              }}
            >
              Get Free Consultation <ArrowRight />
            </button>
          </div>
        </nav>

        <div className="nav-actions">
          {favoriteCount > 0 && (
            <button
              className={`button button-outline nav-saved-btn ${favoritesOnly ? 'active' : ''}`}
              type="button"
              onClick={onToggleFavoritesOnly}
              title="Show Saved Properties"
              style={{ padding: '6px 12px', fontSize: '12px' }}
            >
              <Heart fill="currentColor" style={{ width: '14px', height: '14px', color: '#f5c963' }} />
              <span>Saved ({favoriteCount})</span>
            </button>
          )}
          <a className="phone-link" href="tel:+923146801274" aria-label="Call W Holdings">
            <Phone /> <span>+92 314 6801274</span>
          </a>
          <button className="button button-gold consultation-button" onClick={() => onConsultation()}>
            <span>Free Consultation</span> <ArrowRight />
          </button>
          <button
            className={`menu-button ${open ? 'open' : ''}`}
            type="button"
            aria-label={open ? 'Close navigation' : 'Open navigation'}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </motion.header>
  );
}

function Reveal({ children, className = '', delay = 0, y = 26, scale = 0.985 }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, scale }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.72, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

function Hero({ onTour, onExplore }) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 45, damping: 22 });
  const sy = useSpring(my, { stiffness: 45, damping: 22 });
  const imageX = useTransform(sx, [-0.5, 0.5], [-8, 8]);
  const imageY = useTransform(sy, [-0.5, 0.5], [-5, 5]);

  const onMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    mx.set((event.clientX - rect.left) / rect.width - 0.5);
    my.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  const container = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
  };
  const item = {
    hidden: { opacity: 0, y: 22 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease } },
  };

  return (
    <section
      className="hero"
      id="home"
      onMouseMove={onMouseMove}
      onMouseLeave={() => {
        mx.set(0);
        my.set(0);
      }}
    >
      <motion.div
        className="hero-image"
        style={{ x: imageX, y: imageY }}
        animate={{ scale: [1.02, 1.05, 1.02] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
      />
      <div className="hero-shade" />
      <div className="hero-glow" />
      <div className="hero-mist hero-mist-1" aria-hidden="true" />
      <div className="hero-mist hero-mist-2" aria-hidden="true" />
      <div className="particles" aria-hidden="true">
        {Array.from({ length: 14 }, (_, index) => (
          <span
            key={index}
            style={{
              '--i': index,
              left: `${6 + ((index * 17) % 90)}%`,
              top: `${15 + ((index * 23) % 72)}%`,
            }}
          />
        ))}
      </div>
      <motion.div
        className="hero-content container"
        variants={container}
        initial="hidden"
        animate="visible"
      >
        <motion.div className="eyebrow" variants={item}>
          <Sparkles /> Nathia Gali • Galiyat, Pakistan
        </motion.div>
        <motion.h1 variants={item}>
          <span>Find Your</span>
          <strong>Dream Property</strong>
        </motion.h1>
        <motion.h2 variants={item}>with W Holdings Real Estate</motion.h2>
        <motion.p variants={item}>
          Buy, Sell or Rent mountain villas, pine chalets & estates in Nathia Gali, Pakistan.
          <br />
          Your trusted Galiyat real estate partner for enduring family & investment value.
        </motion.p>
        <motion.div className="hero-buttons" variants={item}>
          <button className="button button-gold button-large" type="button" onClick={onExplore}>
            Explore Properties <ArrowRight />
          </button>
          <button className="button button-outline button-large" type="button" onClick={onTour}>
            <span className="play-icon">
              <Play fill="currentColor" />
            </span>{' '}
            Watch Video
          </button>
        </motion.div>
      </motion.div>
      <div className="scroll-hint" aria-hidden="true">
        <span />
      </div>
    </section>
  );
}

function SearchPanel({ filters, setFilters, onSearch }) {
  const update = (key) => (event) =>
    setFilters((current) => ({ ...current, [key]: event.target.value }));
  return (
    <form className="search-panel" id="search" onSubmit={onSearch}>
      <label className="search-field">
        <House />
        <span>
          <small>Property Type</small>
          <span className="select-wrap">
            <select value={filters.type} onChange={update('type')} aria-label="Property type">
              <option>Any Type</option>
              <option>Villa</option>
              <option>House</option>
              <option>Apartment</option>
            </select>
            <ChevronDown />
          </span>
        </span>
      </label>
      <label className="search-field">
        <MapPin />
        <span>
          <small>Location</small>
          <span className="select-wrap">
            <select value={filters.location} onChange={update('location')} aria-label="Property location">
              <option value="All Cities">All Galiyat Zones</option>
              <option value="Nathia Gali">Nathia Gali (Miranjani, Lalazar, Kalabagh)</option>
              <option value="Mushkpuri">Mushkpuri Trail</option>
              <option value="Dunga Gali">Dunga Gali</option>
              <option value="Ayubia">Ayubia Road</option>
              <option value="Changla">Changla Gali</option>
            </select>
            <ChevronDown />
          </span>
        </span>
      </label>
      <label className="search-field">
        <DollarSign />
        <span>
          <small>Price Range</small>
          <span className="select-wrap">
            <select value={filters.price} onChange={update('price')} aria-label="Price range">
              <option value="any">Any Price</option>
              <option value="under400">Under $400k</option>
              <option value="400to600">$400k – $600k</option>
              <option value="over600">$600k+</option>
            </select>
            <ChevronDown />
          </span>
        </span>
      </label>
      <button className="button button-gold search-button" type="submit">
        <Search /> Search Properties
      </button>
    </form>
  );
}

function Features() {
  return (
    <section className="features container" id="services" aria-label="Why choose W Holdings">
      {features.map((feature, index) => {
        const Icon = feature.icon;
        return (
          <Reveal key={feature.title} delay={index * 0.08} y={24} scale={0.95}>
            <motion.div
              className="feature-card"
              whileHover={{ y: -6, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 300, damping: 22 }}
            >
              <Icon />
              <p>
                {feature.title}
                <span>{feature.subtitle}</span>
              </p>
            </motion.div>
          </Reveal>
        );
      })}
    </section>
  );
}

function PropertyCard({ property, favorite, onFavorite, onOpen, index }) {
  const onTilt = (event) => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    card.style.setProperty('--ry', `${x * 4}deg`);
    card.style.setProperty('--rx', `${y * -4}deg`);
  };
  const resetTilt = (event) => {
    event.currentTarget.style.setProperty('--ry', '0deg');
    event.currentTarget.style.setProperty('--rx', '0deg');
  };

  return (
    <motion.article
      layout
      className="property-card"
      initial={{ opacity: 0, y: 32, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.2 } }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.6, delay: Math.min(index * 0.05, 0.25), ease }}
      whileHover={{ y: -7 }}
      onMouseMove={onTilt}
      onMouseLeave={resetTilt}
    >
      <div
        className="property-image"
        onClick={() => onOpen(property)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && onOpen(property)}
      >
        <img
          src={property.image}
          alt={`${property.title} in ${property.location}, ${property.priceLabel}`}
          loading="lazy"
        />
        <div className="property-shade" />
        <span
          className={`status-badge ${property.status === 'For Rent' ? 'badge-rent' : 'badge-sale'}`}
        >
          {property.status}
        </span>
        <span className="property-price">{property.priceLabel}</span>
        <motion.button
          className={`favorite-button ${favorite ? 'is-favorite' : ''}`}
          type="button"
          whileHover={{ scale: 1.14 }}
          whileTap={{ scale: 0.82 }}
          aria-label={
            favorite ? `Remove ${property.title} from favorites` : `Save ${property.title} to favorites`
          }
          aria-pressed={favorite}
          onClick={(e) => {
            e.stopPropagation();
            onFavorite(property);
          }}
        >
          <Heart fill={favorite ? 'currentColor' : 'none'} stroke={favorite ? 'currentColor' : '#ffffff'} />
        </motion.button>
      </div>
      <button className="property-info" type="button" onClick={() => onOpen(property)}>
        <h3>{property.title}</h3>
        <p>
          <MapPin /> {property.location}
        </p>
        <div className="property-specs">
          <span>
            <BedDouble /> {property.beds} Beds
          </span>
          <span>
            <Bath /> {property.baths} Baths
          </span>
          <span>
            <Maximize2 /> {property.area}
          </span>
        </div>
      </button>
    </motion.article>
  );
}

function CountUp({ value, suffix }) {
  const ref = useRef(null);
  const visible = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!visible) return;
    let frame;
    const start = performance.now();
    const animate = (now) => {
      const progress = Math.min((now - start) / 1400, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(value * eased));
      if (progress < 1) frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [visible, value]);

  return (
    <strong ref={ref}>
      {count}
      {suffix}
    </strong>
  );
}

function About({ onLearnMore }) {
  return (
    <section className="about-section" id="about">
      <div className="about-ambient" />
      <div className="about-grid container">
        <Reveal className="about-visual">
          <img src="/images/about-city.jpg" alt="Nathia Gali pine mountain valley and chalets in Pakistan" loading="lazy" />
        </Reveal>
        <Reveal className="about-copy" delay={0.1}>
          <span className="section-kicker">About W Holdings</span>
          <h2>
            Nathia Gali Estates, <span>Crafted for Generations</span>
          </h2>
          <p>
            W Holdings Real Estate specializes in GDA-verified mountain villas, cedar chalets, and holiday residences across Nathia Gali and the Galiyat belt of Pakistan. With on-ground teams and transparent transfer handling, owning in the hills is effortless.
          </p>
          <button className="button button-gold" type="button" onClick={onLearnMore}>
            Learn More <ArrowRight />
          </button>
        </Reveal>
        <Reveal className="stats-card" delay={0.18}>
          <div>
            <House />
            <CountUp value={10} suffix="K+" />
            <span>Happy Clients</span>
          </div>
          <div>
            <Building2 />
            <CountUp value={5} suffix="K+" />
            <span>Properties Listed</span>
          </div>
          <div>
            <Star />
            <CountUp value={99} suffix="%" />
            <span>Client Satisfaction</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function AgentsSection() {
  return (
    <section className="agents-section container" id="agents">
      <Reveal className="section-heading">
        <div>
          <h2>Meet Our Expert Advisors</h2>
          <p>Dedicated real estate specialists committed to your lifestyle and portfolio goals</p>
        </div>
      </Reveal>
      <div className="agents-grid">
        {agents.map((agent, index) => (
          <Reveal key={agent.id} delay={index * 0.1} y={28} scale={0.96}>
            <motion.div
              className="agent-card"
              whileHover={{ y: -7, scale: 1.01 }}
              transition={{ type: 'spring', stiffness: 280, damping: 22 }}
            >
              <div className="agent-avatar-wrap">
                <img src={agent.avatar} alt={agent.name} className="agent-avatar" loading="lazy" />
              </div>
              <h3>{agent.name}</h3>
              <div className="agent-role">{agent.role}</div>
              <div className="agent-specialty">{agent.specialty}</div>
              <div className="agent-deals">
                <Award /> {agent.deals}
              </div>
              <div className="agent-actions">
                <a
                  className="button button-gold"
                  href={`https://wa.me/923146801274?text=${encodeURIComponent(
                    `Hello ${agent.name}, I am contacting you through W Holdings Real Estate to inquire about properties.`
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  <MessageCircle style={{ width: '15px', height: '15px' }} /> WhatsApp
                </a>
                <a className="button button-outline" href="tel:+923146801274">
                  <Phone style={{ width: '15px', height: '15px' }} /> Call
                </a>
              </div>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function TestimonialsSection() {
  return (
    <section className="testimonials-section container" id="testimonials">
      <Reveal className="section-heading">
        <div>
          <h2>Client Stories & Trust</h2>
          <p>Hear from homeowners and investors who discovered their residence with W Holdings</p>
        </div>
      </Reveal>
      <div className="testimonials-grid">
        {testimonials.map((item, index) => (
          <Reveal key={item.id} delay={index * 0.1} y={28} scale={0.96}>
            <motion.div
              className="testimonial-card"
              whileHover={{ y: -6, scale: 1.01 }}
              transition={{ type: 'spring', stiffness: 280, damping: 22 }}
            >
              <div>
                <div className="testimonial-stars">
                  {Array.from({ length: item.rating }).map((_, i) => (
                    <Star key={i} fill="currentColor" />
                  ))}
                </div>
                <p className="testimonial-quote">"{item.quote}"</p>
              </div>
              <div className="testimonial-author">
                <div>
                  <strong>{item.name}</strong>
                  <small>{item.location}</small>
                </div>
                <span className="testimonial-tag">{item.tag}</span>
              </div>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function BlogSection({ onReadArticle }) {
  return (
    <section className="blog-section container" id="blog">
      <Reveal className="section-heading">
        <div>
          <h2>Market Insights & Trends</h2>
          <p>In-depth analysis, investment advisory, and architectural intelligence</p>
        </div>
      </Reveal>
      <div className="blog-grid">
        {articles.map((article, index) => (
          <Reveal key={article.id} delay={index * 0.1} y={28} scale={0.96}>
            <motion.article
              className="blog-card"
              whileHover={{ y: -7, scale: 1.01 }}
              transition={{ type: 'spring', stiffness: 280, damping: 22 }}
            >
              <div className="blog-image-wrap">
                <img src={article.image} alt={article.title} loading="lazy" />
                <span className="blog-category-badge">{article.category}</span>
              </div>
              <div className="blog-body">
                <div className="blog-meta">
                  <span>
                    <Calendar /> {article.date}
                  </span>
                  <span>
                    <Clock /> {article.readTime}
                  </span>
                </div>
                <h3>{article.title}</h3>
                <p>{article.snippet}</p>
                <button
                  className="blog-read-more"
                  type="button"
                  onClick={() => onReadArticle(article)}
                >
                  Read Full Insight <ArrowRight style={{ width: '14px', height: '14px' }} />
                </button>
              </div>
            </motion.article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function PortalShowcaseBand({ onOpenPortal }) {
  const portals = [
    {
      role: 'client',
      icon: KeyRound,
      tag: 'Buyers & Investors',
      title: 'Client Private Desk',
      desc: 'Track acquisition milestones, manage your saved shortlist, schedule private viewings, and review escrow documents.',
      cta: 'Enter Client Portal',
    },
    {
      role: 'affiliate',
      icon: Handshake,
      tag: 'Referral Partners',
      title: 'Affiliate Partner Network',
      desc: 'Generate tracked referral URLs, introduce high-net-worth buyers, monitor commissions, and request wire payouts.',
      cta: 'Enter Affiliate Portal',
    },
    {
      role: 'admin',
      icon: Shield,
      tag: 'Leadership & Brokers',
      title: 'Executive Admin Suite',
      desc: 'Publish and manage property listings, oversee incoming client leads CRM, and approve affiliate commission payouts.',
      cta: 'Enter Admin Portal',
    },
  ];

  return (
    <section className="portal-showcase container" aria-label="Dedicated Stakeholder Portals">
      <Reveal className="section-heading">
        <div>
          <h2>Dedicated Stakeholder Portals</h2>
          <p>Purpose-built workspaces for clients, referral partners, and brokerage management</p>
        </div>
      </Reveal>
      <div className="portal-showcase-grid">
        {portals.map((item, idx) => {
          const Icon = item.icon;
          return (
            <Reveal key={item.role} delay={idx * 0.08} y={24}>
              <motion.div
                className="portal-showcase-card"
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 280, damping: 22 }}
              >
                <div className="portal-showcase-top">
                  <div className="portal-showcase-icon">
                    <Icon />
                  </div>
                  <span className="portal-showcase-tag">{item.tag}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
                <button
                  type="button"
                  className="button button-outline"
                  onClick={() => onOpenPortal(item.role)}
                >
                  {item.cta} <ArrowRight />
                </button>
              </motion.div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

function SiteFooter({ onNavigate, onOpenPortal, onSubscribeNewsletter }) {
  const [email, setEmail] = useState('');
  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    onSubscribeNewsletter(email);
    setEmail('');
  };

  return (
    <footer className="site-footer">
      <div className="footer-grid container">
        <div className="footer-brand">
          <Logo onClick={() => onNavigate('home')} />
          <p>
            W Holdings Real Estate connects families and investors with GDA-verified mountain villas, pine chalets, and holiday residences across Nathia Gali & Galiyat, Pakistan.
          </p>
          <div className="footer-socials">
            <a
              className="footer-social-link"
              href="https://wa.me/923146801274"
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
            >
              <MessageCircle />
            </a>
            <a className="footer-social-link" href="tel:+923146801274" aria-label="Phone">
              <Phone />
            </a>
            <a className="footer-social-link" href="mailto:info@wholdings.pk" aria-label="Email">
              <Mail />
            </a>
          </div>
        </div>

        <div className="footer-column">
          <h4>Explore</h4>
          <ul>
            <li>
              <a href="#home" onClick={(e) => { e.preventDefault(); onNavigate('home'); }}>
                Home
              </a>
            </li>
            <li>
              <a href="#properties" onClick={(e) => { e.preventDefault(); onNavigate('properties'); }}>
                Properties Catalog
              </a>
            </li>
            <li>
              <a href="#services" onClick={(e) => { e.preventDefault(); onNavigate('services'); }}>
                Advisory & Services
              </a>
            </li>
            <li>
              <a href="#about" onClick={(e) => { e.preventDefault(); onNavigate('about'); }}>
                About W Holdings
              </a>
            </li>
            <li>
              <a href="#contact" onClick={(e) => { e.preventDefault(); onNavigate('contact'); }}>
                Contact & Offices
              </a>
            </li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>Portals & Access</h4>
          <ul>
            <li>
              <a href="#client-portal" onClick={(e) => { e.preventDefault(); onOpenPortal('client'); }}>
                Client Private Portal
              </a>
            </li>
            <li>
              <a href="#affiliate-portal" onClick={(e) => { e.preventDefault(); onOpenPortal('affiliate'); }}>
                Affiliate Partner Portal
              </a>
            </li>
            <li>
              <a href="#admin-portal" onClick={(e) => { e.preventDefault(); onOpenPortal('admin'); }}>
                Executive Admin Portal
              </a>
            </li>
            <li>
              <a href="#agents" onClick={(e) => { e.preventDefault(); onNavigate('home', 'agents'); }}>
                Senior Advisors
              </a>
            </li>
            <li>
              <a href="#blog" onClick={(e) => { e.preventDefault(); onNavigate('home', 'blog'); }}>
                Market Insights
              </a>
            </li>
          </ul>
        </div>

        <div className="footer-column footer-newsletter">
          <h4>Stay Informed</h4>
          <p>Subscribe for exclusive off-market listings, private viewings, and market updates.</p>
          <form className="newsletter-form" onSubmit={handleSubscribe}>
            <input
              type="email"
              required
              placeholder="Your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button className="button button-gold" type="submit" aria-label="Subscribe">
              <Send style={{ width: '15px', height: '15px' }} />
            </button>
          </form>
          <div className="footer-contact-list" style={{ marginTop: '20px' }}>
            <div className="footer-contact-item">
              <Phone /> <span>+92 314 6801274</span>
            </div>
            <div className="footer-contact-item">
              <MapPin /> <span>Nathia Gali • Islamabad • Lahore • Karachi</span>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom container">
        <p>© {new Date().getFullYear()} W Holdings Real Estate. All rights reserved.</p>
        <div className="footer-bottom-links">
          <a href="#privacy" onClick={(e) => { e.preventDefault(); onNavigate('privacy'); }}>
            Privacy Policy
          </a>
          <a href="#terms" onClick={(e) => { e.preventDefault(); onNavigate('terms'); }}>
            Terms of Service
          </a>
          <a href="#contact" onClick={(e) => { e.preventDefault(); onNavigate('contact'); }}>
            Contact Concierge
          </a>
        </div>
      </div>
    </footer>
  );
}

function Modal({ children, onClose, className = '', label }) {
  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  return (
    <motion.div
      className="modal-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <motion.div
        className={`modal ${className}`}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        initial={{ opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 16, scale: 0.98 }}
        transition={{ duration: 0.35, ease }}
      >
        <button className="modal-close" type="button" onClick={onClose} aria-label="Close dialog">
          <X />
        </button>
        {children}
      </motion.div>
    </motion.div>
  );
}

function PropertyModal({ property, onClose, favorite, onFavorite, onScheduleTour }) {
  const whatsappText = encodeURIComponent(
    `Hello W Holdings, I am interested in ${property.title} in ${property.location} (${property.priceLabel}). Please share more details and arrange a viewing.`
  );
  return (
    <Modal onClose={onClose} className="property-modal" label={`${property.title} details`}>
      <div className="modal-property-image">
        <img src={property.image} alt={property.title} />
      </div>
      <div className="modal-property-content">
        <span className="section-kicker">Premium Property • {property.status}</span>
        <h2>{property.title}</h2>
        <p className="modal-location">
          <MapPin /> {property.location}
        </p>
        <strong className="modal-price">{property.priceLabel}</strong>
        <div className="modal-specs">
          <span>
            <BedDouble /> {property.beds} Bedrooms
          </span>
          <span>
            <Bath /> {property.baths} Bathrooms
          </span>
          <span>
            <Maximize2 /> {property.area}
          </span>
        </div>
        <p>{property.description}</p>
        <div className="amenities">
          {[
            'Premium finishing',
            'Private parking',
            'Landscaped exterior',
            '24/7 security',
            'Smart Automation',
            'Swimming Pool',
          ].map((amenity) => (
            <span key={amenity}>
              <Check /> {amenity}
            </span>
          ))}
        </div>
        <div className="modal-actions">
          <a
            className="button button-gold"
            href={`https://wa.me/923146801274?text=${whatsappText}`}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle /> WhatsApp Agent
          </a>
          <button className="button button-outline" type="button" onClick={() => onFavorite(property)}>
            <Heart fill={favorite ? 'currentColor' : 'none'} /> {favorite ? 'Saved' : 'Save Property'}
          </button>
          <button
            className="button button-gold"
            type="button"
            onClick={() => onScheduleTour(property)}
          >
            Schedule Viewing
          </button>
        </div>
      </div>
    </Modal>
  );
}

function TourModal({ properties, onClose }) {
  const [slide, setSlide] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing || properties.length === 0) return;
    const interval = setInterval(
      () => setSlide((current) => (current + 1) % properties.length),
      3000
    );
    return () => clearInterval(interval);
  }, [playing, properties.length]);

  const currentProp = properties[slide] || properties[0];
  if (!currentProp) return null;

  return (
    <Modal onClose={onClose} className="tour-modal" label="W Holdings cinematic property tour">
      <div className="tour-screen">
        <AnimatePresence mode="wait">
          <motion.img
            key={currentProp.id}
            src={currentProp.image}
            alt={currentProp.title}
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: playing ? 1.02 : 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
          />
        </AnimatePresence>
        <div className="tour-overlay" />
        <div className="tour-mist" aria-hidden="true" />
        <div className="tour-caption">
          <span>W Holdings • Nathia Gali, Pakistan</span>
          <h2>{currentProp.title}</h2>
          <p>
            <MapPin /> {currentProp.location} •{' '}
            <strong style={{ color: '#ffe18b' }}>{currentProp.priceLabel}</strong>
          </p>
        </div>
        <button
          className="tour-play"
          type="button"
          onClick={() => setPlaying((value) => !value)}
          aria-label={playing ? 'Pause property tour' : 'Play property tour'}
        >
          {playing ? <span className="pause-icon">Ⅱ</span> : <Play fill="currentColor" />}
        </button>
      </div>
      <div className="tour-controls">
        <button
          type="button"
          onClick={() => setSlide((slide - 1 + properties.length) % properties.length)}
          aria-label="Previous property"
        >
          <ArrowLeft />
        </button>
        <div>
          {properties.map((property, index) => (
            <button
              key={property.id}
              className={slide === index ? 'active' : ''}
              type="button"
              onClick={() => setSlide(index)}
              aria-label={`Show ${property.title}`}
            />
          ))}
        </div>
        <span>
          {String(slide + 1).padStart(2, '0')} / {String(properties.length).padStart(2, '0')}
        </span>
        <button
          type="button"
          onClick={() => setSlide((slide + 1) % properties.length)}
          aria-label="Next property"
        >
          <ArrowRight />
        </button>
      </div>
    </Modal>
  );
}

function ConsultationModal({ onClose, defaultInterest = 'Buying a property', onRecordLead }) {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    interest: defaultInterest,
    message: '',
  });
  const update = (key) => (event) =>
    setForm((current) => ({ ...current, [key]: event.target.value }));
  const submit = (event) => {
    event.preventDefault();
    if (onRecordLead) {
      onRecordLead({
        clientName: form.name,
        phone: form.phone,
        email: 'whatsapp-consultation@client',
        propertyTitle: form.interest,
        interest: form.interest,
        budget: 'Consultation',
        notes: form.message || 'Submitted via Consultation Modal.',
      });
    }
    const text = encodeURIComponent(
      `Hello W Holdings, I would like a consultation.\n\nName: ${form.name}\nPhone: ${form.phone}\nInterested in: ${form.interest}\nMessage: ${
        form.message || 'Please contact me to discuss my property requirements.'
      }`
    );
    window.open(`https://wa.me/923146801274?text=${text}`, '_blank', 'noopener,noreferrer');
    onClose();
  };

  return (
    <Modal onClose={onClose} className="consultation-modal" label="Get a free consultation">
      <div className="consultation-heading">
        <span className="consultation-icon">
          <MessageCircle />
        </span>
        <span className="section-kicker">Private Advisory</span>
        <h2>Get Free Consultation</h2>
        <p>
          Tell us what you are looking for. Your inquiry is logged with our desk and opens securely in WhatsApp.
        </p>
      </div>
      <form onSubmit={submit} className="consultation-form">
        <label>
          <span>Full Name</span>
          <div>
            <UserRound />
            <input
              required
              autoFocus
              value={form.name}
              onChange={update('name')}
              placeholder="Your full name"
            />
          </div>
        </label>
        <label>
          <span>Phone Number</span>
          <div>
            <Phone />
            <input
              required
              type="tel"
              minLength="7"
              value={form.phone}
              onChange={update('phone')}
              placeholder="Your phone number"
            />
          </div>
        </label>
        <label>
          <span>I am interested in</span>
          <div>
            <House />
            <select value={form.interest} onChange={update('interest')}>
              <option>Buying a property</option>
              <option>Selling a property</option>
              <option>Renting a property</option>
              <option>Investment consultation</option>
            </select>
            <ChevronDown />
          </div>
        </label>
        <label>
          <span>
            Message <small>(optional)</small>
          </span>
          <div className="message-input">
            <Mail />
            <textarea
              value={form.message}
              onChange={update('message')}
              placeholder="Tell us about your requirements or budget"
              rows="3"
            />
          </div>
        </label>
        <button className="button button-gold button-large" type="submit">
          Continue on WhatsApp <Send />
        </button>
      </form>
      <p className="form-note">
        <ShieldCheck /> Your details are directly sent to our verified advisory desk at +92 314 6801274.
      </p>
    </Modal>
  );
}

function AboutModal({ onClose, onOpenAboutPage }) {
  return (
    <Modal onClose={onClose} className="about-modal" label="About W Holdings Real Estate">
      <span className="section-kicker">Our Story</span>
      <h2>
        Building Better Lives,
        <br />
        <span>One Home at a Time</span>
      </h2>
      <p>
        W Holdings Real Estate helps buyers, sellers and investors make confident property decisions. Our approach combines global reach, curated trophy listings, and discreet personal advisory at every step.
      </p>
      <div className="about-values">
        <div>
          <ShieldCheck />
          <h3>Trusted Guidance</h3>
          <p>Clear advice and secure transactions from first viewing to final legal handover.</p>
        </div>
        <div>
          <Handshake />
          <h3>People First</h3>
          <p>Dedicated luxury experts who shape every search around your lifestyle and investment goals.</p>
        </div>
        <div>
          <Gem />
          <h3>Premium Selection</h3>
          <p>Only handpicked residences and villas chosen for lasting architectural and monetary value.</p>
        </div>
      </div>
      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
        <button
          type="button"
          className="button button-gold"
          onClick={() => {
            onClose();
            onOpenAboutPage();
          }}
        >
          View Global Offices & Heritage <ArrowRight />
        </button>
        <a className="button button-outline" href="tel:+923146801274">
          <Phone /> Talk to Leadership
        </a>
      </div>
    </Modal>
  );
}

function ArticleModal({ article, onClose, onConsultation }) {
  return (
    <Modal onClose={onClose} className="consultation-modal" label={article.title}>
      <div style={{ textAlign: 'left' }}>
        <img
          src={article.image}
          alt={article.title}
          style={{
            width: '100%',
            height: '220px',
            objectFit: 'cover',
            borderRadius: '12px',
            marginBottom: '16px',
          }}
        />
        <span
          className="blog-category-badge"
          style={{ position: 'static', display: 'inline-block', marginBottom: '10px' }}
        >
          {article.category}
        </span>
        <h2 style={{ fontSize: '22px', margin: '0 0 10px', color: '#fff' }}>{article.title}</h2>
        <div
          style={{
            display: 'flex',
            gap: '14px',
            color: '#94a3b8',
            fontSize: '12px',
            marginBottom: '16px',
          }}
        >
          <span>
            <Calendar style={{ width: '13px', height: '13px', display: 'inline', verticalAlign: 'middle' }} />{' '}
            {article.date}
          </span>
          <span>
            <Clock style={{ width: '13px', height: '13px', display: 'inline', verticalAlign: 'middle' }} />{' '}
            {article.readTime}
          </span>
        </div>
        <p style={{ color: '#cbd5e1', lineHeight: '1.7', fontSize: '14px', marginBottom: '16px' }}>
          {article.snippet}
        </p>
        <p style={{ color: '#cbd5e1', lineHeight: '1.7', fontSize: '14px', marginBottom: '24px' }}>
          Our Galiyat market desk indicates that verified mountain villas and holiday chalets in Nathia Gali remain among the strongest performing residential assets in Northern Pakistan. W Holdings provides full legal, GDA NOC, and engineering advisory for domestic and overseas families.
        </p>
        <button
          className="button button-gold"
          type="button"
          onClick={() => {
            onClose();
            onConsultation();
          }}
        >
          Consult an Advisor <ArrowRight />
        </button>
      </div>
    </Modal>
  );
}

function App() {
  const [activePage, setActivePage] = useState('home');
  const [portalRole, setPortalRole] = useState('client');
  const [portalUser, setPortalUser] = usePersistedState('wholdings_portal_user_v2', null);

  const [properties, setProperties] = usePersistedState('wholdings_properties_v2', initialProperties);
  const [favorites, setFavorites] = usePersistedState('wholdings_favorites_v2', []);
  const [leads, setLeads] = usePersistedState('wholdings_leads_v2', initialLeads);
  const [appointments, setAppointments] = usePersistedState(
    'wholdings_appointments_v2',
    initialAppointments
  );
  const [documents] = useState(initialClientDocuments);
  const [affiliates, setAffiliates] = usePersistedState('wholdings_affiliates_v2', initialAffiliates);
  const [affiliateReferrals, setAffiliateReferrals] = usePersistedState(
    'wholdings_affiliate_referrals_v2',
    initialAffiliateReferrals
  );
  const [payoutHistory, setPayoutHistory] = usePersistedState(
    'wholdings_payout_history_v2',
    initialPayoutHistory
  );

  const [filters, setFilters] = useState({
    type: 'Any Type',
    location: 'All Cities',
    price: 'any',
  });
  const [appliedFilters, setAppliedFilters] = useState(filters);
  const [statusTab, setStatusTab] = useState('All');
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [modal, setModal] = useState(null);
  const [consultationInterest, setConsultationInterest] = useState('Buying a property');
  const [toast, setToast] = useState('');

  useEffect(() => {
    if (!toast) return;
    const timeout = setTimeout(() => setToast(''), 3200);
    return () => clearTimeout(timeout);
  }, [toast]);

  const navigateTo = (page, sectionId) => {
    setActivePage(page);
    if (sectionId) {
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const openPortal = (role) => {
    setPortalRole(role);
    if (portalUser) {
      const defaults = {
        client: { name: 'Usman Farooq', email: 'usman.farooq@capitalpk.com' },
        affiliate: { name: 'Zainab Malik', email: 'zainab@margallaadvisors.pk' },
        admin: { name: 'Hamza Tariq', email: 'admin@wholdings.pk' },
      };
      setPortalUser({ role, ...defaults[role] });
    }
    setActivePage('portal');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const switchPortalRole = (role) => {
    setPortalRole(role);
    if (portalUser) {
      const defaults = {
        client: { name: 'Usman Farooq', email: 'usman.farooq@capitalpk.com' },
        affiliate: { name: 'Zainab Malik', email: 'zainab@margallaadvisors.pk' },
        admin: { name: 'Hamza Tariq', email: 'admin@wholdings.pk' },
      };
      setPortalUser({ role, ...defaults[role] });
    }
  };

  const search = (event) => {
    event.preventDefault();
    setAppliedFilters({ ...filters });
    setStatusTab('All');
    document.getElementById('properties')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const visibleProperties = properties.filter((property) => {
    if (statusTab === 'Favorites') {
      return favorites.includes(property.id);
    }
    if (statusTab === 'For Sale' && property.status !== 'For Sale') return false;
    if (statusTab === 'For Rent' && property.status !== 'For Rent') return false;

    if (appliedFilters.type !== 'Any Type' && property.type !== appliedFilters.type) return false;
    if (
      appliedFilters.location !== 'All Cities' &&
      !property.location.toLowerCase().includes(appliedFilters.location.toLowerCase())
    )
      return false;
    if (appliedFilters.price === 'under400' && property.price >= 400000) return false;
    if (
      appliedFilters.price === '400to600' &&
      (property.price < 400000 || property.price > 600000)
    )
      return false;
    if (appliedFilters.price === 'over600' && property.price < 600000) return false;
    return true;
  });

  const toggleFavorite = (property) => {
    const exists = favorites.includes(property.id);
    setFavorites((current) =>
      exists ? current.filter((id) => id !== property.id) : [...current, property.id]
    );
    setToast(
      exists
        ? `${property.title} removed from saved properties`
        : `${property.title} saved to your shortlist!`
    );
  };

  const resetSearch = () => {
    const reset = { type: 'Any Type', location: 'All Cities', price: 'any' };
    setFilters(reset);
    setAppliedFilters(reset);
    setStatusTab('All');
  };

  const openScheduleTour = (property) => {
    setSelectedProperty(null);
    setConsultationInterest(`Viewing tour for ${property.title} (${property.location})`);
    setModal('consultation');
  };

  // Connected Portal Handlers
  const handleRecordLead = (payload) => {
    const newLead = {
      id: `LD-${Math.floor(1050 + Math.random() * 8900)}`,
      clientName: payload.clientName,
      phone: payload.phone || '+92 314 6801274',
      email: payload.email || 'client@inquiry',
      propertyTitle: payload.propertyTitle || 'General Portfolio',
      interest: payload.interest || 'Buying a property',
      budget: payload.budget || 'Upon Request',
      status: 'New',
      advisor: 'Hamza Tariq',
      source: payload.source || 'Direct Website',
      date: new Date().toISOString().slice(0, 10),
      notes: payload.notes || '',
    };
    setLeads((prev) => [newLead, ...prev]);
    setToast('Inquiry submitted to W Holdings Advisory Desk.');
  };

  const handleBookAppointment = (apt) => {
    const newApt = {
      id: `APT-${Math.floor(310 + Math.random() * 600)}`,
      propertyId: apt.propertyId,
      propertyTitle: apt.propertyTitle,
      location: apt.location,
      date: apt.date,
      time: apt.time,
      format: apt.format,
      advisor: 'Hamza Tariq',
      status: 'Pending Confirmation',
    };
    setAppointments((prev) => [newApt, ...prev]);
    setLeads((prev) => [
      {
        id: `LD-${Math.floor(1050 + Math.random() * 8900)}`,
        clientName: apt.clientName || 'Portal Client',
        phone: 'Client Portal',
        email: apt.clientEmail || 'client@wholdings.pk',
        propertyTitle: apt.propertyTitle,
        interest: 'Private Viewing',
        budget: 'Scheduled',
        status: 'Tour Scheduled',
        advisor: 'Hamza Tariq',
        source: 'Client Portal',
        date: apt.date,
        notes: `${apt.format} requested for ${apt.date} at ${apt.time}.`,
      },
      ...prev,
    ]);
    setToast(`Viewing request scheduled for ${apt.propertyTitle}.`);
  };

  const handleCancelAppointment = (id) => {
    setAppointments((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status: 'Cancelled' } : a))
    );
    setToast('Viewing appointment cancelled.');
  };

  const handleAddReferral = (refData) => {
    const newRef = {
      id: `REF-${Math.floor(710 + Math.random() * 280)}`,
      clientName: refData.clientName,
      propertyTitle: refData.propertyTitle,
      dealValue: refData.dealValue,
      commission: refData.commission,
      stage: 'Consultation Booked',
      channel: refData.channel,
      date: new Date().toISOString().slice(0, 10),
    };
    setAffiliateReferrals((prev) => [newRef, ...prev]);
    setAffiliates((prev) =>
      prev.map((a, i) => (i === 0 ? { ...a, referrals: a.referrals + 1 } : a))
    );
    setLeads((prev) => [
      {
        id: `LD-${Math.floor(1050 + Math.random() * 8900)}`,
        clientName: refData.clientName,
        phone: 'Partner Intro',
        email: 'partner-referral@wholdings.pk',
        propertyTitle: refData.propertyTitle,
        interest: 'Buying a property',
        budget: `$${refData.dealValue.toLocaleString()}`,
        status: 'New',
        advisor: 'Zain Alvi',
        source: `Affiliate: ${refData.partnerCode}`,
        date: new Date().toISOString().slice(0, 10),
        notes: `Warm introduction via ${refData.channel}.`,
      },
      ...prev,
    ]);
    setToast(`Referral for ${refData.clientName} registered & sent to Advisory Desk.`);
  };

  const handleRequestPayout = (amount) => {
    if (amount <= 0) return;
    const newPayout = {
      id: `PAY-${Math.floor(9200 + Math.random() * 700)}`,
      date: new Date().toISOString().slice(0, 10),
      method: 'Bank IBFT / Wire •••• 4821',
      amount,
      reference: 'Affiliate Commission Withdrawal Request',
      status: 'Pending Approval',
    };
    setPayoutHistory((prev) => [newPayout, ...prev]);
    setAffiliates((prev) =>
      prev.map((a, i) => (i === 0 ? { ...a, pendingPayout: 0 } : a))
    );
    setToast(`Payout request for $${amount.toLocaleString()} submitted for executive approval.`);
  };

  const handleAddProperty = (prop) => {
    const created = { ...prop, id: Date.now() };
    setProperties((prev) => [created, ...prev]);
    setToast(`"${prop.title}" published to live website portfolio.`);
  };

  const handleUpdatePropertyStatus = (id, status) => {
    setProperties((prev) => prev.map((p) => (p.id === id ? { ...p, status } : p)));
    setToast('Property status updated.');
  };

  const handleDeleteProperty = (id) => {
    setProperties((prev) => prev.filter((p) => p.id !== id));
    setToast('Listing removed from inventory.');
  };

  const handleUpdateLeadStatus = (id, status) => {
    setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, status } : l)));
    setToast(`Lead ${id} updated to "${status}".`);
  };

  const handleUpdateLeadAdvisor = (id, advisor) => {
    setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, advisor } : l)));
    setToast(`Assigned ${advisor} to lead ${id}.`);
  };

  const handleUpdateAffiliateTier = (id, rate) => {
    const tierName =
      rate >= 5 ? 'Executive Partner' : rate >= 3.5 ? 'Premier Partner' : 'Associate Partner';
    setAffiliates((prev) =>
      prev.map((a) => (a.id === id ? { ...a, commissionRate: rate, tier: tierName } : a))
    );
    setToast(`Partner commission updated to ${rate}% (${tierName}).`);
  };

  const handleApprovePayout = (payoutId) => {
    setPayoutHistory((prev) =>
      prev.map((p) => (p.id === payoutId ? { ...p, status: 'Paid' } : p))
    );
    setToast(`Payout ${payoutId} approved and marked Paid.`);
  };

  return (
    <div className="app-shell">
      <ScrollProgressBar />
      <div className="page-ambient" aria-hidden="true" />

      <Navbar
        activePage={activePage}
        onNavigate={navigateTo}
        onOpenPortal={openPortal}
        onConsultation={(interest) => {
          setConsultationInterest(interest || 'Buying a property');
          setModal('consultation');
        }}
        favoriteCount={favorites.length}
        favoritesOnly={activePage === 'home' && statusTab === 'Favorites'}
        onToggleFavoritesOnly={() => {
          setActivePage('home');
          setStatusTab((prev) => (prev === 'Favorites' ? 'All' : 'Favorites'));
          setTimeout(() => {
            document.getElementById('properties')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }, 100);
        }}
      />

      <main>
        <AnimatePresence mode="wait">
          {activePage === 'home' && (
            <motion.div
              key="page-home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease }}
            >
              <Hero onTour={() => setModal('tour')} onExplore={() => navigateTo('properties')} />
              <Reveal className="search-wrap container" y={18}>
                <SearchPanel filters={filters} setFilters={setFilters} onSearch={search} />
              </Reveal>
              <Features />

              <section className="properties-section container" id="properties">
                <Reveal className="section-heading">
                  <div>
                    <h2>Popular Properties</h2>
                    <p>Discover our handpicked mountain villas, cedar houses and chalets across Nathia Gali, Pakistan</p>
                  </div>
                  <button
                    className="button button-outline view-all"
                    type="button"
                    onClick={() => navigateTo('properties')}
                  >
                    View Full Catalog <ArrowRight />
                  </button>
                </Reveal>

                <div className="property-tabs">
                  {[
                    { id: 'All', label: 'All Properties', count: properties.length },
                    {
                      id: 'For Sale',
                      label: 'For Sale',
                      count: properties.filter((p) => p.status === 'For Sale').length,
                    },
                    {
                      id: 'For Rent',
                      label: 'For Rent',
                      count: properties.filter((p) => p.status === 'For Rent').length,
                    },
                    ...(favorites.length > 0
                      ? [{ id: 'Favorites', label: 'Saved Properties', count: favorites.length }]
                      : []),
                  ].map((tab) => (
                    <motion.button
                      key={tab.id}
                      className={`property-tab-btn ${statusTab === tab.id ? 'active' : ''}`}
                      type="button"
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.96 }}
                      onClick={() => setStatusTab(tab.id)}
                    >
                      {tab.label} <span className="property-tab-badge">{tab.count}</span>
                    </motion.button>
                  ))}
                </div>

                {visibleProperties.length > 0 ? (
                  <div className="property-grid">
                    <AnimatePresence mode="popLayout">
                      {visibleProperties.map((property, index) => (
                        <PropertyCard
                          key={property.id}
                          property={property}
                          index={index}
                          favorite={favorites.includes(property.id)}
                          onFavorite={toggleFavorite}
                          onOpen={setSelectedProperty}
                        />
                      ))}
                    </AnimatePresence>
                  </div>
                ) : (
                  <motion.div
                    className="empty-results"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    <Search />
                    <h3>No exact matches found</h3>
                    <p>Try switching category tabs, broadening price, or resetting search filters.</p>
                    <button className="button button-gold" type="button" onClick={resetSearch}>
                      Reset Search
                    </button>
                  </motion.div>
                )}
              </section>

              <About onLearnMore={() => setModal('about')} />

              <AgentsSection />

              <TestimonialsSection />

              <BlogSection onReadArticle={(article) => setSelectedArticle(article)} />

              <PortalShowcaseBand onOpenPortal={openPortal} />

              <Reveal className="cta-wrap container" y={20}>
                <section className="cta-section" id="contact">
                  <motion.div
                    className="crown-icon"
                    animate={{ y: [0, -4, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    <Crown />
                  </motion.div>
                  <div className="cta-copy">
                    <h2>Your Dream Property is Just a Click Away!</h2>
                    <p>Contact us today and take the first step towards your dream home.</p>
                  </div>
                  <motion.a
                    className="button button-gold button-large"
                    href="tel:+923146801274"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    <Phone /> <span>Call Now: +92 314 6801274</span> <ArrowRight />
                  </motion.a>
                </section>
              </Reveal>
            </motion.div>
          )}

          {activePage === 'properties' && (
            <motion.div
              key="page-properties"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3, ease }}
            >
              <PropertiesPage
                properties={properties}
                favorites={favorites}
                onFavorite={toggleFavorite}
                onOpenProperty={setSelectedProperty}
                onConsultation={(interest) => {
                  setConsultationInterest(interest);
                  setModal('consultation');
                }}
              />
            </motion.div>
          )}

          {activePage === 'services' && (
            <motion.div
              key="page-services"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3, ease }}
            >
              <ServicesPage
                onConsultation={(interest) => {
                  setConsultationInterest(interest);
                  setModal('consultation');
                }}
              />
            </motion.div>
          )}

          {activePage === 'about' && (
            <motion.div
              key="page-about"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3, ease }}
            >
              <AboutPage
                onConsultation={(interest) => {
                  setConsultationInterest(interest);
                  setModal('consultation');
                }}
              />
            </motion.div>
          )}

          {activePage === 'contact' && (
            <motion.div
              key="page-contact"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3, ease }}
            >
              <ContactPage onSubmitLead={handleRecordLead} />
            </motion.div>
          )}

          {(activePage === 'privacy' || activePage === 'terms') && (
            <motion.div
              key={`page-${activePage}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3, ease }}
            >
              <LegalPage type={activePage} onNavigate={navigateTo} />
            </motion.div>
          )}

          {activePage === 'portal' && (
            <motion.div
              key="page-portal"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3, ease }}
            >
              <PortalWorkspace
                initialRole={portalRole}
                portalUser={portalUser}
                onLogin={(user) => {
                  setPortalUser(user);
                  setPortalRole(user.role);
                  setToast(`Signed in to ${user.role.toUpperCase()} Portal as ${user.name}.`);
                }}
                onLogout={() => {
                  setPortalUser(null);
                  setToast('Signed out of portal workspace.');
                }}
                onSwitchRole={switchPortalRole}
                onBackToSite={() => navigateTo('home')}
                properties={properties}
                favorites={favorites}
                onFavorite={toggleFavorite}
                onOpenProperty={setSelectedProperty}
                leads={leads}
                appointments={appointments}
                documents={documents}
                affiliates={affiliates}
                affiliateReferrals={affiliateReferrals}
                payoutHistory={payoutHistory}
                onBookAppointment={handleBookAppointment}
                onCancelAppointment={handleCancelAppointment}
                onAddReferral={handleAddReferral}
                onRequestPayout={handleRequestPayout}
                onAddProperty={handleAddProperty}
                onUpdatePropertyStatus={handleUpdatePropertyStatus}
                onDeleteProperty={handleDeleteProperty}
                onUpdateLeadStatus={handleUpdateLeadStatus}
                onUpdateLeadAdvisor={handleUpdateLeadAdvisor}
                onUpdateAffiliateTier={handleUpdateAffiliateTier}
                onApprovePayout={handleApprovePayout}
                onToast={(msg) => setToast(msg)}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <SiteFooter
        onNavigate={navigateTo}
        onOpenPortal={openPortal}
        onSubscribeNewsletter={(email) =>
          setToast(`Thank you! ${email} has been subscribed to market updates.`)
        }
      />

      <motion.a
        className="whatsapp-float"
        href={`https://wa.me/923146801274?text=${encodeURIComponent(
          'Hello W Holdings, I would like to know more about your luxury properties.'
        )}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with W Holdings on WhatsApp"
        initial={{ opacity: 0, scale: 0.8, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.45, ease }}
        whileHover={{ scale: 1.06, y: -3 }}
        whileTap={{ scale: 0.94 }}
      >
        <MessageCircle />
        <span>Chat with us</span>
      </motion.a>

      <AnimatePresence>
        {selectedProperty && (
          <PropertyModal
            property={selectedProperty}
            onClose={() => setSelectedProperty(null)}
            favorite={favorites.includes(selectedProperty.id)}
            onFavorite={toggleFavorite}
            onScheduleTour={openScheduleTour}
          />
        )}
        {selectedArticle && (
          <ArticleModal
            article={selectedArticle}
            onClose={() => setSelectedArticle(null)}
            onConsultation={() => setModal('consultation')}
          />
        )}
        {modal === 'tour' && <TourModal properties={properties} onClose={() => setModal(null)} />}
        {modal === 'consultation' && (
          <ConsultationModal
            onClose={() => setModal(null)}
            defaultInterest={consultationInterest}
            onRecordLead={handleRecordLead}
          />
        )}
        {modal === 'about' && (
          <AboutModal
            onClose={() => setModal(null)}
            onOpenAboutPage={() => navigateTo('about')}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {toast && (
          <motion.div
            className="toast"
            role="status"
            initial={{ opacity: 0, y: 18, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 12, x: '-50%' }}
          >
            <Check /> {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
