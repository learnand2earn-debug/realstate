import { useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight,
  Award,
  Bath,
  BedDouble,
  Building2,
  Calculator,
  Car,
  Check,
  ChevronDown,
  Clock,
  Compass,
  FileCheck2,
  Flame,
  Globe2,
  Handshake,
  Heart,
  KeyRound,
  LayoutGrid,
  List,
  Mail,
  MapPin,
  Maximize2,
  MessageCircle,
  Mountain,
  Phone,
  Scale,
  Search,
  Send,
  ShieldCheck,
  SlidersHorizontal,
  Snowflake,
  Sun,
  Video,
} from 'lucide-react';
import {
  agents,
  companyMilestones,
  galiyatZones,
  globalOffices,
  nathiaStandardsSteps,
  seasonalDemandStats,
  winterSpecs,
} from '../data/siteData';
import {
  ScrollHorizontalTrack,
  ScrollParallaxImage,
  ScrollReveal,
  ScrollScaleBand,
  ScrollStickyShowcase,
} from './ScrollMotion';
import { AnimatedLuxuryTitle } from './Luxury3D';

const ease = [0.22, 1, 0.36, 1];

function PageHero({ kicker, title, subtitle, stats = [] }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '26%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.12]);

  return (
    <section ref={ref} className="subpage-hero">
      <motion.div
        className="subpage-hero-bg"
        style={{ y: bgY, scale: bgScale }}
        aria-hidden="true"
      />
      <div className="container subpage-hero-inner">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease }}
          className="subpage-hero-copy"
        >
          <span className="section-kicker">{kicker}</span>
          <AnimatedLuxuryTitle text={title} as="h1" shimmer accentBar />
          <p>{subtitle}</p>
        </motion.div>
        {stats.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12, ease }}
            className="subpage-hero-stats"
          >
            {stats.map((stat) => (
              <div key={stat.label} className="subpage-stat">
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
}

export function PropertiesPage({
  properties,
  favorites,
  onFavorite,
  onOpenProperty,
  onConsultation,
}) {
  const [keyword, setKeyword] = useState('');
  const [status, setStatus] = useState('All');
  const [type, setType] = useState('Any Type');
  const [location, setLocation] = useState('All Cities');
  const [minBeds, setMinBeds] = useState('0');
  const [sortBy, setSortBy] = useState('featured');
  const [viewMode, setViewMode] = useState('grid');

  const filtered = useMemo(() => {
    const list = properties.filter((p) => {
      if (status === 'Saved' && !favorites.includes(p.id)) return false;
      if ((status === 'For Sale' || status === 'For Rent') && p.status !== status) return false;
      if (type !== 'Any Type' && p.type !== type) return false;
      if (location !== 'All Cities') {
        const locHaystack = `${p.location} ${p.fullLocation || ''} ${p.title} ${p.description || ''}`.toLowerCase();
        if (!locHaystack.includes(location.toLowerCase())) {
          return false;
        }
      }
      if (Number(minBeds) > 0 && p.beds < Number(minBeds)) return false;
      if (keyword.trim()) {
        const q = keyword.toLowerCase();
        const match =
          p.title.toLowerCase().includes(q) ||
          p.location.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q);
        if (!match) return false;
      }
      return true;
    });

    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.price - a.price);
    if (sortBy === 'beds-desc') return [...list].sort((a, b) => b.beds - a.beds);
    return list;
  }, [properties, favorites, keyword, status, type, location, minBeds, sortBy]);

  const resetAll = () => {
    setKeyword('');
    setStatus('All');
    setType('Any Type');
    setLocation('All Cities');
    setMinBeds('0');
    setSortBy('featured');
  };

  const spotlightEstates = properties.slice(0, 2);

  return (
    <div className="subpage-wrap">
      <PageHero
        kicker="Nathia Gali • Galiyat Portfolio"
        title="Mountain Villas & Pine Estates in Pakistan"
        subtitle="Explore verified cedar-and-stone villas, winterized chalets, and pine-view serviced suites across Nathia Gali, Dunga Gali, Ayubia, and Changla Gali."
        stats={[
          { value: `${properties.length}`, label: 'Active Residences' },
          { value: '6', label: 'Galiyat Zones' },
          { value: `${favorites.length}`, label: 'Saved to Shortlist' },
        ]}
      />

      <ScrollHorizontalTrack
        items={galiyatZones}
        onSelect={(zone) => {
          setLocation(zone.filterKey);
          document.getElementById('catalog-grid')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }}
      />

      <section id="catalog-grid" className="container catalog-section">
        <ScrollReveal direction="up" distance={20}>
          <div className="catalog-toolbar">
            <div className="catalog-search-box">
              <Search />
              <input
                type="text"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                placeholder="Search by residence name, Nathia Gali zone, or feature..."
                aria-label="Search properties"
              />
            </div>

            <div className="catalog-selects">
              <label className="catalog-select">
                <SlidersHorizontal />
                <select value={status} onChange={(e) => setStatus(e.target.value)} aria-label="Status">
                  <option value="All">All Listings</option>
                  <option value="For Sale">For Sale</option>
                  <option value="For Rent">For Rent</option>
                  <option value="Saved">Saved ({favorites.length})</option>
                </select>
              </label>

              <label className="catalog-select">
                <Building2 />
                <select value={type} onChange={(e) => setType(e.target.value)} aria-label="Property type">
                  <option value="Any Type">Any Type</option>
                  <option value="Villa">Villa</option>
                  <option value="Cottage">Wooden Cottage</option>
                  <option value="House">House</option>
                  <option value="Apartment">Apartment</option>
                </select>
              </label>

              <label className="catalog-select">
                <MapPin />
                <select value={location} onChange={(e) => setLocation(e.target.value)} aria-label="Region">
                  <option value="All Cities">All Galiyat Zones</option>
                  <option value="Nathia Gali">Nathia Gali (All Sectors)</option>
                  <option value="Miranjani">Miranjani Ridge</option>
                  <option value="Governor">Governor House Road</option>
                  <option value="Lalazar">Lalazar Pine Track</option>
                  <option value="Mushkpuri">Mushkpuri Trail</option>
                  <option value="Dunga Gali">Dunga Gali</option>
                  <option value="Ayubia">Ayubia Road</option>
                  <option value="Changla">Changla Gali</option>
                </select>
              </label>

              <label className="catalog-select">
                <BedDouble />
                <select value={minBeds} onChange={(e) => setMinBeds(e.target.value)} aria-label="Minimum bedrooms">
                  <option value="0">Any Beds</option>
                  <option value="2">2+ Beds</option>
                  <option value="4">4+ Beds</option>
                  <option value="5">5+ Beds</option>
                </select>
              </label>

              <label className="catalog-select">
                <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} aria-label="Sort listings">
                  <option value="featured">Sort: Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="beds-desc">Most Bedrooms</option>
                </select>
              </label>

              <div className="view-toggle" role="group" aria-label="Layout view">
                <button
                  type="button"
                  className={viewMode === 'grid' ? 'active' : ''}
                  onClick={() => setViewMode('grid')}
                  aria-label="Grid view"
                >
                  <LayoutGrid />
                </button>
                <button
                  type="button"
                  className={viewMode === 'list' ? 'active' : ''}
                  onClick={() => setViewMode('list')}
                  aria-label="List view"
                >
                  <List />
                </button>
              </div>
            </div>
          </div>
        </ScrollReveal>

        <div className="catalog-meta-row">
          <p>
            Showing <strong>{filtered.length}</strong> of {properties.length} properties
          </p>
          {(keyword || status !== 'All' || type !== 'Any Type' || location !== 'All Cities' || minBeds !== '0') && (
            <button type="button" className="text-link-gold" onClick={resetAll}>
              Clear all filters
            </button>
          )}
        </div>

        {filtered.length > 0 ? (
          <div className={viewMode === 'grid' ? 'property-grid' : 'property-list-view'}>
            <AnimatePresence mode="popLayout">
              {filtered.map((property, index) => {
                const fav = favorites.includes(property.id);
                return (
                  <motion.article
                    layout
                    key={property.id}
                    className={`property-card ${viewMode === 'list' ? 'property-card-list' : ''}`}
                    initial={{ opacity: 0, y: 24, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.45, delay: Math.min(index * 0.04, 0.25), ease }}
                    whileHover={{ y: -6 }}
                  >
                    <div
                      className="property-image"
                      onClick={() => onOpenProperty(property)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => e.key === 'Enter' && onOpenProperty(property)}
                    >
                      <img src={property.image} alt={property.title} loading="lazy" />
                      <div className="property-shade" />
                      <span
                        className={`status-badge ${property.status === 'For Rent' ? 'badge-rent' : 'badge-sale'}`}
                      >
                        {property.status}
                      </span>
                      <span className="property-price">{property.priceLabel}</span>
                      <motion.button
                        className={`favorite-button ${fav ? 'is-favorite' : ''}`}
                        type="button"
                        whileHover={{ scale: 1.12 }}
                        whileTap={{ scale: 0.85 }}
                        aria-label={fav ? 'Remove from favorites' : 'Save to favorites'}
                        onClick={(e) => {
                          e.stopPropagation();
                          onFavorite(property);
                        }}
                      >
                        <Heart fill={fav ? 'currentColor' : 'none'} stroke={fav ? 'currentColor' : '#ffffff'} />
                      </motion.button>
                    </div>
                    <div className="property-info" onClick={() => onOpenProperty(property)} role="button" tabIndex={0}>
                      <h3>{property.title}</h3>
                      <p>
                        <MapPin /> {property.location}
                      </p>
                      {viewMode === 'list' && <p className="property-list-desc">{property.description}</p>}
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
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </div>
        ) : (
          <motion.div className="empty-results" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <Search />
            <h3>No properties match these criteria</h3>
            <p>Adjust your filters or request an off-market search from our Nathia Gali advisory desk.</p>
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <button className="button button-gold" type="button" onClick={resetAll}>
                Reset Filters
              </button>
              <button
                className="button button-outline"
                type="button"
                onClick={() => onConsultation('Off-market property inquiry in Nathia Gali')}
              >
                Request Private Search
              </button>
            </div>
          </motion.div>
        )}
      </section>

      {/* Signature Estates Parallax Spotlight */}
      <section className="container subpage-section">
        <ScrollReveal>
          <div className="section-heading">
            <div>
              <h2>Signature Architectural Spotlights</h2>
              <p>Flagship Galiyat estates selected for elevation, craftsmanship, and long-term appreciation</p>
            </div>
          </div>
        </ScrollReveal>
        <div className="spotlight-stack">
          {spotlightEstates.map((estate, idx) => (
            <ScrollReveal key={estate.id} direction={idx % 2 === 0 ? 'left' : 'right'} distance={34}>
              <article className={`spotlight-row ${idx % 2 === 1 ? 'is-reversed' : ''}`}>
                <ScrollParallaxImage
                  src={estate.image}
                  alt={estate.title}
                  className="spotlight-media"
                  intensity={32}
                />
                <div className="spotlight-body">
                  <span className="section-kicker">{estate.status} • {estate.type}</span>
                  <h3>{estate.title}</h3>
                  <p className="spotlight-loc">
                    <MapPin /> {estate.location}
                  </p>
                  <p className="spotlight-desc">{estate.description}</p>
                  <div className="spotlight-metrics">
                    <div>
                      <strong>{estate.priceLabel}</strong>
                      <span>Guide Valuation</span>
                    </div>
                    <div>
                      <strong>{estate.beds} Beds / {estate.baths} Baths</strong>
                      <span>Accommodations</span>
                    </div>
                    <div>
                      <strong>{estate.area}</strong>
                      <span>Covered Footplate</span>
                    </div>
                  </div>
                  <div className="spotlight-actions">
                    <button
                      type="button"
                      className="button button-gold"
                      onClick={() => onOpenProperty(estate)}
                    >
                      Inspect Full Dossier <ArrowRight />
                    </button>
                    <button
                      type="button"
                      className="button button-outline"
                      onClick={() => onConsultation(`Private viewing for ${estate.title}`)}
                    >
                      Book On-Site Tour
                    </button>
                  </div>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Galiyat Neighborhood & Elevation Guide */}
      <section className="container subpage-section">
        <ScrollReveal>
          <div className="section-heading">
            <div>
              <h2>Nathia Gali Neighborhood & Elevation Guide</h2>
              <p>Select any zone below to filter available properties across the Galiyat corridor</p>
            </div>
          </div>
        </ScrollReveal>
        <div className="zones-guide-grid">
          {galiyatZones.map((zone, i) => (
            <ScrollReveal key={zone.name} delay={i * 0.06} distance={26}>
              <motion.article
                className="zone-guide-card"
                whileHover={{ y: -6 }}
                transition={{ duration: 0.25, ease }}
                onClick={() => {
                  setLocation(zone.filterKey);
                  document.getElementById('catalog-grid')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                <div className="zone-guide-img">
                  <img src={zone.image} alt={zone.name} loading="lazy" />
                  <span className="zone-elev-badge">
                    <Mountain /> {zone.elevation}
                  </span>
                </div>
                <div className="zone-guide-body">
                  <span className="zone-tag">{zone.tag}</span>
                  <h3>{zone.name}</h3>
                  <p>{zone.highlights}</p>
                  <div className="zone-guide-footer">
                    <small>{zone.access}</small>
                    <span className="text-link-gold">
                      Filter Zone <ArrowRight style={{ width: '13px', height: '13px' }} />
                    </span>
                  </div>
                </div>
              </motion.article>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Buyer Protection Guarantee */}
      <section className="container subpage-section" style={{ paddingBottom: '56px' }}>
        <ScrollReveal>
          <div className="guarantee-banner">
            <div>
              <span className="section-kicker">Verified Brokerage Protocol</span>
              <h2>Every Listed Deed Audited Before Viewing</h2>
              <p>
                From GDA building approvals to revenue Fard demarcation and winter road-access inspections, W Holdings protects domestic and overseas buyers at every milestone.
              </p>
            </div>
            <button
              type="button"
              className="button button-gold button-large"
              onClick={() => onConsultation('Request GDA & Title Verification Brief')}
            >
              Request Verification Brief <ArrowRight />
            </button>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}

const serviceOfferings = [
  {
    icon: Compass,
    title: 'Private Buyer Representation',
    summary:
      'Dedicated acquisition advisory with access to vetted on-market chalets and discreet off-market pine ridge estates in Nathia Gali.',
    points: ['Comparative Galiyat valuation', 'On-site & live video tours', 'Direct owner negotiation'],
  },
  {
    icon: Building2,
    title: 'Signature Seller Mandates',
    summary:
      'Architectural photography, Islamabad & Lahore private-client outreach, and qualified buyer vetting for maximum property value.',
    points: ['Mountain villa staging', 'Domestic & overseas buyer reach', 'Escorted private showings'],
  },
  {
    icon: Globe2,
    title: 'Overseas Pakistani Investment Desk',
    summary:
      'Structured holiday-home and rental-yield acquisitions in Nathia Gali & Galiyat with remote legal coordination and transparent reporting.',
    points: ['Seasonal yield modeling', 'Verified land & boundary audits', 'Remote power-of-attorney support'],
  },
  {
    icon: Scale,
    title: 'GDA Title, Registry & Escrow Care',
    summary:
      'End-to-end transaction governance with Galiyat Development Authority (GDA) NOC checks, Fard verification, and smooth mutation.',
    points: ['GDA & revenue record checks', 'Protected milestone payments', 'Seamless possession handover'],
  },
  {
    icon: KeyRound,
    title: 'Holiday Leasing & Caretaker Management',
    summary:
      'Turnkey family holiday rentals, winter heating upkeep, snow clearance, and full-time property stewardship in Nathia Gali.',
    points: ['Verified family & corporate stays', 'Year-round caretaker oversight', 'Monthly owner statements'],
  },
  {
    icon: FileCheck2,
    title: 'Mountain Architecture & Appraisal',
    summary:
      'Hillside structural feasibility, snow-load roof engineering referrals, and independent market appraisal across Galiyat.',
    points: ['Slope & soil feasibility', 'Stone & cedar build partners', 'All-season heating retrofits'],
  },
];

export function ServicesPage({ onConsultation }) {
  const [price, setPrice] = useState(45000000);
  const [downPct, setDownPct] = useState(25);
  const [rate, setRate] = useState(11.5);
  const [years, setYears] = useState(15);

  const calc = useMemo(() => {
    const downPayment = (price * downPct) / 100;
    const loan = Math.max(0, price - downPayment);
    const monthlyRate = rate / 100 / 12;
    const months = years * 12;
    const monthlyPayment =
      monthlyRate === 0
        ? loan / months
        : (loan * (monthlyRate * Math.pow(1 + monthlyRate, months))) /
          (Math.pow(1 + monthlyRate, months) - 1);
    const estAnnualRent = price * 0.068;
    return {
      downPayment,
      loan,
      monthlyPayment: Number.isFinite(monthlyPayment) ? monthlyPayment : 0,
      estMonthlyRent: estAnnualRent / 12,
    };
  }, [price, downPct, rate, years]);

  return (
    <div className="subpage-wrap">
      <PageHero
        kicker="Advisory & Services • Pakistan"
        title="Comprehensive Real Estate Stewardship"
        subtitle="From private Nathia Gali acquisitions to GDA legal audits, winterization engineering, and managed holiday leasing, every engagement is led with institutional rigor."
        stats={[
          { value: 'PKR 12B+', label: 'Advised Volume' },
          { value: '99%', label: 'Client Retention' },
          { value: '24/7', label: 'Hill Caretaker Desk' },
        ]}
      />

      <section className="container subpage-section">
        <ScrollReveal>
          <div className="section-heading">
            <div>
              <h2>Core Brokerage & Advisory Practices</h2>
              <p>Six specialized divisions supporting buyers, sellers, and seasonal villa owners</p>
            </div>
          </div>
        </ScrollReveal>
        <div className="services-grid">
          {serviceOfferings.map((srv, idx) => {
            const Icon = srv.icon;
            return (
              <ScrollReveal key={srv.title} delay={idx * 0.06} distance={24}>
                <motion.article className="service-detail-card" whileHover={{ y: -6 }}>
                  <div className="service-icon-box">
                    <Icon />
                  </div>
                  <h3>{srv.title}</h3>
                  <p>{srv.summary}</p>
                  <ul className="service-points">
                    {srv.points.map((pt) => (
                      <li key={pt}>
                        <Check /> {pt}
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    className="text-link-gold"
                    onClick={() => onConsultation(srv.title)}
                  >
                    Request Advisory <ArrowRight style={{ width: '14px', height: '14px' }} />
                  </button>
                </motion.article>
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      <ScrollStickyShowcase
        kicker="Acquisition Blueprint"
        title="How We Deliver Effortless Hill-Station Ownership"
        subtitle="Scroll through our 4-step Nathia Gali due-diligence, engineering, and management protocol."
        steps={nathiaStandardsSteps}
        image="/images/luxury-villa.jpg"
        imageAlt="Nathia Gali pine mountain estate"
        onAction={() => onConsultation('Schedule Acquisition Advisory Briefing')}
        actionLabel="Book Acquisition Briefing"
      />

      <section className="container subpage-section">
        <ScrollReveal>
          <div className="section-heading">
            <div>
              <h2>Four-Season Winterization & Mountain Engineering</h2>
              <p>Technical benchmarks audited on every chalet and villa we represent in Galiyat</p>
            </div>
          </div>
        </ScrollReveal>
        <div className="winter-specs-grid">
          {winterSpecs.map((spec, idx) => {
            const icons = [Snowflake, Sun, Flame, ShieldCheck, Building2];
            const Icon = icons[idx % icons.length];
            return (
              <ScrollReveal key={spec.title} delay={idx * 0.06} distance={24}>
                <div className="winter-spec-card">
                  <div className="winter-spec-icon">
                    <Icon />
                  </div>
                  <h3>{spec.title}</h3>
                  <p>{spec.detail}</p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      <section className="container subpage-section">
        <ScrollReveal>
          <div className="estimator-panel">
            <div className="estimator-copy">
              <span className="section-kicker">Financial Planning</span>
              <h2>Acquisition & Holiday Yield Estimator</h2>
              <p>
                Model down-payment equity, monthly financing commitment, and estimated Nathia Gali seasonal rental income before scheduling your consultation.
              </p>
              <div className="estimator-controls">
                <label className="range-field">
                  <div>
                    <span>Property Valuation</span>
                    <strong>PKR {price.toLocaleString()}</strong>
                  </div>
                  <input
                    type="range"
                    min="15000000"
                    max="100000000"
                    step="1000000"
                    value={price}
                    onChange={(e) => setPrice(Number(e.target.value))}
                  />
                </label>

                <label className="range-field">
                  <div>
                    <span>Down Payment ({downPct}%)</span>
                    <strong>PKR {Math.round(calc.downPayment).toLocaleString()}</strong>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="75"
                    step="5"
                    value={downPct}
                    onChange={(e) => setDownPct(Number(e.target.value))}
                  />
                </label>

                <div className="range-row-two">
                  <label className="range-field">
                    <div>
                      <span>Financing Rate</span>
                      <strong>{rate.toFixed(1)}%</strong>
                    </div>
                    <input
                      type="range"
                      min="6.0"
                      max="18.0"
                      step="0.5"
                      value={rate}
                      onChange={(e) => setRate(Number(e.target.value))}
                    />
                  </label>

                  <label className="range-field">
                    <div>
                      <span>Term</span>
                      <strong>{years} Years</strong>
                    </div>
                    <input
                      type="range"
                      min="5"
                      max="25"
                      step="5"
                      value={years}
                      onChange={(e) => setYears(Number(e.target.value))}
                    />
                  </label>
                </div>
              </div>
            </div>

            <div className="estimator-results">
              <div className="estimator-result-head">
                <Calculator />
                <span>Estimated Monthly Commitment</span>
              </div>
              <div className="estimator-big-num">
                PKR {Math.round(calc.monthlyPayment).toLocaleString()}
                <small>/mo</small>
              </div>
              <div className="estimator-breakdown">
                <div>
                  <span>Financed Principal</span>
                  <strong>PKR {Math.round(calc.loan).toLocaleString()}</strong>
                </div>
                <div>
                  <span>Initial Equity (Down)</span>
                  <strong>PKR {Math.round(calc.downPayment).toLocaleString()}</strong>
                </div>
                <div>
                  <span>Est. Galiyat Holiday Yield (~6.8%)</span>
                  <strong>PKR {Math.round(calc.estMonthlyRent).toLocaleString()}/mo</strong>
                </div>
              </div>
              <button
                type="button"
                className="button button-gold button-large"
                style={{ width: '100%' }}
                onClick={() =>
                  onConsultation(
                    `Financing consultation (PKR ${price.toLocaleString()} Nathia Gali property, ${downPct}% down)`
                  )
                }
              >
                Speak With Investment Desk <ArrowRight />
              </button>
            </div>
          </div>
        </ScrollReveal>
      </section>

      <section className="container subpage-section" style={{ paddingBottom: '56px' }}>
        <ScrollReveal>
          <div className="section-heading">
            <div>
              <h2>Owner Stewardship Comparison</h2>
              <p>Why Islamabad, Lahore, Karachi, and overseas owners choose W Holdings managed care</p>
            </div>
          </div>
        </ScrollReveal>
        <div className="comparison-two-col">
          <ScrollReveal direction="left" distance={24}>
            <div className="comparison-card">
              <span className="comparison-badge">Traditional Self-Managed</span>
              <h3>Unmanaged Mountain Home</h3>
              <ul>
                <li>Unverified local caretakers without daily reporting</li>
                <li>Winter pipe freezing or roof snow-damage risks</li>
                <li>Empty off-peak quarters with zero rental income</li>
                <li>Manual handling of GDA utilities & maintenance</li>
              </ul>
            </div>
          </ScrollReveal>
          <ScrollReveal direction="right" distance={24}>
            <div className="comparison-card is-highlighted">
              <span className="comparison-badge is-gold">W Holdings Managed</span>
              <h3>Full Concierge & Caretaker Suite</h3>
              <ul>
                <li>Trained on-site caretaker + monthly photo & video inspections</li>
                <li>Automated pre-winter boiler, solar & insulation readiness</li>
                <li>Curated family holiday bookings across 4 peak seasons</li>
                <li>Client Portal tracking of occupancy, upkeep & documents</li>
              </ul>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}

export function AboutPage({ onConsultation }) {
  return (
    <div className="subpage-wrap">
      <PageHero
        kicker="Our Heritage • Pakistan"
        title="W Holdings Nathia Gali"
        subtitle="Built on local Galiyat trust, architectural craftsmanship, and verified documentation across Northern Pakistan’s finest hill-station estates."
        stats={[
          { value: '7+ Yrs', label: 'Galiyat Heritage' },
          { value: '10K+', label: 'Satisfied Clients' },
          { value: '100%', label: 'GDA-Verified Titles' },
        ]}
      />

      <section className="container subpage-section">
        <div className="about-story-grid">
          <ScrollReveal direction="left" distance={28}>
            <ScrollParallaxImage
              src="/images/about-city.jpg"
              alt="Nathia Gali Pine Forest Mountain Valley Pakistan"
              className="about-story-image"
              intensity={30}
            />
          </ScrollReveal>
          <ScrollReveal direction="right" distance={28}>
            <div className="about-story-body">
              <span className="section-kicker">Philosophy</span>
              <h2>Mountain Real Estate With Complete Clarity</h2>
              <p>
                W Holdings bridges high-altitude mountain living in Nathia Gali with institutional brokerage transparency. Every villa, chalet, and residential plot entering our portfolio undergoes physical boundary demarcation, GDA NOC verification, and winter-readiness inspection.
              </p>
              <p>
                Whether acquiring a family retreat along Miranjani Ridge, leasing a pine-view suite near Lalazar, or investing from Islamabad, Lahore, Karachi, or overseas, our senior advisors guide every transfer personally.
              </p>
              <div className="about-pillars">
                <div>
                  <ShieldCheck />
                  <div>
                    <strong>Verified Fard & GDA NOC</strong>
                    <span>100% documented title and mutation transparency</span>
                  </div>
                </div>
                <div>
                  <Handshake />
                  <div>
                    <strong>On-Ground Nathia Gali Team</strong>
                    <span>Local caretakers, engineers & senior brokers</span>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="container subpage-section">
        <ScrollReveal>
          <div className="section-heading">
            <div>
              <h2>Our Journey Across Pakistan (2019 – 2026)</h2>
              <p>Seven years of setting documentation and architectural standards in Galiyat</p>
            </div>
          </div>
        </ScrollReveal>
        <div className="heritage-timeline">
          {companyMilestones.map((item, idx) => (
            <ScrollReveal key={item.year} delay={idx * 0.08} direction="up" distance={24}>
              <div className="heritage-milestone-card">
                <span className="heritage-year">{item.year}</span>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <ScrollScaleBand
        image="/images/nathia-manor.jpg"
        kicker="Seasonal Resilience"
        title="Sustained Appreciation Across All Four Seasons"
        description="Nathia Gali stands apart as Pakistan's premier all-weather mountain sanctuary — combining cool summer retreats with serene winter snowfall."
        stats={seasonalDemandStats}
      />

      <section className="container subpage-section">
        <ScrollReveal>
          <div className="section-heading">
            <div>
              <h2>Pakistan Regional Desks</h2>
              <p>Flagship hill office in Nathia Gali with city advisory desks across Pakistan</p>
            </div>
          </div>
        </ScrollReveal>
        <div className="offices-grid">
          {globalOffices.map((office, i) => (
            <ScrollReveal key={office.city} delay={i * 0.07} distance={22}>
              <motion.div className="office-card" whileHover={{ y: -5 }}>
                <span className="office-region">{office.region}</span>
                <h3>{office.city}</h3>
                <p className="office-address">
                  <MapPin /> {office.address}
                </p>
                <p className="office-meta">
                  <Clock /> {office.hours}
                </p>
                <p className="office-meta">
                  <Mail /> {office.email}
                </p>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <section className="container subpage-section" style={{ paddingBottom: '56px' }}>
        <ScrollReveal>
          <div className="section-heading">
            <div>
              <h2>Executive Advisory Team</h2>
              <p>Direct access to our principal brokers and investment directors</p>
            </div>
          </div>
        </ScrollReveal>
        <div className="agents-grid">
          {agents.map((agent, idx) => (
            <ScrollReveal key={agent.id} delay={idx * 0.08} distance={24}>
              <motion.div className="agent-card" whileHover={{ y: -6 }}>
                <div className="agent-avatar-wrap">
                  <img src={agent.avatar} alt={agent.name} className="agent-avatar" />
                </div>
                <h3>{agent.name}</h3>
                <div className="agent-role">{agent.role}</div>
                <div className="agent-specialty">{agent.specialty}</div>
                <div className="agent-deals">
                  <Award /> {agent.deals}
                </div>
                <div className="agent-actions">
                  <button
                    type="button"
                    className="button button-gold"
                    onClick={() => onConsultation(`Consultation with ${agent.name}`)}
                  >
                    Book Meeting
                  </button>
                  <a className="button button-outline" href={`tel:${agent.phone.replace(/\s+/g, '')}`}>
                    <Phone style={{ width: '15px', height: '15px' }} /> Call
                  </a>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </section>
    </div>
  );
}

const faqs = [
  {
    q: 'How do I schedule an on-site visit in Nathia Gali or a live video tour?',
    a: 'You can schedule a tour directly from any property card, via the Client Portal Appointments tab, or through the inquiry form below. Our Nathia Gali hill-office advisor confirms visits within 2 hours.',
  },
  {
    q: 'How does the W Holdings Affiliate Partner Program work?',
    a: 'Approved real estate brokers, wealth advisors, and community partners receive a tracked referral code inside the Affiliate Portal. Once a referred buyer closes a Nathia Gali or Galiyat transaction, commissions (2.5% to 5.0%) are disbursed via Bank IBFT or wire transfer.',
  },
  {
    q: 'Can overseas Pakistanis purchase and verify Nathia Gali properties remotely?',
    a: 'Yes. Our legal desk coordinates GDA NOC verification, Fard and registry checks, live drone & interior walkthroughs, and embassy-attested transfer documentation for overseas buyers.',
  },
  {
    q: 'Are properties winterized for snow and year-round stays in Nathia Gali?',
    a: 'Every W Holdings mountain villa is inspected for snow-load roofing, double-glazed thermal insulation, central/hearth heating, and solar-hybrid power backup.',
  },
  {
    q: 'How long does the drive from Islamabad to Nathia Gali take for viewings?',
    a: 'Via the Murree Expressway (N-75) and Galiyat scenic road, our flagship Nathia Gali office on Governor House Road is approximately 2 hours 15 minutes from Zero Point, Islamabad.',
  },
  {
    q: 'Do you provide caretaker and holiday-rental management after purchase?',
    a: 'Yes. Our Hill Stewardship team handles full-time vetted caretakers, winter snow clearance, fireplace wood supply, and vetted family holiday rentals with monthly owner statements.',
  },
];

const travelRoutes = [
  {
    from: 'Islamabad (Via Murree Expressway)',
    duration: '2h 15m',
    distance: '82 km',
    notes: 'Dual-carriageway expressway up to Murree followed by scenic pine highway to Governor House Road.',
  },
  {
    from: 'Abbottabad (Via Nathiagali Road)',
    duration: '1h 10m',
    distance: '36 km',
    notes: 'Direct mountain ascent through Bara Gali & Kalabagh — ideal all-season approach from Hazara Motorway.',
  },
  {
    from: 'Lahore (Via M-2 & Hazara Motorway)',
    duration: '5h 15m',
    distance: '410 km',
    notes: 'Smooth motorway transit via Islamabad/E-35 with optional chauffeur & caretaker greeting upon arrival.',
  },
];

export function ContactPage({ onSubmitLead }) {
  const [form, setForm] = useState({
    clientName: '',
    email: '',
    phone: '',
    office: 'Nathia Gali',
    interest: 'Buying a property',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmitLead({
      ...form,
      propertyTitle: `${form.office} Advisory Inquiry`,
      budget: 'Consultation',
      notes: form.message || `Inquiry for ${form.office} office.`,
    });
    setSubmitted(true);
    setForm({
      clientName: '',
      email: '',
      phone: '',
      office: 'Nathia Gali',
      interest: 'Buying a property',
      message: '',
    });
  };

  return (
    <div className="subpage-wrap">
      <PageHero
        kicker="Direct Concierge • Pakistan"
        title="Connect With Our Nathia Gali Desk"
        subtitle="Speak directly with our senior real estate advisors for on-site Galiyat tours, GDA documentation checks, private mandates, or affiliate onboarding."
        stats={[
          { value: '< 2 Hrs', label: 'Response Time' },
          { value: '4 Cities', label: 'Pakistan Desks' },
          { value: '7 Days', label: 'Hill Tours Open' },
        ]}
      />

      <section className="container subpage-section">
        <div className="contact-channels-grid">
          {[
            {
              icon: Phone,
              title: 'Direct Hill Line',
              detail: '+92 314 6801274',
              sub: 'Mon – Sun • 9 AM – 7 PM PKT',
            },
            {
              icon: MessageCircle,
              title: 'WhatsApp Advisory',
              detail: 'Instant Property Briefs',
              sub: 'Floorplans, Fard status & pins',
            },
            {
              icon: Video,
              title: 'Overseas Live Video Tours',
              detail: '4K Guided Walkthroughs',
              sub: 'Scheduled for UK, UAE & US timezones',
            },
            {
              icon: Handshake,
              title: 'Affiliate Partner Desk',
              detail: '2.5% – 5.0% Commission',
              sub: 'Broker & advisor onboarding',
            },
          ].map((ch, idx) => {
            const Icon = ch.icon;
            return (
              <ScrollReveal key={ch.title} delay={idx * 0.06} distance={20}>
                <div className="channel-card">
                  <Icon />
                  <strong>{ch.title}</strong>
                  <span>{ch.detail}</span>
                  <small>{ch.sub}</small>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      <section className="container subpage-section">
        <div className="contact-split">
          <ScrollReveal direction="left" distance={24}>
            <div className="contact-form-card">
              <h2>Send a Private Inquiry</h2>
              <p>All submissions route directly to our executive desk and appear in the Admin CRM for immediate follow-up.</p>

              {submitted && (
                <motion.div
                  className="inline-success-banner"
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <Check />
                  <div>
                    <strong>Inquiry Received</strong>
                    <span>Our regional advisor will respond shortly. You can also view this inquiry in the Admin Portal.</span>
                  </div>
                </motion.div>
              )}

              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-two-col">
                  <label>
                    <span>Full Name</span>
                    <input
                      required
                      value={form.clientName}
                      onChange={(e) => setForm({ ...form, clientName: e.target.value })}
                      placeholder="e.g. Ayesha Tariq"
                    />
                  </label>
                  <label>
                    <span>Email Address</span>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="ayesha@company.pk"
                    />
                  </label>
                </div>
                <div className="form-two-col">
                  <label>
                    <span>Phone / WhatsApp</span>
                    <input
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+92 300 0000000"
                    />
                  </label>
                  <label>
                    <span>Preferred Office</span>
                    <select
                      value={form.office}
                      onChange={(e) => setForm({ ...form, office: e.target.value })}
                    >
                      {globalOffices.map((o) => (
                        <option key={o.city} value={o.city}>
                          {o.city} ({o.region})
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
                <label>
                  <span>Inquiry Topic</span>
                  <select
                    value={form.interest}
                    onChange={(e) => setForm({ ...form, interest: e.target.value })}
                  >
                    <option>Buying a property</option>
                    <option>Selling a property</option>
                    <option>Renting a property</option>
                    <option>Investment consultation</option>
                    <option>Affiliate partnership</option>
                  </select>
                </label>
                <label>
                  <span>Details & Requirements</span>
                  <textarea
                    rows="4"
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Preferred Nathia Gali zone, timeline, or property references..."
                  />
                </label>
                <div className="contact-submit-row">
                  <button type="submit" className="button button-gold button-large">
                    Submit Inquiry <Send />
                  </button>
                  <a
                    href={`https://wa.me/923146801274?text=${encodeURIComponent(
                      'Hello W Holdings Real Estate, I would like to connect with your Nathia Gali advisor.'
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="button button-outline button-large"
                  >
                    <MessageCircle /> Direct WhatsApp
                  </a>
                </div>
              </form>
            </div>
          </ScrollReveal>

          <div className="contact-side-col">
            <ScrollReveal direction="right" distance={24}>
              <div className="contact-offices-list">
                <h3>Regional Desks</h3>
                {globalOffices.map((office) => (
                  <div key={office.city} className="contact-office-item">
                    <div>
                      <strong>{office.city}</strong>
                      <span>{office.address}</span>
                      <small>{office.hours}</small>
                    </div>
                    <a href={`mailto:${office.email}`}>{office.email}</a>
                  </div>
                ))}
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right" delay={0.08} distance={24}>
              <div className="faq-box">
                <h3>Frequently Asked Questions</h3>
                <div className="faq-list">
                  {faqs.map((item, idx) => {
                    const isOpen = openFaq === idx;
                    return (
                      <div key={item.q} className={`faq-item ${isOpen ? 'is-open' : ''}`}>
                        <button
                          type="button"
                          className="faq-trigger"
                          onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                          aria-expanded={isOpen}
                        >
                          <span>{item.q}</span>
                          <ChevronDown />
                        </button>
                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.28, ease }}
                              style={{ overflow: 'hidden' }}
                            >
                              <p className="faq-answer">{item.a}</p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className="container subpage-section" style={{ paddingBottom: '56px' }}>
        <ScrollReveal>
          <div className="section-heading">
            <div>
              <h2>Visiting Our Nathia Gali Office</h2>
              <p>Scenic drive approaches and all-weather access guidance for property tours</p>
            </div>
          </div>
        </ScrollReveal>
        <div className="routes-grid">
          {travelRoutes.map((rt, idx) => (
            <ScrollReveal key={rt.from} delay={idx * 0.08} distance={24}>
              <div className="route-card">
                <div className="route-top">
                  <Car />
                  <span>{rt.distance} • {rt.duration}</span>
                </div>
                <h3>{rt.from}</h3>
                <p>{rt.notes}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>
    </div>
  );
}

export function LegalPage({ type, onNavigate }) {
  const isPrivacy = type === 'privacy';
  return (
    <div className="subpage-wrap">
      <PageHero
        kicker="Compliance & Governance"
        title={isPrivacy ? 'Privacy Policy' : 'Terms of Service'}
        subtitle={`Last updated December 2026 • W Holdings Real Estate Advisory (Pakistan)`}
      />
      <section className="container subpage-section" style={{ paddingBottom: '56px' }}>
        <ScrollReveal>
          <div className="legal-card">
            {isPrivacy ? (
              <>
                <h2>1. Information We Collect</h2>
                <p>
                  W Holdings collects contact and preference information voluntarily submitted through property inquiry forms, tour scheduling, affiliate applications, and portal sessions. Saved shortlist selections are stored locally in your browser session for convenience.
                </p>
                <h2>2. Confidentiality & Client Discretion</h2>
                <p>
                  Client identity, CNIC/passport verification details for transfer processing, and acquisition mandates are handled under strict brokerage confidentiality standards and are never sold or syndicated to third-party marketing brokers.
                </p>
                <h2>3. Portal Security & Access</h2>
                <p>
                  Access to Client, Affiliate, and Executive Admin portals is compartmentalized by role. Commission ledgers, GDA legal dossiers, and lead communications remain restricted to authorized stakeholders.
                </p>
              </>
            ) : (
              <>
                <h2>1. Advisory Scope & Galiyat Listings</h2>
                <p>
                  Property valuations, covered areas, and availability indicators presented on W Holdings are verified at the time of publication and remain subject to prior sale, price adjustment, or withdrawal without prior notice.
                </p>
                <h2>2. Affiliate & Referral Program Terms</h2>
                <p>
                  Affiliate referral commissions are calculated exclusively on verified, closed brokerage transactions attributed to a registered partner code prior to initial client consultation.
                </p>
                <h2>3. Financial Estimators</h2>
                <p>
                  Financing and seasonal rental yield calculators are provided strictly for preliminary planning and do not constitute formal credit underwriting or investment guarantees.
                </p>
              </>
            )}
            <div style={{ marginTop: '28px', display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <button type="button" className="button button-gold" onClick={() => onNavigate('contact')}>
                Contact Compliance Desk
              </button>
              <button type="button" className="button button-outline" onClick={() => onNavigate('home')}>
                Return to Home
              </button>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
