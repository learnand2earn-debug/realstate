import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionValue,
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
  Mail,
  MapPin,
  Maximize2,
  Menu,
  MessageCircle,
  Phone,
  Play,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  Star,
  UserRound,
  X,
} from 'lucide-react';

const properties = [
  {
    id: 1,
    title: 'Beverly Hills Luxury Villa',
    location: 'Beverly Hills, USA',
    price: 450000,
    priceLabel: '$450,000',
    status: 'For Sale',
    type: 'Villa',
    beds: 5,
    baths: 4,
    area: '3,500 sqft',
    image: '/images/luxury-villa.jpg',
    description: 'A remarkable modern villa featuring warm architectural lighting, designer interiors, landscaped gardens, private infinity pool, and sweeping city views.',
  },
  {
    id: 2,
    title: 'Hamptons Modern House',
    location: 'New York, USA',
    price: 320000,
    priceLabel: '$320,000',
    status: 'For Sale',
    type: 'House',
    beds: 4,
    baths: 3,
    area: '2,800 sqft',
    image: '/images/modern-house.jpg',
    description: 'Contemporary family living meets timeless design in this beautifully planned residence with bright open rooms, cedar accents, and private outdoor retreat.',
  },
  {
    id: 3,
    title: 'Kensington Luxury Apartment',
    location: 'London, UK',
    price: 2500,
    priceLabel: '$2,500/mo',
    status: 'For Rent',
    type: 'Apartment',
    beds: 2,
    baths: 2,
    area: '1,200 sqft',
    image: '/images/luxury-apartment.jpg',
    description: 'A refined city apartment in an exceptional London development, offering premium finishes, 24/7 concierge amenities, and a private landscaped courtyard.',
  },
  {
    id: 4,
    title: 'Palm Jumeirah Dream Villa',
    location: 'Dubai, UAE',
    price: 720000,
    priceLabel: '$720,000',
    status: 'For Sale',
    type: 'Villa',
    beds: 6,
    baths: 5,
    area: '5,000 sqft',
    image: '/images/dream-villa.jpg',
    description: 'An impressive resort-style residence with a stunning pool, expansive entertaining areas, and beautifully illuminated modern beachfront architecture.',
  },
  {
    id: 5,
    title: 'Miami Waterfront Modern Villa',
    location: 'Miami, USA',
    price: 680000,
    priceLabel: '$680,000',
    status: 'For Sale',
    type: 'Villa',
    beds: 5,
    baths: 5,
    area: '4,400 sqft',
    image: '/images/miami-villa.jpg',
    description: 'Breathtaking coastal luxury with direct private dock access, sleek outdoor entertaining terrace, sparkling pool, and floor-to-ceiling glass.',
  },
  {
    id: 6,
    title: 'Manhattan Sky Penthouse',
    location: 'New York, USA',
    price: 4800,
    priceLabel: '$4,800/mo',
    status: 'For Rent',
    type: 'Apartment',
    beds: 3,
    baths: 3,
    area: '2,100 sqft',
    image: '/images/manhattan-penthouse.jpg',
    description: 'High-floor urban sanctuary offering wrap-around terrace vistas of Central Park, custom Italian cabinetry, and private elevator entry.',
  },
  {
    id: 7,
    title: 'Champs-Élysées Designer Loft',
    location: 'Paris, France',
    price: 395000,
    priceLabel: '$395,000',
    status: 'For Sale',
    type: 'Apartment',
    beds: 3,
    baths: 2,
    area: '1,850 sqft',
    image: '/images/paris-loft.jpg',
    description: 'Artfully curated Parisian loft featuring high sculpted ceilings, herringbone hardwood floors, and exquisite contemporary marble finishes.',
  },
  {
    id: 8,
    title: 'Bel Air Architectural Mansion',
    location: 'Los Angeles, USA',
    price: 890000,
    priceLabel: '$890,000',
    status: 'For Sale',
    type: 'House',
    beds: 7,
    baths: 6,
    area: '6,200 sqft',
    image: '/images/la-mansion.jpg',
    description: 'An architectural tour de force set on a private knoll, boasting dramatic double-height glass atriums, spa pavilion, and sunset panorama.',
  },
];

const agents = [
  {
    id: 1,
    name: 'Alexander Hayes',
    role: 'Principal Luxury Broker',
    deals: '140+ Properties Sold',
    phone: '+92 314 6801274',
    email: 'alexander@dreamhome.com',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&h=400&q=80',
    specialty: 'Villas & Penthouses',
  },
  {
    id: 2,
    name: 'Sophia Martinez',
    role: 'Senior Real Estate Advisor',
    deals: '95+ Prime Leases',
    phone: '+92 314 6801274',
    email: 'sophia@dreamhome.com',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&h=400&q=80',
    specialty: 'Waterfront & Luxury Apartments',
  },
  {
    id: 3,
    name: 'Marcus Vance',
    role: 'Investment Portfolio Director',
    deals: '$120M+ Closed Deals',
    phone: '+92 314 6801274',
    email: 'marcus@dreamhome.com',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&h=400&q=80',
    specialty: 'Commercial & Private Mansions',
  },
];

const testimonials = [
  {
    id: 1,
    name: 'David & Claire Sterling',
    location: 'Beverly Hills, CA',
    quote: 'DreamHome made our villa acquisition seamless and enjoyable. Their attention to detail and concierge-level advisory exceeded every expectation.',
    rating: 5,
    tag: 'Villa Purchase',
  },
  {
    id: 2,
    name: 'Tariq Al-Mansoor',
    location: 'Palm Jumeirah, Dubai',
    quote: 'Outstanding professional guidance. Marcus and the team secured an off-market beachfront property that is now the centerpiece of our family portfolio.',
    rating: 5,
    tag: 'Luxury Investment',
  },
  {
    id: 3,
    name: 'Eleanor Bennett',
    location: 'Mayfair, London',
    quote: 'From virtual tour to keys in hand within 10 days. The level of trust, speed, and discretion they provide is truly unmatched in the industry.',
    rating: 5,
    tag: 'Penthouse Lease',
  },
];

const articles = [
  {
    id: 1,
    title: 'Top 7 Luxury Architecture Trends Shaping 2026 Residences',
    category: 'Architecture',
    date: 'Oct 28, 2026',
    readTime: '4 min read',
    image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=600&h=380&q=80',
    snippet: 'Discover why seamless indoor-outdoor infinity designs, smart thermal envelope walls, and biophilic stone accents are dominating premier property requests.',
  },
  {
    id: 2,
    title: 'A Global Guide to Ultra-Prime Real Estate Investment',
    category: 'Market Trends',
    date: 'Oct 22, 2026',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1512915922686-57c11dde9b6b?auto=format&fit=crop&w=600&h=380&q=80',
    snippet: 'Analyzing high-yield opportunities in Dubai, London, and New York. Expert strategies to safeguard wealth through trophy residential assets.',
  },
  {
    id: 3,
    title: 'Smart Home Automation: What High-Net-Worth Buyers Expect',
    category: 'Lifestyle',
    date: 'Oct 15, 2026',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=600&h=380&q=80',
    snippet: 'From circadian mood illumination to discrete AI climate management, see what modern luxury buyers demand before closing.',
  },
];

const features = [
  { icon: House, title: 'Trusted Agency', subtitle: '7+ Years' },
  { icon: ShieldCheck, title: '100% Secure', subtitle: 'Transactions' },
  { icon: Handshake, title: 'Expert Agents', subtitle: 'Professional Support' },
  { icon: Gem, title: 'Premium Properties', subtitle: 'Best Deals' },
  { icon: Headset, title: '24/7 Support', subtitle: 'Always Here' },
];

const ease = [0.22, 1, 0.36, 1];

function Logo() {
  return (
    <a className="logo" href="#home" aria-label="DreamHome Real Estate home">
      <span className="logo-mark"><House strokeWidth={1.55} /></span>
      <span className="logo-copy">
        <strong>DreamHome</strong>
        <small>Real Estate</small>
      </span>
    </a>
  );
}

function Navbar({ onConsultation, favoriteCount, onToggleFavoritesOnly, favoritesOnly }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const close = () => setOpen(false);

  return (
    <header className={`navbar ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="nav-inner container">
        <Logo />
        <nav className={`nav-links ${open ? 'is-open' : ''}`} aria-label="Main navigation">
          <a className="active" href="#home" onClick={close}>Home</a>
          <div className="nav-dropdown">
            <a href="#properties" onClick={close}>Properties <ChevronDown /></a>
            <div className="dropdown-menu">
              <a href="#properties" onClick={close}>Popular Properties</a>
              <a href="#search" onClick={close}>Search & Filter</a>
            </div>
          </div>
          <a href="#about" onClick={close}>About</a>
          <a href="#services" onClick={close}>Services</a>
          <a href="#agents" onClick={close}>Agents</a>
          <a href="#testimonials" onClick={close}>Reviews</a>
          <a href="#blog" onClick={close}>Insights</a>
          <a href="#contact" onClick={close}>Contact</a>
          <div className="mobile-nav-actions">
            <a className="phone-link" href="tel:+923146801274"><Phone /> +92 314 6801274</a>
            <button className="button button-gold" onClick={() => { close(); onConsultation(); }}>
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
          <a className="phone-link" href="tel:+923146801274" aria-label="Call DreamHome">
            <Phone /> <span>+92 314 6801274</span>
          </a>
          <button className="button button-gold consultation-button" onClick={() => onConsultation()}>
            <span>Get Free Consultation</span> <ArrowRight />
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
    </header>
  );
}

function Reveal({ children, className = '', delay = 0, y = 28 }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.75, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

function Hero({ onTour }) {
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
    visible: { transition: { staggerChildren: 0.11, delayChildren: 0.12 } },
  };
  const item = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease } },
  };

  return (
    <section className="hero" id="home" onMouseMove={onMouseMove} onMouseLeave={() => { mx.set(0); my.set(0); }}>
      <motion.div
        className="hero-image"
        style={{ x: imageX, y: imageY }}
        animate={{ scale: [1.02, 1.05, 1.02] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
      />
      <div className="hero-shade" />
      <div className="hero-glow" />
      <div className="particles" aria-hidden="true">
        {Array.from({ length: 16 }, (_, index) => (
          <span key={index} style={{ '--i': index, left: `${6 + ((index * 17) % 90)}%`, top: `${15 + ((index * 23) % 72)}%` }} />
        ))}
      </div>
      <motion.div className="hero-content container" variants={container} initial="hidden" animate="visible">
        <motion.div className="eyebrow" variants={item}>
          <Sparkles /> Your Dream Home Awaits
        </motion.div>
        <motion.h1 variants={item}>
          <span>Find Your</span>
          <strong>Dream Property</strong>
        </motion.h1>
        <motion.h2 variants={item}>with DreamHome Real Estate</motion.h2>
        <motion.p variants={item}>
          Buy, Sell or Rent the perfect property with confidence.<br />
          Your trusted real estate partner for a better tomorrow.
        </motion.p>
        <motion.div className="hero-buttons" variants={item}>
          <a className="button button-gold button-large" href="#properties">
            Explore Properties <ArrowRight />
          </a>
          <button className="button button-outline button-large" type="button" onClick={onTour}>
            <span className="play-icon"><Play fill="currentColor" /></span> Watch Video
          </button>
        </motion.div>
      </motion.div>
      <div className="scroll-hint" aria-hidden="true"><span /></div>
    </section>
  );
}

function SearchPanel({ filters, setFilters, onSearch }) {
  const update = (key) => (event) => setFilters((current) => ({ ...current, [key]: event.target.value }));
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
              <option>All Cities</option>
              <option value="USA">USA (New York, Beverly Hills, Miami, LA)</option>
              <option value="UK">UK (London)</option>
              <option value="UAE">UAE (Dubai)</option>
              <option value="France">France (Paris)</option>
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
    <section className="features container" id="services" aria-label="Why choose DreamHome">
      {features.map((feature, index) => {
        const Icon = feature.icon;
        return (
          <Reveal key={feature.title} delay={index * 0.07} y={20}>
            <div className="feature-card">
              <Icon />
              <p>{feature.title}<span>{feature.subtitle}</span></p>
            </div>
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
      className="property-card"
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.65, delay: index * 0.06, ease }}
      onMouseMove={onTilt}
      onMouseLeave={resetTilt}
    >
      <div className="property-image" onClick={() => onOpen(property)} role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && onOpen(property)}>
        <img src={property.image} alt={`${property.title} in ${property.location}, ${property.priceLabel}`} loading="lazy" />
        <div className="property-shade" />
        <span className={`status-badge ${property.status === 'For Rent' ? 'badge-rent' : 'badge-sale'}`}>
          {property.status}
        </span>
        <span className="property-price">{property.priceLabel}</span>
        <button
          className={`favorite-button ${favorite ? 'is-favorite' : ''}`}
          type="button"
          aria-label={favorite ? `Remove ${property.title} from favorites` : `Save ${property.title} to favorites`}
          aria-pressed={favorite}
          onClick={(e) => {
            e.stopPropagation();
            onFavorite(property);
          }}
        >
          <Heart fill={favorite ? 'currentColor' : 'none'} stroke={favorite ? 'currentColor' : '#ffffff'} />
        </button>
      </div>
      <button className="property-info" type="button" onClick={() => onOpen(property)}>
        <h3>{property.title}</h3>
        <p><MapPin /> {property.location}</p>
        <div className="property-specs">
          <span><BedDouble /> {property.beds} Beds</span>
          <span><Bath /> {property.baths} Baths</span>
          <span><Maximize2 /> {property.area}</span>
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

  return <strong ref={ref}>{count}{suffix}</strong>;
}

function About({ onLearnMore }) {
  return (
    <section className="about-section" id="about">
      <div className="about-ambient" />
      <div className="about-grid container">
        <Reveal className="about-visual">
          <img src="/images/about-city.jpg" alt="Modern illuminated city and luxury DreamHome property" loading="lazy" />
        </Reveal>
        <Reveal className="about-copy" delay={0.1}>
          <span className="section-kicker">About DreamHome</span>
          <h2>Building Better Lives, <span>One Home at a Time</span></h2>
          <p>DreamHome Real Estate is a leading property solutions provider, offering the best residential and commercial properties worldwide. With our expert team and trusted services, we make real estate simple and stress-free.</p>
          <button className="button button-gold" type="button" onClick={onLearnMore}>Learn More <ArrowRight /></button>
        </Reveal>
        <Reveal className="stats-card" delay={0.18}>
          <div><House /><CountUp value={10} suffix="K+" /><span>Happy Clients</span></div>
          <div><Building2 /><CountUp value={5} suffix="K+" /><span>Properties Listed</span></div>
          <div><Star /><CountUp value={99} suffix="%" /><span>Client Satisfaction</span></div>
        </Reveal>
      </div>
    </section>
  );
}

function AgentsSection({ onSelectAgent }) {
  return (
    <section className="agents-section container" id="agents">
      <Reveal className="section-heading">
        <div>
          <h2>Meet Our Expert Advisors</h2>
          <p>Dedicated real estate specialists committed to your lifestyle and wealth goals</p>
        </div>
      </Reveal>
      <div className="agents-grid">
        {agents.map((agent, index) => (
          <Reveal key={agent.id} delay={index * 0.1}>
            <div className="agent-card">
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
                  href={`https://wa.me/923146801274?text=${encodeURIComponent(`Hello ${agent.name}, I am contacting you through DreamHome Real Estate to inquire about properties.`)}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  <MessageCircle style={{ width: '15px', height: '15px' }} /> WhatsApp
                </a>
                <a className="button button-outline" href="tel:+923146801274">
                  <Phone style={{ width: '15px', height: '15px' }} /> Call
                </a>
              </div>
            </div>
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
          <p>Hear from homeowners and investors who discovered their perfect match with DreamHome</p>
        </div>
      </Reveal>
      <div className="testimonials-grid">
        {testimonials.map((item, index) => (
          <Reveal key={item.id} delay={index * 0.1}>
            <div className="testimonial-card">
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
            </div>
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
          <Reveal key={article.id} delay={index * 0.1}>
            <article className="blog-card">
              <div className="blog-image-wrap">
                <img src={article.image} alt={article.title} loading="lazy" />
                <span className="blog-category-badge">{article.category}</span>
              </div>
              <div className="blog-body">
                <div className="blog-meta">
                  <span><Calendar /> {article.date}</span>
                  <span><Clock /> {article.readTime}</span>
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
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function SiteFooter({ onConsultation, onSubscribeNewsletter }) {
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
          <Logo />
          <p>
            DreamHome Real Estate connects discerning individuals and families with premier residences worldwide. Trusted guidance, seamless transactions, and unmatched luxury.
          </p>
          <div className="footer-socials">
            <a className="footer-social-link" href="https://wa.me/923146801274" target="_blank" rel="noreferrer" aria-label="WhatsApp">
              <MessageCircle />
            </a>
            <a className="footer-social-link" href="tel:+923146801274" aria-label="Phone">
              <Phone />
            </a>
            <a className="footer-social-link" href="mailto:info@dreamhome.com" aria-label="Email">
              <Mail />
            </a>
          </div>
        </div>

        <div className="footer-column">
          <h4>Navigation</h4>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#properties">Popular Properties</a></li>
            <li><a href="#about">About Our Agency</a></li>
            <li><a href="#services">Services & Guarantee</a></li>
            <li><a href="#agents">Our Real Estate Advisors</a></li>
            <li><a href="#testimonials">Client Testimonials</a></li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>Property Types</h4>
          <ul>
            <li><a href="#properties">Luxury Villas</a></li>
            <li><a href="#properties">Modern Family Houses</a></li>
            <li><a href="#properties">Sky Penthouses</a></li>
            <li><a href="#properties">Waterfront Estates</a></li>
            <li><a href="#properties">Rental Apartments</a></li>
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
              <MapPin /> <span>Beverly Hills • London • Dubai</span>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom container">
        <p>© {new Date().getFullYear()} DreamHome Real Estate. All rights reserved.</p>
        <div className="footer-bottom-links">
          <a href="#home">Privacy Policy</a>
          <a href="#home">Terms of Service</a>
          <a href="#contact">Contact Concierge</a>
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
      onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}
    >
      <motion.div
        className={`modal ${className}`}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        initial={{ opacity: 0, y: 25, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 18, scale: 0.98 }}
        transition={{ duration: 0.35, ease }}
      >
        <button className="modal-close" type="button" onClick={onClose} aria-label="Close dialog"><X /></button>
        {children}
      </motion.div>
    </motion.div>
  );
}

function PropertyModal({ property, onClose, favorite, onFavorite, onScheduleTour }) {
  const whatsappText = encodeURIComponent(`Hello DreamHome, I am interested in ${property.title} in ${property.location} (${property.priceLabel}). Please share more details and arrange a viewing.`);
  return (
    <Modal onClose={onClose} className="property-modal" label={`${property.title} details`}>
      <div className="modal-property-image">
        <img src={property.image} alt={property.title} />
      </div>
      <div className="modal-property-content">
        <span className="section-kicker">Premium Property • {property.status}</span>
        <h2>{property.title}</h2>
        <p className="modal-location"><MapPin /> {property.location}</p>
        <strong className="modal-price">{property.priceLabel}</strong>
        <div className="modal-specs">
          <span><BedDouble /> {property.beds} Bedrooms</span>
          <span><Bath /> {property.baths} Bathrooms</span>
          <span><Maximize2 /> {property.area}</span>
        </div>
        <p>{property.description}</p>
        <div className="amenities">
          {['Premium finishing', 'Private parking', 'Landscaped exterior', '24/7 security', 'Smart Automation', 'Swimming Pool'].map((amenity) => (
            <span key={amenity}><Check /> {amenity}</span>
          ))}
        </div>
        <div className="modal-actions">
          <a className="button button-gold" href={`https://wa.me/923146801274?text=${whatsappText}`} target="_blank" rel="noreferrer">
            <MessageCircle /> WhatsApp Agent
          </a>
          <button className="button button-outline" type="button" onClick={() => onFavorite(property)}>
            <Heart fill={favorite ? 'currentColor' : 'none'} /> {favorite ? 'Saved' : 'Save Property'}
          </button>
          <button className="button button-gold" type="button" onClick={() => onScheduleTour(property)}>
            Schedule Viewing
          </button>
        </div>
      </div>
    </Modal>
  );
}

function TourModal({ onClose }) {
  const [slide, setSlide] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing) return;
    const interval = setInterval(() => setSlide((current) => (current + 1) % properties.length), 3000);
    return () => clearInterval(interval);
  }, [playing]);

  return (
    <Modal onClose={onClose} className="tour-modal" label="DreamHome cinematic property tour">
      <div className="tour-screen">
        <AnimatePresence mode="wait">
          <motion.img
            key={properties[slide].id}
            src={properties[slide].image}
            alt={properties[slide].title}
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: playing ? 1.02 : 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
          />
        </AnimatePresence>
        <div className="tour-overlay" />
        <div className="tour-caption">
          <span>DreamHome Presents</span>
          <h2>{properties[slide].title}</h2>
          <p><MapPin /> {properties[slide].location} • <strong style={{ color: '#ffe18b' }}>{properties[slide].priceLabel}</strong></p>
        </div>
        <button className="tour-play" type="button" onClick={() => setPlaying((value) => !value)} aria-label={playing ? 'Pause property tour' : 'Play property tour'}>
          {playing ? <span className="pause-icon">Ⅱ</span> : <Play fill="currentColor" />}
        </button>
      </div>
      <div className="tour-controls">
        <button type="button" onClick={() => setSlide((slide - 1 + properties.length) % properties.length)} aria-label="Previous property"><ArrowLeft /></button>
        <div>{properties.map((property, index) => <button key={property.id} className={slide === index ? 'active' : ''} type="button" onClick={() => setSlide(index)} aria-label={`Show ${property.title}`} />)}</div>
        <span>{String(slide + 1).padStart(2, '0')} / {String(properties.length).padStart(2, '0')}</span>
        <button type="button" onClick={() => setSlide((slide + 1) % properties.length)} aria-label="Next property"><ArrowRight /></button>
      </div>
    </Modal>
  );
}

function ConsultationModal({ onClose, defaultInterest = 'Buying a property' }) {
  const [form, setForm] = useState({ name: '', phone: '', interest: defaultInterest, message: '' });
  const update = (key) => (event) => setForm((current) => ({ ...current, [key]: event.target.value }));
  const submit = (event) => {
    event.preventDefault();
    const text = encodeURIComponent(`Hello DreamHome, I would like a consultation.\n\nName: ${form.name}\nPhone: ${form.phone}\nInterested in: ${form.interest}\nMessage: ${form.message || 'Please contact me to discuss my property requirements.'}`);
    window.open(`https://wa.me/923146801274?text=${text}`, '_blank', 'noopener,noreferrer');
    onClose();
  };

  return (
    <Modal onClose={onClose} className="consultation-modal" label="Get a free consultation">
      <div className="consultation-heading">
        <span className="consultation-icon"><MessageCircle /></span>
        <span className="section-kicker">Let’s Find Your Dream Home</span>
        <h2>Get Free Consultation</h2>
        <p>Tell us what you are looking for. Your request will open securely in WhatsApp with our advisory team.</p>
      </div>
      <form onSubmit={submit} className="consultation-form">
        <label><span>Full Name</span><div><UserRound /><input required autoFocus value={form.name} onChange={update('name')} placeholder="Your full name" /></div></label>
        <label><span>Phone Number</span><div><Phone /><input required type="tel" minLength="7" value={form.phone} onChange={update('phone')} placeholder="Your phone number" /></div></label>
        <label><span>I am interested in</span><div><House /><select value={form.interest} onChange={update('interest')}><option>Buying a property</option><option>Selling a property</option><option>Renting a property</option><option>Investment consultation</option></select><ChevronDown /></div></label>
        <label><span>Message <small>(optional)</small></span><div className="message-input"><Mail /><textarea value={form.message} onChange={update('message')} placeholder="Tell us about your requirements or budget" rows="3" /></div></label>
        <button className="button button-gold button-large" type="submit">Continue on WhatsApp <Send /></button>
      </form>
      <p className="form-note"><ShieldCheck /> Your details are directly sent to our verified WhatsApp agent at +92 314 6801274.</p>
    </Modal>
  );
}

function AboutModal({ onClose }) {
  return (
    <Modal onClose={onClose} className="about-modal" label="About DreamHome Real Estate">
      <span className="section-kicker">Our Story</span>
      <h2>Building Better Lives,<br /><span>One Home at a Time</span></h2>
      <p>DreamHome Real Estate helps buyers, sellers and investors make confident property decisions. Our approach combines global reach, curated trophy listings, and discreet personal advisory at every step.</p>
      <div className="about-values">
        <div><ShieldCheck /><h3>Trusted Guidance</h3><p>Clear advice and secure transactions from first viewing to final legal handover.</p></div>
        <div><Handshake /><h3>People First</h3><p>Dedicated luxury experts who shape every search around your lifestyle and investment goals.</p></div>
        <div><Gem /><h3>Premium Selection</h3><p>Only handpicked residences and villas chosen for lasting architectural and monetary value.</p></div>
      </div>
      <a className="button button-gold" href="tel:+923146801274"><Phone /> Talk to Our Leadership</a>
    </Modal>
  );
}

function ArticleModal({ article, onClose, onConsultation }) {
  return (
    <Modal onClose={onClose} className="consultation-modal" label={article.title}>
      <div style={{ textAlign: 'left' }}>
        <img src={article.image} alt={article.title} style={{ width: '100%', height: '220px', objectFit: 'cover', borderRadius: '12px', marginBottom: '16px' }} />
        <span className="blog-category-badge" style={{ position: 'static', display: 'inline-block', marginBottom: '10px' }}>{article.category}</span>
        <h2 style={{ fontSize: '22px', margin: '0 0 10px', color: '#fff' }}>{article.title}</h2>
        <div style={{ display: 'flex', gap: '14px', color: '#94a3b8', fontSize: '12px', marginBottom: '16px' }}>
          <span><Calendar style={{ width: '13px', height: '13px', display: 'inline', verticalAlign: 'middle' }} /> {article.date}</span>
          <span><Clock style={{ width: '13px', height: '13px', display: 'inline', verticalAlign: 'middle' }} /> {article.readTime}</span>
        </div>
        <p style={{ color: '#cbd5e1', lineHeight: '1.7', fontSize: '14px', marginBottom: '16px' }}>
          {article.snippet}
        </p>
        <p style={{ color: '#cbd5e1', lineHeight: '1.7', fontSize: '14px', marginBottom: '24px' }}>
          Our research indicates that luxury real estate remains one of the strongest stores of capital in major global hubs. DreamHome Real Estate provides custom advisory for families and corporate investors looking to navigate cross-border acquisitions smoothly.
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
  const [filters, setFilters] = useState({ type: 'Any Type', location: 'All Cities', price: 'any' });
  const [appliedFilters, setAppliedFilters] = useState(filters);
  const [statusTab, setStatusTab] = useState('All'); // 'All' | 'For Sale' | 'For Rent' | 'Favorites'
  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem('dreamhome_favorites');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [modal, setModal] = useState(null);
  const [consultationInterest, setConsultationInterest] = useState('Buying a property');
  const [toast, setToast] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem('dreamhome_favorites', JSON.stringify(favorites));
    } catch {}
  }, [favorites]);

  useEffect(() => {
    if (!toast) return;
    const timeout = setTimeout(() => setToast(''), 3000);
    return () => clearTimeout(timeout);
  }, [toast]);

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
    if (appliedFilters.location !== 'All Cities' && !property.location.toLowerCase().includes(appliedFilters.location.toLowerCase())) return false;
    if (appliedFilters.price === 'under400' && property.price >= 400000) return false;
    if (appliedFilters.price === '400to600' && (property.price < 400000 || property.price > 600000)) return false;
    if (appliedFilters.price === 'over600' && property.price < 600000) return false;
    return true;
  });

  const toggleFavorite = (property) => {
    const exists = favorites.includes(property.id);
    setFavorites((current) => exists ? current.filter((id) => id !== property.id) : [...current, property.id]);
    setToast(exists ? `${property.title} removed from saved properties` : `${property.title} saved to your favorites!`);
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

  return (
    <div className="app-shell">
      <div className="page-ambient" aria-hidden="true" />
      <Navbar
        onConsultation={(interest) => {
          setConsultationInterest(interest || 'Buying a property');
          setModal('consultation');
        }}
        favoriteCount={favorites.length}
        favoritesOnly={statusTab === 'Favorites'}
        onToggleFavoritesOnly={() => {
          setStatusTab(statusTab === 'Favorites' ? 'All' : 'Favorites');
          document.getElementById('properties')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }}
      />
      <main>
        <Hero onTour={() => setModal('tour')} />
        <Reveal className="search-wrap container" y={18}>
          <SearchPanel filters={filters} setFilters={setFilters} onSearch={search} />
        </Reveal>
        <Features />

        <section className="properties-section container" id="properties">
          <Reveal className="section-heading">
            <div>
              <h2>Popular Properties</h2>
              <p>Discover our handpicked premium villas, houses and penthouses worldwide</p>
            </div>
            <button className="button button-outline view-all" type="button" onClick={resetSearch}>
              View All Properties <ArrowRight />
            </button>
          </Reveal>

          {/* Category Tabs */}
          <div className="property-tabs">
            <button
              className={`property-tab-btn ${statusTab === 'All' ? 'active' : ''}`}
              type="button"
              onClick={() => setStatusTab('All')}
            >
              All Properties <span className="property-tab-badge">{properties.length}</span>
            </button>
            <button
              className={`property-tab-btn ${statusTab === 'For Sale' ? 'active' : ''}`}
              type="button"
              onClick={() => setStatusTab('For Sale')}
            >
              For Sale <span className="property-tab-badge">{properties.filter(p => p.status === 'For Sale').length}</span>
            </button>
            <button
              className={`property-tab-btn ${statusTab === 'For Rent' ? 'active' : ''}`}
              type="button"
              onClick={() => setStatusTab('For Rent')}
            >
              For Rent <span className="property-tab-badge">{properties.filter(p => p.status === 'For Rent').length}</span>
            </button>
            {favorites.length > 0 && (
              <button
                className={`property-tab-btn ${statusTab === 'Favorites' ? 'active' : ''}`}
                type="button"
                onClick={() => setStatusTab('Favorites')}
              >
                Saved Properties <span className="property-tab-badge">{favorites.length}</span>
              </button>
            )}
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
            <motion.div className="empty-results" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <Search />
              <h3>No exact matches found</h3>
              <p>Try switching category tabs, broadening price, or resetting search filters.</p>
              <button className="button button-gold" type="button" onClick={resetSearch}>Reset Search</button>
            </motion.div>
          )}
        </section>

        <About onLearnMore={() => setModal('about')} />

        <AgentsSection />

        <TestimonialsSection />

        <BlogSection onReadArticle={(article) => setSelectedArticle(article)} />

        <Reveal className="cta-wrap container" y={20}>
          <section className="cta-section" id="contact">
            <div className="crown-icon"><Crown /></div>
            <div className="cta-copy">
              <h2>Your Dream Property is Just a Click Away!</h2>
              <p>Contact us today and take the first step towards your dream home.</p>
            </div>
            <a className="button button-gold button-large" href="tel:+923146801274">
              <Phone /> <span>Call Now: +92 314 6801274</span> <ArrowRight />
            </a>
          </section>
        </Reveal>
      </main>

      <SiteFooter
        onConsultation={() => setModal('consultation')}
        onSubscribeNewsletter={(email) => setToast(`Thank you! ${email} has been subscribed to market updates.`)}
      />

      <a
        className="whatsapp-float"
        href={`https://wa.me/923146801274?text=${encodeURIComponent('Hello DreamHome, I would like to know more about your luxury properties.')}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with DreamHome on WhatsApp"
      >
        <MessageCircle />
        <span>Chat with us</span>
      </a>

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
        {modal === 'tour' && <TourModal onClose={() => setModal(null)} />}
        {modal === 'consultation' && (
          <ConsultationModal
            onClose={() => setModal(null)}
            defaultInterest={consultationInterest}
          />
        )}
        {modal === 'about' && <AboutModal onClose={() => setModal(null)} />}
      </AnimatePresence>

      <AnimatePresence>
        {toast && (
          <motion.div className="toast" role="status" initial={{ opacity: 0, y: 18, x: '-50%' }} animate={{ opacity: 1, y: 0, x: '-50%' }} exit={{ opacity: 0, y: 12, x: '-50%' }}>
            <Check /> {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
