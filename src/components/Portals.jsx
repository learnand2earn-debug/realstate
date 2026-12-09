import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowUpRight,
  Award,
  BadgeCheck,
  BarChart3,
  Briefcase,
  Building2,
  Calendar,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Copy,
  DollarSign,
  Download,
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
  Plus,
  Search,
  Shield,
  Trash2,
  TrendingUp,
  UserCheck,
  Users,
  Wallet,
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

function PortalSignIn({ targetRole, onSelectRole, onLogin, onBackToSite }) {
  const [role, setRole] = useState(targetRole || 'client');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const roleMeta = {
    client: {
      title: 'Client Private Desk',
      subtitle: 'Track saved Nathia Gali residences, site tours, GDA title checks, and legal dossiers.',
      defaultName: 'Usman Farooq',
      defaultEmail: 'usman.farooq@capitalpk.com',
      icon: KeyRound,
    },
    affiliate: {
      title: 'Affiliate Partner Network',
      subtitle: 'Generate referral links, introduce buyers across Pakistan, and track brokerage payouts.',
      defaultName: 'Zainab Malik',
      defaultEmail: 'zainab@margallaadvisors.pk',
      icon: Handshake,
    },
    admin: {
      title: 'Executive Admin Suite',
      subtitle: 'Manage Nathia Gali inventory, client leads CRM, site viewings, and partner payouts.',
      defaultName: 'Hamza Tariq',
      defaultEmail: 'admin@wholdings.pk',
      icon: Shield,
    },
  };

  const active = roleMeta[role];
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
          transition={{ duration: 0.55, ease }}
        >
          <button type="button" className="portal-back-link" onClick={onBackToSite}>
            <ArrowLeft /> Back to W Holdings
          </button>
          <span className="section-kicker">Private Access</span>
          <h1>Dedicated Portals for Clients, Partners & Leadership</h1>
          <p>
            Every stakeholder operates in a compartmentalized workspace connected directly to our live property inventory and brokerage CRM.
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
          initial={{ opacity: 0, y: 18, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.4, ease }}
        >
          <div className="portal-auth-card-head">
            <div className="portal-auth-badge">
              <Icon />
            </div>
            <div>
              <span className="portal-kicker-small">Authorized Workspace</span>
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
            <span>or</span>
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
            Enter Instant Preview as {active.defaultName}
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
        ? 'Affiliate Partner Network'
        : 'Client Private Desk';

  return (
    <section className="portal-workspace">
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
            <span className="portal-switch-label">Switch Portal View</span>
            <div className="portal-switch-pills">
              {['client', 'affiliate', 'admin'].map((r) => (
                <button
                  key={r}
                  type="button"
                  className={role === r ? 'active' : ''}
                  onClick={() => onSwitchRole(r)}
                >
                  {r.charAt(0).toUpperCase() + r.slice(1)}
                </button>
              ))}
            </div>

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
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease }}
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
  const [booking, setBooking] = useState({
    propertyId: String(properties[0]?.id || 1),
    date: '2026-12-12',
    time: '03:00 PM',
    format: 'Private In-Person Tour',
  });
  const [downPct, setDownPct] = useState(25);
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
    const r = 0.054 / 12;
    const n = 300;
    return Math.round((loan * (r * Math.pow(1 + r, n))) / (Math.pow(1 + r, n) - 1));
  }, [selectedCalcProp, downPct]);

  const milestones = [
    { label: 'Client Brief & Qualification', status: 'done', date: 'Nov 24' },
    { label: 'Shortlist & Private Tour', status: 'done', date: 'Dec 01' },
    { label: 'Title & Escrow Review', status: 'active', date: 'In Progress' },
    { label: 'Closing & Key Handover', status: 'pending', date: 'Scheduled Dec 18' },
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
    { id: 'shortlist', label: 'Saved Shortlist', icon: Heart, badge: savedProperties.length },
    { id: 'appointments', label: 'Private Viewings', icon: Calendar, badge: appointments.length },
    { id: 'documents', label: 'Escrow & Docs', icon: FileText, badge: documents.length },
    { id: 'calculator', label: 'Financing Planner', icon: DollarSign },
  ];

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
              <p>Active acquisition status, curated shortlist, and scheduled private tours.</p>
            </div>
            <button type="button" className="button button-gold" onClick={() => setTab('appointments')}>
              <Calendar /> Schedule Viewing
            </button>
          </div>

          <div className="portal-kpi-grid">
            <div className="portal-kpi-card">
              <span>Saved Residences</span>
              <strong>{savedProperties.length}</strong>
              <small>Synced with main portfolio</small>
            </div>
            <div className="portal-kpi-card">
              <span>Scheduled Tours</span>
              <strong>{appointments.filter((a) => a.status !== 'Cancelled').length}</strong>
              <small>Next: {appointments[0]?.date || 'None'}</small>
            </div>
            <div className="portal-kpi-card">
              <span>Active Milestone</span>
              <strong>GDA Title Review</strong>
              <small>Miranjani Ridge Villa</small>
            </div>
            <div className="portal-kpi-card">
              <span>Assigned Advisor</span>
              <strong>Hamza Tariq</strong>
              <small>Principal Galiyat Broker</small>
            </div>
          </div>

          <div className="portal-panel">
            <div className="portal-panel-head">
              <h3>Transaction & Acquisition Progress</h3>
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
                Manage all
              </button>
            </div>
            <div className="portal-table-wrap">
              <table className="portal-table">
                <thead>
                  <tr>
                    <th>Residence</th>
                    <th>Date & Time</th>
                    <th>Format</th>
                    <th>Advisor</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {appointments.slice(0, 3).map((apt) => (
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
                            apt.status === 'Confirmed'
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
              <h2>Saved Property Shortlist</h2>
              <p>Properties bookmarked across the website appear here automatically.</p>
            </div>
            <button type="button" className="button button-outline" onClick={onBackToSite}>
              Browse More Residences
            </button>
          </div>

          {savedProperties.length > 0 ? (
            <div className="portal-saved-grid">
              {savedProperties.map((prop) => (
                <div key={prop.id} className="portal-saved-card">
                  <img src={prop.image} alt={prop.title} />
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
          ) : (
            <div className="portal-empty-box">
              <Heart />
              <h3>Your shortlist is currently empty</h3>
              <p>Click the heart icon on any residence across W Holdings to curate your comparison list.</p>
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
              <h2>Private Viewings & Video Tours</h2>
              <p>Schedule an exclusive walkthrough or manage upcoming appointments.</p>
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
                  <option>Live Architectural Video Walkthrough</option>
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
                          apt.status === 'Confirmed'
                            ? 'status-confirmed'
                            : apt.status === 'Cancelled'
                              ? 'status-cancelled'
                              : 'status-pending'
                        }`}
                      >
                        {apt.status}
                      </span>
                      {apt.status !== 'Cancelled' && (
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
              <h2>Escrow & Legal Document Vault</h2>
              <p>Verified architectural dossiers, title summaries, and advisory agreements.</p>
            </div>
          </div>
          <div className="portal-panel">
            <div className="portal-list-cards">
              {documents.map((doc) => (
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
                      onClick={() => onToast(`Prepared "${doc.title}" for secure download.`)}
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
              <h2>Client Financing Planner</h2>
              <p>Estimate equity commitment and monthly financing for any listed residence.</p>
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
            </div>
            <div className="estimator-results" style={{ margin: 0 }}>
              <div className="estimator-result-head">
                <DollarSign />
                <span>25-Year Fixed Estimate (5.4% APR)</span>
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
                  <span>Required Down Payment</span>
                  <strong>
                    PKR {Math.round((selectedCalcProp?.price || 0) * (downPct / 100)).toLocaleString()}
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
  const [newRef, setNewRef] = useState({
    clientName: '',
    propertyId: String(properties[0]?.id || 1),
    channel: 'Private Network',
  });

  const partnerCode = affiliateRecord?.code || 'WH-PARTNER-884';
  const commissionRate = affiliateRecord?.commissionRate || 3.5;
  const referralUrl = `https://wholdings.real/?ref=${partnerCode}&src=${encodeURIComponent(
    channel.toLowerCase().replace(/\s+/g, '-')
  )}`;

  const totalEarned = affiliateRecord?.totalEarned ?? 44800;
  const pendingBalance = affiliateRecord?.pendingPayout ?? 12600;
  const maxChartEarning = Math.max(...monthlyAffiliateMetrics.map((m) => m.earnings));

  const handleCopy = (text) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopied(true);
    onToast('Referral tracking link copied to clipboard.');
    setTimeout(() => setCopied(false), 2000);
  };

  const submitReferral = (e) => {
    e.preventDefault();
    const prop = properties.find((p) => String(p.id) === String(newRef.propertyId));
    if (!prop || !newRef.clientName.trim()) return;
    onAddReferral({
      clientName: newRef.clientName.trim(),
      propertyTitle: prop.title,
      dealValue: prop.price,
      commission: Math.round((prop.price * commissionRate) / 100),
      channel: newRef.channel,
      partnerCode,
    });
    setNewRef({ ...newRef, clientName: '' });
    setTab('referrals');
  };

  const navItems = [
    { id: 'overview', label: 'Partner Overview', icon: BarChart3 },
    { id: 'links', label: 'Referral Links', icon: Link2 },
    { id: 'referrals', label: 'Client Pipeline', icon: Users, badge: affiliateReferrals.length },
    { id: 'payouts', label: 'Commissions & Payouts', icon: Wallet },
  ];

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
              <h2>Affiliate Partner Console</h2>
              <p>
                Tier: <strong style={{ color: 'var(--gold)' }}>{affiliateRecord?.tier || 'Premier Partner'}</strong> ({commissionRate}% Brokerage Commission)
              </p>
            </div>
            <button type="button" className="button button-gold" onClick={() => setTab('referrals')}>
              <Plus /> Register Referral
            </button>
          </div>

          <div className="portal-kpi-grid">
            <div className="portal-kpi-card">
              <span>Total Earned</span>
              <strong>PKR {(totalEarned / 1000000).toFixed(2)}M</strong>
              <small>Verified closed commissions</small>
            </div>
            <div className="portal-kpi-card">
              <span>Available / Pending</span>
              <strong>PKR {(pendingBalance / 1000000).toFixed(2)}M</strong>
              <small>Escrow release eligible</small>
            </div>
            <div className="portal-kpi-card">
              <span>Tracked Link Clicks</span>
              <strong>{affiliateRecord?.clicks?.toLocaleString() || '1,420'}</strong>
              <small>+18% vs prior 30 days</small>
            </div>
            <div className="portal-kpi-card">
              <span>Active Referrals</span>
              <strong>{affiliateReferrals.length}</strong>
              <small>{affiliateReferrals.filter((r) => r.stage === 'Closed Won').length} Closed Won</small>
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
              <h2>Referral Tracking Links</h2>
              <p>Share campaign-tagged links or property-specific URLs with your network.</p>
            </div>
          </div>

          <div className="portal-panel">
            <div className="referral-link-builder">
              <label>
                <span>Attribution Channel</span>
                <select value={channel} onChange={(e) => setChannel(e.target.value)}>
                  <option>Private Network</option>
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
            <h3>Property-Specific Partner Links</h3>
            <div className="portal-list-cards">
              {properties.slice(0, 5).map((prop) => {
                const propLink = `https://wholdings.real/?property=${prop.id}&ref=${partnerCode}`;
                const estComm = Math.round((prop.price * commissionRate) / 100);
                return (
                  <div key={prop.id} className="portal-list-card">
                    <div>
                      <strong>{prop.title}</strong>
                      <span>
                        {prop.location} • {prop.priceLabel} • Est. Commission:{' '}
                        <em style={{ color: 'var(--gold)', fontStyle: 'normal' }}>
                          PKR {estComm.toLocaleString()}
                        </em>
                      </span>
                    </div>
                    <button
                      type="button"
                      className="button button-outline"
                      onClick={() => handleCopy(propLink)}
                    >
                      <Copy style={{ width: '14px', height: '14px' }} /> Copy Link
                    </button>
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
              <p>Register warm buyer introductions directly with our brokerage desk.</p>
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
                  placeholder="e.g. Julian Ashford"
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
                  <option>LinkedIn</option>
                  <option>Email Intro</option>
                  <option>Family Office</option>
                </select>
              </label>
              <button type="submit" className="button button-gold">
                Register Referral Lead
              </button>
            </form>

            <div className="portal-panel">
              <h3>All Attributed Referrals</h3>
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
                    {affiliateReferrals.map((r) => (
                      <tr key={r.id}>
                        <td>
                          <strong>{r.clientName}</strong>
                          <small>{r.date}</small>
                        </td>
                        <td>{r.propertyTitle}</td>
                        <td style={{ color: 'var(--gold)' }}>PKR {r.commission.toLocaleString()}</td>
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

      {tab === 'payouts' && (
        <div className="portal-section-stack">
          <div className="portal-page-header">
            <div>
              <h2>Commissions & Wire Payouts</h2>
              <p>Track cleared commissions and request disbursement to your verified account.</p>
            </div>
            <button
              type="button"
              className="button button-gold"
              disabled={pendingBalance <= 0}
              onClick={() => onRequestPayout(pendingBalance)}
            >
              <ArrowUpRight /> Request Payout (PKR {pendingBalance.toLocaleString()})
            </button>
          </div>

          <div className="portal-panel">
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
  affiliates,
  payoutHistory,
  onAddProperty,
  onUpdatePropertyStatus,
  onDeleteProperty,
  onUpdateLeadStatus,
  onUpdateLeadAdvisor,
  onUpdateAffiliateTier,
  onApprovePayout,
  onSwitchRole,
  onLogout,
  onBackToSite,
}) {
  const [tab, setTab] = useState('overview');
  const [leadFilter, setLeadFilter] = useState('All');
  const [propQuery, setPropQuery] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [newProp, setNewProp] = useState({
    title: '',
    location: '',
    price: '38000000',
    status: 'For Sale',
    type: 'Villa',
    beds: '4',
    baths: '4',
    area: '3,800 sqft',
    image: imageLibraryOptions[0].url,
    description:
      'Architectural luxury residence with private pool terrace, custom finishes, and panoramic views.',
  });

  const totalPortfolioValue = useMemo(
    () =>
      properties
        .filter((p) => p.status === 'For Sale')
        .reduce((sum, p) => sum + Number(p.price || 0), 0),
    [properties]
  );

  const pendingPayoutsCount = payoutHistory.filter((p) => p.status !== 'Paid').length;

  const filteredLeads = useMemo(() => {
    if (leadFilter === 'All') return leads;
    return leads.filter((l) => l.status === leadFilter);
  }, [leads, leadFilter]);

  const filteredProperties = useMemo(() => {
    if (!propQuery.trim()) return properties;
    const q = propQuery.toLowerCase();
    return properties.filter(
      (p) => p.title.toLowerCase().includes(q) || p.location.toLowerCase().includes(q)
    );
  }, [properties, propQuery]);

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
      price: numericPrice,
      priceLabel,
      status: newProp.status,
      type: newProp.type,
      beds: Number(newProp.beds) || 3,
      baths: Number(newProp.baths) || 2,
      area: newProp.area.trim() || '2,500 sqft',
      image: newProp.image,
      description: newProp.description.trim(),
    });
    setShowAddForm(false);
    setNewProp({
      ...newProp,
      title: '',
      location: '',
    });
  };

  const navItems = [
    { id: 'overview', label: 'Executive Overview', icon: LayoutDashboard },
    { id: 'inventory', label: 'Property Inventory', icon: Building2, badge: properties.length },
    { id: 'leads', label: 'Client Leads CRM', icon: ClipboardCheck, badge: leads.length },
    {
      id: 'affiliates',
      label: 'Affiliates & Payouts',
      icon: Users,
      badge: pendingPayoutsCount > 0 ? pendingPayoutsCount : undefined,
    },
  ];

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
              <h2>Executive Operations Suite</h2>
              <p>Live inventory valuation, incoming client inquiries, and partner commission governance.</p>
            </div>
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

          <div className="portal-kpi-grid">
            <div className="portal-kpi-card">
              <span>Active Sale Portfolio</span>
              <strong>PKR {(totalPortfolioValue / 1000000).toFixed(1)}M</strong>
              <small>{properties.length} total listings live</small>
            </div>
            <div className="portal-kpi-card">
              <span>Client Leads</span>
              <strong>{leads.length}</strong>
              <small>{leads.filter((l) => l.status === 'New').length} awaiting response</small>
            </div>
            <div className="portal-kpi-card">
              <span>Active Affiliates</span>
              <strong>{affiliates.length}</strong>
              <small>Verified referral partners</small>
            </div>
            <div className="portal-kpi-card">
              <span>Pending Payouts</span>
              <strong>{pendingPayoutsCount}</strong>
              <small>Requires executive sign-off</small>
            </div>
          </div>

          <div className="portal-two-col">
            <div className="portal-panel">
              <div className="portal-panel-head">
                <h3>Portfolio Mix by Asset Type</h3>
              </div>
              {['Villa', 'House', 'Apartment'].map((type) => {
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
                        transition={{ duration: 0.7, ease }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="portal-panel">
              <div className="portal-panel-head">
                <h3>Latest Incoming Inquiries</h3>
                <button type="button" className="text-link-gold" onClick={() => setTab('leads')}>
                  Open CRM
                </button>
              </div>
              <div className="portal-list-cards">
                {leads.slice(0, 3).map((lead) => (
                  <div key={lead.id} className="portal-list-card">
                    <div>
                      <strong>{lead.clientName}</strong>
                      <span>
                        {lead.propertyTitle} • {lead.source}
                      </span>
                    </div>
                    <span className="status-pill status-progress">{lead.status}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === 'inventory' && (
        <div className="portal-section-stack">
          <div className="portal-page-header">
            <div>
              <h2>Property Inventory Manager</h2>
              <p>Changes made here sync immediately with the live website catalog.</p>
            </div>
            <button
              type="button"
              className="button button-gold"
              onClick={() => setShowAddForm((v) => !v)}
            >
              <Plus /> {showAddForm ? 'Close Form' : 'New Residence'}
            </button>
          </div>

          <AnimatePresence>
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
                    <span>Location (Nathia Gali / Pakistan)</span>
                    <input
                      required
                      value={newProp.location}
                      onChange={(e) => setNewProp({ ...newProp, location: e.target.value })}
                      placeholder="e.g. Nathia Gali, Pakistan"
                    />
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
                      placeholder="3,800 sqft"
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
            <div className="portal-panel-head">
              <div className="catalog-search-box" style={{ maxWidth: '340px' }}>
                <Search />
                <input
                  type="text"
                  value={propQuery}
                  onChange={(e) => setPropQuery(e.target.value)}
                  placeholder="Filter inventory..."
                />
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
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredProperties.map((prop) => (
                    <tr key={prop.id}>
                      <td>
                        <div className="table-prop-cell">
                          <img src={prop.image} alt={prop.title} />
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
                        <button
                          type="button"
                          className="icon-danger-btn"
                          title="Remove listing"
                          onClick={() => onDeleteProperty(prop.id)}
                        >
                          <Trash2 />
                        </button>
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
              <h2>Client Leads & Tour Requests</h2>
              <p>Inquiries from Contact page, Consultation modal, and Client Portal appear here.</p>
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

          <div className="portal-panel">
            <div className="portal-table-wrap">
              <table className="portal-table">
                <thead>
                  <tr>
                    <th>Client</th>
                    <th>Property / Topic</th>
                    <th>Source</th>
                    <th>Advisor</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredLeads.map((lead) => (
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
              <h2>Affiliate Network & Commission Approvals</h2>
              <p>Adjust partner commission rates and approve requested wire disbursements.</p>
            </div>
          </div>

          <div className="portal-panel">
            <h3>Registered Affiliate Partners</h3>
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
            <h3>Commission Payout Requests</h3>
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
                            <BadgeCheck style={{ width: '14px', height: '14px' }} /> Approve & Pay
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
  onAddReferral,
  onRequestPayout,
  onAddProperty,
  onUpdatePropertyStatus,
  onDeleteProperty,
  onUpdateLeadStatus,
  onUpdateLeadAdvisor,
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
        affiliates={affiliates}
        payoutHistory={payoutHistory}
        onAddProperty={onAddProperty}
        onUpdatePropertyStatus={onUpdatePropertyStatus}
        onDeleteProperty={onDeleteProperty}
        onUpdateLeadStatus={onUpdateLeadStatus}
        onUpdateLeadAdvisor={onUpdateLeadAdvisor}
        onUpdateAffiliateTier={onUpdateAffiliateTier}
        onApprovePayout={onApprovePayout}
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
