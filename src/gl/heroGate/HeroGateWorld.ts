import * as THREE from "three";
import { getDprForTier, type Tier } from "../tiers";

const meridianVert = /* glsl */ `
varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vViewDir;

void main() {
  vUv = uv;
  vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
  vNormal = normalize(normalMatrix * normal);
  vViewDir = normalize(-mvPos.xyz);
  gl_Position = projectionMatrix * mvPos;
}
`;

const meridianFrag = /* glsl */ `
uniform float uTime;
uniform float uOpacity;
uniform vec3  uCoreColor;
uniform vec3  uGlowColor;
varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vViewDir;

void main() {
  // Soft taper at ends so beams dissolve cleanly into obsidian space
  float endFade = smoothstep(0.0, 0.14, vUv.y) * smoothstep(1.0, 0.86, vUv.y);
  float pulse = 0.75 + 0.25 * sin(vUv.y * 22.0 - uTime * 3.0);
  float streak = smoothstep(0.72, 1.0, sin(vUv.y * 10.0 - uTime * 2.1) * 0.5 + 0.5);
  float fresnel = pow(1.0 - abs(dot(normalize(vNormal), normalize(vViewDir))), 1.4);
  vec3 col = mix(uGlowColor, uCoreColor, 0.55 + streak * 0.45);
  col *= (1.05 + pulse * 0.4);
  float alpha = uOpacity * endFade * (0.68 + 0.32 * (1.0 - fresnel));
  gl_FragColor = vec4(col, alpha);
  #include <colorspace_fragment>
}
`;

const dustVert = /* glsl */ `
attribute float aSeed;
uniform float uTime;
uniform float uPixelRatio;
varying float vAccent;
varying float vAlpha;

void main() {
  vec3 p = position;
  p.x += sin(uTime * 0.42 + aSeed * 18.0) * 0.24;
  p.y += cos(uTime * 0.36 + aSeed * 14.0) * 0.2;

  vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
  float dist = max(-mvPos.z, 1.0);
  float dofBoost = smoothstep(8.0, 2.2, dist) * 14.0;
  gl_PointSize = clamp(((10.0 + aSeed * 13.0 + dofBoost) * uPixelRatio) / dist, 1.5, 20.0);
  gl_Position = projectionMatrix * mvPos;

  vAccent = step(0.58, aSeed);
  float nearFade = smoothstep(0.8, 3.0, dist);
  float farFade = 1.0 - smoothstep(16.0, 32.0, dist);
  vAlpha = nearFade * farFade * (0.28 + aSeed * 0.52);
}
`;

const dustFrag = /* glsl */ `
uniform vec3 uGold;
uniform vec3 uIvory;
varying float vAccent;
varying float vAlpha;

void main() {
  vec2 c = gl_PointCoord - 0.5;
  float r = length(c);
  if (r > 0.5) discard;
  float glow = pow(1.0 - r * 2.0, 1.85);
  vec3 col = mix(uIvory, uGold, vAccent);
  gl_FragColor = vec4(col, glow * vAlpha);
  #include <colorspace_fragment>
}
`;

function createBasaltMonolith(radius: number, seed: number): THREE.BufferGeometry {
  const geo = new THREE.DodecahedronGeometry(radius, 2);
  const pos = geo.attributes.position;
  const v = new THREE.Vector3();

  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const n1 =
      Math.sin(v.x * 2.7 + seed) *
      Math.cos(v.y * 2.3 - seed * 0.7) *
      Math.sin(v.z * 2.5 + seed * 1.3);
    const n2 = Math.sin((v.x + v.z) * 5.2 + seed * 2.1) * 0.14;
    v.multiplyScalar(0.86 + n1 * 0.24 + n2);
    pos.setXYZ(i, v.x, v.y, v.z);
  }

  geo.computeVertexNormals();
  return geo;
}

/**
 * Dedicated opening-Hero 3D scene:
 * Faceted basalt monolith gate + molten amber-gold meridian crosshair + orbital ring + bokeh dust.
 * Responds smoothly to pointer parallax and hero scroll exit, and pauses automatically off-screen.
 */
export class HeroGateWorld {
  private canvas: HTMLCanvasElement;
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private gateGroup: THREE.Group;

  private geometries: THREE.BufferGeometry[] = [];
  private materials: THREE.Material[] = [];
  private beamMats: THREE.ShaderMaterial[] = [];
  private dustMat: THREE.ShaderMaterial;
  private monoliths: { mesh: THREE.Mesh; basePos: THREE.Vector3; speed: number; phase: number }[] = [];
  private rings: THREE.Mesh[] = [];

  private pointerTarget = new THREE.Vector2(0.5, 0.5);
  private pointerSmooth = new THREE.Vector2(0.5, 0.5);
  private exitProgress = 0;
  private targetExit = 0;
  private paused = false;
  private visible = true;
  private disposed = false;
  private elapsed = 0;
  private lastTime = 0;
  private rafId: number | null = null;
  private isPortrait = false;

  constructor(canvas: HTMLCanvasElement, tier: Exclude<Tier, 0>, paused: boolean) {
    this.canvas = canvas;
    this.paused = paused;

    const width = Math.max(canvas.clientWidth || document.documentElement.clientWidth || window.innerWidth, 1);
    const height = Math.max(canvas.clientHeight || window.innerHeight, 1);
    this.isPortrait = width / height < 0.85;

    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: tier >= 2,
      alpha: false,
      powerPreference: "high-performance",
    });
    this.renderer.setPixelRatio(getDprForTier(tier));
    this.renderer.setSize(width, height, false);
    this.renderer.setClearColor(0x050608, 1);

    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.FogExp2(0x050608, 0.048);

    this.camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 60);
    this.camera.position.set(0, 0, 9.4);

    // Atmospheric cinema lighting
    const amb = new THREE.AmbientLight(0x22283a, 0.95);
    const coolFill = new THREE.DirectionalLight(0x6e85b7, 1.1);
    coolFill.position.set(-6, 8, 10);
    const amberCore = new THREE.PointLight(0xf5a623, 20, 24, 1.65);
    amberCore.position.set(0, 0, 0.4);
    this.scene.add(amb, coolFill, amberCore);

    this.gateGroup = new THREE.Group();
    this.scene.add(this.gateGroup);

    // 1. Molten amber-gold crosshair core + halo
    const coreMat = new THREE.ShaderMaterial({
      vertexShader: meridianVert,
      fragmentShader: meridianFrag,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      uniforms: {
        uTime: { value: 0 },
        uOpacity: { value: 0.96 },
        uCoreColor: { value: new THREE.Color("#FFF2CC") },
        uGlowColor: { value: new THREE.Color("#F5A623") },
      },
    });
    const auraMat = new THREE.ShaderMaterial({
      vertexShader: meridianVert,
      fragmentShader: meridianFrag,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      uniforms: {
        uTime: { value: 0 },
        uOpacity: { value: 0.3 },
        uCoreColor: { value: new THREE.Color("#F5A623") },
        uGlowColor: { value: new THREE.Color("#C45A11") },
      },
    });
    this.materials.push(coreMat, auraMat);
    this.beamMats.push(coreMat, auraMat);

    const crossHGeo = new THREE.CylinderGeometry(0.025, 0.025, 6.4, 8);
    crossHGeo.rotateZ(Math.PI / 2);
    const crossVGeo = new THREE.CylinderGeometry(0.028, 0.028, 5.2, 8);
    const haloHGeo = new THREE.CylinderGeometry(0.11, 0.11, 6.0, 8);
    haloHGeo.rotateZ(Math.PI / 2);
    const haloVGeo = new THREE.CylinderGeometry(0.11, 0.11, 4.9, 8);
    this.geometries.push(crossHGeo, crossVGeo, haloHGeo, haloVGeo);

    this.gateGroup.add(
      new THREE.Mesh(crossHGeo, coreMat),
      new THREE.Mesh(crossVGeo, coreMat),
      new THREE.Mesh(haloHGeo, auraMat),
      new THREE.Mesh(haloVGeo, auraMat)
    );

    // Subtle glowing depth meridian receding behind the gate
    const spineCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0.2),
      new THREE.Vector3(0.15, -0.1, -6),
      new THREE.Vector3(-0.35, 0.25, -14),
      new THREE.Vector3(0.2, 0.0, -24),
    ]);
    const spineGeo = new THREE.TubeGeometry(spineCurve, 72, 0.036, 8, false);
    this.geometries.push(spineGeo);
    this.gateGroup.add(new THREE.Mesh(spineGeo, coreMat));

    // 2. Sculptural orbital rings framing the center intersection
    const ringMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color("#F5A623"),
      transparent: true,
      opacity: 0.28,
    });
    this.materials.push(ringMat);
    [1.65, 2.35].forEach((r, idx) => {
      const rg = new THREE.TorusGeometry(r, 0.012, 10, 96);
      this.geometries.push(rg);
      const rm = new THREE.Mesh(rg, ringMat);
      rm.rotation.set(0.65 * (idx + 1), 0.45 * idx, 0);
      this.gateGroup.add(rm);
      this.rings.push(rm);
    });

    // 3. Eight faceted volcanic basalt monolith shards framing the gate
    const basaltMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#1a1c22"),
      roughness: 0.84,
      metalness: 0.22,
      flatShading: true,
    });
    this.materials.push(basaltMat);

    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2 + Math.PI / 8;
      const radius = 3.15 + (i % 2) * 0.45;
      const geo = createBasaltMonolith(0.76 + (i % 3) * 0.15, i * 3.7 + 1.2);
      this.geometries.push(geo);

      const mesh = new THREE.Mesh(geo, basaltMat);
      const basePos = new THREE.Vector3(
        Math.cos(angle) * radius,
        Math.sin(angle) * (radius * 0.84),
        i % 2 === 0 ? 0.55 : -0.65
      );
      mesh.position.copy(basePos);
      mesh.rotation.set(i * 0.7, i * 1.1, i * 0.5);
      this.gateGroup.add(mesh);

      this.monoliths.push({
        mesh,
        basePos,
        speed: 0.45 + (i % 4) * 0.14,
        phase: i * 0.9,
      });
    }

    // 4. Atmospheric bokeh dust particles
    const dustCount = tier === 3 ? 650 : tier === 2 ? 420 : 200;
    const dustPos = new Float32Array(dustCount * 3);
    const dustSeeds = new Float32Array(dustCount);
    for (let i = 0; i < dustCount; i++) {
      const a = Math.sin(i * 12.9898) * 43758.5453;
      const r1 = a - Math.floor(a);
      const b = Math.sin(i * 78.233 + 1.1) * 28461.123;
      const r2 = b - Math.floor(b);
      const c = Math.sin(i * 39.425 + 2.7) * 19532.789;
      const r3 = c - Math.floor(c);

      dustPos[i * 3] = (r1 - 0.5) * 16;
      dustPos[i * 3 + 1] = (r2 - 0.5) * 11;
      dustPos[i * 3 + 2] = 5 - r3 * 24;
      dustSeeds[i] = r3;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPos, 3));
    dustGeo.setAttribute("aSeed", new THREE.BufferAttribute(dustSeeds, 1));
    this.dustMat = new THREE.ShaderMaterial({
      vertexShader: dustVert,
      fragmentShader: dustFrag,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
        uGold: { value: new THREE.Color("#F5A623") },
        uIvory: { value: new THREE.Color("#F3F0EA") },
      },
    });
    this.geometries.push(dustGeo);
    this.materials.push(this.dustMat);
    this.scene.add(new THREE.Points(dustGeo, this.dustMat));

    this.applyResponsiveGateLayout();

    window.addEventListener("resize", this.handleResize, { passive: true });
    window.addEventListener("pointermove", this.handlePointerMove, { passive: true });

    this.lastTime = performance.now();
    this.renderFrame(0.016);
    this.loop(this.lastTime);
  }

  private applyResponsiveGateLayout(): void {
    // On mobile portrait screens, lift and scale the gate into the upper showcase window above the headline
    if (this.isPortrait) {
      this.gateGroup.position.set(0, 2.25, 0);
      this.gateGroup.scale.setScalar(0.46);
    } else {
      this.gateGroup.position.set(0.35, 0.15, 0);
      this.gateGroup.scale.setScalar(1.0);
    }
  }

  public setExitProgress(value: number): void {
    this.targetExit = Math.min(Math.max(value, 0), 1);
  }

  public setPaused(paused: boolean): void {
    this.paused = paused;
  }

  public setVisible(visible: boolean): void {
    this.visible = visible;
  }

  private handleResize = (): void => {
    if (this.disposed) return;
    const width = Math.max(this.canvas.clientWidth || document.documentElement.clientWidth || window.innerWidth, 1);
    const height = Math.max(this.canvas.clientHeight || window.innerHeight, 1);
    this.isPortrait = width / height < 0.85;
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height, false);
    this.applyResponsiveGateLayout();
  };

  private handlePointerMove = (e: PointerEvent): void => {
    const w = Math.max(window.innerWidth, 1);
    const h = Math.max(window.innerHeight, 1);
    this.pointerTarget.set(e.clientX / w, 1 - e.clientY / h);
  };

  private renderFrame(dt: number): void {
    const smooth = this.paused ? 0.2 : 1 - Math.exp(-dt * 5.0);
    this.exitProgress = THREE.MathUtils.lerp(this.exitProgress, this.targetExit, smooth);
    this.pointerSmooth.lerp(this.pointerTarget, 1 - Math.exp(-dt * 4.2));

    // Gentle forward camera glide as user scrolls out of the opening 3D Hero into normal content
    const px = (this.pointerSmooth.x - 0.5) * 1.1;
    const py = (this.pointerSmooth.y - 0.5) * 0.65;
    const baseZ = 9.4 - this.exitProgress * 4.4;
    const baseY = this.exitProgress * 0.55;
    this.camera.position.set(px, baseY + py, baseZ);
    this.camera.lookAt(px * 0.25, py * 0.25, -2.0);

    this.beamMats.forEach((m) => {
      m.uniforms.uTime.value = this.elapsed;
    });
    this.dustMat.uniforms.uTime.value = this.elapsed;

    this.monoliths.forEach((m, idx) => {
      const dy = this.paused ? 0 : Math.sin(this.elapsed * m.speed + m.phase) * 0.16;
      const spread = 1 + this.exitProgress * 0.24;
      m.mesh.position.set(m.basePos.x * spread, m.basePos.y * spread + dy, m.basePos.z);
      if (!this.paused) {
        m.mesh.rotation.x += dt * (idx % 2 === 0 ? 0.08 : -0.06);
        m.mesh.rotation.y += dt * 0.09;
      }
    });

    this.rings.forEach((ring, idx) => {
      if (!this.paused) {
        ring.rotation.z += dt * (idx % 2 === 0 ? 0.18 : -0.14);
        ring.rotation.y += dt * 0.08;
      }
    });

    this.renderer.render(this.scene, this.camera);
  }

  private loop = (now: number): void => {
    if (this.disposed) return;
    this.rafId = requestAnimationFrame(this.loop);

    const dt = Math.min((now - this.lastTime) / 1000, 0.05);
    this.lastTime = now;

    if (document.hidden || !this.visible) return;
    if (!this.paused) {
      this.elapsed += dt;
    }
    this.renderFrame(dt);
  };

  public dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    if (this.rafId !== null) cancelAnimationFrame(this.rafId);
    window.removeEventListener("resize", this.handleResize);
    window.removeEventListener("pointermove", this.handlePointerMove);
    this.geometries.forEach((g) => g.dispose());
    this.materials.forEach((m) => m.dispose());
    this.renderer.dispose();
  }
}
