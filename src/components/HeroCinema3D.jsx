import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

const CLOUD_VERTEX_SHADER = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const SKY_CLOUD_FRAGMENT_SHADER = `
  uniform float uTime;
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.52;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 2.03 + vec2(1.7, 9.2);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = vUv;

    // Warp coordinates for realistic billowing cumulus clouds rolling across the peaks
    vec2 q = vec2(
      fbm(uv * vec2(2.6, 3.8) + vec2(-uTime * 0.042, uTime * 0.008)),
      fbm(uv * vec2(2.4, 3.6) + vec2(-uTime * 0.032 + 4.2, -uTime * 0.006))
    );

    float n = fbm(uv * vec2(3.1, 4.4) + q * 0.95 + vec2(-uTime * 0.068, 0.0));
    float wisp = fbm(uv * vec2(5.4, 6.2) + vec2(-uTime * 0.105, uTime * 0.012));
    float density = smoothstep(0.36, 0.78, n * 0.78 + wisp * 0.28);

    // Keep right-side luxury villa facade crisp while clouds roll over sky & mountain ridges
    float villaClear = smoothstep(0.52, 0.76, uv.x) * (1.0 - smoothstep(0.62, 0.84, uv.y));
    float horizonMask = smoothstep(0.30, 0.60, uv.y) * (1.0 - smoothstep(0.95, 1.0, uv.y));
    float alpha = density * horizonMask * (1.0 - villaClear * 0.82) * 0.62;

    // Warm golden-hour sunlight from center-upper sky illuminating cloud tops
    float sunGlow = exp(-length((uv - vec2(0.46, 0.74)) * vec2(1.4, 2.2)) * 2.1);
    vec3 shadowCol = vec3(0.14, 0.24, 0.21);
    vec3 midCol = vec3(0.70, 0.78, 0.74);
    vec3 goldTop = vec3(0.99, 0.86, 0.62);

    vec3 col = mix(shadowCol, midCol, smoothstep(0.25, 0.72, n));
    col = mix(col, goldTop, clamp(sunGlow * 0.85 + smoothstep(0.56, 0.88, wisp) * 0.45, 0.0, 1.0));

    gl_FragColor = vec4(col, alpha);
  }
`;

const VALLEY_MIST_FRAGMENT_SHADER = `
  uniform float uTime;
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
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
    float a = 0.5;
    for (int i = 0; i < 3; i++) {
      v += a * noise(p);
      p = p * 2.05 + vec2(3.1, 1.4);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = vUv;

    // Silky mountain mist drifting swiftly through the pine gorge & valley
    float m1 = fbm(uv * vec2(2.8, 5.2) + vec2(-uTime * 0.095, sin(uTime * 0.14) * 0.04));
    float m2 = fbm(uv * vec2(4.6, 6.8) + vec2(-uTime * 0.145 + 5.1, 0.0));
    float cloud = smoothstep(0.38, 0.82, m1 * 0.65 + m2 * 0.42);

    // Concentrated in the valley band (left-center mountains + soft drift at bottom driveway)
    float valleyBand = smoothstep(0.04, 0.28, uv.y) * (1.0 - smoothstep(0.46, 0.68, uv.y));
    float leftValleyBoost = 1.0 - smoothstep(0.44, 0.78, uv.x) * 0.68;
    float lowDrivewayWisp = smoothstep(0.0, 0.16, uv.y) * (1.0 - smoothstep(0.16, 0.30, uv.y)) * 0.45;

    float alpha = cloud * (valleyBand * leftValleyBoost * 0.54 + lowDrivewayWisp * 0.32);

    vec3 mistTint = mix(vec3(0.62, 0.74, 0.69), vec3(0.95, 0.87, 0.70), smoothstep(0.35, 0.75, m2) * 0.55);
    gl_FragColor = vec4(mistTint, alpha);
  }
`;

const SUNBEAM_FRAGMENT_SHADER = `
  uniform float uTime;
  varying vec2 vUv;

  void main() {
    vec2 origin = vec2(0.42, 1.08);
    vec2 dir = vUv - origin;
    float angle = atan(dir.y, dir.x);
    float dist = length(dir);

    float ray1 = pow(max(0.0, sin(angle * 16.0 + uTime * 0.28)), 4.0);
    float ray2 = pow(max(0.0, sin(angle * 27.0 - uTime * 0.18 + 1.4)), 5.0);
    float rays = (ray1 * 0.6 + ray2 * 0.4);

    float falloff = smoothstep(1.25, 0.12, dist) * smoothstep(0.12, 0.65, vUv.y);
    float pulse = 0.78 + 0.22 * sin(uTime * 0.45);
    float alpha = rays * falloff * pulse * 0.15;

    gl_FragColor = vec4(0.98, 0.86, 0.58, alpha);
  }
`;

function createSoftGlowTexture(innerRgba, outerRgba) {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  const g = ctx.createRadialGradient(64, 64, 2, 64, 64, 62);
  g.addColorStop(0, innerRgba);
  g.addColorStop(0.45, outerRgba);
  g.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Full-bleed real-time Three.js WebGL Hero Cinema Backdrop.
 * Combines 3D curved perspective villa stage, multi-deck real-time GLSL moving clouds & valley mist,
 * animated golden sunbeams, living interior warm glow, and 3D drifting alpine motes.
 */
export function HeroCinema3D() {
  const hostRef = useRef(null);
  const [fallback, setFallback] = useState(false);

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
        alpha: false,
        powerPreference: 'high-performance',
      });
    } catch {
      setFallback(true);
      return undefined;
    }

    const isMobile =
      typeof window !== 'undefined' &&
      (window.innerWidth <= 768 || window.matchMedia('(pointer: coarse)').matches);

    renderer.setPixelRatio(isMobile ? 1 : Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.04;
    renderer.setClearColor('#071f19', 1);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 16 / 9, 0.1, 40);
    camera.position.set(0, 0, 7.6);

    const stageGroup = new THREE.Group();
    scene.add(stageGroup);

    // 1. Gently curved 3D backdrop plane with high-res Nathia Gali luxury villa photography
    const BASE_W = 16;
    const BASE_H = 9;
    const bgGeo = new THREE.PlaneGeometry(BASE_W, BASE_H, isMobile ? 12 : 24, isMobile ? 8 : 14);
    const posAttr = bgGeo.attributes.position;
    for (let i = 0; i < posAttr.count; i += 1) {
      const x = posAttr.getX(i);
      const y = posAttr.getY(i);
      // Subtle concave panoramic curvature for genuine 3D parallax depth
      const curveZ = -0.34 * ((x / (BASE_W * 0.5)) ** 2) - 0.12 * ((y / (BASE_H * 0.5)) ** 2);
      posAttr.setZ(i, curveZ);
    }
    bgGeo.computeVertexNormals();

    const loader = new THREE.TextureLoader();
    const bgTexture = loader.load('/images/hero-villa.jpg');
    bgTexture.colorSpace = THREE.SRGBColorSpace;
    bgTexture.minFilter = THREE.LinearFilter;
    bgTexture.magFilter = THREE.LinearFilter;

    const bgMat = new THREE.MeshBasicMaterial({ map: bgTexture });
    const bgMesh = new THREE.Mesh(bgGeo, bgMat);
    stageGroup.add(bgMesh);

    // 2. Real-time GLSL Volumetric Sky Clouds Deck (moving cumulus clouds)
    const skyUniforms = { uTime: { value: 0 } };
    const skyGeo = new THREE.PlaneGeometry(BASE_W, BASE_H, 1, 1);
    const skyMat = new THREE.ShaderMaterial({
      uniforms: skyUniforms,
      vertexShader: CLOUD_VERTEX_SHADER,
      fragmentShader: SKY_CLOUD_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
    });
    const skyMesh = new THREE.Mesh(skyGeo, skyMat);
    skyMesh.position.z = 0.38;
    stageGroup.add(skyMesh);

    // 3. Real-time GLSL Rolling Valley Mist Deck (clouds drifting through pine gorge)
    const mistUniforms = { uTime: { value: 0 } };
    const mistGeo = new THREE.PlaneGeometry(BASE_W, BASE_H, 1, 1);
    const mistMat = new THREE.ShaderMaterial({
      uniforms: mistUniforms,
      vertexShader: CLOUD_VERTEX_SHADER,
      fragmentShader: VALLEY_MIST_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
    });
    const mistMesh = new THREE.Mesh(mistGeo, mistMat);
    mistMesh.position.z = 0.72;
    stageGroup.add(mistMesh);

    // 4. Real-time Golden Crepuscular Sunbeams
    const beamUniforms = { uTime: { value: 0 } };
    const beamGeo = new THREE.PlaneGeometry(BASE_W, BASE_H, 1, 1);
    const beamMat = new THREE.ShaderMaterial({
      uniforms: beamUniforms,
      vertexShader: CLOUD_VERTEX_SHADER,
      fragmentShader: SUNBEAM_FRAGMENT_SHADER,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const beamMesh = new THREE.Mesh(beamGeo, beamMat);
    beamMesh.position.z = 0.92;
    stageGroup.add(beamMesh);

    // 5. Subtle living warm architectural glow pulsing softly over villa glass & driveway
    const warmGlowTex = createSoftGlowTexture('rgba(255, 212, 128, 0.36)', 'rgba(240, 178, 84, 0.12)');
    const glowMat1 = new THREE.SpriteMaterial({
      map: warmGlowTex,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      opacity: 0.45,
    });
    const villaGlow = new THREE.Sprite(glowMat1);
    villaGlow.position.set(2.95, 0.55, 0.55);
    villaGlow.scale.set(4.8, 3.2, 1);
    stageGroup.add(villaGlow);

    const glowMat2 = new THREE.SpriteMaterial({
      map: warmGlowTex,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      opacity: 0.3,
    });
    const drivewayGlow = new THREE.Sprite(glowMat2);
    drivewayGlow.position.set(3.4, -1.65, 0.6);
    drivewayGlow.scale.set(4.2, 1.9, 1);
    stageGroup.add(drivewayGlow);

    // 6. 3D Floating Golden Alpine Motes
    const moteTex = createSoftGlowTexture('rgba(255, 240, 198, 0.95)', 'rgba(220, 193, 138, 0.25)');
    const MOTE_COUNT = isMobile ? 38 : 80;
    const motePositions = new Float32Array(MOTE_COUNT * 3);
    const moteSpeeds = new Float32Array(MOTE_COUNT);
    for (let i = 0; i < MOTE_COUNT; i += 1) {
      motePositions[i * 3] = (Math.random() - 0.5) * 14.5;
      motePositions[i * 3 + 1] = (Math.random() - 0.5) * 7.8;
      motePositions[i * 3 + 2] = 1.0 + Math.random() * 2.2;
      moteSpeeds[i] = 0.14 + Math.random() * 0.28;
    }
    const moteGeo = new THREE.BufferGeometry();
    moteGeo.setAttribute('position', new THREE.BufferAttribute(motePositions, 3));
    const moteMat = new THREE.PointsMaterial({
      map: moteTex,
      size: 0.15,
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const motes = new THREE.Points(moteGeo, moteMat);
    scene.add(motes);

    // Fit stage cleanly to cover viewport at any aspect ratio with headroom for 3D parallax
    const updateSize = () => {
      if (!container) return;
      const w = Math.max(container.clientWidth, 1);
      const h = Math.max(container.clientHeight, 1);
      const aspect = w / h;
      camera.aspect = aspect;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);

      const vFovRad = THREE.MathUtils.degToRad(camera.fov);
      const visibleH = 2 * Math.tan(vFovRad / 2) * camera.position.z;
      const visibleW = visibleH * aspect;
      const coverScale = Math.max(visibleW / BASE_W, visibleH / BASE_H) * 1.12;
      stageGroup.scale.set(coverScale, coverScale, 1);
    };
    updateSize();

    const ro = new ResizeObserver(updateSize);
    ro.observe(container);

    const pointer = { tx: 0, ty: 0, cx: 0, cy: 0 };
    const onPointerMove = (e) => {
      if (isMobile) return;
      pointer.tx = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
      pointer.ty = (e.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
    };
    if (!isMobile) {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
    }

    const clock = new THREE.Clock();
    let rafId = 0;
    let isVisible = true;
    let lastFrameTime = 0;
    const minFrameMs = isMobile ? 28 : 0; // ~36fps cap on phone GPUs for silky cool performance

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

      const dt = Math.min(clock.getDelta(), 0.05);
      const t = clock.elapsedTime;

      if (!prefersReduced) {
        skyUniforms.uTime.value = t;
        mistUniforms.uTime.value = t;
        beamUniforms.uTime.value = t;

        // Smooth 3D drone drift + pointer look-around
        pointer.cx += (pointer.tx - pointer.cx) * 0.04;
        pointer.cy += (pointer.ty - pointer.cy) * 0.04;

        camera.position.x = Math.sin(t * 0.16) * 0.28 + pointer.cx * 0.38;
        camera.position.y = Math.cos(t * 0.13) * 0.14 - pointer.cy * 0.22;
        camera.position.z = 7.45 + Math.sin(t * 0.19) * 0.22;
        camera.lookAt(pointer.cx * 0.12, -pointer.cy * 0.08, 0);

        // Gentle warm interior flicker
        glowMat1.opacity = 0.42 + Math.sin(t * 1.8) * 0.06 + Math.sin(t * 3.1) * 0.03;
        glowMat2.opacity = 0.28 + Math.cos(t * 1.3) * 0.05;

        // Drift 3D golden dust motes right & slightly upward
        const arr = moteGeo.attributes.position.array;
        for (let i = 0; i < MOTE_COUNT; i += 1) {
          arr[i * 3] += moteSpeeds[i] * dt;
          arr[i * 3 + 1] += Math.sin(t * 0.7 + i) * 0.05 * dt;
          if (arr[i * 3] > 7.5) arr[i * 3] = -7.5;
        }
        moteGeo.attributes.position.needsUpdate = true;
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      bgGeo.dispose();
      bgMat.dispose();
      bgTexture.dispose();
      skyGeo.dispose();
      skyMat.dispose();
      mistGeo.dispose();
      mistMat.dispose();
      beamGeo.dispose();
      beamMat.dispose();
      warmGlowTex.dispose();
      glowMat1.dispose();
      glowMat2.dispose();
      moteTex.dispose();
      moteGeo.dispose();
      moteMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (fallback) {
    return (
      <div className="hero-cinema-fallback" aria-hidden="true">
        <div className="hero-image" />
        <div className="hero-css-clouds hero-css-clouds-a" />
        <div className="hero-css-clouds hero-css-clouds-b" />
      </div>
    );
  }

  return <div ref={hostRef} className="hero-cinema-3d" aria-hidden="true" />;
}
