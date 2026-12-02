import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  Bath,
  BedDouble,
  Building2,
  Calculator,
  Check,
  ChevronDown,
  Clock,
  Compass,
  FileCheck2,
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
  Phone,
  Scale,
  Search,
  Send,
  ShieldCheck,
  SlidersHorizontal,
} from 'lucide-react';
import { agents, globalOffices } from '../data/siteData';

const ease = [0.22, 1, 0.36, 1];

function PageHero({ kicker, title, subtitle, stats = [] }) {
  return (
    <section className="subpage-hero">
      <div className="subpage-hero-bg" aria-hidden="true" />
      <div className="container subpage-hero-inner">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease }}
          className="subpage-hero-copy"
        >
          <span className="section-kicker">{kicker}</span>
          <h1>{title}</h1>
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
      if (location !== 'All Cities' && !p.location.toLowerCase().includes(location.toLowerCase())) {
        return false;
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

      <section className="container catalog-section">
        <motion.div
          className="catalog-toolbar"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease }}
        >
          <div className="catalog-search-box">
            <Search />
            <input
              type="text"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="Search by residence name, city, or feature..."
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
                <option value="House">House</option>
                <option value="Apartment">Apartment</option>
              </select>
            </label>

            <label className="catalog-select">
              <MapPin />
              <select value={location} onChange={(e) => setLocation(e.target.value)} aria-label="Region">
                <option value="All Cities">All Galiyat Zones</option>
                <option value="Nathia Gali">Nathia Gali</option>
                <option value="Miranjani">Miranjani Ridge</option>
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
        </motion.div>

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
            <p>Adjust your filters or request an off-market search from our private brokerage desk.</p>
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <button className="button button-gold" type="button" onClick={resetAll}>
                Reset Filters
              </button>
              <button
                className="button button-outline"
                type="button"
                onClick={() => onConsultation('Off-market property inquiry')}
              >
                Request Private Search
              </button>
            </div>
          </motion.div>
        )}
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
  const [price, setPrice] = useState(450000);
  const [downPct, setDownPct] = useState(25);
  const [rate, setRate] = useState(5.4);
  const [years, setYears] = useState(25);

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
    const estAnnualRent = price * 0.064;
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
        kicker="Advisory & Services"
        title="Comprehensive Real Estate Stewardship"
        subtitle="From private acquisitions to cross-border escrow and asset management, every engagement is handled with institutional rigor and personal discretion."
        stats={[
          { value: '$1.4B+', label: 'Closed Volume' },
          { value: '99%', label: 'Client Retention' },
          { value: '24/7', label: 'Private Concierge' },
        ]}
      />

      <section className="container subpage-section">
        <div className="services-grid">
          {serviceOfferings.map((srv, idx) => {
            const Icon = srv.icon;
            return (
              <motion.article
                key={srv.title}
                className="service-detail-card"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: idx * 0.06, ease }}
                whileHover={{ y: -6 }}
              >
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
            );
          })}
        </div>
      </section>

      <section className="container subpage-section">
        <div className="estimator-panel">
          <div className="estimator-copy">
            <span className="section-kicker">Financial Planning</span>
            <h2>Acquisition & Mortgage Estimator</h2>
            <p>
              Model monthly financing commitments and projected gross rental yield before scheduling a formal advisory consultation.
            </p>
            <div className="estimator-controls">
              <label className="range-field">
                <div>
                  <span>Property Valuation</span>
                  <strong>${price.toLocaleString()}</strong>
                </div>
                <input
                  type="range"
                  min="150000"
                  max="2000000"
                  step="25000"
                  value={price}
                  onChange={(e) => setPrice(Number(e.target.value))}
                />
              </label>

              <label className="range-field">
                <div>
                  <span>Down Payment ({downPct}%)</span>
                  <strong>${Math.round(calc.downPayment).toLocaleString()}</strong>
                </div>
                <input
                  type="range"
                  min="10"
                  max="70"
                  step="5"
                  value={downPct}
                  onChange={(e) => setDownPct(Number(e.target.value))}
                />
              </label>

              <div className="range-row-two">
                <label className="range-field">
                  <div>
                    <span>Interest Rate</span>
                    <strong>{rate.toFixed(1)}%</strong>
                  </div>
                  <input
                    type="range"
                    min="2.5"
                    max="9.0"
                    step="0.1"
                    value={rate}
                    onChange={(e) => setRate(Number(e.target.value))}
                  />
                </label>

                <label className="range-field">
                  <div>
                    <span>Loan Term</span>
                    <strong>{years} Years</strong>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="30"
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
              ${Math.round(calc.monthlyPayment).toLocaleString()}
              <small>/mo</small>
            </div>
            <div className="estimator-breakdown">
              <div>
                <span>Financed Principal</span>
                <strong>${Math.round(calc.loan).toLocaleString()}</strong>
              </div>
              <div>
                <span>Initial Equity (Down)</span>
                <strong>${Math.round(calc.downPayment).toLocaleString()}</strong>
              </div>
              <div>
                <span>Est. Gross Rental Yield (~6.4%)</span>
                <strong>${Math.round(calc.estMonthlyRent).toLocaleString()}/mo</strong>
              </div>
            </div>
            <button
              type="button"
              className="button button-gold button-large"
              style={{ width: '100%' }}
              onClick={() =>
                onConsultation(
                  `Financing consultation ($${price.toLocaleString()} property, ${downPct}% down)`
                )
              }
            >
              Speak With Investment Desk <ArrowRight />
            </button>
          </div>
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
          <motion.div
            className="about-story-image"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, ease }}
          >
            <img src="/images/about-city.jpg" alt="Nathia Gali Pine Forest Mountain Valley Pakistan" />
          </motion.div>
          <motion.div
            className="about-story-body"
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, ease }}
          >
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
          </motion.div>
        </div>
      </section>

      <section className="container subpage-section">
        <div className="section-heading">
          <div>
            <h2>Pakistan Regional Desks</h2>
            <p>Flagship hill office in Nathia Gali with city advisory desks across Pakistan</p>
          </div>
        </div>
        <div className="offices-grid">
          {globalOffices.map((office, i) => (
            <motion.div
              key={office.city}
              className="office-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08, ease }}
              whileHover={{ y: -5 }}
            >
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
          ))}
        </div>
      </section>

      <section className="container subpage-section">
        <div className="section-heading">
          <div>
            <h2>Executive Advisory Team</h2>
            <p>Direct access to our principal brokers and investment directors</p>
          </div>
        </div>
        <div className="agents-grid">
          {agents.map((agent, idx) => (
            <motion.div
              key={agent.id}
              className="agent-card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: idx * 0.08, ease }}
              whileHover={{ y: -6 }}
            >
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
        kicker="Direct Concierge"
        title="Connect With Our Advisory Desk"
        subtitle="Speak directly with our senior real estate advisors for property tours, private mandates, or affiliate partnership inquiries."
      />

      <section className="container subpage-section">
        <div className="contact-split">
          <motion.div
            className="contact-form-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease }}
          >
            <h2>Send a Private Inquiry</h2>
            <p>All submissions route directly to our executive desk and appear in our CRM for immediate follow-up.</p>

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
                  placeholder="Preferred locations, timeline, or property references..."
                />
              </label>
              <div className="contact-submit-row">
                <button type="submit" className="button button-gold button-large">
                  Submit Inquiry <Send />
                </button>
                <a
                  href={`https://wa.me/923146801274?text=${encodeURIComponent('Hello W Holdings Real Estate, I would like to connect with an advisor.')}`}
                  target="_blank"
                  rel="noreferrer"
                  className="button button-outline button-large"
                >
                  <MessageCircle /> Direct WhatsApp
                </a>
              </div>
            </form>
          </motion.div>

          <div className="contact-side-col">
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
          </div>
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
        subtitle={`Last updated December 2026 • W Holdings Real Estate Advisory`}
      />
      <section className="container subpage-section">
        <div className="legal-card">
          {isPrivacy ? (
            <>
              <h2>1. Information We Collect</h2>
              <p>
                W Holdings collects contact and preference information voluntarily submitted through property inquiry forms, tour scheduling, affiliate applications, and portal sessions. Saved shortlist selections are stored locally in your browser session for convenience.
              </p>
              <h2>2. Confidentiality & Client Discretion</h2>
              <p>
                Client identity, financial qualification records, and acquisition mandates are handled under strict brokerage confidentiality standards and are never sold or syndicated to third-party marketing brokers.
              </p>
              <h2>3. Portal Security & Access</h2>
              <p>
                Access to Client, Affiliate, and Executive Admin portals is compartmentalized by role. Commission ledgers, legal dossiers, and lead communications remain restricted to authorized stakeholders.
              </p>
            </>
          ) : (
            <>
              <h2>1. Advisory Scope & Listings</h2>
              <p>
                Property valuations, floor areas, and availability indicators presented on W Holdings are verified at the time of publication and remain subject to prior sale, price adjustment, or withdrawal without prior notice.
              </p>
              <h2>2. Affiliate & Referral Program Terms</h2>
              <p>
                Affiliate referral commissions are calculated exclusively on verified, closed brokerage transactions attributed to a registered partner code prior to initial client consultation.
              </p>
              <h2>3. Financial Estimators</h2>
              <p>
                Mortgage, financing, and gross rental yield calculators are provided strictly for preliminary planning and do not constitute formal credit underwriting or investment guarantees.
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
      </section>
    </div>
  );
}
