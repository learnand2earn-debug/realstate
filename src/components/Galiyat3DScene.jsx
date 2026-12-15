import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { MapPin } from 'lucide-react';
import { map3DPins } from '../data/siteData';

const PLANE_W = 5.6;
const PLANE_H = 4.2;

/**
 * UV coordinates aligned to the four mountain hubs on the photorealistic Galiyat 3D island.
 */
export const MAP_3D_COORDS = {
  'nathia-gali': { u: 0.3, v: 0.54, rotY: 0.22, rotX: 0.08 },
  ayubia: { u: 0.5, v: 0.72, rotY: 0.0, rotX: 0.14 },
  'dunga-gali': { u: 0.68, v: 0.6, rotY: -0.22, rotX: 0.1 },
  'changla-gali': { u: 0.62, v: 0.4, rotY: -0.14, rotX: -0.06 },
};

const MIST_VERT = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const MIST_FRAG = `
  uniform float uTime;
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.52;
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = p * 2.04 + vec2(2.3, 1.7);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = vUv;
    float radial = 1.0 - smoothstep(0.18, 0.52, length((uv - vec2(0.5, 0.48)) * vec2(1.0, 1.18)));
    float n1 = fbm(uv * vec2(3.4, 4.2) + vec2(-uTime * 0.09, uTime * 0.02));
    float n2 = fbm(uv * vec2(5.6, 5.4) + vec2(-uTime * 0.14 + 3.1, -uTime * 0.015));
    float cloud = smoothstep(0.46, 0.84, n1 * 0.62 + n2 * 0.45);
    float alpha = cloud * radial * 0.36;
    vec3 col = mix(vec3(0.76, 0.86, 0.82), vec3(0.98, 0.89, 0.72), smoothstep(0.45, 0.8, n2) * 0.5);
    gl_FragColor = vec4(col, alpha);
  }
`;

function createSoftMoteTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  const g = ctx.createRadialGradient(32, 32, 1, 32, 32, 30);
  g.addColorStop(0, 'rgba(255, 240, 200, 0.95)');
  g.addColorStop(0.5, 'rgba(220, 193, 138, 0.35)');
  g.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Photorealistic 3D Relief Galiyat Island Diorama powered by Three.js WebGL.
 * Maps the high-resolution aerial 3D Galiyat island photography onto a depth-displaced
 * 3D mesh with real-time drifting mist clouds, glowing 3D gold pin beacons, floating motes,
 * smooth pointer-drag 3D orbit/tilt, zoom, and live 3D-projected location pins.
 */
export function Galiyat3DScene({
  mode = 'card',
  activePinId = 'nathia-gali',
  zoom = 1,
  autoRotate = true,
  resetTrigger = 0,
  onSelectPin,
  onHoverPin,
}) {
  const hostRef = useRef(null);
  const pinRefs = useRef({});
  const stateRef = useRef({
    rotY: 0.06,
    rotX: 0.08,
    targetRotY: 0.06,
    targetRotX: 0.08,
    distance: mode === 'modal' ? 4.45 : 5.35,
    targetDistance: mode === 'modal' ? 4.45 : 5.35,
    dragging: false,
    lastX: 0,
    lastY: 0,
    autoRotate,
  });
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const baseDist = mode === 'modal' ? 4.45 : 5.35;
    stateRef.current.targetDistance = THREE.MathUtils.clamp(baseDist / (zoom || 1), 2.9, 6.4);
    stateRef.current.autoRotate = autoRotate;
  }, [zoom, autoRotate, mode]);

  useEffect(() => {
    const coord = MAP_3D_COORDS[activePinId];
    if (!coord || mode !== 'modal') return;
    stateRef.current.targetRotY = coord.rotY;
    stateRef.current.targetRotX = coord.rotX;
  }, [activePinId, mode]);

  useEffect(() => {
    if (!resetTrigger) return;
    stateRef.current.targetRotY = 0.06;
    stateRef.current.targetRotX = 0.08;
    stateRef.current.targetDistance = mode === 'modal' ? 4.45 : 5.35;
  }, [resetTrigger, mode]);

  useEffect(() => {
    const container = hostRef.current;
    if (!container) return undefined;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return undefined;
    }

    const isMobile =
      typeof window !== 'undefined' &&
      (window.innerWidth <= 768 || window.matchMedia('(pointer: coarse)').matches);

    renderer.setPixelRatio(isMobile ? 1 : Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      mode === 'modal' ? 38 : 40,
      Math.max(container.clientWidth, 1) / Math.max(container.clientHeight, 1),
      0.1,
      30
    );
    camera.position.set(0, 0, stateRef.current.distance);

    const hemiLight = new THREE.HemisphereLight('#d6eee2', '#071c15', 1.45);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight('#ffefc6', 1.35);
    keyLight.position.set(3.2, 4.4, 5.2);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight('#dcc18a', 1.6, 12);
    rimLight.position.set(-3.2, 1.8, 3.4);
    scene.add(rimLight);

    const dioramaGroup = new THREE.Group();
    scene.add(dioramaGroup);

    // High-resolution relief mesh sculpted in 3D Z-depth from /images/galiyat-3d-map.jpg
    const reliefGeo = new THREE.PlaneGeometry(PLANE_W, PLANE_H, isMobile ? 36 : 64, isMobile ? 28 : 48);
    const loader = new THREE.TextureLoader();

    // Soft radial mask so the island blends seamlessly into the dark emerald card
    const maskCanvas = document.createElement('canvas');
    maskCanvas.width = 256;
    maskCanvas.height = 256;
    const mctx = maskCanvas.getContext('2d');
    const mg = mctx.createRadialGradient(128, 128, 66, 128, 128, 126);
    mg.addColorStop(0, '#ffffff');
    mg.addColorStop(0.78, '#e8e8e8');
    mg.addColorStop(1, '#000000');
    mctx.fillStyle = mg;
    mctx.fillRect(0, 0, 256, 256);
    const alphaMaskTex = new THREE.CanvasTexture(maskCanvas);

    // Compute default smooth 3D relief dome immediately while texture loads
    const applyDefaultRelief = () => {
      const pos = reliefGeo.attributes.position;
      const uv = reliefGeo.attributes.uv;
      for (let i = 0; i < pos.count; i += 1) {
        const u = uv.getX(i);
        const v = uv.getY(i);
        const dx = (u - 0.5) * 2.1;
        const dy = (v - 0.52) * 2.1;
        const d2 = dx * dx + dy * dy;
        const dome = Math.exp(-d2 * 1.45) * 0.42;
        pos.setZ(i, dome);
      }
      pos.needsUpdate = true;
      reliefGeo.computeVertexNormals();
    };
    applyDefaultRelief();

    const mapTexture = loader.load('/images/galiyat-3d-map.jpg', (tex) => {
      try {
        const img = tex.image;
        const sampleCanvas = document.createElement('canvas');
        const sw = 128;
        const sh = 96;
        sampleCanvas.width = sw;
        sampleCanvas.height = sh;
        const sctx = sampleCanvas.getContext('2d');
        sctx.drawImage(img, 0, 0, sw, sh);
        const data = sctx.getImageData(0, 0, sw, sh).data;

        const pos = reliefGeo.attributes.position;
        const uv = reliefGeo.attributes.uv;
        for (let i = 0; i < pos.count; i += 1) {
          const u = uv.getX(i);
          const v = uv.getY(i);
          const px = Math.min(sw - 1, Math.max(0, Math.floor(u * sw)));
          const py = Math.min(sh - 1, Math.max(0, Math.floor((1 - v) * sh)));
          const idx = (py * sw + px) * 4;
          const r = data[idx] / 255;
          const g = data[idx + 1] / 255;
          const b = data[idx + 2] / 255;
          const lum = 0.299 * r + 0.587 * g + 0.114 * b;
          const islandMask = THREE.MathUtils.smoothstep(lum, 0.055, 0.18);
          const dx = (u - 0.5) * 2.05;
          const dy = (v - 0.54) * 2.05;
          const dome = Math.exp(-(dx * dx + dy * dy) * 1.35) * 0.38;
          const z = islandMask * (0.14 + dome + lum * 0.44);
          pos.setZ(i, z);
        }
        pos.needsUpdate = true;
        reliefGeo.computeVertexNormals();
      } catch {
        // Keep smooth default 3D dome if pixel sampling is blocked
      }
    });
    mapTexture.colorSpace = THREE.SRGBColorSpace;
    mapTexture.anisotropy = 4;

    const reliefMat = new THREE.MeshStandardMaterial({
      map: mapTexture,
      alphaMap: alphaMaskTex,
      transparent: true,
      roughness: 0.72,
      metalness: 0.08,
    });
    const reliefMesh = new THREE.Mesh(reliefGeo, reliefMat);
    dioramaGroup.add(reliefMesh);

    // Real-time moving volumetric mist/clouds floating over the photorealistic 3D island
    const mistUniforms = { uTime: { value: 0 } };
    const mistGeo = new THREE.PlaneGeometry(PLANE_W * 0.96, PLANE_H * 0.96, 1, 1);
    const mistMat = new THREE.ShaderMaterial({
      uniforms: mistUniforms,
      vertexShader: MIST_VERT,
      fragmentShader: MIST_FRAG,
      transparent: true,
      depthWrite: false,
    });
    const mistMesh = new THREE.Mesh(mistGeo, mistMat);
    mistMesh.position.z = 0.54;
    dioramaGroup.add(mistMesh);

    // Glowing 3D golden pins, vertical light shafts, and surface pulse rings
    const beaconGeo = new THREE.CylinderGeometry(0.012, 0.022, 0.34, 8);
    beaconGeo.rotateX(Math.PI / 2);
    beaconGeo.translate(0, 0, 0.17);
    const beaconMat = new THREE.MeshStandardMaterial({
      color: '#f7e4b6',
      emissive: '#dcc18a',
      emissiveIntensity: 1.7,
      roughness: 0.2,
    });
    const ringGeo = new THREE.RingGeometry(0.055, 0.095, 24);
    const ringMat = new THREE.MeshBasicMaterial({
      color: '#f0d9a7',
      transparent: true,
      opacity: 0.82,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const pinWorldAnchors = map3DPins.map((pin) => {
      const coord = MAP_3D_COORDS[pin.id] || { u: 0.5, v: 0.5 };
      const x = (coord.u - 0.5) * PLANE_W;
      const y = (coord.v - 0.5) * PLANE_H;
      const z = 0.42;

      const beacon = new THREE.Mesh(beaconGeo, beaconMat);
      beacon.position.set(x, y, z);
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.position.set(x, y, z + 0.02);
      dioramaGroup.add(beacon, ring);

      return {
        id: pin.id,
        localPos: new THREE.Vector3(x, y, z + 0.34),
      };
    });

    // Floating champagne-gold ambient dust motes around the 3D island
    const moteTex = createSoftMoteTexture();
    const MOTE_COUNT = isMobile ? 18 : 42;
    const motePos = new Float32Array(MOTE_COUNT * 3);
    for (let i = 0; i < MOTE_COUNT; i += 1) {
      motePos[i * 3] = (Math.random() - 0.5) * 5.2;
      motePos[i * 3 + 1] = (Math.random() - 0.5) * 3.8;
      motePos[i * 3 + 2] = 0.3 + Math.random() * 0.9;
    }
    const moteGeo = new THREE.BufferGeometry();
    moteGeo.setAttribute('position', new THREE.BufferAttribute(motePos, 3));
    const moteMat = new THREE.PointsMaterial({
      map: moteTex,
      size: 0.14,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const motes = new THREE.Points(moteGeo, moteMat);
    dioramaGroup.add(motes);

    const updateSize = () => {
      if (!container) return;
      const w = Math.max(container.clientWidth, 1);
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    updateSize();

    const resizeObserver = new ResizeObserver(updateSize);
    resizeObserver.observe(container);

    const projVec = new THREE.Vector3();
    const clock = new THREE.Clock();
    let rafId = 0;
    let isVisible = true;
    let lastFrameTime = 0;
    const minFrameMs = isMobile ? 28 : 0;

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.01 }
    );
    io.observe(container);

    const animate = (now = 0) => {
      rafId = requestAnimationFrame(animate);
      if (document.hidden || !isVisible) return;
      if (minFrameMs > 0 && now - lastFrameTime < minFrameMs) return;
      lastFrameTime = now;
      const elapsed = clock.elapsedTime;
      const st = stateRef.current;

      if (!prefersReduced) {
        mistUniforms.uTime.value = elapsed;
        if (!st.dragging && st.autoRotate) {
          st.targetRotY = Math.sin(elapsed * 0.42) * 0.24;
          st.targetRotX = 0.06 + Math.cos(elapsed * 0.34) * 0.09;
        }
        dioramaGroup.position.y = Math.sin(elapsed * 0.9) * 0.05;
        motes.rotation.z = elapsed * 0.04;
      }

      st.rotY += (st.targetRotY - st.rotY) * 0.09;
      st.rotX += (st.targetRotX - st.rotX) * 0.09;
      st.distance += (st.targetDistance - st.distance) * 0.1;

      dioramaGroup.rotation.y = st.rotY;
      dioramaGroup.rotation.x = st.rotX;
      camera.position.z = st.distance;
      camera.lookAt(0, 0, 0);

      dioramaGroup.updateMatrixWorld();
      renderer.render(scene, camera);

      const w = container.clientWidth;
      const h = container.clientHeight;
      for (let i = 0; i < pinWorldAnchors.length; i += 1) {
        const anchor = pinWorldAnchors[i];
        const el = pinRefs.current[anchor.id];
        if (!el) continue;

        projVec.copy(anchor.localPos);
        dioramaGroup.localToWorld(projVec);
        projVec.project(camera);

        if (projVec.z > 1) {
          el.style.opacity = '0';
          el.style.pointerEvents = 'none';
        } else {
          const px = (projVec.x * 0.5 + 0.5) * w;
          const py = (-projVec.y * 0.5 + 0.5) * h;
          el.style.opacity = '1';
          el.style.pointerEvents = 'auto';
          el.style.transform = `translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0) translate(-50%, -100%)`;
        }
      }
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      io.disconnect();
      reliefGeo.dispose();
      reliefMat.dispose();
      mapTexture.dispose();
      alphaMaskTex.dispose();
      mistGeo.dispose();
      mistMat.dispose();
      beaconGeo.dispose();
      beaconMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      moteGeo.dispose();
      moteMat.dispose();
      moteTex.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [mode]);

  const handlePointerDown = (e) => {
    if (e.target.closest('.map3d-pin')) return;
    const st = stateRef.current;
    st.dragging = true;
    st.lastX = e.clientX;
    st.lastY = e.clientY;
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e) => {
    const st = stateRef.current;
    if (!st.dragging) return;
    const dx = e.clientX - st.lastX;
    const dy = e.clientY - st.lastY;
    st.lastX = e.clientX;
    st.lastY = e.clientY;
    st.targetRotY = THREE.MathUtils.clamp(st.targetRotY + dx * 0.007, -0.52, 0.52);
    st.targetRotX = THREE.MathUtils.clamp(st.targetRotX + dy * 0.005, -0.34, 0.38);
  };

  const handlePointerUp = (e) => {
    stateRef.current.dragging = false;
    e.currentTarget.releasePointerCapture?.(e.pointerId);
  };

  const handleWheel = (e) => {
    if (mode !== 'modal') return;
    e.preventDefault();
    const st = stateRef.current;
    st.targetDistance = THREE.MathUtils.clamp(st.targetDistance + e.deltaY * 0.003, 2.9, 6.2);
  };

  if (webglFailed) {
    return (
      <div className="map3d-fallback">
        <img
          src="/images/galiyat-3d-map.jpg"
          alt="Interactive 3D Galiyat Terrain Map — Nathia Gali, Ayubia, Dunga Gali, Changla Gali"
          className="map3d-island-img"
        />
        {map3DPins.map((pin) => {
          const isActive = activePinId === pin.id;
          return (
            <button
              key={pin.id}
              type="button"
              className={`map3d-pin ${mode === 'modal' ? 'map3d-pin-lg' : ''} ${isActive ? 'is-active' : ''}`}
              style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
              onMouseEnter={() => onHoverPin?.(pin.id)}
              onClick={() => onSelectPin?.(pin.id)}
            >
              <span className="map3d-pin-dot">
                <MapPin />
              </span>
              <span className="map3d-pin-label">{pin.name}</span>
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div
      className={`map3d-webgl-host ${mode === 'modal' ? 'is-modal' : 'is-card'}`}
      ref={hostRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onWheel={handleWheel}
      role="region"
      aria-label="Interactive photorealistic 3D Galiyat mountain diorama"
    >
      <div className="map3d-pins-overlay">
        {map3DPins.map((pin) => {
          const isActive = activePinId === pin.id;
          return (
            <button
              key={pin.id}
              ref={(el) => {
                pinRefs.current[pin.id] = el;
              }}
              type="button"
              className={`map3d-pin map3d-pin-3d ${mode === 'modal' ? 'map3d-pin-lg' : ''} ${
                isActive ? 'is-active' : ''
              }`}
              onMouseEnter={() => onHoverPin?.(pin.id)}
              onClick={(e) => {
                e.stopPropagation();
                onSelectPin?.(pin.id);
              }}
            >
              <span className="map3d-pin-dot">
                <MapPin />
              </span>
              <span className="map3d-pin-label">
                {pin.name}
                {isActive && mode === 'modal' ? ` • ${pin.elevation}` : ''}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
