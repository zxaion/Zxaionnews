import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const isSoftwareGl = (() => {
  try {
    const probeCanvas = document.createElement('canvas');
    const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
})();

function afterDraw(renderer, cb, shouldContinue) {
  const gl = renderer.getContext();
  if (gl && typeof gl.fenceSync === 'function') {
    const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
    gl.flush();
    const poll = () => {
      const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
      if (state === gl.UNSIGNALED) {
        window.setTimeout(poll, 5);
      } else {
        gl.deleteSync(sync);
        if (!shouldContinue || shouldContinue()) {
          window.setTimeout(cb, 80);
        }
      }
    };
    window.setTimeout(poll, 5);
  } else {
    window.setTimeout(() => {
      if (!shouldContinue || shouldContinue()) cb();
    }, 80);
  }
}

function setupRenderer(mount, stageEl) {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      alpha: true,
      powerPreference: 'high-performance',
    });
  } catch {
    if (stageEl) stageEl.classList.add('is-fallback');
    return null;
  }

  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
  renderer.setSize(mount.clientWidth || 480, mount.clientHeight || 420);
  mount.appendChild(renderer.domElement);

  renderer.domElement.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    if (stageEl) stageEl.classList.add('is-fallback');
  });

  renderer.domElement.addEventListener('webglcontextrestored', () => {
    if (stageEl) stageEl.classList.remove('is-fallback');
  });

  return renderer;
}

// ============================================================================
// SCENE 1: HERO ZXAION SPATIAL CORE (Composite Multi-Part Procedural Model)
// ============================================================================
function initHero3D() {
  const stageEl = document.querySelector('#hero-3d-stage');
  const mount = document.querySelector('#hero-3d-mount');
  if (!stageEl || !mount) return;

  const renderer = setupRenderer(mount, stageEl);
  if (!renderer) return;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x06070b, 0.045);

  const pmremGenerator = new THREE.PMREMGenerator(renderer);
  scene.environment = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
  pmremGenerator.dispose();

  const camera = new THREE.PerspectiveCamera(
    42,
    (mount.clientWidth || 480) / (mount.clientHeight || 420),
    0.1,
    100
  );
  camera.position.set(0, 0.35, 6.2);

  // 3-Point Studio Lighting Rig
  const hemiLight = new THREE.HemisphereLight(0xdbeafe, 0x160f29, 0.9);
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight(0xfef3c7, 2.1);
  keyLight.position.set(4.5, 5, 4);
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0xa855f7, 2.4);
  rimLight.position.set(-5, -2.5, -4);
  scene.add(rimLight);

  const coreGroup = new THREE.Group();
  scene.add(coreGroup);

  // Part 1: Brushed Chrome Sculpted Core
  const coreGeo = new THREE.IcosahedronGeometry(0.95, 1);
  const chromeMat = new THREE.MeshPhysicalMaterial({
    color: 0xe2e8f0,
    metalness: 0.94,
    roughness: 0.16,
    clearcoat: 0.85,
    clearcoatRoughness: 0.12,
  });
  const coreMesh = new THREE.Mesh(coreGeo, chromeMat);
  coreGroup.add(coreMesh);

  // Part 2: Inner Violet Crystal Lattice Cage
  const cageGeo = new THREE.OctahedronGeometry(1.22, 0);
  const cageMat = new THREE.MeshStandardMaterial({
    color: 0xa855f7,
    emissive: 0x6d28d9,
    emissiveIntensity: 0.9,
    metalness: 0.4,
    roughness: 0.35,
    wireframe: true,
  });
  const cageMesh = new THREE.Mesh(cageGeo, cageMat);
  coreGroup.add(cageMesh);

  // Part 3: Primary Obsidian & Chrome Gyro Ring
  const ring1Geo = new THREE.TorusGeometry(1.62, 0.055, 20, 72);
  const obsidianMat = new THREE.MeshStandardMaterial({
    color: 0x181b28,
    metalness: 0.85,
    roughness: 0.28,
  });
  const ring1 = new THREE.Mesh(ring1Geo, obsidianMat);
  ring1.rotation.set(Math.PI * 0.36, 0.25, 0);
  coreGroup.add(ring1);

  // Part 4: Secondary Electric Violet Ring
  const ring2Geo = new THREE.TorusGeometry(1.98, 0.032, 16, 84);
  const violetMat = new THREE.MeshStandardMaterial({
    color: 0xc084fc,
    emissive: 0x7c3aed,
    emissiveIntensity: 1.15,
    metalness: 0.6,
    roughness: 0.22,
  });
  const ring2 = new THREE.Mesh(ring2Geo, violetMat);
  ring2.rotation.set(-Math.PI * 0.28, -0.45, 0.2);
  coreGroup.add(ring2);

  // Part 5: Outer Warm Rim Accent Ring
  const ring3Geo = new THREE.TorusGeometry(2.32, 0.018, 12, 96);
  const amberRimMat = new THREE.MeshStandardMaterial({
    color: 0xfdba74,
    emissive: 0xf97316,
    emissiveIntensity: 0.75,
    metalness: 0.75,
    roughness: 0.25,
  });
  const ring3 = new THREE.Mesh(ring3Geo, amberRimMat);
  ring3.rotation.set(Math.PI * 0.45, -0.15, -0.35);
  coreGroup.add(ring3);

  // Part 6: Instanced Orbital Satellites
  const nodeCount = 32;
  const nodeGeo = new THREE.OctahedronGeometry(0.055, 0);
  const nodeMat = new THREE.MeshStandardMaterial({
    color: 0xf8fafc,
    emissive: 0x8b5cf6,
    emissiveIntensity: 0.6,
    metalness: 0.8,
    roughness: 0.2,
  });
  const nodes = new THREE.InstancedMesh(nodeGeo, nodeMat, nodeCount);
  const _dummy = new THREE.Object3D();
  for (let i = 0; i < nodeCount; i++) {
    const a = (i / nodeCount) * Math.PI * 2;
    const r = i % 2 === 0 ? 1.62 : 2.32;
    const tilt = i % 2 === 0 ? 0.55 : -0.65;
    _dummy.position.set(Math.cos(a) * r, Math.sin(a) * Math.sin(tilt) * r, Math.sin(a) * Math.cos(tilt) * r);
    const s = 0.75 + (i % 4) * 0.15;
    _dummy.scale.setScalar(s);
    _dummy.updateMatrix();
    nodes.setMatrixAt(i, _dummy.matrix);
  }
  nodes.computeBoundingSphere();
  coreGroup.add(nodes);

  // Part 7: Grounded Contact Halo Ring
  const baseRingGeo = new THREE.RingGeometry(1.15, 2.05, 64);
  const baseRingMat = new THREE.MeshBasicMaterial({
    color: 0x8b5cf6,
    transparent: true,
    opacity: 0.14,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const baseRing = new THREE.Mesh(baseRingGeo, baseRingMat);
  baseRing.rotation.x = -Math.PI / 2;
  baseRing.position.y = -2.05;
  scene.add(baseRing);

  let targetPointerX = 0;
  let targetPointerY = 0;
  stageEl.addEventListener('pointermove', (e) => {
    const rect = stageEl.getBoundingClientRect();
    targetPointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.65;
    targetPointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.45;
  });

  stageEl.addEventListener('pointerleave', () => {
    targetPointerX = 0;
    targetPointerY = 0;
  });

  const onResize = () => {
    const w = mount.clientWidth;
    const h = mount.clientHeight;
    if (!w || !h) return;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  };
  window.addEventListener('resize', onResize, { passive: true });

  if (!isSoftwareGl) {
    renderer.compile(scene, camera);
  }

  let isVisible = true;
  let frameId = 0;
  const timer = new THREE.Timer();
  timer.connect(document);

  const renderFrame = () => {
    timer.update();
    const dt = Math.min(0.05, timer.getDelta());
    const t = timer.getElapsed();

    if (!reducedMotion) {
      coreMesh.rotation.y += dt * 0.35;
      coreMesh.rotation.x += dt * 0.18;
      cageMesh.rotation.y -= dt * 0.25;
      ring1.rotation.z += dt * 0.3;
      ring2.rotation.z -= dt * 0.24;
      ring3.rotation.y += dt * 0.18;
      nodes.rotation.y += dt * 0.16;
      coreGroup.position.y = Math.sin(t * 1.4) * 0.08;
    }

    coreGroup.rotation.y = THREE.MathUtils.damp(coreGroup.rotation.y, targetPointerX, 4.5, dt || 0.016);
    coreGroup.rotation.x = THREE.MathUtils.damp(coreGroup.rotation.x, targetPointerY, 4.5, dt || 0.016);

    renderer.render(scene, camera);
  };

  const loop = () => {
    if (!isVisible) return;
    renderFrame();
    if (reducedMotion) return;
    if (isSoftwareGl) {
      afterDraw(renderer, loop, () => isVisible);
    } else {
      frameId = requestAnimationFrame(loop);
    }
  };

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries[0]?.isIntersecting ?? true;
        if (visible && !isVisible) {
          isVisible = true;
          timer.reset();
          loop();
        } else if (!visible) {
          isVisible = false;
          cancelAnimationFrame(frameId);
        }
      },
      { threshold: 0.05 }
    );
    io.observe(stageEl);
  }

  loop();
}

// ============================================================================
// SCENE: Z-AI COMPACT 3D WIREFRAME CUBE CORE
// ============================================================================
function initZaiGlobe3D() {
  const stageEl = document.querySelector('#zai-3d-stage');
  const mount = document.querySelector('#zai-3d-mount');
  if (!stageEl || !mount) return;

  const renderer = setupRenderer(mount, stageEl);
  if (!renderer) return;

  stageEl.classList.add('has-webgl');

  const scene = new THREE.Scene();

  const pmremGenerator = new THREE.PMREMGenerator(renderer);
  scene.environment = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
  pmremGenerator.dispose();

  const camera = new THREE.PerspectiveCamera(
    36,
    (mount.clientWidth || 54) / (mount.clientHeight || 54),
    0.1,
    40
  );
  camera.position.set(0, 0.4, 3.6);

  const hemi = new THREE.HemisphereLight(0xf3e8ff, 0x090714, 1.1);
  scene.add(hemi);

  const rim = new THREE.DirectionalLight(0xa855f7, 2.4);
  rim.position.set(-2, 3, 2);
  scene.add(rim);

  const cubeGroup = new THREE.Group();
  scene.add(cubeGroup);

  const boxGeo = new THREE.BoxGeometry(1.38, 1.38, 1.38);
  const edgesGeo = new THREE.EdgesGeometry(boxGeo);
  const edgesMat = new THREE.LineBasicMaterial({ color: 0xc084fc });
  const wireCube = new THREE.LineSegments(edgesGeo, edgesMat);
  cubeGroup.add(wireCube);

  const innerGeo = new THREE.OctahedronGeometry(0.62, 0);
  const innerMat = new THREE.MeshStandardMaterial({
    color: 0xa855f7,
    emissive: 0x7c3aed,
    emissiveIntensity: 1.0,
    metalness: 0.7,
    roughness: 0.2,
  });
  const innerCore = new THREE.Mesh(innerGeo, innerMat);
  cubeGroup.add(innerCore);

  const onResize = () => {
    const w = Math.max(1, mount.clientWidth || 52);
    const h = Math.max(1, mount.clientHeight || 52);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  };
  window.addEventListener('resize', onResize, { passive: true });
  onResize();

  if (!isSoftwareGl) {
    renderer.compile(scene, camera);
  }

  let isVisible = false;
  let frameId = 0;
  const timer = new THREE.Timer();
  timer.connect(document);

  const renderFrame = () => {
    timer.update();
    const dt = Math.min(0.05, timer.getDelta());
    if (!reducedMotion) {
      cubeGroup.rotation.y += dt * 0.72;
      cubeGroup.rotation.x += dt * 0.34;
      innerCore.rotation.y -= dt * 0.9;
      innerCore.rotation.x += dt * 0.42;
    }
    renderer.render(scene, camera);
  };

  const loop = () => {
    if (!isVisible) return;
    renderFrame();
    if (reducedMotion) return;
    if (isSoftwareGl) {
      afterDraw(renderer, loop, () => isVisible);
    } else {
      frameId = requestAnimationFrame(loop);
    }
  };

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries[0]?.isIntersecting ?? false;
        if (visible && !isVisible) {
          isVisible = true;
          timer.reset();
          loop();
        } else if (!visible) {
          isVisible = false;
          cancelAnimationFrame(frameId);
        }
      },
      { threshold: 0.05 }
    );
    io.observe(stageEl);
  } else {
    isVisible = true;
    loop();
  }
}

initHero3D();
initZaiGlobe3D();
