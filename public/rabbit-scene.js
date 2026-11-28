
/**
 * Faceted crystalline rabbit head
 * Designed to match the ear geometry style
 */
function createFacetedCrystallineHead() {
  const group = new THREE.Group();
  group.name = 'CrystallineHead';

  // ===================== HEAD GEOMETRY =====================
  const vertices = new Float32Array([
    // Center front
     0.00,  0.18,  0.32,   // 0  - nose tip area

    // Muzzle
     0.14,  0.12,  0.28,   // 1
    -0.14,  0.12,  0.28,   // 2
     0.18,  0.02,  0.22,   // 3
    -0.18,  0.02,  0.22,   // 4
     0.00, -0.06,  0.24,   // 5  - chin

    // Cheeks
     0.28,  0.18,  0.18,   // 6
    -0.28,  0.18,  0.18,   // 7
     0.32,  0.05,  0.08,   // 8
    -0.32,  0.05,  0.08,   // 9

    // Eye sockets area
     0.19,  0.32,  0.22,   // 10
    -0.19,  0.32,  0.22,   // 11
     0.24,  0.38,  0.12,   // 12
    -0.24,  0.38,  0.12,   // 13

    // Forehead
     0.00,  0.48,  0.18,   // 14
     0.16,  0.52,  0.08,   // 15
    -0.16,  0.52,  0.08,   // 16
     0.00,  0.55, -0.02,   // 17

    // Top of head (ear attachment zone)
     0.18,  0.58, -0.08,   // 18
    -0.18,  0.58, -0.08,   // 19
     0.00,  0.62, -0.14,   // 20

    // Back of head
     0.26,  0.35, -0.18,   // 21
    -0.26,  0.35, -0.18,   // 22
     0.20,  0.15, -0.24,   // 23
    -0.20,  0.15, -0.24,   // 24
     0.00,  0.08, -0.26,   // 25
     0.00,  0.42, -0.22,   // 26

    // Side crystal spikes
     0.36,  0.28,  0.04,   // 27
    -0.36,  0.28,  0.04,   // 28
     0.34,  0.42, -0.06,   // 29
    -0.34,  0.42, -0.06,   // 30
  ]);

  const indices = [
    // ===== Front muzzle =====
    0, 1, 3,
    0, 3, 5,
    0, 2, 4,
    0, 4, 5,
    1, 2, 0,
    3, 4, 5,

    // Cheeks
    1, 6, 3,
    3, 6, 8,
    2, 7, 4,
    4, 7, 9,
    6, 8, 27,
    7, 9, 28,

    // Eye area
    1, 10, 6,
    6, 10, 12,
    2, 11, 7,
    7, 11, 13,
    10, 14, 12,
    11, 14, 13,
    10, 11, 14,

    // Forehead
    12, 15, 14,
    13, 16, 14,
    14, 15, 17,
    14, 16, 17,
    15, 18, 17,
    16, 19, 17,
    17, 18, 20,
    17, 19, 20,

    // Top / ear base
    15, 18, 12,
    16, 19, 13,
    18, 20, 26,
    19, 20, 26,

    // Sides
    6, 12, 29,
    12, 18, 29,
    7, 13, 30,
    13, 19, 30,
    8, 27, 21,
    9, 28, 22,

    // Back of head
    18, 21, 29,
    19, 22, 30,
    21, 26, 20,
    22, 26, 20,
    21, 23, 25,
    22, 24, 25,
    21, 26, 23,
    22, 26, 24,
    23, 25, 24,

    // Lower back connection
    8, 21, 23,
    9, 22, 24,
    3, 8, 23,
    4, 9, 24,
    5, 3, 23,
    5, 4, 24,
    5, 23, 25,
    5, 24, 25,
  ];

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(vertices, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();

  const crystalMat = new THREE.MeshStandardMaterial({
    color: 0xa34bff,
    metalness: 0.8,
    roughness: 0.23,
    flatShading: true,
    transparent: true,
    opacity: 0.94,
    side: THREE.DoubleSide,
  });

  const headMesh = new THREE.Mesh(geometry, crystalMat);
  group.add(headMesh);

  // ===================== EYES =====================
  const eyeGeo = new THREE.SphereGeometry(0.085, 16, 12);
  const eyeMat = new THREE.MeshStandardMaterial({
    color: 0x050508,
    metalness: 0.9,
    roughness: 0.15,
    emissive: 0x000000,
  });

  const leftEye = new THREE.Mesh(eyeGeo, eyeMat);
  leftEye.position.set(-0.145, 0.305, 0.195);
  leftEye.scale.set(1, 1.05, 0.85);
  group.add(leftEye);

  const rightEye = new THREE.Mesh(eyeGeo, eyeMat);
  rightEye.position.set(0.145, 0.305, 0.195);
  rightEye.scale.set(1, 1.05, 0.85);
  group.add(rightEye);

  // Small specular highlight on eyes
  const highlightGeo = new THREE.SphereGeometry(0.025, 8, 6);
  const highlightMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  
  const leftHighlight = new THREE.Mesh(highlightGeo, highlightMat);
  leftHighlight.position.set(-0.12, 0.33, 0.255);
  group.add(leftHighlight);

  const rightHighlight = new THREE.Mesh(highlightGeo, highlightMat);
  rightHighlight.position.set(0.12, 0.33, 0.255);
  group.add(rightHighlight);

  // ===================== CYAN FACE CIRCUITS =====================
  const circuitMat = new THREE.MeshBasicMaterial({
    color: 0x00f0ff,
    transparent: true,
    opacity: 0.9,
    side: THREE.DoubleSide,
  });

  // Main forehead + eye circuit
  const circuitVerts = new Float32Array([
    // Center forehead
     0.00, 0.46, 0.175,
     0.11, 0.41, 0.195,
    -0.11, 0.41, 0.195,
     0.16, 0.33, 0.205,
    -0.16, 0.33, 0.205,
     0.08, 0.27, 0.23,
    -0.08, 0.27, 0.23,
     0.00, 0.22, 0.25,
  ]);

  const circuitIndices = [
    0, 1, 2,
    1, 3, 5,
    2, 4, 6,
    1, 5, 7,
    2, 6, 7,
    5, 6, 7,
  ];

  const circuitGeo = new THREE.BufferGeometry();
  circuitGeo.setAttribute('position', new THREE.BufferAttribute(circuitVerts, 3));
  circuitGeo.setIndex(circuitIndices);

  const circuit = new THREE.Mesh(circuitGeo, circuitMat);
  group.add(circuit);

  // Thin accent lines across the face
  const lineMat = new THREE.LineBasicMaterial({
    color: 0x00e7ff,
    transparent: true,
    opacity: 0.8,
  });

  const linePoints1 = [
    new THREE.Vector3(-0.18, 0.36, 0.19),
    new THREE.Vector3(-0.08, 0.44, 0.18),
    new THREE.Vector3(0.08, 0.44, 0.18),
    new THREE.Vector3(0.18, 0.36, 0.19),
  ];
  const line1 = new THREE.Line(
    new THREE.BufferGeometry().setFromPoints(linePoints1),
    lineMat
  );
  group.add(line1);

  const linePoints2 = [
    new THREE.Vector3(-0.13, 0.28, 0.22),
    new THREE.Vector3(0.00, 0.34, 0.21),
    new THREE.Vector3(0.13, 0.28, 0.22),
  ];
  const line2 = new THREE.Line(
    new THREE.BufferGeometry().setFromPoints(linePoints2),
    lineMat
  );
  group.add(line2);

  // ===================== NOSE (slightly softer) =====================
  const noseGeo = new THREE.SphereGeometry(0.045, 10, 8);
  const noseMat = new THREE.MeshStandardMaterial({
    color: 0xe8a0c8,
    roughness: 0.55,
    metalness: 0.1,
  });
  const nose = new THREE.Mesh(noseGeo, noseMat);
  nose.position.set(0, 0.13, 0.31);
  nose.scale.set(1.1, 0.75, 0.9);
  group.add(nose);

  return group;
}


/**
 * Faceted crystalline rabbit torso
 * Matches the style of the head and ears
 */
function createFacetedCrystallineTorso() {
  const group = new THREE.Group();
  group.name = 'CrystallineTorso';

  // ===================== TORSO GEOMETRY =====================
  const vertices = new Float32Array([
    // === Upper chest / neck connection ===
     0.00,  0.62,  0.08,   // 0  - top center (neck)
     0.18,  0.58,  0.12,   // 1
    -0.18,  0.58,  0.12,   // 2
     0.22,  0.55, -0.06,   // 3
    -0.22,  0.55, -0.06,   // 4
     0.00,  0.57, -0.14,   // 5

    // === Upper body ===
     0.28,  0.42,  0.18,   // 6
    -0.28,  0.42,  0.18,   // 7
     0.34,  0.38,  0.02,   // 8
    -0.34,  0.38,  0.02,   // 9
     0.26,  0.40, -0.16,   // 10
    -0.26,  0.40, -0.16,   // 11
     0.00,  0.45, -0.22,   // 12

    // === Mid body (widest part) ===
     0.36,  0.18,  0.22,   // 13
    -0.36,  0.18,  0.22,   // 14
     0.42,  0.15,  0.04,   // 15
    -0.42,  0.15,  0.04,   // 16
     0.32,  0.16, -0.18,   // 17
    -0.32,  0.16, -0.18,   // 18
     0.00,  0.20, -0.26,   // 19

    // === Lower body ===
     0.30, -0.05,  0.20,   // 20
    -0.30, -0.05,  0.20,   // 21
     0.36, -0.08,  0.02,   // 22
    -0.36, -0.08,  0.02,   // 23
     0.26, -0.06, -0.16,   // 24
    -0.26, -0.06, -0.16,   // 25
     0.00, -0.02, -0.22,   // 26

    // === Bottom / hip area (where paws attach) ===
     0.22, -0.28,  0.14,   // 27
    -0.22, -0.28,  0.14,   // 28
     0.26, -0.32,  0.00,   // 29
    -0.26, -0.32,  0.00,   // 30
     0.16, -0.30, -0.12,   // 31
    -0.16, -0.30, -0.12,   // 32
     0.00, -0.34, -0.06,   // 33  - bottom center

    // === Extra crystal side spikes ===
     0.46,  0.28,  0.08,   // 34
    -0.46,  0.28,  0.08,   // 35
     0.44,  0.05,  0.10,   // 36
    -0.44,  0.05,  0.10,   // 37
     0.38,  0.30, -0.10,   // 38
    -0.38,  0.30, -0.10,   // 39
  ]);

  const indices = [
    // ===== Neck / top =====
    0, 1, 2,
    1, 3, 0,
    2, 4, 0,
    3, 5, 0,
    4, 5, 0,
    1, 6, 3,
    2, 7, 4,

    // Upper body front
    1, 6, 13,
    2, 7, 14,
    6, 13, 8,
    7, 14, 9,
    6, 8, 34,
    7, 9, 35,

    // Upper sides + back
    3, 8, 10,
    4, 9, 11,
    8, 10, 38,
    9, 11, 39,
    3, 10, 5,
    4, 11, 5,
    5, 10, 12,
    5, 11, 12,
    10, 17, 12,
    11, 18, 12,

    // Mid body
    13, 15, 8,
    14, 16, 9,
    13, 20, 15,
    14, 21, 16,
    15, 22, 36,
    16, 23, 37,
    8, 15, 34,
    9, 16, 35,

    // Mid back
    15, 17, 8,
    16, 18, 9,
    17, 19, 12,
    18, 19, 12,
    15, 17, 22,
    16, 18, 23,
    17, 24, 19,
    18, 25, 19,

    // Lower body front
    13, 20, 27,
    14, 21, 28,
    20, 27, 22,
    21, 28, 23,
    20, 22, 36,
    21, 23, 37,

    // Lower sides + back
    22, 24, 17,
    23, 25, 18,
    22, 29, 24,
    23, 30, 25,
    24, 26, 19,
    25, 26, 19,
    24, 31, 26,
    25, 32, 26,

    // Bottom / hip
    27, 29, 22,
    28, 30, 23,
    27, 33, 29,
    28, 33, 30,
    29, 31, 24,
    30, 32, 25,
    29, 33, 31,
    30, 33, 32,
    31, 33, 26,
    32, 33, 26,
    27, 28, 33,

    // Extra crystal spikes
    34, 8, 15,
    34, 15, 36,
    35, 9, 16,
    35, 16, 37,
    38, 10, 17,
    38, 17, 15,
    39, 11, 18,
    39, 18, 16,
  ];

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(vertices, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();

  const crystalMat = new THREE.MeshStandardMaterial({
    color: 0x9b4dff,
    metalness: 0.78,
    roughness: 0.25,
    flatShading: true,
    transparent: true,
    opacity: 0.93,
    side: THREE.DoubleSide,
  });

  const torsoMesh = new THREE.Mesh(geometry, crystalMat);
  group.add(torsoMesh);

  // ===================== SUBTLE CYAN CIRCUITS =====================
  const circuitMat = new THREE.MeshBasicMaterial({
    color: 0x00eaff,
    transparent: true,
    opacity: 0.55,
    side: THREE.DoubleSide,
  });

  // A few geometric lines running across the chest and sides
  const circuitVerts = new Float32Array([
     0.00,  0.48,  0.15,
     0.19,  0.41,  0.17,
    -0.19,  0.41,  0.17,
     0.27,  0.28,  0.19,
    -0.27,  0.28,  0.19,
     0.18,  0.12,  0.20,
    -0.18,  0.12,  0.20,
  ]);

  const circuitIndices = [
    0, 1, 2,
    1, 3, 5,
    2, 4, 6,
  ];

  const circuitGeo = new THREE.BufferGeometry();
  circuitGeo.setAttribute('position', new THREE.BufferAttribute(circuitVerts, 3));
  circuitGeo.setIndex(circuitIndices);

  const circuits = new THREE.Mesh(circuitGeo, circuitMat);
  group.add(circuits);

  // Thin accent lines
  const lineMat = new THREE.LineBasicMaterial({
    color: 0x00f2ff,
    transparent: true,
    opacity: 0.65,
  });

  const line1 = new THREE.Line(
    new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(-0.25, 0.35, 0.16),
      new THREE.Vector3(0.00, 0.43, 0.15),
      new THREE.Vector3(0.25, 0.35, 0.16),
    ]),
    lineMat
  );
  group.add(line1);

  const line2 = new THREE.Line(
    new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(-0.22, 0.18, 0.19),
      new THREE.Vector3(0.00, 0.24, 0.18),
      new THREE.Vector3(0.22, 0.18, 0.19),
    ]),
    lineMat
  );
  group.add(line2);

  return group;
}


/**
 * Complex faceted crystalline rabbit ear
 * @param {boolean} isLeft
 * @returns {THREE.Group}
 */
function createFacetedCrystallineEar(isLeft = true) {
  const group = new THREE.Group();

  // ========== MAIN CRYSTAL EAR GEOMETRY ==========
  const vertices = new Float32Array([
    // Base (bottom of ear)
     0.00, 0.00,  0.00,   // 0
     0.16, 0.08,  0.06,   // 1
    -0.14, 0.09,  0.05,   // 2

    // Lower mid section
     0.22, 0.32,  0.09,   // 3
    -0.20, 0.34,  0.08,   // 4
     0.05, 0.28, -0.07,   // 5  (back)

    // Mid section
     0.25, 0.58,  0.11,   // 6
    -0.23, 0.61,  0.10,   // 7
     0.08, 0.55, -0.09,   // 8

    // Upper mid
     0.20, 0.85,  0.10,   // 9
    -0.18, 0.88,  0.09,   // 10
     0.04, 0.82, -0.08,   // 11

    // Tip
     0.07, 1.18,  0.06,   // 12
    -0.06, 1.20,  0.05,   // 13
     0.01, 1.12, -0.05,   // 14

    // Extra crystal facets (side spikes)
     0.31, 0.45,  0.04,   // 15
    -0.29, 0.48,  0.03,   // 16
     0.27, 0.72,  0.05,   // 17
    -0.25, 0.75,  0.04,   // 18
  ]);

  // Faces (triangles) – crystalline look
  const indices = [
    // Front face
    0, 1, 3,
    0, 3, 6,
    0, 6, 9,
    0, 9, 12,
    0, 2, 4,
    0, 4, 7,
    0, 7, 10,
    0, 10, 13,
    1, 2, 0,

    // Front crystal planes
    1, 3, 15,
    3, 6, 15,
    6, 9, 17,
    9, 12, 17,
    2, 4, 16,
    4, 7, 16,
    7, 10, 18,
    10, 13, 18,

    // Connecting side facets
    3, 15, 6,
    6, 15, 17,
    4, 16, 7,
    7, 16, 18,

    // Tip
    9, 12, 13,
    9, 13, 10,
    12, 14, 13,

    // Back face
    0, 5, 1,
    1, 5, 3,
    3, 5, 8,
    3, 8, 6,
    6, 8, 11,
    6, 11, 9,
    9, 11, 14,
    9, 14, 12,

    0, 2, 5,
    2, 4, 5,
    4, 8, 5,
    4, 7, 8,
    7, 11, 8,
    7, 10, 11,
    10, 14, 11,
    10, 13, 14,

    // Extra side crystal faces
    15, 3, 8,
    15, 8, 6,
    16, 4, 8,
    16, 8, 7,
    17, 6, 11,
    17, 11, 9,
    18, 7, 11,
    18, 11, 10,
  ];

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(vertices, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();

  // Mirror for left ear
  if (isLeft) {
    geometry.scale(-1, 1, 1);
  }

  const crystalMat = new THREE.MeshStandardMaterial({
    color: 0xa855ff,
    metalness: 0.82,
    roughness: 0.22,
    flatShading: true,          // keeps the crystalline facets sharp
    transparent: true,
    opacity: 0.93,
    side: THREE.DoubleSide,
    envMapIntensity: 1.4,
  });

  const earMesh = new THREE.Mesh(geometry, crystalMat);
  group.add(earMesh);

  // ========== CYAN GEOMETRIC CIRCUITS ==========
  const circuitMat = new THREE.MeshBasicMaterial({
    color: 0x00f2ff,
    transparent: true,
    opacity: 0.88,
    side: THREE.DoubleSide,
  });

  // Circuit vertices (slightly in front of the surface)
  const circuitVerts = new Float32Array([
     0.04, 0.22, 0.095,
     0.13, 0.48, 0.105,
     0.09, 0.71, 0.100,
     0.02, 0.95, 0.090,
    -0.05, 0.78, 0.095,
    -0.02, 0.41, 0.100,
  ]);

  const circuitIndices = [
    0, 1, 5,
    1, 2, 5,
    2, 4, 5,
    2, 3, 4,
  ];

  const circuitGeo = new THREE.BufferGeometry();
  circuitGeo.setAttribute('position', new THREE.BufferAttribute(circuitVerts, 3));
  circuitGeo.setIndex(circuitIndices);

  if (isLeft) {
    circuitGeo.scale(-1, 1, 1);
  }

  const circuit = new THREE.Mesh(circuitGeo, circuitMat);
  group.add(circuit);

  // Thin accent lines
  const lineMat = new THREE.LineBasicMaterial({
    color: 0x00eaff,
    transparent: true,
    opacity: 0.75,
  });

  const linePoints = [
    new THREE.Vector3(0.06, 0.25, 0.098),
    new THREE.Vector3(0.14, 0.52, 0.108),
    new THREE.Vector3(0.08, 0.82, 0.098),
    new THREE.Vector3(0.01, 1.05, 0.085),
  ];

  if (isLeft) {
    linePoints.forEach(p => (p.x *= -1));
  }

  const lineGeo = new THREE.BufferGeometry().setFromPoints(linePoints);
  const lines = new THREE.Line(lineGeo, lineMat);
  group.add(lines);

  group.name = isLeft ? 'LeftEar_Faceted' : 'RightEar_Faceted';
  return group;
}


/**
 * Soft furry rabbit paw
 * @param {'front' | 'back'} type
 * @param {boolean} isLeft
 */
function createSoftFurryPaw(type = 'front', isLeft = true) {
  const group = new THREE.Group();
  group.name = `${isLeft ? 'Left' : 'Right'}${type === 'front' ? 'Front' : 'Back'}Paw`;

  // ========== MAIN PAW (soft volume) ==========
  // Slightly different proportions for front vs back
  const isFront = type === 'front';

  const pawShape = new THREE.SphereGeometry(
    isFront ? 0.145 : 0.135,
    12,
    10
  );

  // Flatten and shape it into a paw
  pawShape.scale(
    isFront ? 1.15 : 1.05,
    isFront ? 0.72 : 0.68,
    isFront ? 1.25 : 1.15
  );

  const furMat = new THREE.MeshStandardMaterial({
    color: 0xc9a0e8,          // soft lavender
    roughness: 0.92,
    metalness: 0.05,
    flatShading: false,       // smooth for fur feel
  });

  const paw = new THREE.Mesh(pawShape, furMat);
  group.add(paw);

  // ========== TOES / DIGITS ==========
  const toeGeo = new THREE.SphereGeometry(0.042, 8, 6);
  const toeMat = new THREE.MeshStandardMaterial({
    color: 0xbf95e0,
    roughness: 0.88,
    metalness: 0.04,
  });

  const toeOffsets = isFront
    ? [
        { x: -0.07, z: 0.11 },
        { x: -0.025, z: 0.14 },
        { x:  0.025, z: 0.14 },
        { x:  0.07, z: 0.11 },
      ]
    : [
        { x: -0.06, z: 0.10 },
        { x: -0.02, z: 0.12 },
        { x:  0.02, z: 0.12 },
        { x:  0.06, z: 0.10 },
      ];

  toeOffsets.forEach((offset, i) => {
    const toe = new THREE.Mesh(toeGeo, toeMat);
    toe.position.set(offset.x, -0.045, offset.z);
    toe.scale.set(1, 0.75, 1.1);
    group.add(toe);
  });

  // ========== PADS (pinkish) ==========
  const padMat = new THREE.MeshStandardMaterial({
    color: 0xe8a0b8,          // soft pink
    roughness: 0.7,
    metalness: 0.08,
  });

  // Main large pad
  const mainPadGeo = new THREE.SphereGeometry(0.055, 10, 8);
  const mainPad = new THREE.Mesh(mainPadGeo, padMat);
  mainPad.scale.set(1.3, 0.35, 1.1);
  mainPad.position.set(0, -0.08, 0.02);
  group.add(mainPad);

  // Smaller toe pads
  const smallPadGeo = new THREE.SphereGeometry(0.022, 6, 5);
  toeOffsets.forEach((offset) => {
    const pad = new THREE.Mesh(smallPadGeo, padMat);
    pad.position.set(offset.x * 0.9, -0.075, offset.z * 0.85);
    pad.scale.set(1, 0.4, 1);
    group.add(pad);
  });

  // ========== VERY LIGHT FUR “FLUFF” (optional detail) ==========
  // Tiny spheres to suggest soft volume at the edges
  const fluffMat = new THREE.MeshStandardMaterial({
    color: 0xd4b0f0,
    roughness: 1,
    metalness: 0,
    transparent: true,
    opacity: 0.55,
  });

  const fluffPositions = [
    { x: 0.11, y: 0.04, z: 0.06 },
    { x: -0.11, y: 0.04, z: 0.06 },
    { x: 0.08, y: 0.06, z: -0.05 },
    { x: -0.08, y: 0.06, z: -0.05 },
  ];

  fluffPositions.forEach((pos) => {
    const fluff = new THREE.Mesh(
      new THREE.SphereGeometry(0.035, 6, 5),
      fluffMat
    );
    fluff.position.set(pos.x, pos.y, pos.z);
    group.add(fluff);
  });

  // Mirror for left side
  if (isLeft) {
    group.scale.x = -1;
  }

  return group;
}


/** Soft radial texture: use for halos, round particles, or a blob shadow. */
function glowTexture(hex) {
  const rgb = [hex >> 16, (hex >> 8) & 255, hex & 255].join(',');
  const cv = document.createElement('canvas');
  cv.width = cv.height = 128;
  const g = cv.getContext('2d');
  const grad = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grad.addColorStop(0, `rgba(${rgb},1)`);
  grad.addColorStop(0.35, `rgba(${rgb},0.35)`);
  grad.addColorStop(1, `rgba(${rgb},0)`);
  g.fillStyle = grad;
  g.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(cv);
}

function glowSprite(hex, size, opacity) {
  const s = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: glowTexture(hex),
      blending: THREE.AdditiveBlending,
      transparent: true,
      opacity,
      depthTest: false,
      depthWrite: false,
    })
  );
  s.scale.setScalar(size);
  return s;
}

/** Sitting crystal rabbit, facing +z, feet on y = 0. About 2.1 units tall. */
function createCrystalRabbit() {
  const rabbit = new THREE.Group();
  rabbit.name = 'CrystalRabbit';

  const body = createFacetedCrystallineTorso();
  body.position.y = 0.36;
  body.rotation.x = 0.1; // slight hunch
  rabbit.add(body);

  const head = createFacetedCrystallineHead();
  head.scale.setScalar(0.85);
  head.position.set(0, 0.88, 0.14);
  head.rotation.set(-0.12, -0.45, 0.04); // chin up, looking to one side
  rabbit.add(head);

  // Ears ride on the head. Right ear bigger, left ear shorter, like the reference.
  const ears = [-1, 1].map((side) => {
    const ear = createFacetedCrystallineEar(side < 0);
    ear.scale.setScalar(side > 0 ? 0.68 : 0.56);
    ear.position.set(side * 0.13, 0.55, -0.09);
    ear.rotation.set(-0.28, side * 0.3, -side * 0.2);
    ear.userData.z = ear.rotation.z;
    head.add(ear);
    return ear;
  });

  // Hind paws: soles toward the viewer, splayed. Front paws: flat in front of the chest.
  for (const side of [-1, 1]) {
    const hind = createSoftFurryPaw('back', side < 0);
    hind.scale.multiplyScalar(1.45); // multiply keeps the left-paw mirror
    hind.position.set(side * 0.5, 0.27, 0.3);
    hind.rotation.set(-1.25, side * 0.35, side * 0.25);
    const front = createSoftFurryPaw('front', side < 0);
    front.scale.multiplyScalar(0.85);
    front.position.set(side * 0.17, 0.1, 0.4);
    rabbit.add(hind, front);
  }

  const tail = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.17, 0),
    new THREE.MeshStandardMaterial({
      color: 0xb36bff, metalness: 0.8, roughness: 0.2,
      flatShading: true, transparent: true, opacity: 0.93,
    })
  );
  tail.position.set(0, 0.26, -0.3);
  rabbit.add(tail);

  // Inner glow: every faceted crystal part gets a purple emissive lift.
  rabbit.traverse((o) => {
    if (o.isMesh && o.material.flatShading) {
      o.material.emissive.set(0x4a14b8);
      o.material.emissiveIntensity = 0.5;
    }
  });

  const faceGlow = glowSprite(0x00f0ff, 1.1, 0.4);
  faceGlow.position.set(0, 0.3, 0.15);
  head.add(faceGlow);

  const aura = glowSprite(0x9b4dff, 3, 0.3);
  aura.position.y = 0.8;
  aura.renderOrder = -1;
  rabbit.add(aura);

  rabbit.userData = { body, head, ears, faceGlow };
  return rabbit;
}

/** Idle motion: breathing, head sway, ear twitches, pulsing face glow. Call each frame with elapsed seconds. */
function animateCrystalRabbit(rabbit, t) {
  const { body, head, ears, faceGlow } = rabbit.userData;
  const breath = Math.sin(t * 1.6);
  body.scale.set(1 + breath * 0.01, 1 + breath * 0.02, 1 + breath * 0.01);
  head.rotation.y = -0.45 + Math.sin(t * 0.5) * 0.12;
  head.rotation.x = -0.12 + Math.sin(t * 0.8) * 0.03;
  ears.forEach((ear, i) => {
    const twitch = Math.pow(Math.max(0, Math.sin(t * 1.9 + i * 2.1)), 14) * 0.25;
    ear.rotation.z = ear.userData.z + (i ? -twitch : twitch);
  });
  faceGlow.material.opacity = 0.4 + Math.sin(t * 2) * 0.1;
}

// ===== Night forest viewer (page only) =====
const NIGHT = 0x0a1626;
const viewer = document.querySelector('.viewer-stage');
const canvas = document.getElementById('c');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.25;

const scene = new THREE.Scene();
scene.background = new THREE.Color(NIGHT);
scene.fog = new THREE.FogExp2(NIGHT, 0.085);

const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 60);
const target = new THREE.Vector3(0, 0.95, 0);
camera.position.set(0.45, 0.15, 1).add(target); // direction only; resize() sets distance
let fitted = 0;
function resize() {
  const width = viewer.clientWidth;
  const height = viewer.clientHeight;
  renderer.setSize(width, height, false);
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
  if (Math.abs(camera.aspect - fitted) > 0.2) {
    camera.position.sub(target).setLength(Math.max(4.2, 3.4 / camera.aspect)).add(target);
    fitted = camera.aspect;
  }
}
resize();
new ResizeObserver(resize).observe(viewer);
addEventListener('resize', resize);

// Lights
scene.add(new THREE.HemisphereLight(0x7f9cff, 0x1a2a1c, 0.55));
const key = new THREE.DirectionalLight(0xc9b4ff, 1.1); key.position.set(-2.5, 4, 3); scene.add(key);
const rim = new THREE.DirectionalLight(0x35e8ff, 0.9); rim.position.set(3, 2.5, -3); scene.add(rim);
const belly = new THREE.PointLight(0xa05bff, 1.6, 5); belly.position.set(0, 0.9, 1.1); scene.add(belly);

// Reflections: a tiny studio of purple, cyan and pink panels so the facets flash
const pm = new THREE.PMREMGenerator(renderer);
const env = new THREE.Scene();
env.add(new THREE.Mesh(new THREE.SphereGeometry(10, 24, 12), new THREE.MeshBasicMaterial({ color: 0x182848, side: THREE.BackSide })));
[[0x9b4dff, 5, 5, 4], [0x00eaff, -6, 3, 4], [0xff6be0, 2, 6, -7], [0x5b7bff, -4, 1, -6]].forEach(([c, x, y, z]) => {
  const p = new THREE.Mesh(new THREE.PlaneGeometry(4, 4), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(3), side: THREE.DoubleSide }));
  p.position.set(x, y, z); p.lookAt(0, 0, 0); env.add(p);
});
scene.environment = pm.fromScene(env, 0.03).texture;

let seed = 11;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

// Mossy ground, flat under the rabbit
const gGeo = new THREE.PlaneGeometry(36, 36, 72, 72);
gGeo.rotateX(-Math.PI / 2);
const gp = gGeo.attributes.position, gc = [];
for (let i = 0; i < gp.count; i++) {
  const x = gp.getX(i), z = gp.getZ(i), r = Math.hypot(x, z);
  gp.setY(i, (Math.sin(x * 1.7) * Math.cos(z * 1.3) * 0.06 + Math.sin(x * 4.1 + z * 3.3) * 0.02) * Math.min(1, Math.max(0, r - 1.2) / 2));
  const m = 0.55 + rnd() * 0.45;
  gc.push(0.06 * m, 0.16 * m + 0.03, 0.08 * m);
}
gGeo.setAttribute('color', new THREE.Float32BufferAttribute(gc, 3));
gGeo.computeVertexNormals();
scene.add(new THREE.Mesh(gGeo, new THREE.MeshLambertMaterial({ vertexColors: true })));

// Trees
const bark = new THREE.MeshLambertMaterial({ color: 0x0f1a14 });
for (let i = 0; i < 26; i++) {
  const a = rnd() * 6.283, d = 7 + rnd() * 9, w = 0.25 + rnd() * 0.4;
  const t = new THREE.Mesh(new THREE.CylinderGeometry(w * 0.8, w, 14, 7), bark);
  t.position.set(Math.cos(a) * d, 7, Math.sin(a) * d);
  scene.add(t);
}

// Ferns
const leaf = new THREE.MeshLambertMaterial({ color: 0x2c7a56, emissive: 0x0a2e2a, side: THREE.DoubleSide });
const blade = new THREE.ConeGeometry(0.06, 1, 4).translate(0, 0.5, 0).scale(1, 1, 0.3);
for (let i = 0; i < 12; i++) {
  const a = rnd() * 6.283, d = 1.5 + rnd() * 3.5, fern = new THREE.Group();
  for (let k = 0; k < 8; k++) {
    const arm = new THREE.Group(), b = new THREE.Mesh(blade, leaf);
    b.rotation.z = 1 + rnd() * 0.5;
    b.scale.setScalar(0.6 + rnd() * 0.5);
    arm.rotation.y = (k / 8) * 6.283 + rnd() * 0.3;
    arm.add(b); fern.add(arm);
  }
  fern.position.set(Math.cos(a) * d, 0, Math.sin(a) * d);
  scene.add(fern);
}

// Glowing mushrooms
[[-1.15, 0.95], [-0.8, 1.35], [1.5, 1], [2, 0.1], [-1.9, -0.4], [0.9, -1.4]].forEach(([x, z], i) => {
  const m = new THREE.Group();
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.018, 0.12, 6), new THREE.MeshBasicMaterial({ color: 0xe8d8ff }));
  stem.position.y = 0.06;
  const cap = new THREE.Mesh(new THREE.SphereGeometry(0.055, 12, 6, 0, 6.283, 0, 1.571), new THREE.MeshBasicMaterial({ color: 0xe0a8ff }));
  cap.position.y = 0.12;
  const halo = glowSprite(0xd08bff, 0.5, 0.55); halo.position.y = 0.12;
  m.add(stem, cap, halo);
  m.scale.setScalar(0.8 + (i % 3) * 0.35);
  m.position.set(x, 0, z);
  scene.add(m);
});

// Drifting sparkles
const N = 160, sp = new Float32Array(N * 3), rise = [];
for (let i = 0; i < N; i++) {
  const a = rnd() * 6.283, r = 0.4 + rnd() * 2.4;
  sp.set([Math.cos(a) * r, rnd() * 2.6, Math.sin(a) * r], i * 3);
  rise.push(0.05 + rnd() * 0.12);
}
const sGeo = new THREE.BufferGeometry();
sGeo.setAttribute('position', new THREE.BufferAttribute(sp, 3));
scene.add(new THREE.Points(sGeo, new THREE.PointsMaterial({
  size: 0.07, map: glowTexture(0xffffff), color: 0xc8a2ff,
  transparent: true, blending: THREE.AdditiveBlending, depthWrite: false,
})));

// Contact shadow + the rabbit
const shadow = new THREE.Mesh(
  new THREE.PlaneGeometry(2.2, 2.2),
  new THREE.MeshBasicMaterial({ map: glowTexture(0x000000), transparent: true, opacity: 0.6, depthWrite: false })
);
shadow.rotation.x = -Math.PI / 2;
shadow.position.y = 0.015;
scene.add(shadow);

const rabbit = createCrystalRabbit();
rabbit.rotation.y = -0.25;
scene.add(rabbit);

// Touch / mouse orbit
const controls = THREE.OrbitControls ? new THREE.OrbitControls(camera, canvas) : null;
if (controls) {
  controls.target.copy(target);
  Object.assign(controls, { enableDamping: true, enablePan: false, minDistance: 2, maxDistance: 6, maxPolarAngle: Math.PI / 2 - 0.05 });
}
const hint = document.getElementById('viewer-hint');
addEventListener('pointerdown', () => (hint.style.opacity = 0), { once: true });

const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const clock = new THREE.Clock();
renderer.setAnimationLoop(() => {
  const dt = Math.min(clock.getDelta(), 0.05), t = clock.elapsedTime;
  if (!calm) {
    animateCrystalRabbit(rabbit, t);
    const p = sGeo.attributes.position;
    for (let i = 0; i < N; i++) {
      p.setY(i, (p.getY(i) + rise[i] * dt) % 2.6);
      p.setX(i, p.getX(i) + Math.sin(t + i) * 0.1 * dt);
    }
    p.needsUpdate = true;
  }
  if (controls) controls.update();
  renderer.render(scene, camera);
});

