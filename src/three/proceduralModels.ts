import * as THREE from 'three';

/**
 * Composite procedural 3D models (3–12 distinct parts each) with varied
 * roughness/metalness values and bottom-center grounded pivots.
 */

export function createAirplaneModel(): THREE.Group {
  const group = new THREE.Group();
  group.name = 'KingTravelAirliner';

  const bodyMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    roughness: 0.25,
    metalness: 0.12,
    clearcoat: 0.7,
    clearcoatRoughness: 0.2,
  });
  const blueTrimMat = new THREE.MeshStandardMaterial({
    color: 0x0a4e55,
    roughness: 0.35,
    metalness: 0.3,
  });
  const metalMat = new THREE.MeshStandardMaterial({
    color: 0xcbd5e1,
    roughness: 0.22,
    metalness: 0.9,
  });
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0x0f2a4a,
    roughness: 0.1,
    metalness: 0.3,
    clearcoat: 1.0,
  });

  // 1. Lathe fuselage oriented along +Z
  const lathePoints = [
    new THREE.Vector2(0.0, -0.45),
    new THREE.Vector2(0.032, -0.34),
    new THREE.Vector2(0.056, -0.18),
    new THREE.Vector2(0.06, 0.18),
    new THREE.Vector2(0.044, 0.32),
    new THREE.Vector2(0.0, 0.42),
  ];
  const fuselageGeo = new THREE.LatheGeometry(lathePoints, 16);
  fuselageGeo.rotateX(Math.PI / 2);
  const fuselage = new THREE.Mesh(fuselageGeo, bodyMat);
  fuselage.castShadow = true;
  group.add(fuselage);

  // 2. Cockpit glass visor
  const cockpitGeo = new THREE.SphereGeometry(0.043, 12, 8);
  cockpitGeo.scale(1.0, 0.62, 1.35);
  const cockpit = new THREE.Mesh(cockpitGeo, glassMat);
  cockpit.position.set(0, 0.032, 0.26);
  group.add(cockpit);

  // 3. Swept main wing via beveled ExtrudeGeometry
  const wingShape = new THREE.Shape();
  wingShape.moveTo(0, 0.12);
  wingShape.lineTo(0.46, -0.12);
  wingShape.lineTo(0.46, -0.19);
  wingShape.lineTo(0, -0.08);
  wingShape.lineTo(-0.46, -0.19);
  wingShape.lineTo(-0.46, -0.12);
  wingShape.closePath();
  const wingGeo = new THREE.ExtrudeGeometry(wingShape, {
    depth: 0.014,
    bevelEnabled: true,
    bevelThickness: 0.005,
    bevelSize: 0.005,
    bevelSegments: 2,
  });
  wingGeo.rotateX(-Math.PI / 2);
  const wings = new THREE.Mesh(wingGeo, blueTrimMat);
  wings.position.set(0, -0.006, 0.02);
  wings.castShadow = true;
  group.add(wings);

  // 4. Vertical tail fin
  const finShape = new THREE.Shape();
  finShape.moveTo(0, 0);
  finShape.lineTo(-0.14, 0);
  finShape.lineTo(-0.22, 0.22);
  finShape.lineTo(-0.14, 0.22);
  finShape.closePath();
  const finGeo = new THREE.ExtrudeGeometry(finShape, {
    depth: 0.012,
    bevelEnabled: true,
    bevelThickness: 0.003,
    bevelSize: 0.003,
    bevelSegments: 1,
  });
  finGeo.rotateY(Math.PI / 2);
  const fin = new THREE.Mesh(finGeo, blueTrimMat);
  fin.position.set(-0.006, 0.03, -0.2);
  group.add(fin);

  // 5. Horizontal stabilizers
  const stabGeo = new THREE.BoxGeometry(0.32, 0.012, 0.08);
  const stab = new THREE.Mesh(stabGeo, bodyMat);
  stab.position.set(0, 0.02, -0.34);
  group.add(stab);

  // 6 & 7. Twin turbofan engines + intake rims
  const engineGeo = new THREE.CylinderGeometry(0.028, 0.024, 0.13, 12);
  engineGeo.rotateX(Math.PI / 2);
  const rimGeo = new THREE.TorusGeometry(0.027, 0.004, 8, 16);

  [-0.18, 0.18].forEach((x) => {
    const engine = new THREE.Mesh(engineGeo, metalMat);
    engine.position.set(x, -0.032, 0.0);
    group.add(engine);

    const rim = new THREE.Mesh(rimGeo, blueTrimMat);
    rim.position.set(x, -0.032, 0.065);
    group.add(rim);
  });

  // 8. Accent belly fairing stripe
  const bellyGeo = new THREE.CapsuleGeometry(0.024, 0.22, 6, 8);
  bellyGeo.rotateX(Math.PI / 2);
  const belly = new THREE.Mesh(bellyGeo, metalMat);
  belly.position.set(0, -0.048, -0.01);
  group.add(belly);

  // Scale neatly for orbital globe scene
  group.scale.setScalar(0.55);
  return group;
}

export function createCruiseShipModel(): THREE.Group {
  const group = new THREE.Group();
  group.name = 'KingTravelCruiseShip';

  const hullWhite = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    roughness: 0.3,
    metalness: 0.08,
    clearcoat: 0.5,
  });
  const navyMat = new THREE.MeshStandardMaterial({
    color: 0x063b40,
    roughness: 0.48,
    metalness: 0.25,
  });
  const deckWood = new THREE.MeshStandardMaterial({
    color: 0xc29263,
    roughness: 0.8,
    metalness: 0.0,
  });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0x164e78,
    roughness: 0.15,
    metalness: 0.85,
  });
  const accentOrange = new THREE.MeshStandardMaterial({
    color: 0xf5a524,
    roughness: 0.4,
    metalness: 0.15,
  });

  // 1. Tapered hull silhouette
  const hullShape = new THREE.Shape();
  hullShape.moveTo(0, 0.24);
  hullShape.quadraticCurveTo(0.075, 0.14, 0.068, -0.19);
  hullShape.lineTo(-0.068, -0.19);
  hullShape.quadraticCurveTo(-0.075, 0.14, 0, 0.24);
  const hullGeo = new THREE.ExtrudeGeometry(hullShape, {
    depth: 0.06,
    bevelEnabled: true,
    bevelThickness: 0.01,
    bevelSize: 0.006,
    bevelSegments: 2,
  });
  hullGeo.rotateX(-Math.PI / 2);
  const hull = new THREE.Mesh(hullGeo, navyMat);
  hull.position.y = 0.0;
  group.add(hull);

  // 2. Main upper white hull band
  const upperDeck = new THREE.Mesh(
    new THREE.BoxGeometry(0.118, 0.048, 0.33),
    hullWhite,
  );
  upperDeck.position.set(0, 0.088, -0.02);
  group.add(upperDeck);

  // 3. Teak sun deck strip
  const teak = new THREE.Mesh(
    new THREE.BoxGeometry(0.104, 0.014, 0.29),
    deckWood,
  );
  teak.position.set(0, 0.118, -0.02);
  group.add(teak);

  // 4. Mid superstructure cabin
  const cabin = new THREE.Mesh(
    new THREE.BoxGeometry(0.092, 0.048, 0.22),
    hullWhite,
  );
  cabin.position.set(0, 0.148, -0.02);
  group.add(cabin);

  // 5. Bridge glass band
  const bridge = new THREE.Mesh(
    new THREE.BoxGeometry(0.098, 0.02, 0.09),
    glassMat,
  );
  bridge.position.set(0, 0.16, 0.06);
  group.add(bridge);

  // 6. Funnel stack + gold accent collar
  const funnel = new THREE.Mesh(
    new THREE.CylinderGeometry(0.02, 0.028, 0.065, 10),
    navyMat,
  );
  funnel.position.set(0, 0.205, -0.06);
  group.add(funnel);

  const collar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.022, 0.024, 0.016, 10),
    accentOrange,
  );
  collar.position.set(0, 0.215, -0.06);
  group.add(collar);

  // 7. Forward mast antenna
  const mast = new THREE.Mesh(
    new THREE.CylinderGeometry(0.004, 0.006, 0.09, 6),
    hullWhite,
  );
  mast.position.set(0, 0.21, 0.05);
  group.add(mast);

  group.scale.setScalar(0.62);
  return group;
}

export function createDestinationBeacon(
  category: 'domestic' | 'international',
): { group: THREE.Group; gem: THREE.Mesh; ring: THREE.Mesh; hitProxy: THREE.Mesh } {
  const group = new THREE.Group();
  const primaryColor = category === 'domestic' ? 0x1fa463 : 0xf5a524;

  const brassMat = new THREE.MeshStandardMaterial({
    color: 0xe6edf5,
    roughness: 0.24,
    metalness: 0.85,
  });
  const gemMat = new THREE.MeshPhysicalMaterial({
    color: primaryColor,
    emissive: primaryColor,
    emissiveIntensity: 0.35,
    roughness: 0.18,
    metalness: 0.15,
    clearcoat: 1.0,
  });
  const ringMat = new THREE.MeshBasicMaterial({
    color: primaryColor,
    transparent: true,
    opacity: 0.72,
    side: THREE.DoubleSide,
  });

  // 1. Stepped metallic base disc grounded flush at y=0
  const baseDisc = new THREE.Mesh(
    new THREE.CylinderGeometry(0.075, 0.095, 0.026, 20),
    brassMat,
  );
  baseDisc.position.y = 0.013;
  group.add(baseDisc);

  // 2. Inner colored collar
  const collar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.052, 0.062, 0.022, 16),
    gemMat,
  );
  collar.position.y = 0.035;
  group.add(collar);

  // 3. Tapered pin mast
  const mast = new THREE.Mesh(
    new THREE.CylinderGeometry(0.014, 0.022, 0.24, 12),
    brassMat,
  );
  mast.position.y = 0.16;
  group.add(mast);

  // 4. Glowing faceted gem cap
  const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.088, 1), gemMat);
  gem.position.y = 0.33;
  gem.castShadow = true;
  group.add(gem);

  // 5. Floating halo ring
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.11, 0.15, 32), ringMat);
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.022;
  group.add(ring);

  // 6. Invisible larger hit proxy sphere on Layer 1 for crisp raycasting
  const hitProxy = new THREE.Mesh(
    new THREE.SphereGeometry(0.24, 10, 10),
    new THREE.MeshBasicMaterial({ visible: false }),
  );
  hitProxy.position.y = 0.22;
  hitProxy.layers.set(1);
  group.add(hitProxy);

  return { group, gem, ring, hitProxy };
}

export function createOriginHubModel(): THREE.Group {
  const group = new THREE.Group();
  const baseMat = new THREE.MeshStandardMaterial({
    color: 0x0a4e55,
    roughness: 0.32,
    metalness: 0.55,
  });
  const towerMat = new THREE.MeshStandardMaterial({
    color: 0xfbf7ef,
    roughness: 0.4,
    metalness: 0.1,
  });
  const capMat = new THREE.MeshStandardMaterial({
    color: 0xc99622,
    roughness: 0.25,
    metalness: 0.85,
  });
  const bulbMat = new THREE.MeshStandardMaterial({
    color: 0xffd166,
    emissive: 0xffb703,
    emissiveIntensity: 0.85,
    roughness: 0.2,
  });

  // 1. Hexagonal plinth
  const plinth = new THREE.Mesh(
    new THREE.CylinderGeometry(0.095, 0.115, 0.04, 6),
    baseMat,
  );
  plinth.position.y = 0.02;
  group.add(plinth);

  // 2. White lighthouse-style spire tower
  const tower = new THREE.Mesh(
    new THREE.CylinderGeometry(0.036, 0.06, 0.22, 12),
    towerMat,
  );
  tower.position.y = 0.14;
  group.add(tower);

  // 3. Gallery ring
  const gallery = new THREE.Mesh(
    new THREE.CylinderGeometry(0.052, 0.048, 0.02, 12),
    baseMat,
  );
  gallery.position.y = 0.255;
  group.add(gallery);

  // 4. Glowing lantern bulb
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.034, 12, 12), bulbMat);
  bulb.position.y = 0.285;
  group.add(bulb);

  // 5. Metallic cupola cap
  const dome = new THREE.Mesh(
    new THREE.ConeGeometry(0.046, 0.06, 12),
    capMat,
  );
  dome.position.y = 0.335;
  group.add(dome);

  return group;
}

export function createCloudCluster(seed: number): THREE.Group {
  const group = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.96,
    metalness: 0.0,
    transparent: true,
    opacity: 0.84,
  });

  const offsets: Array<[number, number, number, number]> = [
    [0, 0, 0, 0.11],
    [0.095, -0.015, 0.02, 0.08],
    [-0.095, -0.01, -0.02, 0.075],
    [0.04, 0.04, -0.03, 0.07],
    [-0.035, 0.03, 0.04, 0.065],
  ];

  offsets.forEach(([x, y, z, r], i) => {
    const jitter = Math.sin(seed * 7.3 + i * 2.1) * 0.014;
    const puff = new THREE.Mesh(new THREE.SphereGeometry(r + jitter * 0.4, 10, 8), mat);
    puff.position.set(x + jitter, y, z - jitter * 0.6);
    puff.scale.set(1.2, 0.62, 0.95);
    group.add(puff);
  });

  return group;
}
