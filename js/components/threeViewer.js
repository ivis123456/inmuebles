// js/components/threeViewer.js
export async function initThreeViewer() {
  // Importar dinámicamente Three.js desde CDN
  const THREE = await import('https://unpkg.com/three@0.128.0/build/three.module.js');
  const { OrbitControls } = await import('https://unpkg.com/three@0.128.0/examples/jsm/controls/OrbitControls.js');

  const container = document.getElementById('three-canvas-container');
  if (!container) return;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xeef2ff);
  scene.fog = new THREE.FogExp2(0xeef2ff, 0.008);

  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 1000);
  camera.position.set(5, 3.5, 6);
  camera.lookAt(0, 1, 0);

  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setSize(container.clientWidth, container.clientHeight);
  container.appendChild(renderer.domElement);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.zoomSpeed = 1.2;
  controls.target.set(0, 1.2, 0);

  // Iluminación
  const ambientLight = new THREE.AmbientLight(0x404060);
  scene.add(ambientLight);
  const mainLight = new THREE.DirectionalLight(0xfff5e6, 1.2);
  mainLight.position.set(4, 8, 3);
  mainLight.castShadow = true;
  scene.add(mainLight);
  const fillLight = new THREE.PointLight(0xccaa88, 0.5);
  fillLight.position.set(-2, 3, 4);
  scene.add(fillLight);
  const backLight = new THREE.PointLight(0x88aaff, 0.4);
  backLight.position.set(0, 2, -4);
  scene.add(backLight);

  const gridHelper = new THREE.GridHelper(12, 20, 0x9ca3af, 0xd1d5db);
  gridHelper.position.y = -0.5;
  scene.add(gridHelper);

  // Modelo de casa
  const group = new THREE.Group();
  const baseMat = new THREE.MeshStandardMaterial({ color: 0xe7dbbd, roughness: 0.3 });
  const mainBlock = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.4, 2.6), baseMat);
  mainBlock.position.set(0, 0.2, 0);
  mainBlock.castShadow = true;
  group.add(mainBlock);

  const roofMat = new THREE.MeshStandardMaterial({ color: 0xb55b3c });
  const roof = new THREE.Mesh(new THREE.ConeGeometry(1.9, 1.1, 8), roofMat);
  roof.position.set(0, 0.95, 0);
  group.add(roof);

  const doorMat = new THREE.MeshStandardMaterial({ color: 0xa56b3a });
  const door = new THREE.Mesh(new THREE.BoxGeometry(0.7, 1.0, 0.15), doorMat);
  door.position.set(0, 0.25, 1.31);
  group.add(door);

  const windowMat = new THREE.MeshStandardMaterial({ color: 0x8bc9ff, emissiveIntensity: 0.15 });
  const winL = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.7, 0.1), windowMat);
  winL.position.set(-1.1, 0.75, 0.9);
  group.add(winL);
  const winR = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.7, 0.1), windowMat);
  winR.position.set(1.1, 0.75, 0.9);
  group.add(winR);

  const chimney = new THREE.Mesh(new THREE.BoxGeometry(0.5, 1.2, 0.5), new THREE.MeshStandardMaterial({ color: 0xbc9a6c }));
  chimney.position.set(1.1, 0.85, -1.0);
  group.add(chimney);

  const bushMat = new THREE.MeshStandardMaterial({ color: 0x5c9e5e });
  const bush = new THREE.Mesh(new THREE.SphereGeometry(0.35, 6), bushMat);
  bush.position.set(1.6, -0.2, 1.3);
  group.add(bush);

  scene.add(group);

  function animate() {
    requestAnimationFrame(animate);
    controls.update();
    renderer.render(scene, camera);
  }
  animate();

  window.addEventListener('resize', () => {
    const width = container.clientWidth;
    const height = container.clientHeight;
    renderer.setSize(width, height);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  });
}