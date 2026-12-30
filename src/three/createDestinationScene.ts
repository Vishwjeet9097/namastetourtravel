import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { ORIGIN_HUB, TOURS, Tour } from '../data/tours';
import { createGlobeTextures } from './proceduralTextures';
import {
  createAirplaneModel,
  createCloudCluster,
  createCruiseShipModel,
  createDestinationBeacon,
  createOriginHubModel,
} from './proceduralModels';

export type LightingMood = 'morning' | 'golden' | 'twilight';

export interface SceneCallbacks {
  onSelectTour: (tour: Tour | null) => void;
  onHoverTour: (tour: Tour | null) => void;
}

export interface DestinationSceneController {
  focusDestination: (tourId: string | null) => void;
  setMood: (mood: LightingMood) => void;
  setSpeedMultiplier: (speed: number) => void;
  resize: () => void;
  dispose: () => void;
}

const GLOBE_RADIUS = 2.15;

// Reusable scratch math objects (zero allocations inside rAF tick)
const _up = new THREE.Vector3(0, 1, 0);
const _vecA = new THREE.Vector3();
const _vecB = new THREE.Vector3();
const _tangent = new THREE.Vector3();
const _normal = new THREE.Vector3();
const _desiredCamPos = new THREE.Vector3();
const _desiredTarget = new THREE.Vector3(0, 0, 0);
const _hitMouse = new THREE.Vector2();

function latLngToVec3(lat: number, lng: number, radius: number, out: THREE.Vector3): THREE.Vector3 {
  const phi = THREE.MathUtils.degToRad(90 - lat);
  const theta = THREE.MathUtils.degToRad(lng + 180);
  out.set(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta),
  );
  return out;
}

/**
 * Computes a great-circle elevated camera position framing the given coordinates.
 */
function cameraPosForLatLng(lat: number, lng: number, dist: number, out: THREE.Vector3): THREE.Vector3 {
  latLngToVec3(lat - 3, lng + 6, dist, out);
  return out;
}

const MOOD_PRESETS: Record<
  LightingMood,
  {
    bg: number;
    fog: number;
    fogDensity: number;
    keyColor: number;
    keyIntensity: number;
    hemiSky: number;
    hemiGround: number;
    hemiIntensity: number;
    rimColor: number;
    rimIntensity: number;
    exposure: number;
    atmoColor: number;
    atmoOpacity: number;
  }
> = {
  morning: {
    bg: 0xeaf5fc,
    fog: 0xeaf5fc,
    fogDensity: 0.032,
    keyColor: 0xfff7e8,
    keyIntensity: 2.35,
    hemiSky: 0xcbe8ff,
    hemiGround: 0x265c96,
    hemiIntensity: 1.05,
    rimColor: 0x73c4ff,
    rimIntensity: 0.9,
    exposure: 1.08,
    atmoColor: 0x60b9ff,
    atmoOpacity: 0.24,
  },
  golden: {
    bg: 0xfef0dc,
    fog: 0xfce7ca,
    fogDensity: 0.034,
    keyColor: 0xffc878,
    keyIntensity: 2.65,
    hemiSky: 0xffdcb0,
    hemiGround: 0x2c4875,
    hemiIntensity: 0.85,
    rimColor: 0x7faee8,
    rimIntensity: 0.85,
    exposure: 1.05,
    atmoColor: 0xffb366,
    atmoOpacity: 0.28,
  },
  twilight: {
    bg: 0x063b40,
    fog: 0x063b40,
    fogDensity: 0.032,
    keyColor: 0xffe4a3,
    keyIntensity: 2.3,
    hemiSky: 0x80d4cc,
    hemiGround: 0x042428,
    hemiIntensity: 1.0,
    rimColor: 0xebc34b,
    rimIntensity: 1.25,
    exposure: 1.08,
    atmoColor: 0x359ea5,
    atmoOpacity: 0.34,
  },
};

export function createDestinationScene(
  container: HTMLElement,
  callbacks: SceneCallbacks,
): DestinationSceneController {
  // Detect software WebGL via GPU renderer string (never UA)
  const isSoftwareGl = (() => {
    const gl = document.createElement('canvas').getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  })();

  const width = Math.max(container.clientWidth, 320);
  const height = Math.max(container.clientHeight, 320);

  const renderer = new THREE.WebGLRenderer({
    antialias: !isSoftwareGl,
    powerPreference: 'high-performance',
  });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = MOOD_PRESETS.twilight.exposure;
  renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
  renderer.setSize(width, height);
  renderer.shadowMap.enabled = !isSoftwareGl;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.domElement.style.display = 'block';
  renderer.domElement.style.width = '100%';
  renderer.domElement.style.height = '100%';
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(MOOD_PRESETS.twilight.bg);
  scene.fog = new THREE.FogExp2(MOOD_PRESETS.twilight.fog, MOOD_PRESETS.twilight.fogDensity);

  // Studio environment reflection map via RoomEnvironment on every device
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;
  pmrem.dispose();

  const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 80);
  // Default view centered over India & Bihar Buddhist Circuit
  cameraPosForLatLng(23.5, 84.5, 5.2, camera.position);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = !isSoftwareGl;
  controls.dampingFactor = 0.06;
  controls.enablePan = false;
  controls.minDistance = 3.5;
  controls.maxDistance = 9.5;
  controls.target.set(0, 0, 0);

  // 3-Point Warm/Cool Lighting Rig
  const hemiLight = new THREE.HemisphereLight(
    MOOD_PRESETS.twilight.hemiSky,
    MOOD_PRESETS.twilight.hemiGround,
    MOOD_PRESETS.twilight.hemiIntensity,
  );
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight(
    MOOD_PRESETS.twilight.keyColor,
    MOOD_PRESETS.twilight.keyIntensity,
  );
  keyLight.position.set(6, 7, 5);
  keyLight.castShadow = !isSoftwareGl;
  keyLight.shadow.mapSize.set(1024, 1024);
  keyLight.shadow.camera.near = 1;
  keyLight.shadow.camera.far = 20;
  keyLight.shadow.camera.left = -4;
  keyLight.shadow.camera.right = 4;
  keyLight.shadow.camera.top = 4;
  keyLight.shadow.camera.bottom = -4;
  keyLight.shadow.bias = -0.0005;
  keyLight.shadow.normalBias = 0.02;
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(
    MOOD_PRESETS.twilight.rimColor,
    MOOD_PRESETS.twilight.rimIntensity,
  );
  rimLight.position.set(-6, 3, -5);
  scene.add(rimLight);

  // Procedural Textures
  const textures = createGlobeTextures(renderer.capabilities.getMaxAnisotropy());

  // Soft grounded contact shadow beneath globe
  const shadowPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(5.6, 5.6),
    new THREE.MeshBasicMaterial({
      map: textures.contactShadow,
      transparent: true,
      depthWrite: false,
      opacity: 0.72,
    }),
  );
  shadowPlane.rotation.x = -Math.PI / 2;
  shadowPlane.position.y = -GLOBE_RADIUS - 0.55;
  scene.add(shadowPlane);

  // Globe Sphere Group
  const globeGroup = new THREE.Group();
  scene.add(globeGroup);

  const globeGeo = new THREE.SphereGeometry(GLOBE_RADIUS, 64, 48);
  const globeMat = new THREE.MeshStandardMaterial({
    map: textures.colorMap,
    bumpMap: textures.bumpMap,
    bumpScale: 0.045,
    roughnessMap: textures.roughnessMap,
    roughness: 0.9,
    metalness: 0.06,
  });
  const globeMesh = new THREE.Mesh(globeGeo, globeMat);
  globeMesh.receiveShadow = true;
  globeGroup.add(globeMesh);

  // Atmosphere halo rim shell
  const atmoMat = new THREE.MeshBasicMaterial({
    color: MOOD_PRESETS.twilight.atmoColor,
    transparent: true,
    opacity: MOOD_PRESETS.twilight.atmoOpacity,
    side: THREE.BackSide,
    depthWrite: false,
  });
  const atmosphere = new THREE.Mesh(
    new THREE.SphereGeometry(GLOBE_RADIUS * 1.075, 48, 36),
    atmoMat,
  );
  globeGroup.add(atmosphere);

  // Subtle decorative equatorial orbital ring (burnished temple gold accent)
  const orbitRingMat = new THREE.MeshStandardMaterial({
    color: 0xebc34b,
    roughness: 0.3,
    metalness: 0.78,
    transparent: true,
    opacity: 0.42,
  });
  const orbitRing = new THREE.Mesh(
    new THREE.TorusGeometry(GLOBE_RADIUS * 1.24, 0.008, 8, 96),
    orbitRingMat,
  );
  orbitRing.rotation.x = Math.PI / 2 + 0.22;
  orbitRing.rotation.y = 0.14;
  globeGroup.add(orbitRing);

  // Origin Hub (Bodh Gaya / Mahabodhi Temple)
  const hubPos = latLngToVec3(
    ORIGIN_HUB.coordinates.lat,
    ORIGIN_HUB.coordinates.lng,
    GLOBE_RADIUS,
    new THREE.Vector3(),
  );
  const hubModel = createOriginHubModel();
  hubModel.position.copy(hubPos);
  hubModel.quaternion.setFromUnitVectors(_up, _vecA.copy(hubPos).normalize());
  globeGroup.add(hubModel);

  // Slight visual offset per site so close Bihar pilgrimage markers fan clearly on the globe
  const DISPLAY_COORDS: Record<string, { lat: number; lng: number }> = {
    'mahabodhi-temple': { lat: 24.0, lng: 83.0 },
    'rajgir-circuit': { lat: 25.8, lng: 92.2 },
    'great-buddha-monasteries': { lat: 18.6, lng: 78.2 },
    'nalanda-vaishali': { lat: 30.8, lng: 86.2 },
  };

  // Destination Beacons, Flight Arcs, and Animated Airplanes
  interface RouteRig {
    tour: Tour;
    curve: THREE.QuadraticBezierCurve3;
    airplane: THREE.Group;
    progressOffset: number;
    speed: number;
    beaconGem: THREE.Mesh;
    beaconRing: THREE.Mesh;
    hitProxy: THREE.Mesh;
  }

  const routeRigs: RouteRig[] = [];
  const hitProxies: THREE.Object3D[] = [];

  TOURS.forEach((tour, idx) => {
    const coords = DISPLAY_COORDS[tour.id] ?? tour.coordinates;
    const destPos = latLngToVec3(
      coords.lat,
      coords.lng,
      GLOBE_RADIUS,
      new THREE.Vector3(),
    );

    const { group: beacon, gem, ring, hitProxy } = createDestinationBeacon(tour.category);
    beacon.position.copy(destPos);
    beacon.quaternion.setFromUnitVectors(_up, _vecA.copy(destPos).normalize());
    hitProxy.userData.tour = tour;
    globeGroup.add(beacon);
    hitProxies.push(hitProxy);

    // Great-circle elevated bezier arc from Bodh Gaya Hub to each Sacred Site
    const mid = new THREE.Vector3().addVectors(hubPos, destPos).multiplyScalar(0.5);
    const arcLift = Math.max(0.45, hubPos.distanceTo(destPos) * 0.65);
    mid.normalize().multiplyScalar(GLOBE_RADIUS + arcLift);

    const curve = new THREE.QuadraticBezierCurve3(hubPos.clone(), mid, destPos.clone());
    const arcGeo = new THREE.TubeGeometry(curve, 36, 0.011, 8, false);
    const arcMat = new THREE.MeshStandardMaterial({
      color: tour.category === 'domestic' ? 0x1fa463 : 0xf5a524,
      emissive: tour.category === 'domestic' ? 0x126b40 : 0x9e6305,
      emissiveIntensity: 0.25,
      roughness: 0.4,
      metalness: 0.2,
      transparent: true,
      opacity: 0.85,
    });
    const arcMesh = new THREE.Mesh(arcGeo, arcMat);
    globeGroup.add(arcMesh);

    const airplane = createAirplaneModel();
    globeGroup.add(airplane);

    routeRigs.push({
      tour,
      curve,
      airplane,
      progressOffset: idx * 0.24,
      speed: 0.14 + (idx % 2) * 0.03,
      beaconGem: gem,
      beaconRing: ring,
      hitProxy,
    });
  });

  // Composite Cruise Ship gently sailing in the Bay of Bengal near eastern India
  const cruiseShip = createCruiseShipModel();
  globeGroup.add(cruiseShip);

  // Orbiting Cloud Clusters
  const cloudOrbit = new THREE.Group();
  globeGroup.add(cloudOrbit);
  const cloudConfigs: Array<{ lat: number; lng: number; alt: number; seed: number }> = [
    { lat: 24, lng: 96, alt: 0.34, seed: 1 },
    { lat: 4, lng: 118, alt: 0.38, seed: 2 },
    { lat: -8, lng: 92, alt: 0.32, seed: 3 },
    { lat: 32, lng: 126, alt: 0.36, seed: 4 },
    { lat: -14, lng: 128, alt: 0.4, seed: 5 },
    { lat: 18, lng: 64, alt: 0.35, seed: 6 },
    { lat: 35, lng: -10, alt: 0.36, seed: 7 },
    { lat: 12, lng: -62, alt: 0.35, seed: 8 },
  ];
  cloudConfigs.forEach((cfg) => {
    const cloud = createCloudCluster(cfg.seed);
    const pos = latLngToVec3(cfg.lat, cfg.lng, GLOBE_RADIUS + cfg.alt, new THREE.Vector3());
    cloud.position.copy(pos);
    cloud.quaternion.setFromUnitVectors(_up, _vecA.copy(pos).normalize());
    cloudOrbit.add(cloud);
  });

  // Pre-warm shaders on GPU
  if (!isSoftwareGl) {
    renderer.compile(scene, camera);
  }

  // Camera transition state
  let transitionActive = false;
  let speedMultiplier = 1;
  let hoveredTourId: string | null = null;
  let selectedTourId: string | null = null;
  let simTime = 0;

  controls.addEventListener('start', () => {
    transitionActive = false;
  });

  // Raycasting on dedicated layer 1
  const raycaster = new THREE.Raycaster();
  raycaster.layers.set(1);
  let lastRaycastMs = 0;

  const updatePointer = (event: PointerEvent) => {
    const rect = renderer.domElement.getBoundingClientRect();
    _hitMouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    _hitMouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
  };

  const onPointerMove = (event: PointerEvent) => {
    const now = performance.now();
    if (now - lastRaycastMs < 55) return;
    lastRaycastMs = now;

    updatePointer(event);
    raycaster.setFromCamera(_hitMouse, camera);
    const hits = raycaster.intersectObjects(hitProxies, false);
    if (hits.length > 0) {
      const tour = hits[0].object.userData.tour as Tour;
      renderer.domElement.style.cursor = 'pointer';
      if (hoveredTourId !== tour.id) {
        hoveredTourId = tour.id;
        callbacks.onHoverTour(tour);
      }
    } else {
      renderer.domElement.style.cursor = 'grab';
      if (hoveredTourId !== null) {
        hoveredTourId = null;
        callbacks.onHoverTour(null);
      }
    }
  };

  let pointerDownX = 0;
  let pointerDownY = 0;
  const onPointerDown = (event: PointerEvent) => {
    pointerDownX = event.clientX;
    pointerDownY = event.clientY;
  };

  const onPointerUp = (event: PointerEvent) => {
    const moved = Math.hypot(event.clientX - pointerDownX, event.clientY - pointerDownY);
    if (moved > 6) return;

    updatePointer(event);
    raycaster.setFromCamera(_hitMouse, camera);
    const hits = raycaster.intersectObjects(hitProxies, false);
    if (hits.length > 0) {
      const tour = hits[0].object.userData.tour as Tour;
      focusDestination(tour.id);
      callbacks.onSelectTour(tour);
    }
  };

  renderer.domElement.style.cursor = 'grab';
  renderer.domElement.addEventListener('pointermove', onPointerMove);
  renderer.domElement.addEventListener('pointerdown', onPointerDown);
  renderer.domElement.addEventListener('pointerup', onPointerUp);

  function focusDestination(tourId: string | null) {
    selectedTourId = tourId;
    if (!tourId) {
      cameraPosForLatLng(23.5, 84.5, 5.2, _desiredCamPos);
      _desiredTarget.set(0, 0, 0);
      transitionActive = true;
      return;
    }
    const coords = DISPLAY_COORDS[tourId];
    const tour = TOURS.find((t) => t.id === tourId);
    if (!tour) return;
    const targetCoords = coords ?? tour.coordinates;
    cameraPosForLatLng(targetCoords.lat, targetCoords.lng, 4.15, _desiredCamPos);
    _desiredTarget.set(0, 0, 0);
    transitionActive = true;
  }

  function setMood(mood: LightingMood) {
    const preset = MOOD_PRESETS[mood];
    (scene.background as THREE.Color).setHex(preset.bg);
    if (scene.fog instanceof THREE.FogExp2) {
      scene.fog.color.setHex(preset.fog);
      scene.fog.density = preset.fogDensity;
    }
    keyLight.color.setHex(preset.keyColor);
    keyLight.intensity = preset.keyIntensity;
    hemiLight.color.setHex(preset.hemiSky);
    hemiLight.groundColor.setHex(preset.hemiGround);
    hemiLight.intensity = preset.hemiIntensity;
    rimLight.color.setHex(preset.rimColor);
    rimLight.intensity = preset.rimIntensity;
    renderer.toneMappingExposure = preset.exposure;
    atmoMat.color.setHex(preset.atmoColor);
    atmoMat.opacity = preset.atmoOpacity;
  }

  function setSpeedMultiplier(speed: number) {
    speedMultiplier = speed;
  }

  function resize() {
    const w = Math.max(container.clientWidth, 300);
    const h = Math.max(container.clientHeight, 300);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  }

  // Respect prefers-reduced-motion for ambient travel motion
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let frameId = 0;
  let disposed = false;
  let lastNow = performance.now();

  function afterDraw(cb: () => void) {
    const gl = renderer.getContext() as WebGL2RenderingContext;
    if (!gl || typeof gl.fenceSync !== 'function') {
      frameId = window.setTimeout(cb, 80);
      return;
    }
    const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
    gl.flush();
    const poll = () => {
      if (disposed) {
        if (sync) gl.deleteSync(sync);
        return;
      }
      const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
      if (state === gl.UNSIGNALED) {
        frameId = window.setTimeout(poll, 5);
      } else {
        if (sync) gl.deleteSync(sync);
        frameId = window.setTimeout(cb, 80);
      }
    };
    frameId = window.setTimeout(poll, 5);
  }

  function tick() {
    if (disposed) return;

    const now = performance.now();
    const dt = Math.min((now - lastNow) / 1000, 0.05);
    lastNow = now;

    if (!prefersReduced) {
      simTime += dt * speedMultiplier;
    }

    // Damped camera focus transitions
    if (transitionActive) {
      const alpha = 1 - Math.exp(-5.0 * dt);
      camera.position.lerp(_desiredCamPos, alpha);
      controls.target.lerp(_desiredTarget, alpha);
      if (camera.position.distanceTo(_desiredCamPos) < 0.03) {
        camera.position.copy(_desiredCamPos);
        transitionActive = false;
      }
    }

    // Gentle cloud drift
    cloudOrbit.rotation.y = simTime * 0.045;

    // Animate airplanes along great-circle routes + beacon hover pulse
    for (let i = 0; i < routeRigs.length; i++) {
      const rig = routeRigs[i];
      const t = (rig.progressOffset + simTime * rig.speed) % 1;
      rig.curve.getPointAt(t, _vecA);
      rig.curve.getTangentAt(t, _tangent);

      rig.airplane.position.copy(_vecA);
      _normal.copy(_vecA).normalize();
      _vecB.copy(_vecA).add(_tangent);
      rig.airplane.up.copy(_normal);
      rig.airplane.lookAt(_vecB);

      // Beacon subtle scale & spin highlight
      const isActive =
        rig.tour.id === selectedTourId || rig.tour.id === hoveredTourId;
      const targetScale = isActive ? 1.42 : 1.0;
      const nextScale = THREE.MathUtils.damp(rig.beaconGem.scale.x, targetScale, 8, dt);
      rig.beaconGem.scale.setScalar(nextScale);
      rig.beaconGem.rotation.y = simTime * (isActive ? 2.1 : 0.7);

      const pulse = 0.95 + Math.sin(simTime * 2.8 + i) * 0.25;
      rig.beaconRing.scale.setScalar(isActive ? pulse * 1.4 : pulse);
    }

    // Cruise ship cruising the Bay of Bengal south-east of Bihar
    const shipLat = 15.2 + Math.sin(simTime * 0.35) * 3.2;
    const shipLng = 87.8 + Math.cos(simTime * 0.35) * 2.2;
    latLngToVec3(shipLat, shipLng, GLOBE_RADIUS + 0.015, _vecA);
    const nextLat = 15.2 + Math.sin(simTime * 0.35 + 0.05) * 3.2;
    const nextLng = 87.8 + Math.cos(simTime * 0.35 + 0.05) * 2.2;
    latLngToVec3(nextLat, nextLng, GLOBE_RADIUS + 0.015, _vecB);
    cruiseShip.position.copy(_vecA);
    _normal.copy(_vecA).normalize();
    cruiseShip.up.copy(_normal);
    cruiseShip.lookAt(_vecB);

    controls.update();
    renderer.render(scene, camera);

    if (isSoftwareGl) {
      afterDraw(tick);
    } else {
      frameId = requestAnimationFrame(tick);
    }
  }

  tick();

  return {
    focusDestination,
    setMood,
    setSpeedMultiplier,
    resize,
    dispose: () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);

      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      controls.dispose();

      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material.dispose();
          }
        }
      });

      textures.dispose();
      envTex.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    },
  };
}
