import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowUpRight,
  Award,
  BadgeCheck,
  BarChart3,
  Building2,
  Calendar,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Copy,
  DollarSign,
  Download,
  Edit3,
  FileSpreadsheet,
  FileText,
  Handshake,
  Heart,
  Home,
  KeyRound,
  LayoutDashboard,
  Link2,
  Lock,
  LogOut,
  MapPin,
  MessageCircle,
  Phone,
  Plus,
  Search,
  Share2,
  Shield,
  Trash2,
  TrendingUp,
  Trophy,
  Users,
  Wallet,
  X,
} from 'lucide-react';
import { imageLibraryOptions } from '../data/siteData';

const ease = [0.22, 1, 0.36, 1];

const monthlyAffiliateMetrics = [
  { month: 'Jul', earnings: 450000, referrals: 3 },
  { month: 'Aug', earnings: 820000, referrals: 5 },
  { month: 'Sep', earnings: 690000, referrals: 4 },
  { month: 'Oct', earnings: 1575000, referrals: 7 },
  { month: 'Nov', earnings: 1120000, referrals: 6 },
  { month: 'Dec', earnings: 1260000, referrals: 8 },
];

function downloadCsv(filename, headers, rows) {
  const esc = (val) => `"${String(val ?? '').replace(/"/g, '""')}"`;
  const csv = [headers.map(esc).join(','), ...rows.map((r) => r.map(esc).join(','))].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function downloadDossierDoc(doc, clientName) {
  const content = [
    'W HOLDINGS • GALIYAT ESTATES — VERIFIED CLIENT DOCUMENT',
    '=======================================================',
    `Document Title : ${doc.title}`,
    `Category       : ${doc.category}`,
    `Status         : ${doc.status}`,
    `Last Updated   : ${doc.updated}`,
    `Prepared For   : ${clientName}`,
    `Advisory Desk  : Governor House Road, Nathia Gali, KP, Pakistan`,
    `Direct Contact : +92 314 6801274 | advisory@wholdings.pk`,
    '',
    'Certification: This summary dossier is issued by W Holdings Real Estate',
    'Advisory Desk confirming GDA title & escrow verification workflow status.',
  ].join('\n');
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${doc.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.txt`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function getBaseOrigin() {
  if (typeof window !== 'undefined' && window.location?.origin) {
    return window.location.origin;
  }
  return 'https://realstate-snowy-eight.vercel.app';
}

function getInitials(name = 'WH') {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join('');
}

function PortalSignIn({ targetRole, onSelectRole, onLogin, onBackToSite }) {
  const [role, setRole] = useState(targetRole || 'client');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  useEffect(() => {
    if (targetRole) setRole(targetRole);
  }, [targetRole]);

  const roleMeta = {
    client: {
      title: 'Client Private Desk',
      subtitle: 'Track saved Nathia Gali residences, site tours, GDA title checks, and legal dossiers.',
      defaultName: 'Usman Farooq',
      defaultEmail: 'usman.farooq@capitalpk.com',
      icon: KeyRound,
      badge: 'VIP Buyer & Investor',
    },
    affiliate: {
      title: 'Affiliate Team Network',
      subtitle: 'Generate tracked links, register warm leads, monitor team rankings, and withdraw IBFT payouts.',
      defaultName: 'Zainab Malik',
      defaultEmail: 'zainab@margallaadvisors.pk',
      icon: Handshake,
      badge: 'Brokerage Partner Team',
    },
    admin: {
      title: 'Executive Admin Suite',
      subtitle: 'Control live property inventory, client leads CRM, site tour confirmations, and partner payouts.',
      defaultName: 'Hamza Tariq',
      defaultEmail: 'admin@wholdings.pk',
      icon: Shield,
      badge: 'Executive Command Center',
    },
  };

  const active = roleMeta[role] || roleMeta.client;
  const Icon = active.icon;

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin({
      role,
      name: active.defaultName,
      email: email.trim() || active.defaultEmail,
    });
  };

  return (
    <section className="portal-auth-page">
      <div className="container portal-auth-grid">
        <motion.div
          className="portal-auth-intro"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45, ease }}
        >
          <button type="button" className="portal-back-link" onClick={onBackToSite}>
            <ArrowLeft /> Back to W Holdings
          </button>
          <span className="section-kicker">Enterprise Stakeholder Portals</span>
          <h1>Dedicated Workspaces for Clients, Affiliate Teams &amp; Leadership</h1>
          <p>
            Every stakeholder operates in a secure, real-time workspace connected directly to W Holdings&apos; live Galiyat property inventory, viewing schedule, and brokerage CRM.
          </p>

          <div className="portal-role-cards">
            {Object.entries(roleMeta).map(([key, info]) => {
              const RoleIcon = info.icon;
              const selected = role === key;
              return (
                <button
                  key={key}
                  type="button"
                  className={`portal-role-option ${selected ? 'is-selected' : ''}`}
                  onClick={() => {
                    setRole(key);
                    onSelectRole(key);
                  }}
                >
                  <div className="portal-role-icon">
                    <RoleIcon />
                  </div>
                  <div>
                    <strong>{info.title}</strong>
                    <span>{info.subtitle}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          className="portal-auth-card"
          key={role}
          initial={{ opacity: 0, y: 16, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.35, ease }}
        >
          <div className="portal-auth-card-head">
            <div className="portal-auth-badge">
              <Icon />
            </div>
            <div>
              <span className="portal-kicker-small">{active.badge}</span>
              <h2>{active.title}</h2>
            </div>
          </div>

          <form className="portal-auth-form" onSubmit={handleSubmit}>
            <label>
              <span>Workspace Email</span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={active.defaultEmail}
              />
            </label>
            <label>
              <span>Access Passkey</span>
              <div className="passkey-wrap">
                <Lock />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                />
              </div>
            </label>
            <button type="submit" className="button button-gold button-large" style={{ width: '100%' }}>
              Sign In to {active.title}
            </button>
          </form>

          <div className="portal-auth-divider">
            <span>instant enterprise preview</span>
          </div>

          <button
            type="button"
            className="button button-outline"
            style={{ width: '100%' }}
            onClick={() =>
              onLogin({
                role,
                name: active.defaultName,
                email: active.defaultEmail,
              })
            }
          >
            Enter {active.title} as {active.defaultName}
          </button>
        </motion.div>
      </div>
    </section>
  );
}

function PortalShell({
  role,
  user,
  navItems,
  activeTab,
  onTabChange,
  onSwitchRole,
  onLogout,
  onBackToSite,
  children,
}) {
  const roleLabel =
    role === 'admin'
      ? 'Executive Admin Suite'
      : role === 'affiliate'
        ? 'Affiliate Team Console'
        : 'Client Private Desk';

  return (
    <section className="portal-workspace">
      <div className="container">
        <div className="portal-enterprise-topbar">
          <div className="portal-topbar-brand">
            <img src="/images/logo.png" alt="W Holdings" className="portal-topbar-logo" />
            <div>
              <span className="portal-live-dot">
                <i /> Live Brokerage Sync
              </span>
              <strong>{roleLabel}</strong>
            </div>
          </div>

          <div className="portal-topbar-controls">
            <div className="portal-switch-pills portal-topbar-switcher" role="group" aria-label="Switch portal workspace">
              {[
                { id: 'client', label: 'Client' },
                { id: 'affiliate', label: 'Affiliate Team' },
                { id: 'admin', label: 'Admin' },
              ].map((r) => (
                <button
                  key={r.id}
                  type="button"
                  className={role === r.id ? 'active' : ''}
                  onClick={() => onSwitchRole(r.id)}
                >
                  {r.label}
                </button>
              ))}
            </div>
            <div className="portal-topbar-user">
              <span className="portal-avatar-initials">{getInitials(user.name)}</span>
              <div>
                <strong>{user.name}</strong>
                <small>{user.email}</small>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container portal-layout">
        <aside className="portal-sidebar">
          <div className="portal-user-card">
            <span className="portal-role-pill">{roleLabel}</span>
            <strong>{user.name}</strong>
            <small>{user.email}</small>
          </div>

          <nav className="portal-nav" aria-label="Portal navigation">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`portal-nav-btn ${isActive ? 'is-active' : ''}`}
                  onClick={() => onTabChange(item.id)}
                >
                  <Icon />
                  <span>{item.label}</span>
                  {item.badge !== undefined && item.badge !== null && (
                    <em className="portal-nav-badge">{item.badge}</em>
                  )}
                </button>
              );
            })}
          </nav>

          <div className="portal-sidebar-footer">
            <div className="portal-sidebar-actions">
              <button type="button" className="portal-ghost-btn" onClick={onBackToSite}>
                <Home /> Public Site
              </button>
              <button type="button" className="portal-ghost-btn" onClick={onLogout}>
                <LogOut /> Sign Out
              </button>
            </div>
          </div>
        </aside>

        <div className="portal-main">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${role}-${activeTab}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease }}
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function ClientPortal({
  user,
  properties,
  favorites,
  onFavorite,
  onOpenProperty,
  appointments,
  onBookAppointment,
  onCancelAppointment,
  documents,
  onToast,
  onSwitchRole,
  onLogout,
  onBackToSite,
}) {
  const [tab, setTab] = useState('overview');
  const [docCategory, setDocCategory] = useState('All');
  const [booking, setBooking] = useState({
    propertyId: String(properties[0]?.id || 1),
    date: '2026-12-22',
    time: '03:00 PM',
    format: 'Private In-Person Tour',
  });
  const [downPct, setDownPct] = useState(25);
  const [tenureYears, setTenureYears] = useState(15);
  const [aprRate, setAprRate] = useState(11.5);
  const [calcPropertyId, setCalcPropertyId] = useState(String(properties[0]?.id || 1));

  const savedProperties = useMemo(
    () => properties.filter((p) => favorites.includes(p.id)),
    [properties, favorites]
  );

  const selectedCalcProp =
    properties.find((p) => String(p.id) === String(calcPropertyId)) || properties[0];

  const monthlyEst = useMemo(() => {
    if (!selectedCalcProp || selectedCalcProp.status === 'For Rent') return 0;
    const loan = selectedCalcProp.price * (1 - downPct / 100);
    const r = aprRate / 100 / 12;
    const n = tenureYears * 12;
    return Math.round((loan * (r * Math.pow(1 + r, n))) / (Math.pow(1 + r, n) - 1));
  }, [selectedCalcProp, downPct, tenureYears, aprRate]);

  const estAnnualYield = useMemo(() => {
    if (!selectedCalcProp) return 0;
    return Math.round(selectedCalcProp.price * 0.088);
  }, [selectedCalcProp]);

  const filteredDocs = useMemo(() => {
    if (docCategory === 'All') return documents;
    return documents.filter((d) => d.category === docCategory);
  }, [documents, docCategory]);

  const docCategories = useMemo(
    () => ['All', ...Array.from(new Set(documents.map((d) => d.category)))],
    [documents]
  );

  const milestones = [
    { label: 'Client Brief & Qualification', status: 'done', date: 'Nov 24' },
    { label: 'Shortlist & Private Tour', status: 'done', date: 'Dec 01' },
    { label: 'GDA Title & Escrow Review', status: 'active', date: 'In Progress' },
    { label: 'Closing & Key Handover', status: 'pending', date: 'Scheduled Dec 28' },
  ];

  const handleBook = (e) => {
    e.preventDefault();
    const prop = properties.find((p) => String(p.id) === String(booking.propertyId));
    if (!prop) return;
    onBookAppointment({
      propertyId: prop.id,
      propertyTitle: prop.title,
      location: prop.location,
      date: booking.date,
      time: booking.time,
      format: booking.format,
      clientName: user.name,
      clientEmail: user.email,
    });
    setTab('appointments');
  };

  const navItems = [
    { id: 'overview', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'shortlist', label: 'Saved & Compare', icon: Heart, badge: savedProperties.length },
    { id: 'appointments', label: 'Private Viewings', icon: Calendar, badge: appointments.length },
    { id: 'documents', label: 'Escrow & Legal Vault', icon: FileText, badge: documents.length },
    { id: 'calculator', label: 'Financing & ROI', icon: DollarSign },
  ];

  const activeTours = appointments.filter((a) => a.status !== 'Cancelled');

  return (
    <PortalShell
      role="client"
      user={user}
      navItems={navItems}
      activeTab={tab}
      onTabChange={setTab}
      onSwitchRole={onSwitchRole}
      onLogout={onLogout}
      onBackToSite={onBackToSite}
    >
      {tab === 'overview' && (
        <div className="portal-section-stack">
          <div className="portal-page-header">
            <div>
              <h2>Welcome back, {user.name.split(' ')[0]}</h2>
              <p>Live GDA acquisition timeline, saved Galiyat shortlist, and concierge viewings.</p>
            </div>
            <div className="portal-header-actions">
              <a
                className="button button-outline"
                href={`https://wa.me/923146801274?text=${encodeURIComponent(
                  `Assalam-o-Alaikum Hamza, this is ${user.name} from the W Holdings Client Portal.`
                )}`}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle style={{ width: '15px', height: '15px' }} /> Concierge WhatsApp
              </a>
              <button type="button" className="button button-gold" onClick={() => setTab('appointments')}>
                <Calendar /> Schedule Viewing
              </button>
            </div>
          </div>

          <div className="portal-kpi-grid">
            <div className="portal-kpi-card">
              <span>Saved Residences</span>
              <strong>{savedProperties.length}</strong>
              <small>Synced with main portfolio</small>
            </div>
            <div className="portal-kpi-card">
              <span>Active Tours</span>
              <strong>{activeTours.length}</strong>
              <small>Next: {activeTours[0]?.date || 'None scheduled'}</small>
            </div>
            <div className="portal-kpi-card">
              <span>Escrow Milestone</span>
              <strong>GDA Title Review</strong>
              <small>Stage 3 of 4 • Verified</small>
            </div>
            <div className="portal-kpi-card">
              <span>Dedicated Principal</span>
              <strong>Hamza Tariq</strong>
              <small>Nathia Gali Desk • +92 314 6801274</small>
            </div>
          </div>

          <div className="portal-panel">
            <div className="portal-panel-head">
              <h3>Transaction &amp; GDA Acquisition Progress</h3>
              <span className="status-pill status-progress">Escrow Stage 3 of 4</span>
            </div>
            <div className="milestone-track">
              {milestones.map((m, idx) => (
                <div key={m.label} className={`milestone-step is-${m.status}`}>
                  <div className="milestone-dot">
                    {m.status === 'done' ? <Check /> : <span>{idx + 1}</span>}
                  </div>
                  <strong>{m.label}</strong>
                  <small>{m.date}</small>
                </div>
              ))}
            </div>
          </div>

          <div className="portal-panel">
            <div className="portal-panel-head">
              <h3>Upcoming Private Viewings</h3>
              <button type="button" className="text-link-gold" onClick={() => setTab('appointments')}>
                Manage all viewings
              </button>
            </div>
            <div className="portal-table-wrap">
              <table className="portal-table">
                <thead>
                  <tr>
                    <th>Residence</th>
                    <th>Date &amp; Time</th>
                    <th>Format</th>
                    <th>Advisor</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {appointments.slice(0, 4).map((apt) => (
                    <tr key={apt.id}>
                      <td>
                        <strong>{apt.propertyTitle}</strong>
                        <small>{apt.location}</small>
                      </td>
                      <td>
                        {apt.date} • {apt.time}
                      </td>
                      <td>{apt.format}</td>
                      <td>{apt.advisor}</td>
                      <td>
                        <span
                          className={`status-pill ${
                            apt.status === 'Confirmed' || apt.status === 'Completed'
                              ? 'status-confirmed'
                              : apt.status === 'Cancelled'
                                ? 'status-cancelled'
                                : 'status-pending'
                          }`}
                        >
                          {apt.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {tab === 'shortlist' && (
        <div className="portal-section-stack">
          <div className="portal-page-header">
            <div>
              <h2>Saved Property Shortlist &amp; Comparison</h2>
              <p>Bookmark properties across the website to compare pricing, size, and specs side-by-side.</p>
            </div>
            <button type="button" className="button button-outline" onClick={onBackToSite}>
              Browse More Residences
            </button>
          </div>

          {savedProperties.length > 0 ? (
            <>
              <div className="portal-saved-grid">
                {savedProperties.map((prop) => (
                  <div key={prop.id} className="portal-saved-card">
                    <img src={prop.image} alt={prop.title} loading="lazy" decoding="async" />
                    <div className="portal-saved-body">
                      <div className="portal-saved-top">
                        <span className="status-pill status-progress">{prop.status}</span>
                        <strong>{prop.priceLabel}</strong>
                      </div>
                      <h3>{prop.title}</h3>
                      <p>
                        <MapPin /> {prop.location}
                      </p>
                      <div className="portal-saved-actions">
                        <button
                          type="button"
                          className="button button-gold"
                          onClick={() => onOpenProperty(prop)}
                        >
                          View Dossier
                        </button>
                        <button
                          type="button"
                          className="button button-outline"
                          onClick={() => onFavorite(prop)}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {savedProperties.length >= 2 && (
                <div className="portal-panel">
                  <div className="portal-panel-head">
                    <h3>Side-by-Side Comparison Matrix</h3>
                    <span className="status-pill status-confirmed">{savedProperties.length} Estates</span>
                  </div>
                  <div className="portal-table-wrap">
                    <table className="portal-table">
                      <thead>
                        <tr>
                          <th>Residence</th>
                          <th>Location</th>
                          <th>Type</th>
                          <th>Layout</th>
                          <th>Valuation</th>
                        </tr>
                      </thead>
                      <tbody>
                        {savedProperties.map((p) => (
                          <tr key={p.id}>
                            <td>
                              <strong>{p.title}</strong>
                            </td>
                            <td>{p.location}</td>
                            <td>{p.type}</td>
                            <td>
                              {p.beds} Beds • {p.baths} Baths • {p.area}
                            </td>
                            <td style={{ color: 'var(--gold)', fontWeight: 700 }}>{p.priceLabel}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="portal-empty-box">
              <Heart />
              <h3>Your shortlist is currently empty</h3>
              <p>Click the heart icon on any residence across W Holdings to build your comparison matrix.</p>
              <button type="button" className="button button-gold" onClick={onBackToSite}>
                Explore Properties
              </button>
            </div>
          )}
        </div>
      )}

      {tab === 'appointments' && (
        <div className="portal-section-stack">
          <div className="portal-page-header">
            <div>
              <h2>Private Viewings &amp; 4K Video Tours</h2>
              <p>Requests sync directly to the W Holdings Executive Admin Desk for confirmation.</p>
            </div>
          </div>

          <div className="portal-two-col">
            <form className="portal-panel portal-form" onSubmit={handleBook}>
              <h3>Book New Viewing</h3>
              <label>
                <span>Select Residence</span>
                <select
                  value={booking.propertyId}
                  onChange={(e) => setBooking({ ...booking, propertyId: e.target.value })}
                >
                  {properties.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.title} ({p.location})
                    </option>
                  ))}
                </select>
              </label>
              <div className="form-two-col">
                <label>
                  <span>Preferred Date</span>
                  <input
                    type="date"
                    required
                    value={booking.date}
                    onChange={(e) => setBooking({ ...booking, date: e.target.value })}
                  />
                </label>
                <label>
                  <span>Preferred Time</span>
                  <select
                    value={booking.time}
                    onChange={(e) => setBooking({ ...booking, time: e.target.value })}
                  >
                    <option>10:30 AM</option>
                    <option>01:00 PM</option>
                    <option>03:00 PM</option>
                    <option>05:30 PM</option>
                  </select>
                </label>
              </div>
              <label>
                <span>Viewing Format</span>
                <select
                  value={booking.format}
                  onChange={(e) => setBooking({ ...booking, format: e.target.value })}
                >
                  <option>Private In-Person Tour</option>
                  <option>Live 4K Overseas Video Walkthrough</option>
                  <option>Advisor Portfolio Briefing</option>
                </select>
              </label>
              <button type="submit" className="button button-gold">
                Confirm Viewing Request
              </button>
            </form>

            <div className="portal-panel">
              <h3>Scheduled Appointments</h3>
              <div className="portal-list-cards">
                {appointments.map((apt) => (
                  <div key={apt.id} className="portal-list-card">
                    <div>
                      <strong>{apt.propertyTitle}</strong>
                      <span>
                        {apt.date} at {apt.time} • {apt.format}
                      </span>
                      <small>Advisor: {apt.advisor}</small>
                    </div>
                    <div className="portal-list-right">
                      <span
                        className={`status-pill ${
                          apt.status === 'Confirmed' || apt.status === 'Completed'
                            ? 'status-confirmed'
                            : apt.status === 'Cancelled'
                              ? 'status-cancelled'
                              : 'status-pending'
                        }`}
                      >
                        {apt.status}
                      </span>
                      {apt.status !== 'Cancelled' && apt.status !== 'Completed' && (
                        <button
                          type="button"
                          className="text-link-muted"
                          onClick={() => onCancelAppointment(apt.id)}
                        >
                          Cancel
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === 'documents' && (
        <div className="portal-section-stack">
          <div className="portal-page-header">
            <div>
              <h2>Escrow &amp; Legal Document Vault</h2>
              <p>Verified GDA NOC dossiers, Fard &amp; Khasra summaries, and escrow agreements.</p>
            </div>
            <div className="portal-filter-pills">
              {docCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={docCategory === cat ? 'active' : ''}
                  onClick={() => setDocCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
          <div className="portal-panel">
            <div className="portal-list-cards">
              {filteredDocs.map((doc) => (
                <div key={doc.id} className="portal-list-card">
                  <div>
                    <strong>{doc.title}</strong>
                    <span>
                      {doc.category} • Updated {doc.updated} • {doc.size}
                    </span>
                  </div>
                  <div className="portal-list-right" style={{ flexDirection: 'row', alignItems: 'center', gap: '12px' }}>
                    <span className="status-pill status-confirmed">{doc.status}</span>
                    <button
                      type="button"
                      className="button button-outline"
                      onClick={() => {
                        downloadDossierDoc(doc, user.name);
                        onToast(`Downloaded verified dossier: "${doc.title}".`);
                      }}
                    >
                      <Download style={{ width: '15px', height: '15px' }} /> Download
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === 'calculator' && (
        <div className="portal-section-stack">
          <div className="portal-page-header">
            <div>
              <h2>PKR Financing &amp; Galiyat Rental ROI Planner</h2>
              <p>Model equity down payment, monthly installments, and seasonal holiday rental yield.</p>
            </div>
          </div>
          <div className="portal-panel portal-two-col">
            <div className="portal-form">
              <label>
                <span>Target Residence</span>
                <select
                  value={calcPropertyId}
                  onChange={(e) => setCalcPropertyId(e.target.value)}
                >
                  {properties
                    .filter((p) => p.status === 'For Sale')
                    .map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.title} — {p.priceLabel}
                      </option>
                    ))}
                </select>
              </label>
              <label className="range-field">
                <div>
                  <span>Down Payment Ratio</span>
                  <strong>{downPct}%</strong>
                </div>
                <input
                  type="range"
                  min="15"
                  max="75"
                  step="5"
                  value={downPct}
                  onChange={(e) => setDownPct(Number(e.target.value))}
                />
              </label>
              <label className="range-field">
                <div>
                  <span>Financing Tenure</span>
                  <strong>{tenureYears} Years</strong>
                </div>
                <input
                  type="range"
                  min="5"
                  max="25"
                  step="5"
                  value={tenureYears}
                  onChange={(e) => setTenureYears(Number(e.target.value))}
                />
              </label>
              <label className="range-field">
                <div>
                  <span>Annual Financing Rate</span>
                  <strong>{aprRate.toFixed(1)}%</strong>
                </div>
                <input
                  type="range"
                  min="5"
                  max="16"
                  step="0.5"
                  value={aprRate}
                  onChange={(e) => setAprRate(Number(e.target.value))}
                />
              </label>
            </div>
            <div className="estimator-results" style={{ margin: 0 }}>
              <div className="estimator-result-head">
                <DollarSign />
                <span>
                  {tenureYears}-Year Installment ({aprRate.toFixed(1)}% APR)
                </span>
              </div>
              <div className="estimator-big-num">
                PKR {monthlyEst.toLocaleString()}
                <small>/mo</small>
              </div>
              <div className="estimator-breakdown">
                <div>
                  <span>Property Value</span>
                  <strong>{selectedCalcProp?.priceLabel}</strong>
                </div>
                <div>
                  <span>Required Equity ({downPct}%)</span>
                  <strong>
                    PKR {Math.round((selectedCalcProp?.price || 0) * (downPct / 100)).toLocaleString()}
                  </strong>
                </div>
                <div>
                  <span>Est. Holiday Rental Yield (8.8%)</span>
                  <strong style={{ color: 'var(--gold)' }}>
                    PKR {estAnnualYield.toLocaleString()}/yr
                  </strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </PortalShell>
  );
}

function AffiliatePortal({
  user,
  properties,
  affiliates,
  affiliateReferrals,
  payoutHistory,
  affiliateRecord,
  onAddReferral,
  onRequestPayout,
  onToast,
  onSwitchRole,
  onLogout,
  onBackToSite,
}) {
  const [tab, setTab] = useState('overview');
  const [channel, setChannel] = useState('Private Network');
  const [copied, setCopied] = useState(false);
  const [refQuery, setRefQuery] = useState('');
  const [payoutMethod, setPayoutMethod] = useState('Bank IBFT / Wire •••• 4821');
  const [newRef, setNewRef] = useState({
    clientName: '',
    clientPhone: '',
    propertyId: String(properties[0]?.id || 1),
    channel: 'Private Network',
  });

  const partnerCode = affiliateRecord?.code || 'WH-PARTNER-884';
  const commissionRate = affiliateRecord?.commissionRate || 3.5;
  const baseOrigin = getBaseOrigin();
  const referralUrl = `${baseOrigin}/?ref=${partnerCode}&src=${encodeURIComponent(
    channel.toLowerCase().replace(/\s+/g, '-')
  )}`;

  const totalEarned = affiliateRecord?.totalEarned ?? 4480000;
  const pendingBalance = affiliateRecord?.pendingPayout ?? 1260000;
  const clicks = affiliateRecord?.clicks || 1420;
  const convRate = clicks > 0 ? ((affiliateReferrals.length / clicks) * 100).toFixed(2) : '0.00';
  const maxChartEarning = Math.max(...monthlyAffiliateMetrics.map((m) => m.earnings));

  const selectedRefProp =
    properties.find((p) => String(p.id) === String(newRef.propertyId)) || properties[0];
  const previewCommission = Math.round(((selectedRefProp?.price || 0) * commissionRate) / 100);

  const filteredReferrals = useMemo(() => {
    if (!refQuery.trim()) return affiliateReferrals;
    const q = refQuery.toLowerCase();
    return affiliateReferrals.filter(
      (r) =>
        r.clientName.toLowerCase().includes(q) ||
        r.propertyTitle.toLowerCase().includes(q) ||
        r.stage.toLowerCase().includes(q)
    );
  }, [affiliateReferrals, refQuery]);

  const sortedLeaderboard = useMemo(
    () => [...(affiliates || [])].sort((a, b) => (b.totalEarned || 0) - (a.totalEarned || 0)),
    [affiliates]
  );

  const handleCopy = (text, label = 'Referral tracking link copied to clipboard.') => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopied(true);
    onToast(label);
    setTimeout(() => setCopied(false), 2000);
  };

  const submitReferral = (e) => {
    e.preventDefault();
    const prop = properties.find((p) => String(p.id) === String(newRef.propertyId));
    if (!prop || !newRef.clientName.trim()) return;
    onAddReferral({
      clientName: newRef.clientName.trim(),
      clientPhone: newRef.clientPhone.trim(),
      propertyTitle: prop.title,
      dealValue: prop.price,
      commission: Math.round((prop.price * commissionRate) / 100),
      channel: newRef.channel,
      partnerCode,
    });
    setNewRef({ ...newRef, clientName: '', clientPhone: '' });
    setTab('referrals');
  };

  const navItems = [
    { id: 'overview', label: 'Partner Overview', icon: BarChart3 },
    { id: 'links', label: 'Referral Links & Kit', icon: Link2 },
    { id: 'referrals', label: 'Client Pipeline', icon: Users, badge: affiliateReferrals.length },
    { id: 'team', label: 'Team Leaderboard', icon: Trophy },
    { id: 'payouts', label: 'Commissions & IBFT', icon: Wallet },
  ];

  const tierProgressPct = commissionRate >= 5 ? 100 : commissionRate >= 3.5 ? 72 : 38;

  return (
    <PortalShell
      role="affiliate"
      user={user}
      navItems={navItems}
      activeTab={tab}
      onTabChange={setTab}
      onSwitchRole={onSwitchRole}
      onLogout={onLogout}
      onBackToSite={onBackToSite}
    >
      {tab === 'overview' && (
        <div className="portal-section-stack">
          <div className="portal-page-header">
            <div>
              <h2>Affiliate Team Console</h2>
              <p>
                Tier: <strong style={{ color: 'var(--gold)' }}>{affiliateRecord?.tier || 'Premier Partner'}</strong> ({commissionRate}% Brokerage Commission) • Code: <code>{partnerCode}</code>
              </p>
            </div>
            <div className="portal-header-actions">
              <button
                type="button"
                className="button button-outline"
                onClick={() => handleCopy(referralUrl)}
              >
                <Copy style={{ width: '14px', height: '14px' }} /> Copy Tracking Link
              </button>
              <button type="button" className="button button-gold" onClick={() => setTab('referrals')}>
                <Plus /> Register Referral
              </button>
            </div>
          </div>

          <div className="portal-kpi-grid">
            <div className="portal-kpi-card">
              <span>Total Earned</span>
              <strong>PKR {(totalEarned / 1000000).toFixed(2)}M</strong>
              <small>Verified closed commissions</small>
            </div>
            <div className="portal-kpi-card">
              <span>Available to Withdraw</span>
              <strong>PKR {(pendingBalance / 1000000).toFixed(2)}M</strong>
              <small>Escrow release eligible</small>
            </div>
            <div className="portal-kpi-card">
              <span>Link Clicks &amp; Conv.</span>
              <strong>{clicks.toLocaleString()}</strong>
              <small>{convRate}% lead conversion rate</small>
            </div>
            <div className="portal-kpi-card">
              <span>Active Pipeline</span>
              <strong>{affiliateReferrals.length}</strong>
              <small>{affiliateReferrals.filter((r) => r.stage === 'Closed Won').length} Closed Won</small>
            </div>
          </div>

          <div className="portal-panel">
            <div className="portal-panel-head">
              <div>
                <h3>Executive Tier Progression</h3>
                <small style={{ color: 'var(--muted)' }}>
                  {commissionRate >= 5
                    ? 'Maximum 5.0% Executive Brokerage Tier unlocked.'
                    : `Close 2 more Galiyat villas this quarter to unlock 5.0% Executive Partner commission.`}
                </small>
              </div>
              <span className="status-pill status-confirmed">{commissionRate}% Rate</span>
            </div>
            <div className="progress-track" style={{ height: '10px', marginTop: '8px' }}>
              <motion.div
                className="progress-fill"
                initial={{ width: 0 }}
                animate={{ width: `${tierProgressPct}%` }}
                transition={{ duration: 0.7, ease }}
              />
            </div>
          </div>

          <div className="portal-panel">
            <div className="portal-panel-head">
              <h3>6-Month Commission Earnings (PKR)</h3>
              <span className="status-pill status-confirmed">
                <TrendingUp style={{ width: '13px', height: '13px' }} /> Active Partner
              </span>
            </div>
            <div className="portal-chart">
              {monthlyAffiliateMetrics.map((m, idx) => {
                const heightPct = Math.max(12, Math.round((m.earnings / maxChartEarning) * 100));
                return (
                  <div key={m.month} className="chart-col">
                    <span className="chart-value">{(m.earnings / 1000000).toFixed(2)}M</span>
                    <div className="chart-bar-track">
                      <motion.div
                        className="chart-bar-fill"
                        initial={{ height: 0 }}
                        animate={{ height: `${heightPct}%` }}
                        transition={{ duration: 0.65, delay: idx * 0.08, ease }}
                      />
                    </div>
                    <strong className="chart-label">{m.month}</strong>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="portal-panel">
            <div className="portal-panel-head">
              <h3>Recent Partner Introductions</h3>
              <button type="button" className="text-link-gold" onClick={() => setTab('referrals')}>
                Full Pipeline
              </button>
            </div>
            <div className="portal-table-wrap">
              <table className="portal-table">
                <thead>
                  <tr>
                    <th>Referred Client</th>
                    <th>Property</th>
                    <th>Deal Value</th>
                    <th>Est. Commission</th>
                    <th>Stage</th>
                  </tr>
                </thead>
                <tbody>
                  {affiliateReferrals.slice(0, 4).map((ref) => (
                    <tr key={ref.id}>
                      <td>
                        <strong>{ref.clientName}</strong>
                        <small>{ref.channel}</small>
                      </td>
                      <td>{ref.propertyTitle}</td>
                      <td>PKR {ref.dealValue.toLocaleString()}</td>
                      <td style={{ color: 'var(--gold)', fontWeight: 600 }}>
                        PKR {ref.commission.toLocaleString()}
                      </td>
                      <td>
                        <span
                          className={`status-pill ${
                            ref.stage === 'Closed Won'
                              ? 'status-confirmed'
                              : ref.stage === 'Under Contract'
                                ? 'status-progress'
                                : 'status-pending'
                          }`}
                        >
                          {ref.stage}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {tab === 'links' && (
        <div className="portal-section-stack">
          <div className="portal-page-header">
            <div>
              <h2>Referral Tracking Links &amp; Share Kit</h2>
              <p>Share campaign-tagged links or instant WhatsApp pitches with your buyer network.</p>
            </div>
          </div>

          <div className="portal-panel">
            <div className="referral-link-builder">
              <label>
                <span>Attribution Channel</span>
                <select value={channel} onChange={(e) => setChannel(e.target.value)}>
                  <option>Private Network</option>
                  <option>WhatsApp Broadcast</option>
                  <option>LinkedIn</option>
                  <option>Instagram</option>
                  <option>Email Campaign</option>
                </select>
              </label>

              <div className="referral-copy-box">
                <code>{referralUrl}</code>
                <button
                  type="button"
                  className="button button-gold"
                  onClick={() => handleCopy(referralUrl)}
                >
                  {copied ? <Check /> : <Copy />} {copied ? 'Copied' : 'Copy Link'}
                </button>
              </div>
            </div>
          </div>

          <div className="portal-panel">
            <h3>Property-Specific Partner Links ({commissionRate}% Commission)</h3>
            <div className="portal-list-cards">
              {properties.map((prop) => {
                const propLink = `${baseOrigin}/?property=${prop.id}&ref=${partnerCode}`;
                const estComm = Math.round((prop.price * commissionRate) / 100);
                const waShare = `https://wa.me/?text=${encodeURIComponent(
                  `Exclusive Galiyat Listing via W Holdings: ${prop.title} in ${prop.location} (${prop.beds} Beds, ${prop.area}) — ${prop.priceLabel}. Explore full dossier: ${propLink}`
                )}`;
                return (
                  <div key={prop.id} className="portal-list-card">
                    <div>
                      <strong>{prop.title}</strong>
                      <span>
                        {prop.location} • {prop.priceLabel} • Est. Commission:{' '}
                        <em style={{ color: 'var(--gold)', fontStyle: 'normal', fontWeight: 700 }}>
                          PKR {estComm.toLocaleString()}
                        </em>
                      </span>
                    </div>
                    <div className="portal-inline-btns">
                      <a
                        href={waShare}
                        target="_blank"
                        rel="noreferrer"
                        className="button button-gold"
                        style={{ minHeight: '34px', padding: '0 12px', fontSize: '11.5px' }}
                      >
                        <Share2 style={{ width: '13px', height: '13px' }} /> WhatsApp Pitch
                      </a>
                      <button
                        type="button"
                        className="button button-outline"
                        style={{ minHeight: '34px', padding: '0 12px', fontSize: '11.5px' }}
                        onClick={() => handleCopy(propLink, `Copied link for ${prop.title}`)}
                      >
                        <Copy style={{ width: '13px', height: '13px' }} /> Copy
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {tab === 'referrals' && (
        <div className="portal-section-stack">
          <div className="portal-page-header">
            <div>
              <h2>Client Referrals Pipeline</h2>
              <p>Register warm buyer introductions directly into the W Holdings Executive Admin CRM.</p>
            </div>
          </div>

          <div className="portal-two-col">
            <form className="portal-panel portal-form" onSubmit={submitReferral}>
              <h3>Submit New Client Referral</h3>
              <label>
                <span>Client Full Name</span>
                <input
                  required
                  value={newRef.clientName}
                  onChange={(e) => setNewRef({ ...newRef, clientName: e.target.value })}
                  placeholder="e.g. Tariq Mehmood"
                />
              </label>
              <label>
                <span>Client Phone / WhatsApp</span>
                <input
                  value={newRef.clientPhone}
                  onChange={(e) => setNewRef({ ...newRef, clientPhone: e.target.value })}
                  placeholder="+92 300 0000000"
                />
              </label>
              <label>
                <span>Target Residence</span>
                <select
                  value={newRef.propertyId}
                  onChange={(e) => setNewRef({ ...newRef, propertyId: e.target.value })}
                >
                  {properties.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.title} ({p.priceLabel})
                    </option>
                  ))}
                </select>
              </label>
              <label>
                <span>Introduction Channel</span>
                <select
                  value={newRef.channel}
                  onChange={(e) => setNewRef({ ...newRef, channel: e.target.value })}
                >
                  <option>Private Network</option>
                  <option>WhatsApp Broadcast</option>
                  <option>LinkedIn</option>
                  <option>Email Intro</option>
                  <option>Family Office</option>
                </select>
              </label>
              <div className="portal-commission-preview">
                <span>Estimated Partner Payout ({commissionRate}%)</span>
                <strong>PKR {previewCommission.toLocaleString()}</strong>
              </div>
              <button type="submit" className="button button-gold">
                Register Referral Lead
              </button>
            </form>

            <div className="portal-panel">
              <div className="portal-panel-head">
                <h3>All Attributed Referrals ({filteredReferrals.length})</h3>
                <div className="catalog-search-box" style={{ maxWidth: '210px' }}>
                  <Search />
                  <input
                    type="text"
                    value={refQuery}
                    onChange={(e) => setRefQuery(e.target.value)}
                    placeholder="Search client..."
                  />
                </div>
              </div>
              <div className="portal-table-wrap">
                <table className="portal-table">
                  <thead>
                    <tr>
                      <th>Client</th>
                      <th>Property</th>
                      <th>Commission</th>
                      <th>Stage</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredReferrals.map((r) => (
                      <tr key={r.id}>
                        <td>
                          <strong>{r.clientName}</strong>
                          <small>{r.date}</small>
                        </td>
                        <td>{r.propertyTitle}</td>
                        <td style={{ color: 'var(--gold)', fontWeight: 600 }}>
                          PKR {r.commission.toLocaleString()}
                        </td>
                        <td>
                          <span className="status-pill status-progress">{r.stage}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === 'team' && (
        <div className="portal-section-stack">
          <div className="portal-page-header">
            <div>
              <h2>Affiliate Team Leaderboard &amp; Commission Tiers</h2>
              <p>Top performing real estate partners across Islamabad, Lahore, Karachi, and Nathia Gali.</p>
            </div>
          </div>

          <div className="portal-tier-grid">
            {[
              { tier: 'Associate Partner', rate: '2.5%', req: '0 – 3 Closed Estates', desc: 'Instant referral links, tracked CRM attribution, and IBFT payout access.' },
              { tier: 'Premier Partner', rate: '3.5%', req: '4 – 8 Closed Estates', desc: 'Priority Nathia Gali tour allocation, dedicated advisor desk, and co-branded briefs.' },
              { tier: 'Executive Partner', rate: '5.0%', req: '9+ Closed Estates', desc: 'Maximum brokerage commission, off-market ridge inventory access, and quarterly bonuses.' },
            ].map((item) => (
              <div key={item.tier} className="portal-kpi-card">
                <span>{item.req}</span>
                <strong>{item.rate}</strong>
                <em style={{ color: 'var(--gold-light)', fontStyle: 'normal', fontSize: '13px', fontWeight: 700 }}>
                  {item.tier}
                </em>
                <small>{item.desc}</small>
              </div>
            ))}
          </div>

          <div className="portal-panel">
            <h3>Company Partner Rankings</h3>
            <div className="portal-table-wrap">
              <table className="portal-table">
                <thead>
                  <tr>
                    <th>Rank</th>
                    <th>Partner &amp; Firm</th>
                    <th>Tier</th>
                    <th>Leads / Closed</th>
                    <th>Total Earned</th>
                  </tr>
                </thead>
                <tbody>
                  {sortedLeaderboard.map((p, idx) => (
                    <tr key={p.id}>
                      <td>
                        <strong style={{ color: idx === 0 ? 'var(--gold)' : '#f7f4ec' }}>
                          #{idx + 1}
                        </strong>
                      </td>
                      <td>
                        <strong>{p.name}</strong>
                        <small>{p.company}</small>
                      </td>
                      <td>
                        <span className="status-pill status-progress">
                          {p.tier} ({p.commissionRate}%)
                        </span>
                      </td>
                      <td>
                        {p.referrals} leads • {p.closedDeals} closed
                      </td>
                      <td style={{ color: 'var(--gold)', fontWeight: 700 }}>
                        PKR {(p.totalEarned || 0).toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {tab === 'payouts' && (
        <div className="portal-section-stack">
          <div className="portal-page-header">
            <div>
              <h2>Commissions &amp; IBFT Wire Payouts</h2>
              <p>Track cleared commissions and request instant disbursement to your verified bank account.</p>
            </div>
            <div className="portal-header-actions">
              <button
                type="button"
                className="button button-outline"
                onClick={() => {
                  downloadCsv(
                    'wholdings-affiliate-payouts.csv',
                    ['Payout ID', 'Date', 'Method', 'Reference', 'Amount (PKR)', 'Status'],
                    payoutHistory.map((p) => [p.id, p.date, p.method, p.reference, p.amount, p.status])
                  );
                  onToast('Exported affiliate payout statement CSV.');
                }}
              >
                <FileSpreadsheet style={{ width: '15px', height: '15px' }} /> Export CSV
              </button>
              <button
                type="button"
                className="button button-gold"
                disabled={pendingBalance <= 0}
                onClick={() => onRequestPayout(pendingBalance, payoutMethod)}
              >
                <ArrowUpRight /> Request Payout (PKR {pendingBalance.toLocaleString()})
              </button>
            </div>
          </div>

          <div className="portal-panel">
            <label style={{ display: 'grid', gap: '6px', maxWidth: '420px', marginBottom: '18px' }}>
              <span style={{ fontSize: '12px', color: 'var(--gold-light)', fontWeight: 600 }}>
                Verified Disbursement Account (IBFT / Wire)
              </span>
              <select value={payoutMethod} onChange={(e) => setPayoutMethod(e.target.value)}>
                <option>Bank IBFT / Wire •••• 4821 (HBL Premier)</option>
                <option>Meezan Bank IBAN •••• 9104</option>
                <option>Standard Chartered Priority •••• 3318</option>
              </select>
            </label>

            <h3>Payout Ledger</h3>
            <div className="portal-table-wrap">
              <table className="portal-table">
                <thead>
                  <tr>
                    <th>Reference ID</th>
                    <th>Date</th>
                    <th>Method</th>
                    <th>Description</th>
                    <th>Amount</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {payoutHistory.map((p) => (
                    <tr key={p.id}>
                      <td>
                        <strong>{p.id}</strong>
                      </td>
                      <td>{p.date}</td>
                      <td>{p.method}</td>
                      <td>{p.reference}</td>
                      <td style={{ fontWeight: 700 }}>PKR {p.amount.toLocaleString()}</td>
                      <td>
                        <span
                          className={`status-pill ${
                            p.status === 'Paid' ? 'status-confirmed' : 'status-pending'
                          }`}
                        >
                          {p.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </PortalShell>
  );
}

function AdminPortal({
  user,
  properties,
  leads,
  appointments,
  affiliates,
  payoutHistory,
  onAddProperty,
  onEditProperty,
  onUpdatePropertyStatus,
  onDeleteProperty,
  onRecordLead,
  onUpdateLeadStatus,
  onUpdateLeadAdvisor,
  onUpdateAppointmentStatus,
  onAddAffiliate,
  onUpdateAffiliateTier,
  onApprovePayout,
  onToast,
  onSwitchRole,
  onLogout,
  onBackToSite,
}) {
  const [tab, setTab] = useState('overview');
  const [leadFilter, setLeadFilter] = useState('All');
  const [leadQuery, setLeadQuery] = useState('');
  const [propQuery, setPropQuery] = useState('');
  const [propStatusFilter, setPropStatusFilter] = useState('All');
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingProp, setEditingProp] = useState(null);
  const [showAddLead, setShowAddLead] = useState(false);
  const [showAddPartner, setShowAddPartner] = useState(false);

  const [newProp, setNewProp] = useState({
    title: '',
    location: 'Nathia Gali',
    price: '38000000',
    status: 'For Sale',
    type: 'Villa',
    beds: '4',
    baths: '4',
    area: '3800 Sq Ft',
    image: imageLibraryOptions[0].url,
    description:
      'Architectural luxury mountain residence with insulated glazing, cedar decks, and panoramic Galiyat views.',
  });

  const [manualLead, setManualLead] = useState({
    clientName: '',
    phone: '',
    email: '',
    propertyTitle: properties[0]?.title || 'Luxury Mountain Villa',
    notes: '',
  });

  const [newPartner, setNewPartner] = useState({
    name: '',
    company: '',
    commissionRate: 3.5,
  });

  const totalPortfolioValue = useMemo(
    () =>
      properties
        .filter((p) => p.status === 'For Sale')
        .reduce((sum, p) => sum + Number(p.price || 0), 0),
    [properties]
  );

  const pendingPayoutsCount = payoutHistory.filter((p) => p.status !== 'Paid').length;
  const pendingToursCount = (appointments || []).filter(
    (a) => a.status === 'Pending Confirmation'
  ).length;

  const filteredLeads = useMemo(() => {
    return leads.filter((l) => {
      if (leadFilter !== 'All' && l.status !== leadFilter) return false;
      if (leadQuery.trim()) {
        const q = leadQuery.toLowerCase();
        return (
          l.clientName.toLowerCase().includes(q) ||
          (l.phone || '').toLowerCase().includes(q) ||
          (l.propertyTitle || '').toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [leads, leadFilter, leadQuery]);

  const filteredProperties = useMemo(() => {
    return properties.filter((p) => {
      if (propStatusFilter !== 'All' && p.status !== propStatusFilter) return false;
      if (propQuery.trim()) {
        const q = propQuery.toLowerCase();
        return (
          p.title.toLowerCase().includes(q) ||
          p.location.toLowerCase().includes(q) ||
          p.type.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [properties, propQuery, propStatusFilter]);

  const handleCreateProperty = (e) => {
    e.preventDefault();
    const numericPrice = Math.max(500, Number(newProp.price) || 0);
    const priceLabel =
      newProp.status === 'For Rent'
        ? `PKR ${numericPrice.toLocaleString()}/mo`
        : `PKR ${numericPrice.toLocaleString()}`;
    onAddProperty({
      title: newProp.title.trim(),
      location: newProp.location.trim(),
      fullLocation: `${newProp.location.trim()}, Galiyat, Pakistan`,
      price: numericPrice,
      priceLabel,
      status: newProp.status,
      type: newProp.type,
      beds: Number(newProp.beds) || 3,
      baths: Number(newProp.baths) || 2,
      area: newProp.area.trim() || '2500 Sq Ft',
      image: newProp.image,
      description: newProp.description.trim(),
    });
    setShowAddForm(false);
    setNewProp({ ...newProp, title: '' });
  };

  const handleSaveEdit = (e) => {
    e.preventDefault();
    if (!editingProp) return;
    const numericPrice = Math.max(500, Number(editingProp.price) || 0);
    const priceLabel =
      editingProp.status === 'For Rent'
        ? `PKR ${numericPrice.toLocaleString()}/mo`
        : `PKR ${numericPrice.toLocaleString()}`;
    onEditProperty(editingProp.id, {
      ...editingProp,
      price: numericPrice,
      priceLabel,
      beds: Number(editingProp.beds) || 3,
      baths: Number(editingProp.baths) || 2,
    });
    setEditingProp(null);
  };

  const handleCreateManualLead = (e) => {
    e.preventDefault();
    if (!manualLead.clientName.trim()) return;
    onRecordLead({
      ...manualLead,
      source: 'Admin CRM Manual Entry',
      interest: 'Direct Brokerage Desk',
    });
    setManualLead({
      clientName: '',
      phone: '',
      email: '',
      propertyTitle: properties[0]?.title || 'Luxury Mountain Villa',
      notes: '',
    });
    setShowAddLead(false);
  };

  const handleCreatePartner = (e) => {
    e.preventDefault();
    if (!newPartner.name.trim()) return;
    onAddAffiliate(newPartner);
    setNewPartner({ name: '', company: '', commissionRate: 3.5 });
    setShowAddPartner(false);
  };

  const navItems = [
    { id: 'overview', label: 'Executive Overview', icon: LayoutDashboard },
    { id: 'inventory', label: 'Property Inventory', icon: Building2, badge: properties.length },
    { id: 'leads', label: 'Client Leads CRM', icon: ClipboardCheck, badge: leads.length },
    {
      id: 'tours',
      label: 'Site Tours & Viewings',
      icon: Calendar,
      badge: pendingToursCount > 0 ? pendingToursCount : (appointments || []).length,
    },
    {
      id: 'affiliates',
      label: 'Affiliate Team & Payouts',
      icon: Users,
      badge: pendingPayoutsCount > 0 ? pendingPayoutsCount : undefined,
    },
  ];

  const zoneSummary = ['Nathia Gali', 'Dunga Gali', 'Ayubia', 'Changla Gali'].map((zone) => {
    const zProps = properties.filter((p) => p.location.toLowerCase().includes(zone.toLowerCase()));
    const zVal = zProps
      .filter((p) => p.status === 'For Sale')
      .reduce((s, p) => s + Number(p.price || 0), 0);
    return { zone, count: zProps.length, value: zVal };
  });

  return (
    <PortalShell
      role="admin"
      user={user}
      navItems={navItems}
      activeTab={tab}
      onTabChange={setTab}
      onSwitchRole={onSwitchRole}
      onLogout={onLogout}
      onBackToSite={onBackToSite}
    >
      {tab === 'overview' && (
        <div className="portal-section-stack">
          <div className="portal-page-header">
            <div>
              <h2>Executive Operations Command</h2>
              <p>Real-time portfolio valuation, incoming CRM inquiries, site tour approvals, and affiliate governance.</p>
            </div>
            <div className="portal-header-actions">
              <button type="button" className="button button-outline" onClick={() => setTab('tours')}>
                <Calendar /> Tours ({pendingToursCount} Pending)
              </button>
              <button
                type="button"
                className="button button-gold"
                onClick={() => {
                  setTab('inventory');
                  setShowAddForm(true);
                }}
              >
                <Plus /> Add Listing
              </button>
            </div>
          </div>

          <div className="portal-kpi-grid">
            <div className="portal-kpi-card">
              <span>Active Sale Portfolio</span>
              <strong>PKR {(totalPortfolioValue / 1000000).toFixed(1)}M</strong>
              <small>{properties.length} live Galiyat listings</small>
            </div>
            <div className="portal-kpi-card">
              <span>Client Leads CRM</span>
              <strong>{leads.length}</strong>
              <small>{leads.filter((l) => l.status === 'New').length} new awaiting follow-up</small>
            </div>
            <div className="portal-kpi-card">
              <span>Site Viewings</span>
              <strong>{(appointments || []).length}</strong>
              <small>{pendingToursCount} pending confirmation</small>
            </div>
            <div className="portal-kpi-card">
              <span>Affiliate Payouts</span>
              <strong>{pendingPayoutsCount}</strong>
              <small>{affiliates.length} verified partners active</small>
            </div>
          </div>

          <div className="portal-two-col">
            <div className="portal-panel">
              <div className="portal-panel-head">
                <h3>Portfolio Mix by Asset Type</h3>
                <span className="status-pill status-confirmed">100% Live</span>
              </div>
              {['Villa', 'Cottage', 'House', 'Apartment'].map((type) => {
                const count = properties.filter((p) => p.type === type).length;
                const pct = properties.length ? Math.round((count / properties.length) * 100) : 0;
                return (
                  <div key={type} className="progress-stat-row">
                    <div>
                      <span>{type}s</span>
                      <strong>
                        {count} listings ({pct}%)
                      </strong>
                    </div>
                    <div className="progress-track">
                      <motion.div
                        className="progress-fill"
                        initial={{ width: 0 }}
                        animate={{ width: `${pct}%` }}
                        transition={{ duration: 0.6, ease }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="portal-panel">
              <div className="portal-panel-head">
                <h3>Regional Valuation by Galiyat Hub</h3>
                <button type="button" className="text-link-gold" onClick={() => setTab('inventory')}>
                  Manage Inventory
                </button>
              </div>
              <div className="portal-list-cards">
                {zoneSummary.map((z) => (
                  <div key={z.zone} className="portal-list-card">
                    <div>
                      <strong>{z.zone}</strong>
                      <span>{z.count} active estates in portfolio</span>
                    </div>
                    <strong style={{ color: 'var(--gold)', fontSize: '13.5px' }}>
                      PKR {(z.value / 1000000).toFixed(1)}M
                    </strong>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="portal-panel">
            <div className="portal-panel-head">
              <h3>Latest Incoming Client Inquiries</h3>
              <button type="button" className="text-link-gold" onClick={() => setTab('leads')}>
                Open Full CRM
              </button>
            </div>
            <div className="portal-list-cards">
              {leads.slice(0, 4).map((lead) => (
                <div key={lead.id} className="portal-list-card">
                  <div>
                    <strong>{lead.clientName}</strong>
                    <span>
                      {lead.propertyTitle} • {lead.source} • Advisor: {lead.advisor}
                    </span>
                  </div>
                  <span className="status-pill status-progress">{lead.status}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === 'inventory' && (
        <div className="portal-section-stack">
          <div className="portal-page-header">
            <div>
              <h2>Property Inventory Manager</h2>
              <p>Create, edit, update status, or export — all changes sync live to the public website.</p>
            </div>
            <div className="portal-header-actions">
              <button
                type="button"
                className="button button-outline"
                onClick={() => {
                  downloadCsv(
                    'wholdings-inventory.csv',
                    ['ID', 'Title', 'Location', 'Type', 'Status', 'Price (PKR)', 'Beds', 'Baths', 'Area'],
                    properties.map((p) => [p.id, p.title, p.location, p.type, p.status, p.price, p.beds, p.baths, p.area])
                  );
                  onToast('Exported live property inventory CSV.');
                }}
              >
                <FileSpreadsheet style={{ width: '15px', height: '15px' }} /> Export CSV
              </button>
              <button
                type="button"
                className="button button-gold"
                onClick={() => {
                  setEditingProp(null);
                  setShowAddForm((v) => !v);
                }}
              >
                <Plus /> {showAddForm ? 'Close Form' : 'New Residence'}
              </button>
            </div>
          </div>

          <AnimatePresence>
            {editingProp && (
              <motion.form
                className="portal-panel portal-form"
                onSubmit={handleSaveEdit}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22, ease }}
              >
                <div className="portal-panel-head">
                  <h3>Edit Listing: {editingProp.title}</h3>
                  <button
                    type="button"
                    className="text-link-muted"
                    onClick={() => setEditingProp(null)}
                  >
                    <X style={{ width: '16px', height: '16px' }} />
                  </button>
                </div>
                <div className="form-two-col">
                  <label>
                    <span>Residence Title</span>
                    <input
                      required
                      value={editingProp.title}
                      onChange={(e) => setEditingProp({ ...editingProp, title: e.target.value })}
                    />
                  </label>
                  <label>
                    <span>Location</span>
                    <select
                      value={editingProp.location}
                      onChange={(e) => setEditingProp({ ...editingProp, location: e.target.value })}
                    >
                      <option value="Nathia Gali">Nathia Gali</option>
                      <option value="Dunga Gali">Dunga Gali</option>
                      <option value="Ayubia">Ayubia</option>
                      <option value="Changla Gali">Changla Gali</option>
                    </select>
                  </label>
                </div>
                <div className="form-four-col">
                  <label>
                    <span>Price (PKR)</span>
                    <input
                      type="number"
                      required
                      value={editingProp.price}
                      onChange={(e) => setEditingProp({ ...editingProp, price: e.target.value })}
                    />
                  </label>
                  <label>
                    <span>Bedrooms</span>
                    <input
                      type="number"
                      value={editingProp.beds}
                      onChange={(e) => setEditingProp({ ...editingProp, beds: e.target.value })}
                    />
                  </label>
                  <label>
                    <span>Bathrooms</span>
                    <input
                      type="number"
                      value={editingProp.baths}
                      onChange={(e) => setEditingProp({ ...editingProp, baths: e.target.value })}
                    />
                  </label>
                  <label>
                    <span>Covered Area</span>
                    <input
                      value={editingProp.area}
                      onChange={(e) => setEditingProp({ ...editingProp, area: e.target.value })}
                    />
                  </label>
                </div>
                <div className="portal-inline-btns">
                  <button type="submit" className="button button-gold">
                    Save Changes Live
                  </button>
                  <button type="button" className="button button-outline" onClick={() => setEditingProp(null)}>
                    Cancel
                  </button>
                </div>
              </motion.form>
            )}

            {showAddForm && (
              <motion.form
                className="portal-panel portal-form"
                onSubmit={handleCreateProperty}
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25, ease }}
              >
                <h3>Publish New Property Listing</h3>
                <div className="form-two-col">
                  <label>
                    <span>Residence Title</span>
                    <input
                      required
                      value={newProp.title}
                      onChange={(e) => setNewProp({ ...newProp, title: e.target.value })}
                      placeholder="e.g. Ayubia Pine Ridge Chalet"
                    />
                  </label>
                  <label>
                    <span>Location Hub</span>
                    <select
                      value={newProp.location}
                      onChange={(e) => setNewProp({ ...newProp, location: e.target.value })}
                    >
                      <option value="Nathia Gali">Nathia Gali</option>
                      <option value="Dunga Gali">Dunga Gali</option>
                      <option value="Ayubia">Ayubia</option>
                      <option value="Changla Gali">Changla Gali</option>
                    </select>
                  </label>
                </div>
                <div className="form-three-col">
                  <label>
                    <span>Price (PKR)</span>
                    <input
                      type="number"
                      required
                      min="500"
                      value={newProp.price}
                      onChange={(e) => setNewProp({ ...newProp, price: e.target.value })}
                    />
                  </label>
                  <label>
                    <span>Listing Status</span>
                    <select
                      value={newProp.status}
                      onChange={(e) => setNewProp({ ...newProp, status: e.target.value })}
                    >
                      <option>For Sale</option>
                      <option>For Rent</option>
                    </select>
                  </label>
                  <label>
                    <span>Asset Type</span>
                    <select
                      value={newProp.type}
                      onChange={(e) => setNewProp({ ...newProp, type: e.target.value })}
                    >
                      <option>Villa</option>
                      <option>Cottage</option>
                      <option>House</option>
                      <option>Apartment</option>
                    </select>
                  </label>
                </div>
                <div className="form-four-col">
                  <label>
                    <span>Bedrooms</span>
                    <input
                      type="number"
                      min="1"
                      max="20"
                      value={newProp.beds}
                      onChange={(e) => setNewProp({ ...newProp, beds: e.target.value })}
                    />
                  </label>
                  <label>
                    <span>Bathrooms</span>
                    <input
                      type="number"
                      min="1"
                      max="20"
                      value={newProp.baths}
                      onChange={(e) => setNewProp({ ...newProp, baths: e.target.value })}
                    />
                  </label>
                  <label>
                    <span>Area</span>
                    <input
                      value={newProp.area}
                      onChange={(e) => setNewProp({ ...newProp, area: e.target.value })}
                      placeholder="3800 Sq Ft"
                    />
                  </label>
                  <label>
                    <span>Architectural Photo</span>
                    <select
                      value={newProp.image}
                      onChange={(e) => setNewProp({ ...newProp, image: e.target.value })}
                    >
                      {imageLibraryOptions.map((img) => (
                        <option key={img.url} value={img.url}>
                          {img.label}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
                <label>
                  <span>Description</span>
                  <textarea
                    rows="2"
                    value={newProp.description}
                    onChange={(e) => setNewProp({ ...newProp, description: e.target.value })}
                  />
                </label>
                <button type="submit" className="button button-gold">
                  Publish to Live Website
                </button>
              </motion.form>
            )}
          </AnimatePresence>

          <div className="portal-panel">
            <div className="portal-panel-head" style={{ flexWrap: 'wrap', gap: '12px' }}>
              <div className="catalog-search-box" style={{ maxWidth: '300px' }}>
                <Search />
                <input
                  type="text"
                  value={propQuery}
                  onChange={(e) => setPropQuery(e.target.value)}
                  placeholder="Search residence or hub..."
                />
              </div>
              <div className="portal-filter-pills">
                {['All', 'For Sale', 'For Rent', 'Sold'].map((st) => (
                  <button
                    key={st}
                    type="button"
                    className={propStatusFilter === st ? 'active' : ''}
                    onClick={() => setPropStatusFilter(st)}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            <div className="portal-table-wrap">
              <table className="portal-table">
                <thead>
                  <tr>
                    <th>Residence</th>
                    <th>Type</th>
                    <th>Price</th>
                    <th>Specs</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredProperties.map((prop) => (
                    <tr key={prop.id}>
                      <td>
                        <div className="table-prop-cell">
                          <img src={prop.image} alt={prop.title} loading="lazy" decoding="async" />
                          <div>
                            <strong>{prop.title}</strong>
                            <small>{prop.location}</small>
                          </div>
                        </div>
                      </td>
                      <td>{prop.type}</td>
                      <td style={{ color: 'var(--gold)', fontWeight: 600 }}>{prop.priceLabel}</td>
                      <td>
                        {prop.beds} bd • {prop.baths} ba • {prop.area}
                      </td>
                      <td>
                        <select
                          className="inline-status-select"
                          value={prop.status}
                          onChange={(e) => onUpdatePropertyStatus(prop.id, e.target.value)}
                        >
                          <option value="For Sale">For Sale</option>
                          <option value="For Rent">For Rent</option>
                          <option value="Sold">Sold</option>
                        </select>
                      </td>
                      <td>
                        <div className="portal-inline-btns">
                          <button
                            type="button"
                            className="icon-edit-btn"
                            title="Edit listing"
                            onClick={() => {
                              setShowAddForm(false);
                              setEditingProp({ ...prop });
                            }}
                          >
                            <Edit3 />
                          </button>
                          <button
                            type="button"
                            className="icon-danger-btn"
                            title="Remove listing"
                            onClick={() => onDeleteProperty(prop.id)}
                          >
                            <Trash2 />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {tab === 'leads' && (
        <div className="portal-section-stack">
          <div className="portal-page-header">
            <div>
              <h2>Client Leads &amp; Inquiries CRM</h2>
              <p>All website inquiries, consultation requests, and affiliate buyer referrals in one pipeline.</p>
            </div>
            <div className="portal-header-actions">
              <button
                type="button"
                className="button button-outline"
                onClick={() => {
                  downloadCsv(
                    'wholdings-leads-crm.csv',
                    ['ID', 'Client', 'Phone', 'Email', 'Property', 'Advisor', 'Source', 'Status', 'Date'],
                    leads.map((l) => [l.id, l.clientName, l.phone, l.email, l.propertyTitle, l.advisor, l.source, l.status, l.date])
                  );
                  onToast('Exported Client Leads CRM CSV.');
                }}
              >
                <FileSpreadsheet style={{ width: '15px', height: '15px' }} /> Export CSV
              </button>
              <button
                type="button"
                className="button button-gold"
                onClick={() => setShowAddLead((v) => !v)}
              >
                <Plus /> {showAddLead ? 'Close' : 'Add Lead'}
              </button>
            </div>
          </div>

          <AnimatePresence>
            {showAddLead && (
              <motion.form
                className="portal-panel portal-form"
                onSubmit={handleCreateManualLead}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <h3>Log Walk-in / Direct Call Client Lead</h3>
                <div className="form-three-col">
                  <label>
                    <span>Client Name</span>
                    <input
                      required
                      value={manualLead.clientName}
                      onChange={(e) => setManualLead({ ...manualLead, clientName: e.target.value })}
                      placeholder="Full name"
                    />
                  </label>
                  <label>
                    <span>Phone / WhatsApp</span>
                    <input
                      required
                      value={manualLead.phone}
                      onChange={(e) => setManualLead({ ...manualLead, phone: e.target.value })}
                      placeholder="+92 300 0000000"
                    />
                  </label>
                  <label>
                    <span>Target Estate</span>
                    <select
                      value={manualLead.propertyTitle}
                      onChange={(e) => setManualLead({ ...manualLead, propertyTitle: e.target.value })}
                    >
                      {properties.map((p) => (
                        <option key={p.id} value={p.title}>
                          {p.title}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
                <label>
                  <span>Advisor Notes</span>
                  <input
                    value={manualLead.notes}
                    onChange={(e) => setManualLead({ ...manualLead, notes: e.target.value })}
                    placeholder="Budget, preferred visit date, overseas buyer notes..."
                  />
                </label>
                <button type="submit" className="button button-gold">
                  Save Lead to CRM
                </button>
              </motion.form>
            )}
          </AnimatePresence>

          <div className="portal-panel">
            <div className="portal-panel-head" style={{ flexWrap: 'wrap', gap: '12px' }}>
              <div className="catalog-search-box" style={{ maxWidth: '280px' }}>
                <Search />
                <input
                  type="text"
                  value={leadQuery}
                  onChange={(e) => setLeadQuery(e.target.value)}
                  placeholder="Search client, phone, estate..."
                />
              </div>
              <div className="portal-filter-pills">
                {['All', 'New', 'Contacted', 'Tour Scheduled', 'Negotiating', 'Closed'].map((st) => (
                  <button
                    key={st}
                    type="button"
                    className={leadFilter === st ? 'active' : ''}
                    onClick={() => setLeadFilter(st)}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            <div className="portal-table-wrap">
              <table className="portal-table">
                <thead>
                  <tr>
                    <th>Client</th>
                    <th>Property / Topic</th>
                    <th>Source</th>
                    <th>Advisor</th>
                    <th>Status</th>
                    <th>Contact</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredLeads.map((lead) => {
                    const cleanPhone = (lead.phone || '+923146801274').replace(/[^\d+]/g, '');
                    return (
                      <tr key={lead.id}>
                        <td>
                          <strong>{lead.clientName}</strong>
                          <small>{lead.phone}</small>
                        </td>
                        <td>
                          <strong>{lead.propertyTitle}</strong>
                          <small>{lead.notes}</small>
                        </td>
                        <td>{lead.source}</td>
                        <td>
                          <select
                            className="inline-status-select"
                            value={lead.advisor}
                            onChange={(e) => onUpdateLeadAdvisor(lead.id, e.target.value)}
                          >
                            <option>Hamza Tariq</option>
                            <option>Ayesha Khan</option>
                            <option>Zain Alvi</option>
                          </select>
                        </td>
                        <td>
                          <select
                            className="inline-status-select"
                            value={lead.status}
                            onChange={(e) => onUpdateLeadStatus(lead.id, e.target.value)}
                          >
                            <option>New</option>
                            <option>Contacted</option>
                            <option>Tour Scheduled</option>
                            <option>Negotiating</option>
                            <option>Closed</option>
                          </select>
                        </td>
                        <td>
                          <div className="portal-inline-btns">
                            <a
                              className="icon-edit-btn"
                              href={`tel:${cleanPhone}`}
                              title="Call client"
                            >
                              <Phone />
                            </a>
                            <a
                              className="icon-edit-btn"
                              href={`https://wa.me/${cleanPhone.replace('+', '')}?text=${encodeURIComponent(
                                `Assalam-o-Alaikum ${lead.clientName}, W Holdings Nathia Gali Advisory Desk following up regarding ${lead.propertyTitle}.`
                              )}`}
                              target="_blank"
                              rel="noreferrer"
                              title="WhatsApp client"
                            >
                              <MessageCircle />
                            </a>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {tab === 'tours' && (
        <div className="portal-section-stack">
          <div className="portal-page-header">
            <div>
              <h2>Site Tours &amp; Private Viewings Desk</h2>
              <p>Confirm or complete viewings booked by clients — status updates appear live in Client Portal.</p>
            </div>
          </div>

          <div className="portal-panel">
            <div className="portal-table-wrap">
              <table className="portal-table">
                <thead>
                  <tr>
                    <th>Tour ID</th>
                    <th>Residence &amp; Hub</th>
                    <th>Date &amp; Time</th>
                    <th>Format</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {(appointments || []).map((apt) => (
                    <tr key={apt.id}>
                      <td>
                        <code>{apt.id}</code>
                      </td>
                      <td>
                        <strong>{apt.propertyTitle}</strong>
                        <small>{apt.location}</small>
                      </td>
                      <td>
                        {apt.date} • {apt.time}
                      </td>
                      <td>{apt.format}</td>
                      <td>
                        <span
                          className={`status-pill ${
                            apt.status === 'Confirmed' || apt.status === 'Completed'
                              ? 'status-confirmed'
                              : apt.status === 'Cancelled'
                                ? 'status-cancelled'
                                : 'status-pending'
                          }`}
                        >
                          {apt.status}
                        </span>
                      </td>
                      <td>
                        <select
                          className="inline-status-select"
                          value={apt.status}
                          onChange={(e) => onUpdateAppointmentStatus(apt.id, e.target.value)}
                        >
                          <option value="Pending Confirmation">Pending Confirmation</option>
                          <option value="Confirmed">Confirmed</option>
                          <option value="Completed">Completed</option>
                          <option value="Cancelled">Cancelled</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {tab === 'affiliates' && (
        <div className="portal-section-stack">
          <div className="portal-page-header">
            <div>
              <h2>Affiliate Team &amp; Commission Approvals</h2>
              <p>Onboard new affiliate partners, adjust brokerage commission tiers, and approve IBFT payouts.</p>
            </div>
            <button
              type="button"
              className="button button-gold"
              onClick={() => setShowAddPartner((v) => !v)}
            >
              <Plus /> {showAddPartner ? 'Close' : 'Onboard Partner'}
            </button>
          </div>

          <AnimatePresence>
            {showAddPartner && (
              <motion.form
                className="portal-panel portal-form"
                onSubmit={handleCreatePartner}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <h3>Onboard New Affiliate Team Member</h3>
                <div className="form-three-col">
                  <label>
                    <span>Partner Full Name</span>
                    <input
                      required
                      value={newPartner.name}
                      onChange={(e) => setNewPartner({ ...newPartner, name: e.target.value })}
                      placeholder="e.g. Bilal Siddiqui"
                    />
                  </label>
                  <label>
                    <span>Brokerage / Firm</span>
                    <input
                      required
                      value={newPartner.company}
                      onChange={(e) => setNewPartner({ ...newPartner, company: e.target.value })}
                      placeholder="e.g. Margalla Capital Realty"
                    />
                  </label>
                  <label>
                    <span>Starting Commission Tier</span>
                    <select
                      value={newPartner.commissionRate}
                      onChange={(e) =>
                        setNewPartner({ ...newPartner, commissionRate: Number(e.target.value) })
                      }
                    >
                      <option value={2.5}>2.5% Associate</option>
                      <option value={3.5}>3.5% Premier</option>
                      <option value={5.0}>5.0% Executive</option>
                    </select>
                  </label>
                </div>
                <button type="submit" className="button button-gold">
                  Issue Partner Code &amp; Activate
                </button>
              </motion.form>
            )}
          </AnimatePresence>

          <div className="portal-panel">
            <h3>Registered Affiliate Team ({affiliates.length})</h3>
            <div className="portal-table-wrap">
              <table className="portal-table">
                <thead>
                  <tr>
                    <th>Partner</th>
                    <th>Code</th>
                    <th>Referrals / Closed</th>
                    <th>Total Earned</th>
                    <th>Commission Tier</th>
                  </tr>
                </thead>
                <tbody>
                  {affiliates.map((aff) => (
                    <tr key={aff.id}>
                      <td>
                        <strong>{aff.name}</strong>
                        <small>{aff.company}</small>
                      </td>
                      <td>
                        <code>{aff.code}</code>
                      </td>
                      <td>
                        {aff.referrals} leads • {aff.closedDeals} closed
                      </td>
                      <td style={{ color: 'var(--gold)', fontWeight: 600 }}>
                        PKR {aff.totalEarned.toLocaleString()}
                      </td>
                      <td>
                        <select
                          className="inline-status-select"
                          value={aff.commissionRate}
                          onChange={(e) =>
                            onUpdateAffiliateTier(aff.id, Number(e.target.value))
                          }
                        >
                          <option value={2.5}>2.5% Associate</option>
                          <option value={3.5}>3.5% Premier</option>
                          <option value={5.0}>5.0% Executive</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="portal-panel">
            <div className="portal-panel-head">
              <h3>Commission Payout Requests</h3>
              <button
                type="button"
                className="button button-outline"
                style={{ minHeight: '34px', padding: '0 12px', fontSize: '11.5px' }}
                onClick={() => {
                  downloadCsv(
                    'wholdings-payout-approvals.csv',
                    ['Payout ID', 'Date', 'Method', 'Reference', 'Amount (PKR)', 'Status'],
                    payoutHistory.map((p) => [p.id, p.date, p.method, p.reference, p.amount, p.status])
                  );
                  onToast('Exported Commission Payout Ledger CSV.');
                }}
              >
                <FileSpreadsheet style={{ width: '14px', height: '14px' }} /> Export CSV
              </button>
            </div>
            <div className="portal-table-wrap">
              <table className="portal-table">
                <thead>
                  <tr>
                    <th>Payout ID</th>
                    <th>Date</th>
                    <th>Reference</th>
                    <th>Amount</th>
                    <th>Status / Action</th>
                  </tr>
                </thead>
                <tbody>
                  {payoutHistory.map((p) => (
                    <tr key={p.id}>
                      <td>
                        <strong>{p.id}</strong>
                      </td>
                      <td>{p.date}</td>
                      <td>{p.reference}</td>
                      <td style={{ fontWeight: 700 }}>PKR {p.amount.toLocaleString()}</td>
                      <td>
                        {p.status === 'Paid' ? (
                          <span className="status-pill status-confirmed">
                            <CheckCircle2 style={{ width: '13px', height: '13px' }} /> Paid
                          </span>
                        ) : (
                          <button
                            type="button"
                            className="button button-gold"
                            style={{ minHeight: '32px', padding: '5px 12px', fontSize: '11px' }}
                            onClick={() => onApprovePayout(p.id)}
                          >
                            <BadgeCheck style={{ width: '14px', height: '14px' }} /> Approve &amp; Pay
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </PortalShell>
  );
}

export function PortalWorkspace({
  initialRole,
  portalUser,
  onLogin,
  onLogout,
  onSwitchRole,
  onBackToSite,
  properties,
  favorites,
  onFavorite,
  onOpenProperty,
  leads,
  appointments,
  documents,
  affiliates,
  affiliateReferrals,
  payoutHistory,
  onBookAppointment,
  onCancelAppointment,
  onUpdateAppointmentStatus,
  onAddReferral,
  onRequestPayout,
  onAddProperty,
  onEditProperty,
  onUpdatePropertyStatus,
  onDeleteProperty,
  onRecordLead,
  onUpdateLeadStatus,
  onUpdateLeadAdvisor,
  onAddAffiliate,
  onUpdateAffiliateTier,
  onApprovePayout,
  onToast,
}) {
  if (!portalUser) {
    return (
      <PortalSignIn
        targetRole={initialRole}
        onSelectRole={onSwitchRole}
        onLogin={onLogin}
        onBackToSite={onBackToSite}
      />
    );
  }

  if (portalUser.role === 'admin') {
    return (
      <AdminPortal
        user={portalUser}
        properties={properties}
        leads={leads}
        appointments={appointments}
        affiliates={affiliates}
        payoutHistory={payoutHistory}
        onAddProperty={onAddProperty}
        onEditProperty={onEditProperty}
        onUpdatePropertyStatus={onUpdatePropertyStatus}
        onDeleteProperty={onDeleteProperty}
        onRecordLead={onRecordLead}
        onUpdateLeadStatus={onUpdateLeadStatus}
        onUpdateLeadAdvisor={onUpdateLeadAdvisor}
        onUpdateAppointmentStatus={onUpdateAppointmentStatus}
        onAddAffiliate={onAddAffiliate}
        onUpdateAffiliateTier={onUpdateAffiliateTier}
        onApprovePayout={onApprovePayout}
        onToast={onToast}
        onSwitchRole={onSwitchRole}
        onLogout={onLogout}
        onBackToSite={onBackToSite}
      />
    );
  }

  if (portalUser.role === 'affiliate') {
    return (
      <AffiliatePortal
        user={portalUser}
        properties={properties}
        affiliates={affiliates}
        affiliateReferrals={affiliateReferrals}
        payoutHistory={payoutHistory}
        affiliateRecord={affiliates[0]}
        onAddReferral={onAddReferral}
        onRequestPayout={onRequestPayout}
        onToast={onToast}
        onSwitchRole={onSwitchRole}
        onLogout={onLogout}
        onBackToSite={onBackToSite}
      />
    );
  }

  return (
    <ClientPortal
      user={userOrFallback(portalUser)}
      properties={properties}
      favorites={favorites}
      onFavorite={onFavorite}
      onOpenProperty={onOpenProperty}
      appointments={appointments}
      onBookAppointment={onBookAppointment}
      onCancelAppointment={onCancelAppointment}
      documents={documents}
      onToast={onToast}
      onSwitchRole={onSwitchRole}
      onLogout={onLogout}
      onBackToSite={onBackToSite}
    />
  );
}

function userOrFallback(u) {
  return u || { role: 'client', name: 'Usman Farooq', email: 'usman.farooq@capitalpk.com' };
}
