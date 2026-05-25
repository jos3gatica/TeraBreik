import * as THREE from 'three';

export function createScene(canvas) {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true
  });

  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.8));
  renderer.setSize(window.innerWidth, window.innerHeight);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(
    60,
    window.innerWidth / window.innerHeight,
    0.1,
    100
  );
  camera.position.set(0, 0, 8);

  const group = new THREE.Group();
  scene.add(group);

  const ambient = new THREE.AmbientLight(0xffffff, 0.7);
  const point1 = new THREE.PointLight(0x6fffe9, 18, 30, 2);
  point1.position.set(3, 2, 4);
  const point2 = new THREE.PointLight(0x8b5cf6, 14, 30, 2);
  point2.position.set(-4, -2, 2);

  scene.add(ambient, point1, point2);

  const coreGeometry = new THREE.IcosahedronGeometry(1.45, 1);
  const coreMaterial = new THREE.MeshPhysicalMaterial({
    color: 0x6fffe9,
    emissive: 0x163a4a,
    metalness: 0.2,
    roughness: 0.18,
    wireframe: true,
    transparent: true,
    opacity: 0.88
  });

  const core = new THREE.Mesh(coreGeometry, coreMaterial);
  group.add(core);

  const haloGeometry = new THREE.TorusGeometry(2.3, 0.03, 16, 200);
  const haloMaterial = new THREE.MeshBasicMaterial({
    color: 0x59a8ff,
    transparent: true,
    opacity: 0.6
  });

  const halo = new THREE.Mesh(haloGeometry, haloMaterial);
  halo.rotation.x = Math.PI / 2.4;
  group.add(halo);

  const count = 1800;
  const positions = new Float32Array(count * 3);

  for (let i = 0; i < positions.length; i += 3) {
    const radius = 7 + Math.random() * 14;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos((Math.random() * 2) - 1);

    positions[i] = radius * Math.sin(phi) * Math.cos(theta);
    positions[i + 1] = radius * Math.sin(phi) * Math.sin(theta);
    positions[i + 2] = radius * Math.cos(phi);
  }

  const starGeometry = new THREE.BufferGeometry();
  starGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

  const starMaterial = new THREE.PointsMaterial({
    color: 0xd7e8ff,
    size: 0.035,
    transparent: true,
    opacity: 0.88
  });

  const stars = new THREE.Points(starGeometry, starMaterial);
  scene.add(stars);

  const mouse = {
    x: 0,
    y: 0
  };

  window.addEventListener('pointermove', (event) => {
    mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    mouse.y = (event.clientY / window.innerHeight) * 2 - 1;
  });

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  const clock = new THREE.Clock();

  const animate = () => {
    const elapsed = clock.getElapsedTime();

    core.rotation.x = elapsed * 0.18;
    core.rotation.y = elapsed * 0.32;
    halo.rotation.z = elapsed * 0.16;
    stars.rotation.y = elapsed * 0.02;

    group.rotation.y += ((mouse.x * 0.65) - group.rotation.y) * 0.04;
    group.rotation.x += ((-mouse.y * 0.35) - group.rotation.x) * 0.04;

    camera.position.x += (mouse.x * 0.45 - camera.position.x) * 0.03;
    camera.position.y += (-mouse.y * 0.3 - camera.position.y) * 0.03;
    camera.lookAt(scene.position);

    renderer.render(scene, camera);
    requestAnimationFrame(animate);
  };

  animate();
}