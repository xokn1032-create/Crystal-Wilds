import * as THREE from 'three';
import { createFacetedCrystallineHead } from './head.js';
import { createFacetedCrystallineTorso } from './torso.js';
import { createFacetedCrystallineEar } from './ear.js';
import { createSoftFurryPaw } from './paws.js';

/** Soft radial texture: use for halos, round particles, or a blob shadow. */
export function glowTexture(hex) {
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

export function glowSprite(hex, size, opacity) {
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
export function createCrystalRabbit() {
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
export function animateCrystalRabbit(rabbit, t) {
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
