import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  BedDouble,
  Bot,
  Compass,
  Facebook,
  Instagram,
  MapPin,
  Maximize2,
  MessageCircle,
  Mountain,
  RotateCcw,
  Send,
  Sparkles,
  X,
  Youtube,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { map3DPins } from '../data/siteData';

const ease = [0.22, 1, 0.36, 1];

export function SideSocialRail() {
  return (
    <motion.aside
      className="side-social-rail"
      aria-label="Follow W Holdings Galiyat Estates"
      initial={{ opacity: 0, x: -18 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.6, duration: 0.55, ease }}
    >
      <a
        href="https://facebook.com"
        target="_blank"
        rel="noreferrer"
        aria-label="Facebook"
        title="Facebook"
      >
        <Facebook />
      </a>
      <a
        href="https://youtube.com"
        target="_blank"
        rel="noreferrer"
        aria-label="YouTube"
        title="YouTube"
      >
        <Youtube />
      </a>
      <a
        href="https://instagram.com"
        target="_blank"
        rel="noreferrer"
        aria-label="Instagram"
        title="Instagram"
      >
        <Instagram />
      </a>
      <a
        href="https://x.com"
        target="_blank"
        rel="noreferrer"
        aria-label="X"
        title="X"
        className="rail-x-icon"
      >
        𝕏
      </a>
      <a
        href={`https://wa.me/923146801274?text=${encodeURIComponent(
          'Assalam-o-Alaikum, I would like details on Galiyat Estates properties.'
        )}`}
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp"
        title="WhatsApp"
      >
        <MessageCircle />
      </a>
    </motion.aside>
  );
}

export function Galiyat3DMapCard({ onOpen3DMap }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [hoveredPin, setHoveredPin] = useState('nathia-gali');

  const handleMove = (e) => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: y * -10, ry: x * 12 });
  };

  return (
    <div
      className="map3d-card"
      onMouseMove={handleMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
    >
      <motion.div
        className="map3d-stage"
        animate={{ rotateX: tilt.rx, rotateY: tilt.ry }}
        transition={{ type: 'spring', stiffness: 160, damping: 20 }}
      >
        <img
          src="/images/galiyat-3d-map.jpg"
          alt="Interactive 3D Galiyat Terrain Map — Nathia Gali, Ayubia, Dunga Gali, Changla Gali"
          className="map3d-island-img"
        />
        <div className="map3d-mist-glow" aria-hidden="true" />

        {map3DPins.map((pin) => {
          const isActive = hoveredPin === pin.id;
          return (
            <button
              key={pin.id}
              type="button"
              className={`map3d-pin ${isActive ? 'is-active' : ''}`}
              style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
              onMouseEnter={() => setHoveredPin(pin.id)}
              onClick={() => onOpen3DMap(pin.id)}
            >
              <span className="map3d-pin-dot">
                <MapPin />
              </span>
              <span className="map3d-pin-label">{pin.name}</span>
            </button>
          );
        })}
      </motion.div>

      <button
        type="button"
        className="map3d-open-btn"
        onClick={() => onOpen3DMap(hoveredPin)}
      >
        <Compass />
        <span>Explore Galiyat on 3D Map</span>
      </button>
    </div>
  );
}

export function Galiyat3DMapModal({
  initialPinId,
  properties,
  onClose,
  onOpenProperty,
  onFilterZone,
}) {
  const [selectedId, setSelectedId] = useState(initialPinId || 'nathia-gali');
  const [zoom, setZoom] = useState(1.05);
  const [tiltX, setTiltX] = useState(14);
  const [rotZ, setRotZ] = useState(0);

  const selectedPin = map3DPins.find((p) => p.id === selectedId) || map3DPins[0];
  const zoneProperties = properties.filter((p) =>
    p.location.toLowerCase().includes(selectedPin.name.toLowerCase())
  );

  return (
    <motion.div
      className="modal-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <motion.div
        className="modal map3d-modal"
        role="dialog"
        aria-modal="true"
        aria-label="Interactive 3D Galiyat Property Map"
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 18, scale: 0.97 }}
        transition={{ duration: 0.35, ease }}
      >
        <button type="button" className="modal-close" onClick={onClose} aria-label="Close 3D map">
          <X />
        </button>

        <div className="map3d-modal-grid">
          <div className="map3d-viewport">
            <div className="map3d-viewport-head">
              <div>
                <span className="map3d-kicker">Interactive 3D Terrain Explorer</span>
                <h2>Galiyat Mountain Corridor, Pakistan</h2>
              </div>
              <div className="map3d-controls">
                <button
                  type="button"
                  title="Zoom In"
                  onClick={() => setZoom((z) => Math.min(1.45, +(z + 0.12).toFixed(2)))}
                >
                  <ZoomIn />
                </button>
                <button
                  type="button"
                  title="Zoom Out"
                  onClick={() => setZoom((z) => Math.max(0.85, +(z - 0.12).toFixed(2)))}
                >
                  <ZoomOut />
                </button>
                <button
                  type="button"
                  title="Rotate Terrain"
                  onClick={() => setRotZ((r) => (r >= 10 ? -10 : r + 10))}
                >
                  <Compass />
                </button>
                <button
                  type="button"
                  title="Reset 3D View"
                  onClick={() => {
                    setZoom(1.05);
                    setTiltX(14);
                    setRotZ(0);
                  }}
                >
                  <RotateCcw />
                </button>
              </div>
            </div>

            <div className="map3d-canvas-wrap">
              <motion.div
                className="map3d-canvas"
                animate={{
                  scale: zoom,
                  rotateX: tiltX,
                  rotateZ: rotZ,
                }}
                transition={{ type: 'spring', stiffness: 120, damping: 20 }}
              >
                <img src="/images/galiyat-3d-map.jpg" alt="3D Galiyat terrain" />
                {map3DPins.map((pin) => {
                  const active = pin.id === selectedId;
                  return (
                    <button
                      key={pin.id}
                      type="button"
                      className={`map3d-pin map3d-pin-lg ${active ? 'is-active' : ''}`}
                      style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
                      onClick={() => setSelectedId(pin.id)}
                    >
                      <span className="map3d-pin-dot">
                        <MapPin />
                      </span>
                      <span className="map3d-pin-label">{pin.name}</span>
                    </button>
                  );
                })}
              </motion.div>
            </div>

            <div className="map3d-zone-tabs">
              {map3DPins.map((pin) => (
                <button
                  key={pin.id}
                  type="button"
                  className={pin.id === selectedId ? 'active' : ''}
                  onClick={() => setSelectedId(pin.id)}
                >
                  <MapPin /> {pin.name}
                </button>
              ))}
            </div>
          </div>

          <div className="map3d-sidebar">
            <div className="map3d-zone-preview">
              <img src={selectedPin.image} alt={selectedPin.name} />
              <span className="map3d-elev-pill">
                <Mountain /> {selectedPin.elevation}
              </span>
            </div>
            <h3>{selectedPin.name}, Pakistan</h3>
            <p className="map3d-zone-summary">{selectedPin.summary}</p>
            <div className="map3d-zone-meta">
              <div>
                <span>Avg. Valuation</span>
                <strong>{selectedPin.avgPrice}</strong>
              </div>
              <div>
                <span>Active Estates</span>
                <strong>{zoneProperties.length} Listed</strong>
              </div>
            </div>

            <div className="map3d-listings">
              <h4>Available in {selectedPin.name}</h4>
              {zoneProperties.length > 0 ? (
                zoneProperties.map((prop) => (
                  <button
                    key={prop.id}
                    type="button"
                    className="map3d-listing-item"
                    onClick={() => {
                      onClose();
                      onOpenProperty(prop);
                    }}
                  >
                    <img src={prop.image} alt={prop.title} />
                    <div>
                      <strong>{prop.title}</strong>
                      <span>
                        <BedDouble /> {prop.beds} Beds • <Maximize2 /> {prop.area}
                      </span>
                      <em>{prop.priceLabel}</em>
                    </div>
                    <ArrowRight />
                  </button>
                ))
              ) : (
                <p className="map3d-empty">Contact our hill desk for off-market listings in this zone.</p>
              )}
            </div>

            <button
              type="button"
              className="button button-gold"
              style={{ width: '100%', marginTop: 'auto' }}
              onClick={() => {
                onClose();
                onFilterZone(selectedPin.name);
              }}
            >
              Browse All {selectedPin.name} Listings <ArrowRight />
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function ConciergeChatWidget({ properties, onOpenProperty, onOpenConsultation }) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'bot',
      text: 'Assalam-o-Alaikum! Welcome to W Holdings • Galiyat Estates. Ask me about Nathia Gali villas, Dunga Gali cottages, Ayubia houses, PKR prices, or GDA title verification.',
    },
  ]);

  const replyFor = (query) => {
    const q = query.toLowerCase();
    if (q.includes('dunga') || q.includes('cottage') || q.includes('18') || q.includes('budget')) {
      const prop = properties.find((p) => p.location.toLowerCase().includes('dunga')) || properties[1];
      return {
        text: `In Dunga Gali, our signature "${prop.title}" is available at ${prop.priceLabel} (${prop.beds} Beds, ${prop.area}). Would you like to inspect its full dossier or schedule a site tour?`,
        property: prop,
      };
    }
    if (q.includes('ayubia') || q.includes('32')) {
      const prop = properties.find((p) => p.location.toLowerCase().includes('ayubia')) || properties[2];
      return {
        text: `In Ayubia, we represent "${prop.title}" listed at ${prop.priceLabel} (${prop.beds} Beds, ${prop.area}) overlooking the pine park.`,
        property: prop,
      };
    }
    if (q.includes('gda') || q.includes('legal') || q.includes('title') || q.includes('noc')) {
      return {
        text: 'Every W Holdings property undergoes certified Fard & Khasra boundary verification, GDA building NOC review, and protected milestone escrow before transfer.',
      };
    }
    if (q.includes('tour') || q.includes('visit') || q.includes('book') || q.includes('call')) {
      return {
        text: 'We arrange both private in-person tours from our Governor House Road, Nathia Gali office and live 4K video walkthroughs for overseas buyers.',
        showConsult: true,
      };
    }
    const prop = properties[0];
    return {
      text: `Our flagship Nathia Gali listing is "${prop.title}" at ${prop.priceLabel} (${prop.beds} Beds • ${prop.baths} Baths • ${prop.area}). We also have cottages in Dunga Gali starting from PKR 18,000,000 and houses in Ayubia from PKR 32,000,000.`,
      property: prop,
    };
  };

  const sendMessage = (text) => {
    const clean = text.trim();
    if (!clean) return;
    const userMsg = { id: Date.now(), sender: 'user', text: clean };
    const answer = replyFor(clean);
    const botMsg = {
      id: Date.now() + 1,
      sender: 'bot',
      text: answer.text,
      property: answer.property,
      showConsult: answer.showConsult,
    };
    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput('');
  };

  return (
    <>
      <motion.button
        type="button"
        className="concierge-float-btn"
        aria-label="Open Galiyat Property Concierge"
        onClick={() => setOpen((v) => !v)}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.9, duration: 0.4, ease }}
        whileHover={{ scale: 1.06, y: -2 }}
        whileTap={{ scale: 0.94 }}
      >
        {open ? <X /> : <Bot />}
        <span>{open ? 'Close' : 'AI Property Agent'}</span>
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="concierge-drawer"
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.28, ease }}
          >
            <div className="concierge-head">
              <div className="concierge-head-id">
                <span className="concierge-avatar">
                  <Sparkles />
                </span>
                <div>
                  <strong>Galiyat Property Assistant</strong>
                  <small>Online • Nathia Gali Advisory Desk</small>
                </div>
              </div>
              <button type="button" onClick={() => setOpen(false)} aria-label="Close chat">
                <X />
              </button>
            </div>

            <div className="concierge-body">
              {messages.map((m) => (
                <div key={m.id} className={`concierge-msg is-${m.sender}`}>
                  <p>{m.text}</p>
                  {m.property && (
                    <button
                      type="button"
                      className="concierge-prop-pill"
                      onClick={() => {
                        setOpen(false);
                        onOpenProperty(m.property);
                      }}
                    >
                      <img src={m.property.image} alt={m.property.title} />
                      <div>
                        <strong>{m.property.title}</strong>
                        <span>{m.property.priceLabel}</span>
                      </div>
                      <ArrowRight />
                    </button>
                  )}
                  {m.showConsult && (
                    <button
                      type="button"
                      className="button button-gold"
                      style={{ marginTop: '8px', minHeight: '32px', fontSize: '11px' }}
                      onClick={() => {
                        setOpen(false);
                        onOpenConsultation('Private Galiyat Viewing');
                      }}
                    >
                      Schedule Site Visit
                    </button>
                  )}
                </div>
              ))}
            </div>

            <div className="concierge-quick-chips">
              {['Nathia Gali Villa', 'Dunga Gali Cottage', 'Ayubia House', 'GDA Verification'].map(
                (chip) => (
                  <button key={chip} type="button" onClick={() => sendMessage(chip)}>
                    {chip}
                  </button>
                )
              )}
            </div>

            <form
              className="concierge-form"
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage(input);
              }}
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about prices, locations, or tours..."
              />
              <button type="submit" aria-label="Send message">
                <Send />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
