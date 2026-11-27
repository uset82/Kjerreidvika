import {
  ACESFilmicToneMapping, Box3, Box3Helper, Color, DirectionalLight, GridHelper, Group,
  HemisphereLight, LoadingManager, Mesh, PCFSoftShadowMap, PerspectiveCamera,
  PlaneGeometry, Raycaster, Scene, ShadowMaterial, Spherical, Vector2, Vector3, WebGLRenderer,
} from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { initDashboard } from './dashboard.js';
import { persistLang, resolveInitialLang, translateNodeBasis, translateNodeName, UI } from './i18n.js';

const get = (id) => document.getElementById(id);
const mount = get('scene');
const viewport = get('viewport');
const status = get('view-status');
const parameters = new URL(location.href).searchParams;
const revision = 'R8';

const validStages = ['existing', 'civil-eps', 'civil-mineral', 'steel', 'finished'];
const requestedStage = parameters.get('stage');
const stage = validStages.includes(requestedStage) ? requestedStage : 'finished';
const showCivilBase = stage.startsWith('civil');
for (const id of ['civil-base', 'civil-base-link']) get(id).hidden = !showCivilBase;

const artifact = `../extension-${revision}/model/Kjerreidvika-Extension-${revision}-${stage}`;
const modelUrl = new URL(artifact + '.glb', document.baseURI).href;
const previewUrl = `../extension-${revision}/model/${revision}-${stage}.png`;

const axisUp = new Vector3(0, 1, 0);
const heroDirection = new Vector3(-0.86, 0.48, 1.30).normalize();
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const touch = window.matchMedia('(pointer: coarse)');
const cameraButtons = ['fit', 'reset', 'zoom-in', 'zoom-out'];

let currentLang = resolveInitialLang();
let dashboardApi = null;
let selection = null;
let isolated = false;
let view;
let parts = new Map();

function statusText(message) {
  status.textContent = message;
  status.hidden = !message;
}

function componentsFor(gltf) {
  const groups = new Map();
  const meshes = new Map();
  gltf.scene.updateMatrixWorld(true);
  gltf.scene.traverse((object) => {
    if (!object.isMesh || !object.geometry.attributes.position) return;
    let carrier = object;
    for (let node = object; node && node !== gltf.scene; node = node.parent) {
      if (typeof node.userData.part_id === 'string' && node.userData.part_id) {
        carrier = node;
        break;
      }
    }
    const nodeIndex = gltf.parser.associations.get(carrier)?.nodes;
    const sourceName = gltf.parser.json.nodes?.[nodeIndex]?.name;
    const rawName = sourceName || carrier.name || 'Model component';
    const id = carrier.userData.part_id || carrier.uuid;
    if (!groups.has(id)) {
      const basis = carrier.userData.basis ?? object.userData.basis;
      groups.set(id, { rawName, rawBasis: typeof basis === 'string' ? basis : '', meshes: [], box: new Box3() });
    }
    const part = groups.get(id);
    if (!object.geometry.boundingBox) object.geometry.computeBoundingBox();
    part.box.union(object.geometry.boundingBox.clone().applyMatrix4(object.matrixWorld));
    part.meshes.push(object);
    meshes.set(object, id);
  });
  return { groups, meshes };
}

function fitDistance(box, direction, fov, aspect) {
  const center = box.getCenter(new Vector3());
  const right = new Vector3().crossVectors(axisUp, direction).normalize();
  const up = new Vector3().crossVectors(direction, right);
  const tanY = Math.tan(fov * Math.PI / 360);
  const tanX = tanY * aspect;
  let distance = 0;
  for (const x of [box.min.x, box.max.x]) {
    for (const y of [box.min.y, box.max.y]) {
      for (const z of [box.min.z, box.max.z]) {
        const corner = new Vector3(x, y, z).sub(center);
        const radialDistance = Math.max(Math.abs(corner.dot(up)) / tanY, Math.abs(corner.dot(right)) / tanX);
        distance = Math.max(distance, 1.12 * radialDistance + corner.dot(direction));
      }
    }
  }
  return distance;
}

class ExteriorView {
  scene = new Scene();
  camera = new PerspectiveCamera(37, 1, 0.025, 500);
  raycaster = new Raycaster();
  frame = 0;
  downAt = null;
  initialized = false;

  constructor(root, partsByMesh) {
    this.root = root;
    this.partsByMesh = partsByMesh;
    this.fullBounds = new Box3().setFromObject(root);
    if (this.fullBounds.isEmpty()) throw new Error('The model has no exterior geometry.');
    this.viewBounds = this.fullBounds;
    const center = this.fullBounds.getCenter(new Vector3());
    const size = this.fullBounds.getSize(new Vector3());
    const span = Math.max(size.x, size.y, size.z);
    this.camera.near = Math.max(0.01, span / 1000);
    this.camera.far = span * 150;
    this.renderer = new WebGLRenderer({ antialias: true, powerPreference: 'low-power' });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    this.renderer.toneMapping = ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.15;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = PCFSoftShadowMap;
    this.canvas = this.renderer.domElement;
    this.canvas.addEventListener('webglcontextlost', this.contextLost);
    mount.replaceChildren(this.canvas);
    mount.hidden = false;

    this.scene.background = new Color(0xe2eaef);
    this.scene.add(root, new HemisphereLight(0xf6fbff, 0x99a6b0, 2.05));
    const key = new DirectionalLight(0xfff1db, 3.2);
    key.position.copy(center).addScaledVector(new Vector3(-0.45, 1, 0.66), span);
    key.target.position.copy(center);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    key.shadow.camera.left = -span * 0.77;
    key.shadow.camera.right = span * 0.77;
    key.shadow.camera.top = span * 0.77;
    key.shadow.camera.bottom = -span * 0.77;
    key.shadow.camera.near = span / 120;
    key.shadow.camera.far = span * 4;
    key.shadow.normalBias = span / 2300;
    this.scene.add(key, key.target);
    for (const mesh of partsByMesh.keys()) {
      mesh.castShadow = true;
      mesh.receiveShadow = true;
    }

    const groundHeight = this.fullBounds.min.y - span * 0.001;
    const ground = new Mesh(new PlaneGeometry(span * 7, span * 7), new ShadowMaterial({ opacity: 0.21 }));
    ground.rotation.x = -Math.PI / 2;
    ground.position.set(center.x, groundHeight, center.z);
    ground.receiveShadow = true;
    this.scene.add(ground);
    const grid = new GridHelper(span * 2.7, 46, 0x95a8b5, 0xa5b7c3);
    grid.position.set(center.x, groundHeight + span * 0.00005, center.z);
    grid.material.transparent = true;
    grid.material.opacity = 0.34;
    this.scene.add(grid);

    this.highlight = new Box3Helper(new Box3(), 0x0e4f6e);
    this.highlight.material.transparent = true;
    this.highlight.material.opacity = 0.85;
    this.highlight.visible = false;
    this.scene.add(this.highlight);

    this.controls = new OrbitControls(this.camera, this.canvas);
    this.controls.enableDamping = !reducedMotion.matches;
    this.controls.dampingFactor = 0.12;
    this.controls.minDistance = span * 0.046;
    this.controls.maxDistance = span * 12;
    this.controls.maxPolarAngle = Math.PI * 0.485;
    this.controls.addEventListener('change', this.invalidate);
    this.observer = new ResizeObserver(this.resize);
    this.observer.observe(mount);
    this.canvas.addEventListener('pointerdown', this.pointerDown);
    this.canvas.addEventListener('pointerup', this.pointerUp);
    this.canvas.addEventListener('pointercancel', this.cancelPointer);
    this.resize();
  }

  resize = () => {
    const width = mount.clientWidth;
    const height = mount.clientHeight;
    if (!width || !height) return;
    const aspect = width / height;
    const narrowed = aspect < this.camera.aspect - 0.10;
    this.camera.aspect = aspect;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height, false);
    if (!this.initialized || narrowed) {
      this.fit(!this.initialized);
      this.initialized = true;
    }
    this.invalidate();
  };

  fit(resetFlag = false) {
    const direction = resetFlag ? heroDirection : this.camera.position.clone().sub(this.controls.target).normalize();
    const center = this.viewBounds.getCenter(new Vector3());
    const distance = fitDistance(this.viewBounds, direction, this.camera.fov, this.camera.aspect);
    this.controls.target.copy(center);
    this.camera.position.copy(center).addScaledVector(direction, Math.max(this.controls.minDistance, distance));
    this.controls.update();
    this.invalidate();
  }

  zoom(scale) {
    const offset = this.camera.position.clone().sub(this.controls.target);
    offset.setLength(Math.max(this.controls.minDistance, Math.min(this.controls.maxDistance, offset.length() * scale)));
    this.camera.position.copy(this.controls.target).add(offset);
    this.controls.update();
    this.invalidate();
  }

  rotate(theta, phi) {
    const offset = this.camera.position.clone().sub(this.controls.target);
    const sphere = new Spherical().setFromVector3(offset);
    sphere.theta += theta;
    sphere.phi = Math.max(0.08, Math.min(this.controls.maxPolarAngle, sphere.phi + phi));
    this.camera.position.copy(this.controls.target).add(offset.setFromSpherical(sphere));
    this.controls.update();
    this.invalidate();
  }

  updateSelection(id, only) {
    for (const [mesh, partId] of this.partsByMesh) mesh.visible = !only || id === partId;
    const part = parts.get(id);
    this.highlight.visible = Boolean(part) && !only;
    if (part) this.highlight.box.copy(part.box);
    this.viewBounds = only && part ? part.box : this.fullBounds;
    this.invalidate();
  }

  invalidate = () => {
    if (this.frame) return;
    this.frame = requestAnimationFrame(() => {
      this.frame = 0;
      this.controls.update();
      this.renderer.render(this.scene, this.camera);
    });
  };

  pointerDown = (event) => {
    if (event.isPrimary && event.button === 0) this.downAt = [event.clientX, event.clientY];
  };

  pointerUp = (event) => {
    const origin = this.downAt;
    this.downAt = null;
    if (!origin || !event.isPrimary || Math.hypot(event.clientX - origin[0], event.clientY - origin[1]) > 6) return;
    const bounds = this.canvas.getBoundingClientRect();
    const pointer = new Vector2(
      2 * (event.clientX - bounds.left) / bounds.width - 1,
      1 - 2 * (event.clientY - bounds.top) / bounds.height,
    );
    this.raycaster.setFromCamera(pointer, this.camera);
    const visible = [...this.partsByMesh.keys()].filter((mesh) => mesh.visible);
    const hit = this.raycaster.intersectObjects(visible, false)[0];
    setSelection(hit ? this.partsByMesh.get(hit.object) : null);
  };

  cancelPointer = () => { this.downAt = null; };

  contextLost = (event) => {
    event.preventDefault();
    staticPreview(UI[currentLang].helpStatic);
  };

  dispose() {
    if (this.frame) cancelAnimationFrame(this.frame);
    this.observer.disconnect();
    this.controls.dispose();
    this.canvas.removeEventListener('webglcontextlost', this.contextLost);
    this.renderer.dispose();
    this.canvas.remove();
  }
}

function setSelection(id) {
  const refit = isolated;
  selection = parts.has(id) ? id : null;
  if (!selection) isolated = false;
  updateControls();
  if (refit) view?.fit();
}

function updateControls() {
  const t = UI[currentLang];
  get('component-toolbar').hidden = !selection;
  get('isolate').setAttribute('aria-pressed', String(isolated));
  get('isolate').textContent = isolated ? t.showAll : t.isolate;
  get('clear').textContent = t.clearSel;
  get('view-type').textContent = isolated ? t.viewIsolated : t.viewOrbit;
  const rawBasis = parts.get(selection)?.rawBasis || '';
  const locBasis = translateNodeBasis(rawBasis, currentLang);
  get('part-basis').textContent = locBasis;
  get('part-basis').hidden = !locBasis;
  for (const button of get('component-list').querySelectorAll('button')) {
    button.setAttribute('aria-pressed', String(button.dataset.part === selection));
  }
  view?.updateSelection(selection, isolated);
}

function filterComponents() {
  const t = UI[currentLang];
  const term = get('component-filter').value.trim().toLowerCase();
  let matched = 0;
  for (const button of get('component-list').querySelectorAll('button')) {
    const label = translateNodeName(parts.get(button.dataset.part).rawName, currentLang);
    const visible = label.toLowerCase().includes(term);
    button.parentElement.hidden = !visible;
    if (visible) matched++;
  }
  get('component-count').textContent = t.partsCount(parts.size, matched, term);
}

function renderComponentList() {
  const list = get('component-list');
  list.replaceChildren();
  for (const [id, part] of parts) {
    const row = document.createElement('li');
    const button = document.createElement('button');
    const marker = document.createElement('span');
    marker.className = 'component-marker';
    marker.setAttribute('aria-hidden', 'true');
    button.type = 'button';
    button.dataset.part = id;
    button.setAttribute('aria-pressed', String(id === selection));
    button.append(marker, document.createTextNode(translateNodeName(part.rawName, currentLang)));
    button.addEventListener('click', () => setSelection(selection === id ? null : id));
    row.append(button);
    list.append(row);
  }
  const filter = get('component-filter');
  filter.hidden = parts.size <= 8;
  filterComponents();
}

function applyLanguageToChrome(lang) {
  currentLang = lang;
  const t = UI[lang];
  document.documentElement.lang = t.htmlLang;

  // Header & switcher state
  const hLabel = get('header-label');
  if (hLabel) hLabel.textContent = t.headerLabel;
  const revLbl = get('active-rev-label');
  if (revLbl) revLbl.textContent = t.activeRev;
  const homeLink = get('brand-home');
  if (homeLink) homeLink.href = `./?revision=R8&stage=${stage}&lang=${lang}`;
  const revLink = document.querySelector('.revisions [data-revision="R8"]');
  if (revLink) revLink.href = `./?revision=R8&stage=${stage}&lang=${lang}`;

  for (const btn of document.querySelectorAll('#lang-switcher [data-lang]')) {
    btn.setAttribute('aria-pressed', String(btn.dataset.lang === lang));
  }

  get('model-description').textContent = t.h1Sub;
  get('location-label').textContent = t.locLabel;

  // Stage links (preserve lang query parameter)
  const nav = get('extension-stages');
  nav.setAttribute('aria-label', t.stageNavLabel);
  nav.replaceChildren();
  for (const slug of validStages) {
    const link = document.createElement('a');
    link.href = `./?revision=${revision}&stage=${slug}&lang=${lang}`;
    link.dataset.stage = slug;
    link.textContent = t.stages[slug].title;
    if (slug === stage) link.setAttribute('aria-current', 'page');
    nav.append(link);
  }
  nav.hidden = false;

  const cur = t.stages[stage];
  get('stage-heading').textContent = cur.title;
  get('retained-label').textContent = t.retainedLabel;
  get('retained-description').textContent = cur.retained;
  get('stage-gate-label').textContent = cur.gate;
  get('stage-gate-description').textContent = cur.condition;
  get('stage-notes').hidden = false;
  get('civil-base-link').textContent = t.civilLink;
  get('dashboard-jump-link').textContent = t.dashJump;

  // Toolbar & Inspector chrome
  get('fit-label').textContent = t.fitBtn;
  get('reset-label').textContent = t.resetBtn;
  get('zoom-in').setAttribute('aria-label', t.zoomIn);
  get('zoom-out').setAttribute('aria-label', t.zoomOut);
  if (view) {
    get('view-help').textContent = touch.matches ? t.helpTouch : t.helpDesktop;
  }
  get('inspector-title').textContent = t.inspectorTitle;
  get('component-filter').placeholder = t.filterPlaceholder;
  get('component-filter').setAttribute('aria-label', t.filterPlaceholder);
  get('basis-heading').textContent = t.basisHeading;
  get('model-basis').textContent = t.basisText;
  get('download').textContent = t.downloadGlb;

  // Civil base section
  get('civil-base-title').textContent = t.civilTitle;
  get('civil-base-intro').textContent = t.civilIntro;
  get('civil-eps-title').textContent = t.civilEpsTitle;
  get('civil-eps-cap').textContent = t.civilEpsCap;
  get('civil-min-title').textContent = t.civilMinTitle;
  get('civil-min-cap').textContent = t.civilMinCap;

  document.title = `Kjerreidvika ${revision} · ${cur.title} | ELINGE`;

  if (parts.size) {
    renderComponentList();
    updateControls();
  }
  dashboardApi?.setLanguage(lang);
}

function reset() {
  selection = null;
  isolated = false;
  updateControls();
  view.fit(true);
}

function staticPreview(reason) {
  view?.dispose();
  view = undefined;
  const image = get('fallback-image');
  mount.hidden = true;
  get('view-type').textContent = UI[currentLang].viewStatic;
  get('view-help').textContent = UI[currentLang].helpStatic;
  get('component-toolbar').hidden = true;
  get('component-filter').hidden = true;
  get('part-basis').hidden = true;
  get('component-list').replaceChildren();
  for (const id of cameraButtons) get(id).disabled = true;
  image.addEventListener('load', () => {
    image.hidden = false;
    viewport.classList.add('has-fallback');
  }, { once: true });
  image.src = previewUrl;
  statusText(reason);
}

function bindControls() {
  for (const id of cameraButtons) get(id).disabled = false;
  get('fit').addEventListener('click', () => view?.fit());
  get('reset').addEventListener('click', () => view && reset());
  get('zoom-in').addEventListener('click', () => view?.zoom(0.8));
  get('zoom-out').addEventListener('click', () => view?.zoom(1.25));
  get('clear').addEventListener('click', () => setSelection(null));
  get('isolate').addEventListener('click', () => {
    if (!view || !selection) return;
    isolated = !isolated;
    updateControls();
    view.fit();
  });
  get('component-filter').addEventListener('input', filterComponents);
  viewport.addEventListener('keydown', (event) => {
    if (!view || event.ctrlKey || event.metaKey || event.altKey) return;
    const keys = {
      ArrowLeft: () => view.rotate(-0.15, 0),
      ArrowRight: () => view.rotate(0.15, 0),
      ArrowUp: () => view.rotate(0, -0.13),
      ArrowDown: () => view.rotate(0, 0.13),
      '+': () => view.zoom(0.8),
      '=': () => view.zoom(0.8),
      '-': () => view.zoom(1.25),
      Home: reset,
      Escape: () => setSelection(null),
    };
    if (!Object.hasOwn(keys, event.key)) return;
    event.preventDefault();
    keys[event.key]();
  });
  get('view-help').textContent = touch.matches ? UI[currentLang].helpTouch : UI[currentLang].helpDesktop;
}

async function initialize() {
  dashboardApi = initDashboard(stage, currentLang);
  get('download').href = modelUrl;

  for (const btn of document.querySelectorAll('#lang-switcher [data-lang]')) {
    btn.addEventListener('click', () => {
      const next = btn.dataset.lang;
      if (next !== currentLang) {
        persistLang(next);
        applyLanguageToChrome(next);
      }
    });
  }

  applyLanguageToChrome(currentLang);
  statusText(UI[currentLang].loadingModel);

  if (location.protocol === 'file:') {
    staticPreview(UI[currentLang].helpStatic);
    return;
  }

  const loader = new GLTFLoader(new LoadingManager().setURLModifier((url) => {
    const resolved = new URL(url, document.baseURI);
    if (['blob:', 'data:'].includes(resolved.protocol) || resolved.origin === location.origin) return resolved.href;
    throw new Error('External resource blocked.');
  }));

  try {
    const gltf = await loader.loadAsync(modelUrl, ({ lengthComputable, loaded, total }) => {
      if (lengthComputable && total > 0) {
        statusText(UI[currentLang].loadingPct(Math.round((100 * loaded) / total)));
      }
    });
    get('download').hidden = false;
    const { groups, meshes } = componentsFor(gltf);
    if (!groups.size) throw new Error('No modeled components.');
    parts = groups;
    view = new ExteriorView(gltf.scene, meshes);
    renderComponentList();
    bindControls();
    updateControls();
    statusText('');
  } catch {
    staticPreview(UI[currentLang].helpStatic);
  }
}

void initialize();
