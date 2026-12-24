import {
  ACESFilmicToneMapping,
  BackSide,
  BoxGeometry,
  Color,
  DirectionalLight,
  Group,
  Mesh,
  MeshBasicMaterial,
  PCFShadowMap,
  PerspectiveCamera,
  PMREMGenerator,
  Scene,
  Vector3,
  WebGLRenderer,
} from 'three';
import { createParts } from './parts';

const CAMERA_DISTANCE = 1700;

/** Dark photo studio with softboxes. Its reflections are what make the steel look like steel. */
function studio() {
  const scene = new Scene();
  const box = new BoxGeometry();
  const add = (color: string, power: number, pos: number[], size: number[], inside = false) => {
    const material = new MeshBasicMaterial({ color: new Color(color).multiplyScalar(power) });
    if (inside) material.side = BackSide;
    const m = new Mesh(box, material);
    m.position.fromArray(pos);
    m.scale.fromArray(size);
    scene.add(m);
  };
  add('#2a313c', 0.5, [0, 0, 0], [20, 20, 20], true);
  add('#ffffff', 14, [0, 9, 1], [9, 0.2, 5]);
  add('#ffffff', 16, [-9, 2, 4], [0.2, 9, 1.6]);
  add('#e6eefb', 11, [9, 3, 1], [0.2, 8, 2.4]);
  add('#ffffff', 4, [3, 4, 9], [5, 2.4, 0.2]);
  add('#dfe6f0', 2, [0, -9, 2], [10, 0.2, 2]);
  return scene;
}

/**
 * Draws the exploded shaft assembly in the hero, over `slot`. It follows the scroll position.
 * Calls `onReady` when it starts drawing. Returns a clean-up function.
 *
 * On a slow device it first drops to a lower resolution, then calls `onTooSlow`, so the decoration
 * never holds up the page itself.
 */
export function mountPartsScene(
  host: HTMLElement,
  slot: HTMLElement,
  onReady: () => void,
  onTooSlow: () => void,
): () => void {
  const renderer = new WebGLRenderer({
    alpha: true,
    antialias: true,
    // Browsers that report having no graphics hardware throw here, which shows the photo.
    failIfMajorPerformanceCaveat: true,
  });
  // Slightly above 1 on ordinary screens too, for clean edges on the metal.
  renderer.setPixelRatio(Math.min(Math.max(window.devicePixelRatio, 1.25), 1.75));
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.95;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;
  renderer.domElement.style.cssText = 'display:block;width:100%;height:100%';
  host.appendChild(renderer.domElement);

  const scene = new Scene();
  const pmrem = new PMREMGenerator(renderer);
  const environment = pmrem.fromScene(studio(), 0.015);
  pmrem.dispose();
  scene.environment = environment.texture;

  const key = new DirectionalLight('#ffffff', 2);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.normalBias = 1.2;
  key.shadow.radius = 5;
  scene.add(key, key.target);

  const camera = new PerspectiveCamera(40, 1, 200, 4000);
  camera.position.z = CAMERA_DISTANCE;

  const parts = createParts();

  // `closed` and `open` are positions along the shaft.
  const assembly = new Group();
  const axis = new Group();
  assembly.add(axis);
  scene.add(assembly);
  const shaft = parts.shaft();
  axis.add(shaft);
  const stack = [
    { part: parts.flange(), closed: -0.5, open: -1.75, rim: 1, label: '' },
    { part: parts.gasket(), closed: -0.37, open: -1.1, rim: 0.97, label: 'Gasket' },
    { part: parts.oRing(), closed: -0.27, open: -0.62, rim: 0.72, label: 'O-ring' },
    { part: parts.oilSeal(), closed: -0.05, open: -0.08, rim: 0.82, label: 'Oil seal' },
    { part: parts.bearing(), closed: 0.26, open: 0.62, rim: 0.84, label: '' },
    { part: parts.uSeal(), closed: 0.6, open: 1.25, rim: 0.73, label: 'Hydraulic seal' },
    { part: parts.lockNut(), closed: 0.95, open: 1.95, rim: 0.52, label: '' },
  ];
  const labels = stack.flatMap((entry, i) => {
    axis.add(entry.part);
    if (!entry.label) return [];
    const el = document.createElement('div');
    el.className = `part-label ${i % 2 ? 'part-label-up' : 'part-label-down'}`;
    el.textContent = entry.label;
    host.appendChild(el);
    return [{ ...entry, el, up: i % 2 ? 1 : -1 }];
  });

  scene.traverse((o) => {
    if (o instanceof Mesh) o.castShadow = o.receiveShadow = true;
  });

  let width = 1;
  let height = 1;
  let heroHeight = 0;
  const stage = { x: 0, y: 0, unit: 1, wide: true };

  const resize = () => {
    width = host.clientWidth || 1;
    height = host.clientHeight || 1;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    // One world unit is one CSS pixel at z = 0.
    camera.fov = (2 * Math.atan(height / 2 / CAMERA_DISTANCE) * 180) / Math.PI;
    camera.updateProjectionMatrix();

    const top = host.parentElement?.getBoundingClientRect().top ?? 0;
    const rect = slot.getBoundingClientRect();
    heroHeight = slot.closest('section')?.offsetHeight ?? height;
    stage.wide = width >= 1024;
    // On desktop the assembly runs out into the margin to the right of the column.
    const right = stage.wide ? Math.min(width - 48, rect.right + 150) : rect.right;
    stage.x = (rect.left + right) / 2 - width / 2;
    stage.y = rect.top - top + rect.height / 2;
    stage.unit = Math.min((right - rect.left) / 5.4, rect.height / 2.75);

    // The near end of the shaft reaches further out than the far end.
    stage.x -= stage.unit * 0.15;

    const s = stage.unit * 3.2;
    Object.assign(key.shadow.camera, {
      left: -s,
      right: s,
      top: s,
      bottom: -s,
      near: 1,
      far: 3000,
    });
    key.shadow.camera.updateProjectionMatrix();
  };

  let scroll = window.scrollY;
  let last = performance.now();
  let time = 0;
  const pointer = { x: 0, y: 0, easedX: 0, easedY: 0 };
  const onPointer = (e: PointerEvent) => {
    pointer.x = e.clientX / window.innerWidth - 0.5;
    pointer.y = e.clientY / window.innerHeight - 0.5;
  };
  window.addEventListener('pointermove', onPointer, { passive: true });
  // Time spent in a hidden tab is not a slow frame.
  const onVisibility = () => {
    last = performance.now();
  };
  document.addEventListener('visibilitychange', onVisibility);

  const point = new Vector3();
  let blank = false;
  // A first visit has a few long pauses while the browser loads and prepares everything. Judging the
  // typical frame over a few seconds, after a warm-up, keeps those from looking like a slow device.
  let warmUp = 3000;
  let frameTimes: number[] = [];
  let measured = 0;
  const isTooSlow = (ms: number) => {
    if (warmUp > 0) {
      warmUp -= ms;
      return false;
    }
    frameTimes.push(ms);
    measured += ms;
    if (measured < 3000 || frameTimes.length < 8) return false;
    const typical = frameTimes.sort((a, b) => a - b)[frameTimes.length >> 1];
    frameTimes = [];
    measured = 0;
    if (typical < 45) return false;
    if (renderer.getPixelRatio() <= 1) return true;
    renderer.setPixelRatio(1);
    renderer.shadowMap.autoUpdate = false;
    return false;
  };

  const draw = () => {
    const now = performance.now();
    if (isTooSlow(now - last)) {
      onTooSlow();
      return;
    }
    const dt = Math.min((now - last) / 1000, 0.1);
    last = now;
    time += dt;
    const ease = 1 - Math.exp(-dt * 5);
    scroll += (window.scrollY - scroll) * ease;
    pointer.easedX += (pointer.x - pointer.easedX) * ease * 0.6;
    pointer.easedY += (pointer.y - pointer.easedY) * ease * 0.6;

    // Hero assembly: lags behind the page, closing up along the shaft before it leaves.
    const stageY = stage.y - scroll * 0.6;
    assembly.visible = stageY > -stage.unit * 3 && stageY < height + stage.unit * 3;
    if (assembly.visible) {
      const t = Math.min(Math.max(scroll / (heroHeight * 0.4), 0), 1);
      const closed = t * t * (3 - 2 * t);
      assembly.position.set(stage.x, height / 2 - stageY, 0);
      assembly.scale.setScalar(stage.unit);
      assembly.rotation.set(
        0.32 + pointer.easedY * 0.18 + Math.sin(time * 0.4) * 0.02,
        0.98 + pointer.easedX * 0.3 + Math.sin(time * 0.3) * 0.05 - closed * 0.35,
        0.16,
      );
      const spin = time * 0.12 + scroll * 0.002;
      shaft.rotation.z = spin * 1.6;
      for (const { part, closed: from, open: to } of stack) {
        part.position.z = to + (from - to) * closed;
        part.rotation.z = spin;
      }
      key.target.position.copy(assembly.position);
      key.position.copy(assembly.position).add(point.set(-500, 900, 900));

      assembly.updateMatrixWorld(true);
      for (const { part, rim, el, up } of labels) {
        // The highest or lowest point of the part's rim as seen on screen.
        const centre = part.getWorldPosition(point).clone();
        const lift = centre.clone().add(new Vector3(0, up * rim * stage.unit * 0.96, 0));
        const p = lift.project(camera);
        const x = ((p.x + 1) / 2) * width;
        const y = ((1 - p.y) / 2) * height;
        el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
        el.style.opacity = stage.wide ? String(Math.max(0, 1 - closed * 3)) : '0';
      }
    }

    const empty = !assembly.visible;
    if (!(empty && blank)) renderer.render(scene, camera);
    blank = empty;
  };

  const observer = new ResizeObserver(resize);
  observer.observe(host);
  observer.observe(slot);
  resize();

  // Preparing the materials in the background first keeps the page from freezing on a first visit.
  let stopped = false;
  const start = () => {
    if (stopped) return;
    last = performance.now();
    renderer.setAnimationLoop(draw);
    onReady();
  };
  const prepared = renderer.compileAsync(scene, camera).then(start, start);

  return () => {
    stopped = true;
    observer.disconnect();
    window.removeEventListener('pointermove', onPointer);
    document.removeEventListener('visibilitychange', onVisibility);
    renderer.setAnimationLoop(null);
    host.replaceChildren();
    // Preparing the materials cannot be interrupted, so free the memory once it is done.
    prepared.then(() => {
      scene.traverse((o) => {
        if (o instanceof Mesh) o.geometry.dispose();
      });
      parts.dispose();
      environment.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    });
  };
}
