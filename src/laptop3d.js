import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

// A procedural keyboard texture keeps key legends sharp without loading another font or model.
function keyboardTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 1650;
  canvas.height = 660;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#0a0e19';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const rows = [
    ['esc', 'F1', 'F2', 'F3', 'F4', 'F5', 'F6', 'F7', 'F8', 'F9', 'F10', 'F11', 'F12', '◉'],
    ['~', ...'1234567890-=', 'delete'],
    ['tab', ...'QWERTYUIOP[]', '|'],
    ['caps', ...'ASDFGHJKL', ';', "'", 'return'],
    ['shift', ...'ZXCVBNM,./', 'shift'],
    ['fn', 'ctrl', 'alt', '⌘', ' ', '⌘', 'alt', '←', '↕', '→'],
  ];
  rows.forEach((row, i) => {
    const units = row.map(key => key === ' ' ? 5.6 : key === 'shift' ? 2.1 : key.length > 3 ? 1.65 : 1);
    const unit = 1640 / units.reduce((s, u) => s + u, 0);
    let x = 5;
    row.forEach((key, j) => {
      const w = unit * units[j];
      const y = i * 110;
      ctx.beginPath();
      ctx.roundRect(x + 5, y + 7, w - 10, 95, 13);
      ctx.fillStyle = '#1b2130';
      ctx.fill();
      ctx.strokeStyle = '#49536a';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = '#e0e7fa';
      ctx.font = (key.length > 1 ? '21px' : '30px') + ' sans-serif';
      ctx.fillText(key, x + w / 2, y + 52);
      x += w;
    });
  });
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

export function mountLaptop(canvas, ready, failed) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(21, 1, .1, 30);
  camera.position.set(0, 2.42, 9.4);
  camera.lookAt(0, 0, 0);

  const metal = (color, metalness = .5, roughness = .29) =>
    new THREE.MeshStandardMaterial({ color, metalness, roughness });
  const finish = metal(0x606c81, .56);
  const rim = metal(0xc5cee0, .46, .19);
  const dark = metal(0x121829, .28, .42);
  const glass = metal(0x0a0d14, .16, .32);
  const keys = keyboardTexture();
  const device = new THREE.Group();
  scene.add(device);

  function add(parent, geometry, material, x, y, z) {
    const m = new THREE.Mesh(geometry, material);
    m.position.set(x, y, z);
    parent.add(m);
    return m;
  }
  function box(parent, dims, radius, material, ...pos) {
    return add(parent, new RoundedBoxGeometry(...dims, 3, radius), material, ...pos);
  }

  // The base rotates around its centre. The lid rotates independently around the hinge.
  box(device, [3.38, .11, 2.23], .052, finish, 0, -.97, 0);
  box(device, [3.36, .022, 2.21], .01, rim, 0, -.92, 0);
  box(device, [3.34, .014, 2.19], .007, finish, 0, -.911, 0);
  box(device, [2.99, .035, 1.16], .015, dark, 0, -.904, -.337);
  const keyBed = add(device, new THREE.PlaneGeometry(2.97, 1.14),
    new THREE.MeshBasicMaterial({ map: keys }), 0, -.885, -.337);
  keyBed.rotation.x = -Math.PI / 2;
  box(device, [1.38, .009, .712], .004, dark, 0, -.905, .638);
  box(device, [1.365, .009, .696], .004, metal(0x5c697f, .47, .36), 0, -.901, .638);
  box(device, [.65, .02, .018], .009, dark, 0, -.941, 1.111);
  for (const edge of [-1, 1]) {
    for (const z of [-.67, -.408]) {
      box(device, [.012, .035, .159], .006, dark, 1.688 * edge, -.963, z);
    }
  }
  const hinge = add(device, new THREE.CylinderGeometry(.054, .054, 2.95, 24), dark, 0, -.902, -1.025);
  hinge.rotation.z = Math.PI / 2;
  const lid = new THREE.Group();
  lid.position.set(0, -.89, -1.024);
  device.add(lid);
  box(lid, [3.38, 2.21, .083], .04, rim, 0, 1.111, -.021);
  box(lid, [3.37, 2.2, .055], .027, finish, 0, 1.111, -.041);
  box(lid, [3.352, 2.186, .033], .016, glass, 0, 1.111, .018);
  const screen = new THREE.MeshBasicMaterial({ color: 0xffffff, visible: false });
  add(lid, new THREE.PlaneGeometry(3.25, 2.082), screen, 0, 1.127, .036);
  add(lid, new THREE.CircleGeometry(.012, 18), metal(0x3f608a), 0, 2.187, .037);
  scene.add(new THREE.HemisphereLight(0xe9f1ff, 0x37436e, 1.45));
  function light(x, y, z, color, power) {
    const source = new THREE.DirectionalLight(color, power);
    source.position.set(x, y, z);
    scene.add(source);
  }
  light(2, 5, 3, 0xfff0da, 1.8);
  light(-5, 1, 2, 0x639cff, 3.9);
  light(3, 3, -4, 0x94dcff, 3);
  light(1, -1, 3, 0x819aff, .9);

  // Two close soft lights give the aluminium a gradient as it turns.
  const blue = new THREE.PointLight(0x82baff, 5.7, 6);
  blue.position.set(-2.2, .29, .1);
  const warm = new THREE.PointLight(0xffdfbd, 3.4, 5);
  warm.position.set(2.2, .28, -.8);
  scene.add(blue, warm);
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const loader = new THREE.TextureLoader();
  let frame = 0;
  let disposed = false;
  let current = null;
  let desiredSource;
  let drag = null;
  let yaw = -.36;
  let pitch = .01;
  let previousTime = 0;
  let start = null;
  let turn = 0;
  let currentYaw = yaw;
  let currentPitch = pitch;
  // Fit all corners of the base and display at every drag angle.
  const point = new THREE.Vector3();
  function frameDevice() {
    device.updateMatrixWorld(true);
    camera.updateMatrixWorld();
    camera.zoom = 1;
    camera.updateProjectionMatrix();
    let zoom = 1.025;
    for (const x of [-1.69, 1.69]) {
      for (const z of [-1.12, 1.12]) {
        point.set(x, -1.03, z).applyMatrix4(device.matrixWorld).project(camera);
        zoom = Math.min(zoom, .9 / Math.abs(point.x), .813 / Math.abs(point.y));
      }
      point.set(x, 2.225, -.069).applyMatrix4(lid.matrixWorld).project(camera);
      zoom = Math.min(zoom, .9 / Math.abs(point.x), .89 / Math.abs(point.y));
    }
    camera.zoom = zoom;
    camera.updateProjectionMatrix();
  }
  function draw(time) {
    frame = 0;
    if (disposed || !current) return;
    if (start === null) start = time;
    const t = reduced.matches ? 1 : Math.min((time - start) / 950, 1);
    const ease = 1 - (1 - t) ** 3;
    const mix = reduced.matches ? 1 : 1 - Math.exp(-Math.min(60, time - previousTime) / 58);
    previousTime = time;
    currentYaw += (yaw - currentYaw) * mix;
    currentPitch += (pitch - currentPitch) * mix;
    turn *= 1 - mix * .47;
    device.rotation.set(currentPitch, currentYaw - (1 - ease) * .56 + turn, -.048, 'YXZ');
    device.position.y = .02 - .15 * (1 - ease);
    lid.rotation.x = -.205 + .65 * (1 - ease);
    frameDevice();
    renderer.render(scene, camera);
    if (t < 1 || Math.abs(currentYaw - yaw) + Math.abs(currentPitch - pitch) + Math.abs(turn) > .0005) render();
  }
  function render() {
    if (!frame && !disposed && current) frame = requestAnimationFrame(draw);
  }
  function resize() {
    const { clientWidth: width, clientHeight: height } = canvas;
    if (!width || !height) return;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    render();
  }
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  resize();

  function setScreen(src) {
    if (src === desiredSource) return;
    desiredSource = src;
    loader.load(src, texture => {
      if (disposed || src !== desiredSource) { texture.dispose(); return; }
      if (current) {
        current.dispose();
        if (!reduced.matches) turn = yaw > 0 ? -.42 : .42;
      }
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.anisotropy = 4;
      screen.map = current = texture;
      screen.visible = true;
      screen.needsUpdate = true;
      render();
      ready();
    }, undefined, () => { if (!disposed && src === desiredSource) failed(); });
  }
  function orient(y, p) {
    yaw = THREE.MathUtils.clamp(y, -1.2, 1.2);
    pitch = THREE.MathUtils.clamp(p, -.18, .32);
    render();
  }
  function down(e) {
    if (!e.isPrimary || e.button !== 0) return;
    canvas.setPointerCapture(e.pointerId);
    drag = { x: e.clientX, y: e.clientY, yaw, pitch, id: e.pointerId };
  }
  function move(e) {
    if (drag?.id !== e.pointerId) return;
    orient(drag.yaw + 3.8 * (e.clientX - drag.x) / canvas.clientWidth,
      drag.pitch + (e.clientY - drag.y) / canvas.clientHeight);
  }
  function up() { drag = null; }
  function key(e) {
    if (e.key === 'Home') orient(-.36, .01);
    else if (e.key === 'ArrowLeft') orient(yaw - .16, pitch);
    else if (e.key === 'ArrowRight') orient(yaw + .16, pitch);
    else if (e.key === 'ArrowUp') orient(yaw, pitch - .08);
    else if (e.key === 'ArrowDown') orient(yaw, pitch + .08);
    else return;
    e.preventDefault();
  }
  const events = { pointerdown: down, pointermove: move, lostpointercapture: up,
    keydown: key, webglcontextlost: failed };
  for (const [name, handler] of Object.entries(events)) canvas.addEventListener(name, handler);
  return {
    setScreen,
    reset() { orient(-.36, .01); },
    dispose() {
      disposed = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      for (const [name, handler] of Object.entries(events)) canvas.removeEventListener(name, handler);
      const materials = new Set();
      scene.traverse(object => {
        object.geometry?.dispose();
        if (object.material) materials.add(object.material);
      });
      for (const material of materials) material.dispose();
      keys.dispose();
      current?.dispose();
      renderer.dispose();
    },
  };
}
