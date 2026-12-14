import * as THREE from 'three';

// A faceted brand-red crystal inside a fine wire shell, with an orbiting ring of points.
// It follows the mouse, can be dragged to spin, and pauses when off-screen.
export function mountHero3D(host) {
  const small = host.clientWidth < 420;
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, small ? 1.5 : 2));
  renderer.setSize(host.clientWidth, host.clientHeight, false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  host.appendChild(renderer.domElement);
  renderer.domElement.setAttribute('aria-hidden', 'true');

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
  camera.position.set(0, 0, 7.2);

  const group = new THREE.Group();
  scene.add(group);

  const core = new THREE.Mesh(
    new THREE.IcosahedronGeometry(1.35, 1),
    new THREE.MeshStandardMaterial({ color: 0xbb1a1a, roughness: 0.28, metalness: 0.35, flatShading: true }),
  );
  group.add(core);

  const shell = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(2.05, 1)),
    new THREE.LineBasicMaterial({ color: 0xe5483f, transparent: true, opacity: 0.35 }),
  );
  group.add(shell);

  const ringGeo = new THREE.BufferGeometry();
  const N = 220;
  const pos = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) {
    const a = (i / N) * Math.PI * 2;
    const r = 2.7 + (Math.random() - 0.5) * 0.25;
    pos[i * 3] = Math.cos(a) * r;
    pos[i * 3 + 1] = (Math.random() - 0.5) * 0.12;
    pos[i * 3 + 2] = Math.sin(a) * r;
  }
  ringGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const ring = new THREE.Points(ringGeo, new THREE.PointsMaterial({ color: 0xffffff, size: 0.035, transparent: true, opacity: 0.75 }));
  ring.rotation.x = 0.42;
  ring.rotation.z = -0.18;
  scene.add(ring);

  scene.add(new THREE.AmbientLight(0xffffff, 0.45));
  const key = new THREE.DirectionalLight(0xffffff, 2.4);
  key.position.set(3, 4, 5);
  scene.add(key);
  const rim = new THREE.PointLight(0xe5483f, 30, 20);
  rim.position.set(-4, -2, 2);
  scene.add(rim);

  // Interaction state
  let tx = 0, ty = 0;          // mouse target tilt
  let vx = 0, vy = 0.004;      // drag velocity (spin)
  let dragging = false, lx = 0, ly = 0;

  const onMove = (e) => {
    const r = host.getBoundingClientRect();
    tx = ((e.clientY - r.top) / r.height - 0.5) * 0.6;
    ty = ((e.clientX - r.left) / r.width - 0.5) * 0.8;
  };
  window.addEventListener('pointermove', onMove, { passive: true });

  host.addEventListener('pointerdown', (e) => { dragging = true; lx = e.clientX; ly = e.clientY; host.setPointerCapture(e.pointerId); });
  host.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    vy = (e.clientX - lx) * 0.004;
    vx = (e.clientY - ly) * 0.004;
    lx = e.clientX; ly = e.clientY;
  });
  const end = () => { dragging = false; };
  host.addEventListener('pointerup', end);
  host.addEventListener('pointercancel', end);

  const resize = () => {
    const w = host.clientWidth, h = host.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  new ResizeObserver(resize).observe(host);
  resize();

  let visible = true;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(host);

  // Fade in
  renderer.domElement.style.opacity = '0';
  renderer.domElement.style.transition = 'opacity 1.2s ease';
  requestAnimationFrame(() => { renderer.domElement.style.opacity = '1'; });

  const t0 = performance.now();
  const tick = () => {
    requestAnimationFrame(tick);
    if (!visible || document.hidden) return;
    const t = (performance.now() - t0) / 1000;
    if (!dragging) { vx *= 0.95; vy += (0.004 - vy) * 0.03; }
    core.rotation.y += vy; core.rotation.x += vx;
    shell.rotation.y -= vy * 0.6; shell.rotation.x -= vx * 0.6;
    group.rotation.x += (tx - group.rotation.x) * 0.05;
    group.rotation.y += (ty - group.rotation.y) * 0.05;
    group.position.y = Math.sin(t * 0.9) * 0.08;
    ring.rotation.y = t * 0.12;
    renderer.render(scene, camera);
  };
  tick();
}
