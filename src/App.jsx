import { Suspense, lazy, useEffect, useRef, useState } from 'react';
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
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Award,
  Bath,
  BedDouble,
  Building2,
  Calendar,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Compass,
  Crown,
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
  Mountain,
  Phone,
  Play,
  RotateCcw,
  Search,
  Send,
  Shield,
  ShieldCheck,
  Star,
  Tag,
  UserRound,
  X,
} from 'lucide-react';
import {
  agents,
  articles,
  galiyatZones,
  initialAffiliateReferrals,
  initialAffiliates,
  initialAppointments,
  initialClientDocuments,
  initialLeads,
  initialPayoutHistory,
  initialProperties,
  map3DPins,
  nathiaStandardsSteps,
  seasonalDemandStats,
  testimonials,
} from './data/siteData';
const PropertiesPage = lazy(() =>
  import('./components/Pages').then((m) => ({ default: m.PropertiesPage }))
);
const ServicesPage = lazy(() =>
  import('./components/Pages').then((m) => ({ default: m.ServicesPage }))
);
const AboutPage = lazy(() =>
  import('./components/Pages').then((m) => ({ default: m.AboutPage }))
);
const ContactPage = lazy(() =>
  import('./components/Pages').then((m) => ({ default: m.ContactPage }))
);
const LegalPage = lazy(() =>
  import('./components/Pages').then((m) => ({ default: m.LegalPage }))
);
const PortalWorkspace = lazy(() =>
  import('./components/Portals').then((m) => ({ default: m.PortalWorkspace }))
);
import {
  ScrollHorizontalTrack,
  ScrollParallaxImage,
  ScrollScaleBand,
  ScrollStickyShowcase,
  ScrollToTopRing,
} from './components/ScrollMotion';
import {
  ConciergeChatWidget,
  Galiyat3DMapCard,
  Galiyat3DMapModal,
  SideSocialRail,
} from './components/VideoShowcase';
import { HeroCinema3D } from './components/HeroCinema3D';
import { Ambient3DBackdrop, AnimatedLuxuryTitle, Tilt3DCard } from './components/Luxury3D';

const features = [
  { icon: House, title: 'Trusted Agency', subtitle: '7+ Years in Galiyat', image: '/images/luxury-villa.jpg' },
  { icon: ShieldCheck, title: '100% GDA Verified', subtitle: 'Secure Transfers', image: '/images/nathia-manor.jpg' },
  { icon: Handshake, title: 'Local Advisors', subtitle: 'Nathia Gali Desk', image: '/images/about-city.jpg' },
  { icon: Gem, title: 'Signature Estates', subtitle: 'Villas & Cottages', image: '/images/dream-villa.jpg' },
  { icon: Headset, title: '24/7 Caretaker', subtitle: 'Always On-Ground', image: '/images/dunga-gali-lodge.jpg' },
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
      aria-label="W Holdings Galiyat Estates home"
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
      <span className="logo-divider" aria-hidden="true" />
      <span className="logo-brand-sub">
        <strong>GALIYAT</strong>
        <small>ESTATES</small>
      </span>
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
  onOpen3DMap,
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
                All Galiyat Properties
              </a>
              <a
                href="#featured-showcase"
                onClick={(e) => {
                  e.preventDefault();
                  navGo('home', 'featured-showcase');
                }}
              >
                Featured Villas & Cottages
              </a>
              <a
                href="#properties"
                onClick={(e) => {
                  e.preventDefault();
                  navGo('home', 'properties');
                }}
              >
                Full Portfolio Grid
              </a>
            </div>
          </div>

          <div className="nav-dropdown">
            <a
              href="#locations"
              onClick={(e) => {
                e.preventDefault();
                close();
                onOpen3DMap('nathia-gali');
              }}
            >
              Locations <ChevronDown />
            </a>
            <div className="dropdown-menu">
              <a
                href="#map-nathia"
                onClick={(e) => {
                  e.preventDefault();
                  close();
                  onOpen3DMap('nathia-gali');
                }}
              >
                Nathia Gali (3D Map)
              </a>
              <a
                href="#map-dunga"
                onClick={(e) => {
                  e.preventDefault();
                  close();
                  onOpen3DMap('dunga-gali');
                }}
              >
                Dunga Gali (3D Map)
              </a>
              <a
                href="#map-ayubia"
                onClick={(e) => {
                  e.preventDefault();
                  close();
                  onOpen3DMap('ayubia');
                }}
              >
                Ayubia (3D Map)
              </a>
              <a
                href="#map-changla"
                onClick={(e) => {
                  e.preventDefault();
                  close();
                  onOpen3DMap('changla-gali');
                }}
              >
                Changla Gali (3D Map)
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
            Explore Galiyat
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
            <button
              type="button"
              className="button button-outline"
              onClick={() => {
                close();
                onOpen3DMap('nathia-gali');
              }}
            >
              <Compass /> Explore Galiyat 3D Map
            </button>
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
              <Heart fill="currentColor" style={{ width: '14px', height: '14px', color: '#e3c17a' }} />
              <span>Saved ({favoriteCount})</span>
            </button>
          )}
          <button
            className="button button-outline map-nav-pill"
            type="button"
            onClick={() => onOpen3DMap('nathia-gali')}
          >
            <Compass /> <span>3D Map</span>
          </button>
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

function Hero({ onTour, onExplore, onScrollToExplore }) {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const scrollBgY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  const scrollCopyY = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const scrollCopyOpacity = useTransform(scrollYProgress, [0, 0.82], [1, 0]);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 42, damping: 24 });
  const sy = useSpring(my, { stiffness: 42, damping: 24 });
  const imageX = useTransform(sx, [-0.5, 0.5], [-10, 10]);
  const imageY = useTransform(sy, [-0.5, 0.5], [-6, 6]);

  const onMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    mx.set((event.clientX - rect.left) / rect.width - 0.5);
    my.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  const container = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.11, delayChildren: 0.12 } },
  };
  const item = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.78, ease } },
  };

  return (
    <section
      ref={heroRef}
      className="hero hero-galiyat"
      id="home"
      onMouseMove={onMouseMove}
      onMouseLeave={() => {
        mx.set(0);
        my.set(0);
      }}
    >
      <HeroCinema3D />
      <div className="hero-sunbeam" aria-hidden="true" />
      <div className="hero-shade" />
      <div className="hero-glow" />
      <div className="hero-mist hero-mist-1" aria-hidden="true" />
      <div className="hero-mist hero-mist-2" aria-hidden="true" />
      <div className="hero-mist hero-mist-3" aria-hidden="true" />

      <div className="particles" aria-hidden="true">
        {Array.from({ length: 16 }, (_, index) => (
          <span
            key={index}
            style={{
              '--i': index,
              left: `${6 + ((index * 17) % 90)}%`,
              top: `${14 + ((index * 23) % 72)}%`,
            }}
          />
        ))}
      </div>

      <SideSocialRail />

      <motion.div
        className="hero-content container"
        variants={container}
        initial="hidden"
        animate="visible"
        style={{ y: scrollCopyY, opacity: scrollCopyOpacity }}
      >
        <motion.div className="hero-kicker-row" variants={item}>
          <Mountain />
          <motion.span
            initial={{ letterSpacing: '0.05em', opacity: 0 }}
            animate={{ letterSpacing: '0.16em', opacity: 1 }}
            transition={{ duration: 0.95, ease }}
          >
            DISCOVER LUXURY ABOVE THE CLOUDS
          </motion.span>
        </motion.div>

        <motion.h1 className="hero-monument-title hero-luxury-headline" variants={item}>
          <span className="hero-line-mask">
            <motion.span
              className="hero-gold-shimmer-line"
              initial={{ y: '105%', opacity: 0, rotateX: 22 }}
              animate={{ y: '0%', opacity: 1, rotateX: 0 }}
              transition={{ duration: 0.85, delay: 0.14, ease }}
            >
              WHERE LUXURY
            </motion.span>
          </span>
          <span className="hero-line-mask">
            <motion.strong
              className="hero-gold-shimmer-line"
              initial={{ y: '105%', opacity: 0, rotateX: 22 }}
              animate={{ y: '0%', opacity: 1, rotateX: 0 }}
              transition={{ duration: 0.92, delay: 0.28, ease }}
            >
              MEETS THE MOUNTAINS
            </motion.strong>
          </span>
        </motion.h1>

        <motion.h2
          className="hero-serif-subtitle"
          initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.8, delay: 0.44, ease }}
        >
          W Holdings • Galiyat Estates
        </motion.h2>

        <motion.p variants={item}>
          Discover exceptional properties, breathtaking mountain views, and exclusive real estate
          opportunities in Pakistan&apos;s most beautiful mountain destinations.
        </motion.p>

        <motion.div className="hero-buttons" variants={item}>
          <button className="button button-gold button-large" type="button" onClick={onExplore}>
            <House /> Explore Properties <ArrowRight />
          </button>
          <button className="button button-outline button-large" type="button" onClick={onTour}>
            <span className="play-icon">
              <Play fill="currentColor" />
            </span>{' '}
            Discover Galiyat
          </button>
        </motion.div>
      </motion.div>

      <motion.div
        className="hero-stone-badge"
        initial={{ opacity: 0, x: 24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.7, duration: 0.6, ease }}
      >
        <MapPin />
        <div>
          <strong>Nathia Gali</strong>
          <span>Pakistan</span>
        </div>
      </motion.div>

      <motion.button
        type="button"
        className="scroll-explore-cta"
        onClick={onScrollToExplore}
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.85, duration: 0.5, ease }}
      >
        <span className="scroll-explore-circle">
          <ArrowDown />
        </span>
        <small>Scroll to Explore</small>
      </motion.button>
    </section>
  );
}

function SearchPanel({ filters, setFilters, onSearch, onReset, hasActiveFilters, matchCount }) {
  const update = (key) => (event) =>
    setFilters((current) => ({ ...current, [key]: event.target.value }));
  return (
    <div className="search-panel-outer">
      <form className="search-panel search-panel-video" id="search" onSubmit={onSearch}>
        <label className="search-field">
          <MapPin />
          <span className="select-wrap">
            <select value={filters.location} onChange={update('location')} aria-label="Property location">
              <option value="All Cities">All Locations</option>
              <option value="Nathia Gali">Nathia Gali</option>
              <option value="Dunga Gali">Dunga Gali</option>
              <option value="Ayubia">Ayubia</option>
              <option value="Changla Gali">Changla Gali</option>
            </select>
            <ChevronDown />
          </span>
        </label>

        <label className="search-field">
          <House />
          <span className="select-wrap">
            <select value={filters.type} onChange={update('type')} aria-label="Property type">
              <option value="Any Type">All Properties</option>
              <option value="Villa">Mountain Villa</option>
              <option value="Cottage">Wooden Cottage</option>
              <option value="House">Mountain House</option>
              <option value="Apartment">Serviced Suite</option>
            </select>
            <ChevronDown />
          </span>
        </label>

        <label className="search-field">
          <Tag />
          <span className="select-wrap">
            <select value={filters.minPrice} onChange={update('minPrice')} aria-label="Minimum price">
              <option value="0">Min Price</option>
              <option value="15000000">PKR 15,000,000+</option>
              <option value="25000000">PKR 25,000,000+</option>
              <option value="40000000">PKR 40,000,000+</option>
            </select>
            <ChevronDown />
          </span>
        </label>

        <label className="search-field">
          <Tag />
          <span className="select-wrap">
            <select value={filters.maxPrice} onChange={update('maxPrice')} aria-label="Maximum price">
              <option value="0">Max Price</option>
              <option value="25000000">Up to PKR 25M</option>
              <option value="45000000">Up to PKR 45M</option>
              <option value="70000000">Up to PKR 70M</option>
            </select>
            <ChevronDown />
          </span>
        </label>

        <label className="search-field">
          <BedDouble />
          <span className="select-wrap">
            <select value={filters.beds} onChange={update('beds')} aria-label="Minimum bedrooms">
              <option value="0">Bedrooms</option>
              <option value="2">2+ Beds</option>
              <option value="3">3+ Beds</option>
              <option value="4">4+ Beds</option>
              <option value="5">5+ Beds</option>
            </select>
            <ChevronDown />
          </span>
        </label>

        <button className="button button-gold search-button" type="submit">
          <Search /> Search Properties
        </button>
      </form>

      {hasActiveFilters && (
        <div className="search-active-bar">
          <span>
            Showing <strong>{matchCount}</strong> matching {matchCount === 1 ? 'property' : 'properties'}
          </span>
          <button type="button" className="search-reset-btn" onClick={onReset}>
            <RotateCcw /> Reset Filters
          </button>
        </div>
      )}
    </div>
  );
}

function FeaturedShowcaseRow({
  properties,
  favorites,
  onFavorite,
  onOpenProperty,
  onViewAll,
  onOpen3DMap,
  onSelectZone,
}) {
  const [offset, setOffset] = useState(0);
  const [activeZoneId, setActiveZoneId] = useState(null);

  const activePin = map3DPins.find((p) => p.id === activeZoneId);
  const baseList = properties.filter((p) => p.status === 'For Sale');
  const zoneFiltered = activePin
    ? properties.filter((p) => p.location.toLowerCase().includes(activePin.name.toLowerCase()))
    : [];
  const pool =
    zoneFiltered.length > 0
      ? zoneFiltered
      : baseList.length >= 3
        ? baseList
        : properties;

  const shown =
    pool.length <= 3
      ? pool
      : [
          pool[offset % pool.length],
          pool[(offset + 1) % pool.length],
          pool[(offset + 2) % pool.length],
        ].filter(Boolean);

  const handleMapPinClick = (pinId) => {
    setActiveZoneId(pinId);
    setOffset(0);
    const pin = map3DPins.find((p) => p.id === pinId);
    if (pin && onSelectZone) {
      onSelectZone(pin.name);
    }
  };

  return (
    <section className="featured-showcase-section container" id="featured-showcase">
      <div className="featured-showcase-grid">
        <Reveal className="featured-showcase-intro" y={20}>
          <span className="showcase-kicker">PREMIUM PROPERTIES</span>
          <AnimatedLuxuryTitle
            text="Find Your Place Above the Ordinary."
            as="h2"
            shimmer
            accentBar
          />
          <p>
            Explore our handpicked selection of luxury mountain villas, cedar cottages, and heritage
            residences across Galiyat&apos;s finest ridges.
          </p>
          <button type="button" className="button button-gold" onClick={onViewAll}>
            Explore All Properties <ArrowRight />
          </button>
          {activePin && (
            <button
              type="button"
              className="showcase-zone-reset"
              onClick={() => {
                setActiveZoneId(null);
                setOffset(0);
              }}
            >
              <span>Showing: {activePin.name}</span>
              <X />
            </button>
          )}
        </Reveal>

        <div className="featured-cards-rail">
          <div className="featured-cards-row">
            <AnimatePresence mode="popLayout">
              {shown.map((prop, idx) => {
                const fav = favorites.includes(prop.id);
                return (
                  <motion.article
                    key={`${prop.id}-${offset}-${activeZoneId || 'all'}`}
                    className="video-prop-card-motion"
                    initial={{ opacity: 0, y: 18, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.42, delay: idx * 0.06, ease }}
                  >
                    <Tilt3DCard className="video-prop-card" intensity={6.5}>
                    <div
                      className="video-prop-img"
                      onClick={() => onOpenProperty(prop)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => e.key === 'Enter' && onOpenProperty(prop)}
                    >
                      <img src={prop.image} alt={prop.title} loading="lazy" />
                      <span
                        className={`video-status-pill ${
                          prop.status === 'For Rent' ? 'is-rent' : 'is-sale'
                        }`}
                      >
                        {prop.status}
                      </span>
                      <button
                        type="button"
                        className={`favorite-button ${fav ? 'is-favorite' : ''}`}
                        aria-label="Toggle favorite"
                        onClick={(e) => {
                          e.stopPropagation();
                          onFavorite(prop);
                        }}
                      >
                        <Heart fill={fav ? 'currentColor' : 'none'} stroke={fav ? 'currentColor' : '#ffffff'} />
                      </button>
                    </div>

                    <div className="video-prop-body" onClick={() => onOpenProperty(prop)} role="button" tabIndex={0}>
                      <span className="video-prop-loc">
                        <MapPin /> {prop.location}
                      </span>
                      <h3>{prop.title}</h3>
                      <div className="video-prop-specs">
                        <span>
                          <BedDouble /> {prop.beds} Beds
                        </span>
                        <span>
                          <Bath /> {prop.baths} Baths
                        </span>
                        <span>
                          <Maximize2 /> {prop.area}
                        </span>
                      </div>
                      <div className="video-prop-bottom">
                        <strong>{prop.priceLabel}</strong>
                        <span className="video-prop-arrow">
                          <ArrowRight />
                        </span>
                      </div>
                    </div>
                    </Tilt3DCard>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </div>

          {pool.length > 1 && (
            <div className="featured-rail-nav">
              <button
                type="button"
                aria-label="Previous featured properties"
                onClick={() => setOffset((o) => (o - 1 + pool.length) % pool.length)}
              >
                <ChevronLeft />
              </button>
              <button
                type="button"
                aria-label="Next featured properties"
                onClick={() => setOffset((o) => (o + 1) % pool.length)}
              >
                <ChevronRight />
              </button>
            </div>
          )}
        </div>

        <Reveal className="featured-map-col" delay={0.12} y={20}>
          <Galiyat3DMapCard
            activePinId={activeZoneId || 'nathia-gali'}
            onSelectPin={handleMapPinClick}
            onOpen3DMap={onOpen3DMap}
          />
        </Reveal>
      </div>
    </section>
  );
}

function Features() {
  return (
    <section className="features container" id="services" aria-label="Why choose W Holdings">
      {features.map((feature, index) => {
        const Icon = feature.icon;
        return (
          <Reveal key={feature.title} delay={index * 0.08} y={24} scale={0.95}>
            <Tilt3DCard className="feature-card feature-card-photo" intensity={7}>
              <div
                className="feature-card-bg"
                style={{ backgroundImage: `url('${feature.image}')` }}
                aria-hidden="true"
              />
              <span className="feature-icon-3d">
                <Icon />
              </span>
              <p>
                {feature.title}
                <span>{feature.subtitle}</span>
              </p>
            </Tilt3DCard>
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
      className="property-card tilt3d-card"
      initial={{ opacity: 0, y: 32, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.2 } }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.6, delay: Math.min(index * 0.05, 0.25), ease }}
      onMouseMove={(event) => {
        onTilt(event);
        const card = event.currentTarget;
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--glare-x', `${(((event.clientX - rect.left) / rect.width) * 100).toFixed(1)}%`);
        card.style.setProperty('--glare-y', `${(((event.clientY - rect.top) / rect.height) * 100).toFixed(1)}%`);
        card.style.setProperty('--glare-opacity', '1');
      }}
      onMouseLeave={(event) => {
        resetTilt(event);
        event.currentTarget.style.setProperty('--glare-opacity', '0');
      }}
    >
      <div className="tilt3d-glare" aria-hidden="true" />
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
          <MapPin /> {property.fullLocation || property.location}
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
          <ScrollParallaxImage
            src="/images/about-city.jpg"
            alt="Nathia Gali pine mountain valley and chalets in Pakistan"
            intensity={28}
          />
        </Reveal>
        <Reveal className="about-copy" delay={0.1}>
          <span className="section-kicker">About Galiyat Estates</span>
          <AnimatedLuxuryTitle
            text="Nathia Gali Estates, Crafted for Generations"
            as="h2"
            shimmer
            accentBar
          />
          <p>
            W Holdings • Galiyat Estates specializes in GDA-verified mountain villas, cedar cottages, and holiday residences across Nathia Gali, Dunga Gali, Ayubia, and Changla Gali. With on-ground teams and transparent transfer handling, owning in the hills is effortless.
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
          <AnimatedLuxuryTitle text="Meet Our Galiyat Advisors" as="h2" accentBar />
          <p>Dedicated on-ground real estate specialists committed to your lifestyle and portfolio goals</p>
        </div>
      </Reveal>
      <div className="agents-grid">
        {agents.map((agent, index) => (
          <Reveal key={agent.id} delay={index * 0.1} y={28} scale={0.96}>
            <Tilt3DCard className="agent-card" intensity={6.5}>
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
                    `Hello ${agent.name}, I am contacting you through W Holdings Galiyat Estates to inquire about properties.`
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
            </Tilt3DCard>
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
          <AnimatedLuxuryTitle text="Client Stories & Trust" as="h2" accentBar />
          <p>Hear from homeowners and investors who acquired their mountain sanctuary with W Holdings</p>
        </div>
      </Reveal>
      <div className="testimonials-grid">
        {testimonials.map((item, index) => (
          <Reveal key={item.id} delay={index * 0.1} y={28} scale={0.96}>
            <Tilt3DCard className="testimonial-card" intensity={6}>
              <div>
                <div className="testimonial-stars">
                  {Array.from({ length: item.rating }).map((_, i) => (
                    <Star key={i} fill="currentColor" />
                  ))}
                </div>
                <p className="testimonial-quote">&ldquo;{item.quote}&rdquo;</p>
              </div>
              <div className="testimonial-author">
                <div>
                  <strong>{item.name}</strong>
                  <small>{item.location}</small>
                </div>
                <span className="testimonial-tag">{item.tag}</span>
              </div>
            </Tilt3DCard>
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
          <AnimatedLuxuryTitle text="Galiyat Market Insights" as="h2" accentBar />
          <p>In-depth analysis, holiday yield advisory, and mountain architectural intelligence</p>
        </div>
      </Reveal>
      <div className="blog-grid">
        {articles.map((article, index) => (
          <Reveal key={article.id} delay={index * 0.1} y={28} scale={0.96}>
            <Tilt3DCard as="article" className="blog-card" intensity={6}>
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
            </Tilt3DCard>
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
      desc: 'Track acquisition milestones, manage your saved shortlist, schedule private viewings, and review GDA legal documents.',
      cta: 'Enter Client Portal',
      image: '/images/luxury-villa.jpg',
    },
    {
      role: 'affiliate',
      icon: Handshake,
      tag: 'Referral Partners',
      title: 'Affiliate Partner Network',
      desc: 'Generate tracked referral URLs, introduce buyers across Pakistan, monitor PKR commissions, and request IBFT payouts.',
      cta: 'Enter Affiliate Portal',
      image: '/images/modern-house.jpg',
    },
    {
      role: 'admin',
      icon: Shield,
      tag: 'Leadership & Brokers',
      title: 'Executive Admin Suite',
      desc: 'Publish and manage Galiyat property listings, oversee incoming client leads CRM, and approve affiliate commission payouts.',
      cta: 'Enter Admin Portal',
      image: '/images/pine-penthouse.jpg',
    },
  ];

  return (
    <section className="portal-showcase container" aria-label="Dedicated Stakeholder Portals">
      <Reveal className="section-heading">
        <div>
          <AnimatedLuxuryTitle text="Dedicated Stakeholder Portals" as="h2" accentBar />
          <p>Purpose-built workspaces for clients, referral partners, and brokerage management</p>
        </div>
      </Reveal>
      <div className="portal-showcase-grid">
        {portals.map((item, idx) => {
          const Icon = item.icon;
          return (
            <Reveal key={item.role} delay={idx * 0.08} y={24}>
              <Tilt3DCard className="portal-showcase-card portal-card-photo" intensity={6.5}>
                <div className="portal-card-media">
                  <img src={item.image} alt={item.title} loading="lazy" />
                  <span className="portal-showcase-tag">{item.tag}</span>
                </div>
                <div className="portal-showcase-top">
                  <div className="portal-showcase-icon">
                    <Icon />
                  </div>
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
              </Tilt3DCard>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

function SiteFooter({ onNavigate, onOpenPortal, onOpen3DMap, onSubscribeNewsletter }) {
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
            W Holdings • Galiyat Estates connects families and investors with GDA-verified mountain villas, wooden cottages, and residences across Nathia Gali, Dunga Gali, Ayubia &amp; Changla Gali, Pakistan.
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
              <a href="#3d-map" onClick={(e) => { e.preventDefault(); onOpen3DMap('nathia-gali'); }}>
                Interactive 3D Galiyat Map
              </a>
            </li>
            <li>
              <a href="#services" onClick={(e) => { e.preventDefault(); onNavigate('services'); }}>
                Advisory &amp; Services
              </a>
            </li>
            <li>
              <a href="#about" onClick={(e) => { e.preventDefault(); onNavigate('about'); }}>
                About W Holdings
              </a>
            </li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>Portals &amp; Access</h4>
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
              <a href="#contact" onClick={(e) => { e.preventDefault(); onNavigate('contact'); }}>
                Contact &amp; Offices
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
          <p>Subscribe for exclusive off-market Galiyat listings, site viewings, and market updates.</p>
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
        <p>© {new Date().getFullYear()} W Holdings • Galiyat Estates. All rights reserved.</p>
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

function HomeContactSection({ onRecordLead }) {
  const [form, setForm] = useState({
    clientName: '',
    email: '',
    phone: '',
    interest: 'Buying a Mountain Villa',
    message: '',
  });
  const [sent, setSent] = useState(false);

  const submitInquiry = (e) => {
    e.preventDefault();
    onRecordLead({
      clientName: form.clientName,
      email: form.email,
      phone: form.phone,
      interest: form.interest,
      propertyTitle: `${form.interest} — Homepage Inquiry`,
      budget: 'Consultation',
      source: 'Homepage Luxury Inquiry Form',
      notes: form.message,
    });
    setSent(true);
    setForm({
      clientName: '',
      email: '',
      phone: '',
      interest: 'Buying a Mountain Villa',
      message: '',
    });
  };

  return (
    <div className="cta-wrap container">
      <section className="home-contact-section" id="contact">
        <div className="home-contact-grid">
          <div className="home-contact-info">
            <motion.div
              className="crown-icon"
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            >
              <Crown />
            </motion.div>
            <span className="section-kicker">Private Hill Advisory</span>
            <AnimatedLuxuryTitle
              text="Your Mountain Sanctuary Is One Conversation Away"
              as="h2"
              shimmer
              accentBar
            />
            <p>
              Connect directly with our Nathia Gali hill office for private villa viewings, GDA
              verified title dossiers, or bespoke investment mandates across Galiyat.
            </p>

            <div className="home-contact-meta">
              <div>
                <MapPin />
                <div>
                  <strong>Nathia Gali Flagship Desk</strong>
                  <span>Governor House Road, Nathia Gali, KP, Pakistan</span>
                </div>
              </div>
              <div>
                <Phone />
                <div>
                  <strong>Direct Advisory Line</strong>
                  <span>+92 314 6801274 • Daily 9:00 AM – 7:00 PM PKT</span>
                </div>
              </div>
              <div>
                <Mail />
                <div>
                  <strong>Private Concierge Email</strong>
                  <span>advisory@wholdings.pk</span>
                </div>
              </div>
            </div>

            <div className="home-contact-actions">
              <motion.a
                className="button button-gold button-large"
                href="tel:+923146801274"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                <Phone /> <span>Call +92 314 6801274</span>
              </motion.a>
              <a
                className="button button-outline button-large"
                href={`https://wa.me/923146801274?text=${encodeURIComponent(
                  'Hello W Holdings Galiyat Estates, I would like to schedule a private property consultation.'
                )}`}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle /> WhatsApp Desk
              </a>
            </div>
          </div>

          <Tilt3DCard className="home-contact-form-card" intensity={4}>
            <h3>Request a Private Consultation</h3>
            <p>Submit your requirements and our senior Galiyat advisor will respond within 2 hours.</p>

            {sent && (
              <motion.div
                className="inline-success-banner"
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <Check />
                <div>
                  <strong>Inquiry Sent to W Holdings Advisory</strong>
                  <span>Logged directly in our CRM — our Nathia Gali advisor will contact you shortly.</span>
                </div>
              </motion.div>
            )}

            <form className="home-contact-form" onSubmit={submitInquiry}>
              <div className="form-two-col">
                <label>
                  <span>Full Name</span>
                  <input
                    required
                    type="text"
                    placeholder="e.g. Kamran Qureshi"
                    value={form.clientName}
                    onChange={(e) => setForm({ ...form, clientName: e.target.value })}
                  />
                </label>
                <label>
                  <span>Email Address</span>
                  <input
                    required
                    type="email"
                    placeholder="name@example.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                </label>
              </div>
              <div className="form-two-col">
                <label>
                  <span>Phone / WhatsApp</span>
                  <input
                    required
                    type="tel"
                    placeholder="+92 300 0000000"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  />
                </label>
                <label>
                  <span>Property Interest</span>
                  <select
                    value={form.interest}
                    onChange={(e) => setForm({ ...form, interest: e.target.value })}
                  >
                    <option>Buying a Mountain Villa</option>
                    <option>Dunga Gali Wooden Cottage</option>
                    <option>Ayubia / Changla Ridge Estate</option>
                    <option>Serviced Penthouse Lease</option>
                    <option>Overseas Investor Advisory</option>
                  </select>
                </label>
              </div>
              <label>
                <span>Message</span>
                <textarea
                  rows={3}
                  placeholder="Share preferred Galiyat location, bedrooms, or target viewing dates..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                />
              </label>
              <button type="submit" className="button button-gold button-large" style={{ width: '100%' }}>
                <span>Submit Inquiry</span> <ArrowRight />
              </button>
            </form>
          </Tilt3DCard>
        </div>
      </section>
    </div>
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
    `Hello W Holdings Galiyat Estates, I am interested in ${property.title} in ${property.location} (${property.priceLabel}). Please share more details and arrange a viewing.`
  );
  return (
    <Modal onClose={onClose} className="property-modal" label={`${property.title} details`}>
      <div className="modal-property-image">
        <img src={property.image} alt={property.title} />
      </div>
      <div className="modal-property-content">
        <span className="section-kicker">GDA Verified Estate • {property.status}</span>
        <h2>{property.title}</h2>
        <p className="modal-location">
          <MapPin /> {property.fullLocation || property.location}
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
            'Deodar cedar finish',
            'Central hearth heating',
            'Snow-grade slate roof',
            '24/7 caretaker security',
            'Double-glazed thermal glass',
            'Hybrid solar backup',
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
      3200
    );
    return () => clearInterval(interval);
  }, [playing, properties.length]);

  const currentProp = properties[slide] || properties[0];
  if (!currentProp) return null;

  return (
    <Modal onClose={onClose} className="tour-modal" label="W Holdings Galiyat cinematic tour">
      <div className="tour-screen">
        <AnimatePresence mode="wait">
          <motion.img
            key={currentProp.id}
            src={currentProp.image}
            alt={currentProp.title}
            initial={{ opacity: 0, scale: 1.07 }}
            animate={{ opacity: 1, scale: playing ? 1.02 : 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
          />
        </AnimatePresence>
        <div className="tour-overlay" />
        <div className="tour-mist" aria-hidden="true" />
        <div className="tour-caption">
          <span>Galiyat Estates • Nathia Gali, Pakistan</span>
          <h2>{currentProp.title}</h2>
          <p>
            <MapPin /> {currentProp.fullLocation || currentProp.location} •{' '}
            <strong style={{ color: '#f3d997' }}>{currentProp.priceLabel}</strong>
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
      `Hello W Holdings Galiyat Estates, I would like a consultation.\n\nName: ${form.name}\nPhone: ${form.phone}\nInterested in: ${form.interest}\nMessage: ${
        form.message || 'Please contact me to discuss my Galiyat property requirements.'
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
        <span className="section-kicker">Nathia Gali Private Desk</span>
        <h2>Get Free Consultation</h2>
        <p>
          Tell us what you are looking for. Your inquiry is logged with our advisory desk and opens securely in WhatsApp.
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
              placeholder="+92 300 0000000"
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
              placeholder="Preferred zone (Nathia Gali, Dunga Gali, Ayubia) or PKR budget"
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
    <Modal onClose={onClose} className="about-modal" label="About W Holdings Galiyat Estates">
      <span className="section-kicker">Our Heritage</span>
      <h2>
        Where Luxury Meets
        <br />
        <span>the Mountains</span>
      </h2>
      <p>
        W Holdings • Galiyat Estates helps domestic and overseas Pakistani buyers make confident real estate decisions across Nathia Gali, Dunga Gali, Ayubia, and Changla Gali with complete GDA title transparency.
      </p>
      <div className="about-values">
        <div>
          <ShieldCheck />
          <h3>GDA Verified</h3>
          <p>Clear revenue Fard audits and verified GDA building approvals before every showing.</p>
        </div>
        <div>
          <Handshake />
          <h3>On-Ground Care</h3>
          <p>Dedicated Nathia Gali advisors and caretakers supporting your estate year-round.</p>
        </div>
        <div>
          <Gem />
          <h3>Alpine Craft</h3>
          <p>Only handpicked mountain villas and cottages engineered for 4-season comfort.</p>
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
          View Pakistan Offices &amp; Heritage <ArrowRight />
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
            color: '#9db4aa',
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
        <p style={{ color: '#d7e3dd', lineHeight: '1.7', fontSize: '14px', marginBottom: '16px' }}>
          {article.snippet}
        </p>
        <p style={{ color: '#d7e3dd', lineHeight: '1.7', fontSize: '14px', marginBottom: '24px' }}>
          Our Galiyat market desk indicates that verified mountain villas and wooden cottages in Nathia Gali, Dunga Gali, and Ayubia remain among the strongest performing residential assets in Northern Pakistan. W Holdings provides full legal, GDA NOC, and engineering advisory for domestic and overseas families.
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
  const [portalUser, setPortalUser] = usePersistedState('wholdings_portal_user_v3', null);

  const [properties, setProperties] = usePersistedState('wholdings_properties_v3', initialProperties);
  const [favorites, setFavorites] = usePersistedState('wholdings_favorites_v3', []);
  const [leads, setLeads] = usePersistedState('wholdings_leads_v3', initialLeads);
  const [appointments, setAppointments] = usePersistedState(
    'wholdings_appointments_v3',
    initialAppointments
  );
  const [documents] = useState(initialClientDocuments);
  const [affiliates, setAffiliates] = usePersistedState('wholdings_affiliates_v3', initialAffiliates);
  const [affiliateReferrals, setAffiliateReferrals] = usePersistedState(
    'wholdings_affiliate_referrals_v3',
    initialAffiliateReferrals
  );
  const [payoutHistory, setPayoutHistory] = usePersistedState(
    'wholdings_payout_history_v3',
    initialPayoutHistory
  );

  const [filters, setFilters] = useState({
    type: 'Any Type',
    location: 'All Cities',
    minPrice: '0',
    maxPrice: '0',
    beds: '0',
  });
  const [appliedFilters, setAppliedFilters] = useState(filters);
  const [statusTab, setStatusTab] = useState('All');
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [map3DPin, setMap3DPin] = useState(null);
  const [modal, setModal] = useState(null);
  const [consultationInterest, setConsultationInterest] = useState('Buying a property');
  const [toast, setToast] = useState('');

  useEffect(() => {
    if (!toast) return;
    const timeout = setTimeout(() => setToast(''), 3200);
    return () => clearTimeout(timeout);
  }, [toast]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const propId = params.get('property');
    const refCode = params.get('ref');
    if (propId) {
      const match = properties.find((p) => String(p.id) === String(propId));
      if (match) setSelectedProperty(match);
    }
    if (refCode) {
      setToast(`Welcome via W Holdings Partner Code ${refCode}.`);
    }
    const hash = window.location.hash?.replace('#', '');
    if (!hash) return;
    const timer = setTimeout(() => {
      document.getElementById(hash)?.scrollIntoView({ behavior: 'instant', block: 'start' });
    }, 150);
    return () => clearTimeout(timer);
  }, []);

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
      !`${property.location} ${property.fullLocation || ''}`
        .toLowerCase()
        .includes(appliedFilters.location.toLowerCase())
    ) {
      return false;
    }
    if (Number(appliedFilters.minPrice) > 0 && property.price < Number(appliedFilters.minPrice)) {
      return false;
    }
    if (Number(appliedFilters.maxPrice) > 0 && property.price > Number(appliedFilters.maxPrice)) {
      return false;
    }
    if (Number(appliedFilters.beds) > 0 && property.beds < Number(appliedFilters.beds)) {
      return false;
    }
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
    const reset = { type: 'Any Type', location: 'All Cities', minPrice: '0', maxPrice: '0', beds: '0' };
    setFilters(reset);
    setAppliedFilters(reset);
    setStatusTab('All');
  };

  const openScheduleTour = (property) => {
    setSelectedProperty(null);
    setConsultationInterest(`Viewing tour for ${property.title} (${property.location})`);
    setModal('consultation');
  };

  const handleRecordLead = (payload) => {
    const newLead = {
      id: `LD-${Math.floor(1050 + Math.random() * 8900)}`,
      clientName: payload.clientName,
      phone: payload.phone || '+92 314 6801274',
      email: payload.email || 'client@inquiry',
      propertyTitle: payload.propertyTitle || 'General Galiyat Portfolio',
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

  const handleUpdateAppointmentStatus = (id, status) => {
    setAppointments((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status } : a))
    );
    setToast(`Viewing ${id} updated to "${status}".`);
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
        phone: refData.clientPhone || 'Partner Intro',
        email: 'partner-referral@wholdings.pk',
        propertyTitle: refData.propertyTitle,
        interest: 'Buying a property',
        budget: `PKR ${refData.dealValue.toLocaleString()}`,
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

  const handleRequestPayout = (amount, method = 'Bank IBFT / Wire •••• 4821') => {
    if (amount <= 0) return;
    const newPayout = {
      id: `PAY-${Math.floor(9200 + Math.random() * 700)}`,
      date: new Date().toISOString().slice(0, 10),
      method,
      amount,
      reference: 'Affiliate Commission Withdrawal Request',
      status: 'Pending Approval',
    };
    setPayoutHistory((prev) => [newPayout, ...prev]);
    setAffiliates((prev) =>
      prev.map((a, i) => (i === 0 ? { ...a, pendingPayout: 0 } : a))
    );
    setToast(`Payout request for PKR ${amount.toLocaleString()} submitted for executive approval.`);
  };

  const handleAddProperty = (prop) => {
    const created = { ...prop, id: Date.now() };
    setProperties((prev) => [created, ...prev]);
    setToast(`"${prop.title}" published to live website portfolio.`);
  };

  const handleEditProperty = (id, updatedFields) => {
    setProperties((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...updatedFields } : p))
    );
    setToast(`"${updatedFields.title}" updated live on website.`);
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

  const handleAddAffiliate = ({ name, company, commissionRate }) => {
    const rate = Number(commissionRate) || 3.5;
    const tier =
      rate >= 5 ? 'Executive Partner' : rate >= 3.5 ? 'Premier Partner' : 'Associate Partner';
    const code = `WH-PARTNER-${Math.floor(200 + Math.random() * 799)}`;
    const created = {
      id: Date.now(),
      name: name.trim(),
      company: company.trim() || 'Independent Brokerage',
      code,
      tier,
      commissionRate: rate,
      referrals: 0,
      closedDeals: 0,
      clicks: 0,
      totalEarned: 0,
      pendingPayout: 0,
    };
    setAffiliates((prev) => [created, ...prev]);
    setToast(`Partner ${created.name} onboarded with code ${code}.`);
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
      <Ambient3DBackdrop />
      <div className="page-ambient" aria-hidden="true" />

      <Navbar
        activePage={activePage}
        onNavigate={navigateTo}
        onOpenPortal={openPortal}
        onOpen3DMap={(pinId) => setMap3DPin(pinId || 'nathia-gali')}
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
        <Suspense
          fallback={
            <div className="page-suspense-loader">
              <span className="suspense-dot" />
              <span>Loading W Holdings Experience...</span>
            </div>
          }
        >
        <AnimatePresence mode="wait">
          {activePage === 'home' && (
            <motion.div
              key="page-home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease }}
            >
              <Hero
                onTour={() => setModal('tour')}
                onExplore={() => navigateTo('properties')}
                onScrollToExplore={() =>
                  document.getElementById('featured-showcase')?.scrollIntoView({ behavior: 'smooth' })
                }
              />

              <Reveal className="search-wrap container" y={18}>
                <SearchPanel
                  filters={filters}
                  setFilters={setFilters}
                  onSearch={search}
                  onReset={resetSearch}
                  hasActiveFilters={
                    appliedFilters.location !== 'All Cities' ||
                    appliedFilters.type !== 'Any Type' ||
                    appliedFilters.minPrice !== '0' ||
                    appliedFilters.maxPrice !== '0' ||
                    appliedFilters.beds !== '0'
                  }
                  matchCount={visibleProperties.length}
                />
              </Reveal>

              <FeaturedShowcaseRow
                properties={properties}
                favorites={favorites}
                onFavorite={toggleFavorite}
                onOpenProperty={setSelectedProperty}
                onViewAll={() => navigateTo('properties')}
                onOpen3DMap={(pinId) => setMap3DPin(pinId || 'nathia-gali')}
                onSelectZone={(zoneName) => {
                  const next = { ...filters, location: zoneName };
                  setFilters(next);
                  setAppliedFilters(next);
                  setStatusTab('All');
                  setToast(`Showing Galiyat properties in ${zoneName}`);
                }}
              />

              <Features />

              <ScrollHorizontalTrack
                items={galiyatZones}
                onSelect={(zone) => {
                  const next = { ...filters, location: zone.filterKey };
                  setFilters(next);
                  setAppliedFilters(next);
                  setStatusTab('All');
                  document.getElementById('properties')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
              />

              <section className="properties-section container" id="properties">
                <Reveal className="section-heading">
                  <div>
                    <AnimatedLuxuryTitle text="Complete Galiyat Portfolio" as="h2" shimmer accentBar />
                    <p>Handpicked mountain villas, wooden cottages, and residences across Nathia Gali, Dunga Gali &amp; Ayubia</p>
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
                    <p>Try switching category tabs, broadening PKR price, or resetting search filters.</p>
                    <button className="button button-gold" type="button" onClick={resetSearch}>
                      Reset Search
                    </button>
                  </motion.div>
                )}
              </section>

              <About onLearnMore={() => setModal('about')} />

              <ScrollStickyShowcase
                kicker="The Galiyat Standard"
                title="Built for Alpine Elegance & Verified Ownership"
                subtitle="Scroll through how W Holdings inspects, engineers, and safeguards every Nathia Gali estate."
                steps={nathiaStandardsSteps}
                image="/images/luxury-villa.jpg"
                imageAlt="Nathia Gali architectural mountain estate"
                onAction={() => navigateTo('services')}
                actionLabel="Explore Engineering & Advisory"
              />

              <ScrollScaleBand
                image="/images/dream-villa.jpg"
                kicker="Four-Season Value"
                title="Year-Round Galiyat Demand & Holiday Yields"
                description="From cool 22°C pine summers to snowfall hearth retreats in January, Galiyat residences maintain resilient occupancy across every quarter."
                stats={seasonalDemandStats}
              />

              <AgentsSection />

              <TestimonialsSection />

              <BlogSection onReadArticle={(article) => setSelectedArticle(article)} />

              <PortalShowcaseBand onOpenPortal={openPortal} />

              <HomeContactSection onRecordLead={handleRecordLead} />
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
                onUpdateAppointmentStatus={handleUpdateAppointmentStatus}
                onAddReferral={handleAddReferral}
                onRequestPayout={handleRequestPayout}
                onAddProperty={handleAddProperty}
                onEditProperty={handleEditProperty}
                onUpdatePropertyStatus={handleUpdatePropertyStatus}
                onDeleteProperty={handleDeleteProperty}
                onRecordLead={handleRecordLead}
                onUpdateLeadStatus={handleUpdateLeadStatus}
                onUpdateLeadAdvisor={handleUpdateLeadAdvisor}
                onAddAffiliate={handleAddAffiliate}
                onUpdateAffiliateTier={handleUpdateAffiliateTier}
                onApprovePayout={handleApprovePayout}
                onToast={(msg) => setToast(msg)}
              />
            </motion.div>
          )}
        </AnimatePresence>
        </Suspense>
      </main>

      <SiteFooter
        onNavigate={navigateTo}
        onOpenPortal={openPortal}
        onOpen3DMap={(pinId) => setMap3DPin(pinId || 'nathia-gali')}
        onSubscribeNewsletter={(email) =>
          setToast(`Thank you! ${email} has been subscribed to market updates.`)
        }
      />

      <ScrollToTopRing />

      <ConciergeChatWidget
        properties={properties}
        onOpenProperty={setSelectedProperty}
        onOpenConsultation={(interest) => {
          setConsultationInterest(interest);
          setModal('consultation');
        }}
      />

      <motion.a
        className="whatsapp-float"
        href={`https://wa.me/923146801274?text=${encodeURIComponent(
          'Hello W Holdings Galiyat Estates, I would like to know more about your properties.'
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
        <span>WhatsApp</span>
      </motion.a>

      <AnimatePresence>
        {map3DPin && (
          <Galiyat3DMapModal
            initialPinId={map3DPin}
            properties={properties}
            onClose={() => setMap3DPin(null)}
            onOpenProperty={setSelectedProperty}
            onFilterZone={(zoneName) => {
              const next = { ...filters, location: zoneName };
              setFilters(next);
              setAppliedFilters(next);
              setStatusTab('All');
              setActivePage('home');
              setTimeout(() => {
                document.getElementById('properties')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }, 120);
            }}
          />
        )}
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
