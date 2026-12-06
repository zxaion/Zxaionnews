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
// SCENE 1: ZXAION AI 3D NEURAL CUBE & GLOBE STAGE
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
    (mount.clientWidth || 42) / (mount.clientHeight || 42),
    0.1,
    50
  );
  camera.position.set(0, 0.35, 4.1);

  const hemi = new THREE.HemisphereLight(0xf3e8ff, 0x090714, 1.0);
  scene.add(hemi);

  const keyLight = new THREE.DirectionalLight(0xfef3c7, 1.8);
  keyLight.position.set(3.5, 4, 3);
  scene.add(keyLight);

  const rim = new THREE.DirectionalLight(0xa855f7, 2.5);
  rim.position.set(-3, -1.5, -2);
  scene.add(rim);

  const cubeGroup = new THREE.Group();
  scene.add(cubeGroup);

  const boxGeo = new THREE.BoxGeometry(1.52, 1.52, 1.52);
  const edgesGeo = new THREE.EdgesGeometry(boxGeo);
  const edgesMat = new THREE.LineBasicMaterial({ color: 0xc084fc });
  const wireCube = new THREE.LineSegments(edgesGeo, edgesMat);
  cubeGroup.add(wireCube);

  const innerGeo = new THREE.OctahedronGeometry(0.72, 0);
  const innerMat = new THREE.MeshStandardMaterial({
    color: 0xa855f7,
    emissive: 0x7c3aed,
    emissiveIntensity: 1.0,
    metalness: 0.72,
    roughness: 0.22,
  });
  const innerCore = new THREE.Mesh(innerGeo, innerMat);
  cubeGroup.add(innerCore);

  const ringGeo = new THREE.TorusGeometry(1.38, 0.025, 16, 72);
  const ringMat = new THREE.MeshStandardMaterial({
    color: 0xe9d5ff,
    emissive: 0x8b5cf6,
    emissiveIntensity: 0.9,
    metalness: 0.65,
    roughness: 0.25,
  });
  const orbitRing = new THREE.Mesh(ringGeo, ringMat);
  orbitRing.rotation.set(Math.PI * 0.34, 0.4, 0);
  cubeGroup.add(orbitRing);

  const onResize = () => {
    const w = Math.max(1, mount.clientWidth || 42);
    const h = Math.max(1, mount.clientHeight || 42);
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
      cubeGroup.rotation.y += dt * 0.62;
      cubeGroup.rotation.x += dt * 0.26;
      innerCore.rotation.y -= dt * 0.85;
      innerCore.rotation.x += dt * 0.38;
      orbitRing.rotation.z += dt * 0.45;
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

initZaiGlobe3D();
