import {
  AmbientLight, BufferAttribute, BufferGeometry, Color, DirectionalLight, DoubleSide, EqualStencilFunc, AlwaysStencilFunc,
  Fog, HemisphereLight, InstancedBufferAttribute, InstancedBufferGeometry, KeepStencilOp, LineSegments, Mesh,
  MeshBasicMaterial, MeshLambertMaterial, PerspectiveCamera, PlaneGeometry, Points, ReplaceStencilOp, Scene,
  ShaderMaterial, Vector3, WebGLRenderer, Box3, AdditiveBlending, SphereGeometry, InstancedMesh, Object3D,
} from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshSurfaceSampler } from 'three/examples/jsm/math/MeshSurfaceSampler.js';
import { growRoots, growTree, groundY, leaves, mycelium, rng, scanGround, tubes } from './generate';

/* One hill rendered twice. The stencil buffer splits the frame along a tilted
   seam: left of it the living meadow, right of it the same data as a scan. */

export const SEAM_TILT = 0.12;
const HERD = {
  karel: { x: -3.5, z: 6.6, yaw: 0.35, s: 1.15, tx: -1.5, tz: 5 },
  avala: { x: 3.75, z: 4.2, yaw: Math.PI - 0.3, s: 1.2, tx: 2.35, tz: 2.6 },
  pogo: { x: 0.7, z: 8.6, yaw: -0.2, s: 1.05, tx: 1.1, tz: 8.4 },
};

const WIND = `
  uniform float uTime;
  vec3 wind(vec3 p, float amp) {
    float g = sin(p.x * .55 + uTime * 1.1) * .6 + sin(p.z * .8 + p.x * .3 + uTime * 1.9) * .4;
    return vec3(g * amp, -abs(g) * amp * .25, sin(p.x * 1.7 + uTime * 2.3) * amp * .35);
  }`;

const fogChunk = `
  float fog(float d) { return smoothstep(16., 58., d); }`;

// Give the main thread back between heavy steps so the page stays responsive
const breathe = () => new Promise((r) => setTimeout(r, 0));

function stencil(mat, ref) {
  mat.stencilWrite = true;
  mat.stencilRef = ref;
  mat.stencilFunc = EqualStencilFunc;
  mat.stencilZPass = KeepStencilOp;
  return mat;
}

export async function createWorld(canvas, { small = false, tall = false, still = false, frame = 0, onReady } = {}) {
  const renderer = new WebGLRenderer({ canvas, antialias: !small, stencil: true, powerPreference: 'high-performance', alpha: true });
  renderer.autoClear = false;
  renderer.setClearColor(0x000000, 0);

  const day = new Scene();
  const twin = new Scene();
  const mask = new Scene();
  const camera = new PerspectiveCamera(33, 1, 0.1, 140);
  const uTime = { value: 0 };
  const uNight = { value: 0 };
  const uRed = { value: 0 };
  const uPx = { value: 1 };
  const uReveal = { value: 1 };
  const sunDir = new Vector3(-0.55, 0.42, -0.72).normalize();

  // ---- seam mask -----------------------------------------------------------
  const maskGeo = new BufferGeometry();
  maskGeo.setAttribute('position', new BufferAttribute(new Float32Array(12), 3));
  maskGeo.setIndex([0, 1, 2, 2, 1, 3]);
  const maskMat = new ShaderMaterial({
    vertexShader: 'void main(){ gl_Position = vec4(position.xy, 0., 1.); }',
    fragmentShader: 'void main(){ gl_FragColor = vec4(1.); }',
    depthTest: false, depthWrite: false, colorWrite: false, side: DoubleSide,
  });
  Object.assign(maskMat, { stencilWrite: true, stencilRef: 1, stencilFunc: AlwaysStencilFunc, stencilZPass: ReplaceStencilOp });
  const maskMesh = new Mesh(maskGeo, maskMat);
  maskMesh.frustumCulled = false;
  mask.add(maskMesh);

  // ---- shared data ---------------------------------------------------------
  const base = [0, groundY(0, 0), 0];
  const tree = growTree(base);
  await breathe();
  const roots = growRoots(base);
  await breathe();
  const crown = [0.2, base[1] + 4.6, 0];
  const leafCount = small ? 13000 : 32000;
  const leaf = leaves(tree, leafCount, crown);

  // ---- living world --------------------------------------------------------
  const fogDay = new Color('#dfe3d3');
  day.fog = new Fog(fogDay, 16, 62);
  const hemi = new HemisphereLight('#eef3f0', '#6b7040', 1.75);
  const sun = new DirectionalLight('#ffe2b0', 3.1);
  sun.position.copy(sunDir).multiplyScalar(20);
  const fill = new DirectionalLight('#dfe9ff', 0.9);
  fill.position.set(4, 5, 12);
  const amb = new AmbientLight('#ffffff', 0.2);
  day.add(hemi, sun, fill, amb);

  const sky = new Mesh(
    new PlaneGeometry(2, 2),
    stencil(new ShaderMaterial({
      uniforms: { uNight, uRed, uSun: { value: new Vector3() }, uAspect: { value: 1 }, uHor: { value: 0 } },
      vertexShader: 'varying vec2 v; void main(){ v = position.xy; gl_Position = vec4(position.xy, 1., 1.); }',
      fragmentShader: `
        varying vec2 v; uniform float uNight, uRed, uAspect, uHor; uniform vec3 uSun;
        float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233))) * 43758.5453); }
        void main(){
          float t = clamp((v.y - uHor) / (1.2 - uHor), 0., 1.);
          vec3 c = mix(vec3(.925,.905,.815), vec3(.79,.862,.862), smoothstep(0., .42, t));
          c = mix(c, vec3(.60,.735,.785), smoothstep(.35, 1., t));
          vec2 d = (v - uSun.xy) * vec2(uAspect, 1.);
          float r = length(d);
          vec3 glow = mix(vec3(1.,.93,.76), vec3(1.,.42,.3), uRed);
          c = mix(c, glow, exp(-r * 2.1) * (.6 + uRed * .3));
          c = mix(c, mix(vec3(1.,.985,.92), vec3(.93,.22,.15), uRed), smoothstep(.135, .128, r));
          vec3 n = mix(vec3(.055,.075,.105), vec3(.02,.03,.05), t);
          c = mix(c, n + vec3(.5,.52,.45) * smoothstep(.095,.09, r), uNight);
          c += (h(gl_FragCoord.xy) - .5) / 160.;
          gl_FragColor = vec4(c, 1.);
        }`,
      depthTest: false, depthWrite: false,
    }), 0)
  );
  sky.frustumCulled = false;
  sky.renderOrder = -10;
  day.add(sky);

  const ridgeY = (x, i) => {
    const s = i * 7.3;
    return Math.sin(x * 0.05 + s) * 2.1 + Math.sin(x * 0.13 + s * 2) * 0.8 + Math.abs(Math.sin(x * 0.9 + s)) * 0.24 + Math.abs(Math.sin(x * 2.3 + s)) * 0.14;
  };
  const RIDGES = [
    { z: -26, y: -1.2, k: 0.42, c: '#8fa283' },
    { z: -42, y: 0.7, k: 0.8, c: '#a9b8a2' },
    { z: -64, y: 2.8, k: 1.35, c: '#c2ccba' },
  ];
  RIDGES.forEach((L, i) => {
    const N = 260, w = 130;
    const p = new Float32Array((N + 1) * 6);
    const idx = [];
    for (let k = 0; k <= N; k++) {
      const x = (k / N - 0.5) * w;
      p.set([x, L.y + ridgeY(x, i) * L.k, L.z, x, -14, L.z], k * 6);
      if (k < N) idx.push(k * 2, k * 2 + 1, k * 2 + 2, k * 2 + 2, k * 2 + 1, k * 2 + 3);
    }
    const g = new BufferGeometry();
    g.setAttribute('position', new BufferAttribute(p, 3));
    g.setIndex(idx);
    const m = stencil(new MeshBasicMaterial({ color: L.c, fog: false, side: DoubleSide }), 0);
    m.userData.day = new Color(L.c);
    m.userData.night = new Color(['#0c1412', '#0f1917', '#13201e'][i]);
    day.add(new Mesh(g, m));
  });

  const terrain = new PlaneGeometry(70, 48, 90, 90);
  terrain.rotateX(-Math.PI / 2);
  terrain.translate(0, 0, -7);
  {
    const p = terrain.attributes.position;
    const col = new Float32Array(p.count * 3);
    const a = new Color('#5f7433'), b = new Color('#8f9a4e'), c = new Color();
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), z = p.getZ(i);
      p.setY(i, groundY(x, z));
      const shade = Math.exp(-(x * x + z * z) / 18);
      c.copy(a).lerp(b, 0.5 + 0.5 * Math.sin(x * 0.5) * Math.cos(z * 0.6)).multiplyScalar(1 - shade * 0.42);
      c.toArray(col, i * 3);
    }
    terrain.setAttribute('color', new BufferAttribute(col, 3));
    terrain.computeVertexNormals();
  }
  day.add(new Mesh(terrain, stencil(new MeshLambertMaterial({ vertexColors: true }), 0)));

  const bark = new BufferGeometry();
  {
    const t = tubes(tree);
    bark.setAttribute('position', new BufferAttribute(t.position, 3));
    bark.setAttribute('normal', new BufferAttribute(t.normal, 3));
    bark.setIndex(new BufferAttribute(t.index, 1));
  }
  day.add(new Mesh(bark, stencil(new MeshLambertMaterial({ color: '#54473a' }), 0)));

  // leaves
  {
    const g = new InstancedBufferGeometry();
    g.setAttribute('position', new BufferAttribute(new Float32Array([0, -0.5, 0, 0.34, 0.02, 0.1, -0.34, 0.02, 0.1, 0, 0.55, 0]), 3));
    g.setIndex([0, 1, 2, 2, 1, 3]);
    g.setAttribute('aPos', new InstancedBufferAttribute(leaf.pos, 3));
    g.setAttribute('aNor', new InstancedBufferAttribute(leaf.nor, 3));
    g.setAttribute('aRnd', new InstancedBufferAttribute(leaf.rnd, 4));
    g.instanceCount = leafCount;
    const m = stencil(new ShaderMaterial({
      uniforms: { uTime, uNight, uSun: { value: sunDir } },
      side: DoubleSide,
      vertexShader: `${WIND}
        attribute vec3 aPos, aNor; attribute vec4 aRnd; uniform vec3 uSun; varying vec3 vC;
        void main(){
          float a = aRnd.x * 6.283, b = (aRnd.y - .5) * 2.6;
          vec3 p = position * (.15 + aRnd.z * .13) * ${small ? '1.35' : '1.'};
          p.yz = mat2(cos(b), -sin(b), sin(b), cos(b)) * p.yz;
          p.xz = mat2(cos(a), -sin(a), sin(a), cos(a)) * p.xz;
          vec3 w = aPos + wind(aPos, .07) + p + sin(uTime * 3. + aRnd.x * 40.) * p.yzx * .12;
          float lit = clamp(dot(aNor, uSun) * .5 + .5, 0., 1.);
          float rim = pow(aRnd.w, 2.5);
          float up = aNor.y * .5 + .5;
          vec3 c = mix(vec3(.115,.185,.07), vec3(.36,.44,.15), up * .75 + aRnd.y * .25);
          c = mix(c, vec3(.80,.76,.33), pow(lit, 2.2) * rim * .85);
          c *= .55 + .6 * rim;
          vC = c + (aRnd.z - .5) * .07;
          gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.);
        }`,
      fragmentShader: `varying vec3 vC; uniform float uNight;
        void main(){ gl_FragColor = vec4(mix(vC, vC * vec3(.08,.12,.16), uNight), 1.); }`,
    }), 0);
    const mesh = new Mesh(g, m);
    mesh.frustumCulled = false;
    day.add(mesh);
  }

  await breathe();

  // grass
  {
    const n = small ? 15000 : 56000;
    const r = rng(77);
    const g = new InstancedBufferGeometry();
    g.setAttribute('position', new BufferAttribute(new Float32Array([-0.5, 0, 0, 0.5, 0, 0, -0.34, 0.5, 0, 0.34, 0.5, 0, 0, 1, 0]), 3));
    g.setIndex([0, 1, 2, 2, 1, 3, 2, 3, 4]);
    const o = new Float32Array(n * 3), q = new Float32Array(n * 4);
    for (let i = 0; i < n; i++) {
      const z = 14.2 - Math.pow(r(), 0.8) * 25;
      const x = tall ? (r() - 0.5) * (9 + (15 - z) * 1.1) : -2.6 + (r() - 0.5) * (22 + (15 - z) * 1.3);
      o.set([x, groundY(x, z) - 0.02, z], i * 3);
      q.set([r(), r(), r(), Math.exp(-(x * x + z * z) / 16)], i * 4);
    }
    g.setAttribute('aPos', new InstancedBufferAttribute(o, 3));
    g.setAttribute('aRnd', new InstancedBufferAttribute(q, 4));
    g.instanceCount = n;
    const m = stencil(new ShaderMaterial({
      uniforms: { uTime, uNight, uFog: { value: fogDay } },
      side: DoubleSide,
      vertexShader: `${WIND}${fogChunk}
        attribute vec3 aPos; attribute vec4 aRnd; uniform vec3 uFog; varying vec3 vC;
        void main(){
          float a = aRnd.x * 3.14, t = position.y;
          float hgt = (.2 + aRnd.y * aRnd.y * .5) * (1. - aRnd.w * .45);
          vec3 p = vec3(position.x * (.028 + aRnd.z * .03) * ${small ? '1.7' : '1.'}, t * hgt, 0.);
          p.xz = vec2(cos(a), sin(a)) * p.x;
          p.x += (aRnd.z - .5) * .5 * t * t * hgt;
          p += wind(aPos, .16) * t * t * hgt * 2.;
          vec4 mv = viewMatrix * vec4(aPos + p, 1.);
          float tuft = sin(aPos.x * .5) * cos(aPos.z * .6) * .5 + .5;
          vec3 lo = vec3(.19,.255,.085), hi = mix(vec3(.50,.565,.215), vec3(.80,.74,.42), aRnd.z * aRnd.z * .8 + tuft * .15);
          vec3 c = mix(lo, hi, t * .85 + .1) * (1. - aRnd.w * .4);
          vC = mix(c, uFog, fog(-mv.z) * .8);
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: `varying vec3 vC; uniform float uNight;
        void main(){ gl_FragColor = vec4(mix(vC, vC * vec3(.07,.11,.14), uNight), 1.); }`,
    }), 0);
    const mesh = new Mesh(g, m);
    mesh.frustumCulled = false;
    day.add(mesh);
  }

  // meadow flowers: poppies, daisies, buttercups
  {
    const r = rng(303);
    const n = small ? 130 : 260;
    const mesh = new InstancedMesh(new SphereGeometry(1, 6, 4), stencil(new MeshLambertMaterial({ color: '#ffffff' }), 0), n);
    const d = new Object3D();
    const cols = ['#d8452c', '#d8452c', '#f3efe0', '#e9c24a'].map((c) => new Color(c));
    for (let i = 0; i < n; i++) {
      const cx = (Math.floor(r() * 7) - 3) * 2.4;
      const x = cx + (r() - 0.5) * 3.2, z = 1 + r() * 11;
      const k = 0.032 + r() * 0.028;
      d.position.set(x, groundY(x, z) + 0.32 + r() * 0.24, z);
      d.scale.set(k, k * 0.62, k);
      d.updateMatrix();
      mesh.setMatrixAt(i, d.matrix);
      mesh.setColorAt(i, cols[Math.floor(r() * cols.length)]);
    }
    day.add(mesh);
  }

  // fireflies, only alive after "nox"
  const flies = new Points(new BufferGeometry(), stencil(new ShaderMaterial({
    uniforms: { uTime, uNight, uPx },
    transparent: true, depthWrite: false, blending: AdditiveBlending,
    vertexShader: `uniform float uTime, uPx; attribute float aS; varying float vA;
      void main(){ vec3 p = position + vec3(sin(uTime*.4+aS*40.), sin(uTime*.6+aS*70.)*.5, cos(uTime*.5+aS*20.))*.6;
        vA = pow(max(0., sin(uTime*1.4 + aS*90.)), 2.);
        vec4 mv = viewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * mv; gl_PointSize = uPx * 190. / -mv.z; }`,
    fragmentShader: `uniform float uNight; varying float vA;
      void main(){ float d = length(gl_PointCoord - .5); float a = smoothstep(.5, 0., d); gl_FragColor = vec4(vec3(1.,.86,.42) * (a*a*.7 + smoothstep(.12,.05,d)), a * vA * uNight); }`,
  }), 0));
  {
    const r = rng(8), n = 90, p = new Float32Array(n * 3), s = new Float32Array(n);
    for (let i = 0; i < n; i++) { p.set([(r() - 0.5) * 18, -0.4 + r() * 4, r() * 10 - 1], i * 3); s[i] = r(); }
    flies.geometry.setAttribute('position', new BufferAttribute(p, 3));
    flies.geometry.setAttribute('aS', new BufferAttribute(s, 1));
    flies.frustumCulled = false;
    flies.visible = false;
    day.add(flies);
  }

  await breathe();

  // ---- digital twin --------------------------------------------------------
  const bg = new Mesh(new PlaneGeometry(2, 2), stencil(new ShaderMaterial({
    vertexShader: 'varying vec2 v; void main(){ v = position.xy; gl_Position = vec4(position.xy, 1., 1.); }',
    fragmentShader: `varying vec2 v;
      float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233))) * 43758.5453); }
      void main(){ vec3 c = mix(vec3(.043,.059,.055), vec3(.075,.098,.092), smoothstep(1.1, 0., length(v * vec2(.8, 1.) - vec2(.1, .15)))); c += (h(gl_FragCoord.xy) - .5) / 200.; gl_FragColor = vec4(c, 1.); }`,
    depthTest: false, depthWrite: false,
  }), 1));
  bg.frustumCulled = false;
  bg.renderOrder = -10;
  twin.add(bg);

  const cloudMat = stencil(new ShaderMaterial({
    uniforms: { uTime, uPx, uReveal },
    transparent: true, depthWrite: false,
    vertexShader: `${WIND}
      attribute vec4 aK; uniform float uPx, uReveal; varying vec4 vC;
      void main(){
        vec3 p = position + wind(position, .07) * aK.y;
        vec4 mv = viewMatrix * vec4(p, 1.);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = clamp(uPx * aK.z * 27. / -mv.z, uPx * 1.05, uPx * 3.6);
        float d = length(p.xz - vec2(0., 3.5)) + p.y * .4;
        float wave = exp(-pow((d - mod(uTime * 3.4, 34.)) * .8, 2.));
        float far = smoothstep(46., 12., -mv.z);
        vec3 lo = vec3(.36,.47,.45), hi = vec3(.90,.95,.90);
        vec3 c = mix(lo, hi, clamp(aK.x + wave * .5, 0., 1.));
        vC = vec4(c, (.5 + aK.x * .5 + wave * .4) * far * step(aK.w, uReveal));
      }`,
    fragmentShader: `varying vec4 vC;
      void main(){ vec2 q = gl_PointCoord - .5; float a = smoothstep(.5, .32, length(q)); if (a * vC.a < .02) discard; gl_FragColor = vec4(vC.rgb, vC.a * a); }`,
  }), 1);

  const cloud = (pos, fill4) => {
    const n = pos.length / 3;
    const k = new Float32Array(n * 4);
    const r = rng(n + 3);
    for (let i = 0; i < n; i++) k.set(fill4(i, r), i * 4);
    const g = new BufferGeometry();
    g.setAttribute('position', new BufferAttribute(pos, 3));
    g.setAttribute('aK', new BufferAttribute(k, 4));
    const m = new Points(g, cloudMat);
    m.frustumCulled = false;
    twin.add(m);
    return m;
  };

  cloud(scanGround(small ? 11000 : 27000), (i, r) => [0.12 + r() * 0.3, 0, 1.1, r()]);
  cloud(leaf.pos.slice(0, leafCount * 3), (i, r) => [0.15 + Math.pow(leaf.rnd[i * 4 + 3], 2.4) * 0.75 * (0.6 + r() * 0.4), 1, 1.05 + r() * 0.5, r()]);
  {
    const out = [];
    const r = rng(15);
    tree.forEach((n) => {
      if (n.parent < 0) return;
      const a = tree[n.parent].p;
      const c = Math.ceil(2 + n.r * (small ? 160 : 330));
      for (let k = 0; k < c; k++) {
        const t = r(), an = r() * 6.283;
        out.push(a[0] + (n.p[0] - a[0]) * t + Math.cos(an) * n.r, a[1] + (n.p[1] - a[1]) * t, a[2] + (n.p[2] - a[2]) * t + Math.sin(an) * n.r);
      }
    });
    cloud(new Float32Array(out), (i, q) => [0.55 + q() * 0.45, 0, 1.15, q()]);
  }
  {
    const out = [];
    RIDGES.forEach((L, i) => {
      for (let k = 0; k < (small ? 380 : 800); k++) {
        const x = (k / (small ? 380 : 800) - 0.5) * 120;
        for (let j = 0; j < 3; j++) out.push(x, L.y + ridgeY(x, i) * L.k - j * j * 0.35, L.z * 0.62);
      }
    });
    cloud(new Float32Array(out), (i, q) => [0.05 + q() * 0.12, 0, 1, q()]);
  }

  // roots + mycelium: hairlines carrying pulses of data
  const net = mycelium(roots, small ? 90 : 160);
  {
    const pos = [], along = [], amp = [];
    roots.forEach((n) => {
      if (n.parent < 0) return;
      const a = roots[n.parent];
      const thick = Math.min(1, n.r * 9);
      const copies = n.r > 0.06 ? 5 : n.r > 0.03 ? 3 : 1;
      for (let c = 0; c < copies; c++) {
        const o = (c - (copies - 1) / 2) * 0.022;
        pos.push(a.p[0] + o, a.p[1] + o * 0.6, a.p[2], n.p[0] + o, n.p[1] + o * 0.6, n.p[2]);
        along.push(a.len * 0.24, n.len * 0.24);
        amp.push(0.4 + thick * 0.6, 0.4 + thick * 0.6);
      }
    });
    net.seg.forEach(([a, b], i) => {
      pos.push(...a, ...b);
      along.push(12 + (i % 9), 14 + (i % 9));
      amp.push(0.22, 0.22);
    });
    const g = new BufferGeometry();
    g.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3));
    g.setAttribute('aD', new BufferAttribute(new Float32Array(along), 1));
    g.setAttribute('aA', new BufferAttribute(new Float32Array(amp), 1));
    const m = stencil(new ShaderMaterial({
      uniforms: { uTime },
      transparent: true, depthWrite: false, depthTest: false,
      vertexShader: 'attribute float aD, aA; varying float vD, vA; void main(){ vD = aD; vA = aA; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }',
      fragmentShader: `uniform float uTime; varying float vD, vA;
        void main(){ float p = fract(vD * .13 - uTime * .22); float k = smoothstep(.90, 1., p);
          vec3 c = mix(vec3(.62,.72,.67), vec3(1.,.42,.24), k); gl_FragColor = vec4(c, vA * (.85 + k)); }`,
    }), 1);
    const l = new LineSegments(g, m);
    l.frustumCulled = false;
    twin.add(l);
    const tips = roots.filter((n) => n.kids === 0).map((n) => n.p).concat(net.pts);
    cloud(new Float32Array(tips.flat()), (i, q) => [0.75 + q() * 0.25, 0, 2.6, q()]).renderOrder = 2;
  }

  // ---- herd ----------------------------------------------------------------
  const boxes = {};
  const loadHerd = new GLTFLoader().loadAsync('/models/herd.glb').then((gltf) => {
    Object.entries(HERD).forEach(([name, h]) => {
      const src = gltf.scene.getObjectByName(name);
      if (!src) return;
      const g = src.clone(true);
      const hx = tall ? h.tx : h.x, hz = tall ? h.tz : h.z;
      g.position.set(hx, groundY(hx, hz) - 0.04, hz);
      g.rotation.set(0, h.yaw, 0);
      g.scale.multiplyScalar(h.s);
      g.traverse((o) => {
        if (!o.isMesh) return;
        const s = o.material;
        o.material = stencil(new MeshLambertMaterial({ map: s.map, alphaTest: s.alphaTest, side: DoubleSide }), 0);
      });
      day.add(g);
      g.updateMatrixWorld(true);
      boxes[name] = new Box3().setFromObject(g);
      const pts = [];
      const v = new Vector3();
      const meshes = [];
      g.traverse((o) => o.isMesh && meshes.push(o));
      const total = small ? 2600 : 5200;
      const r = rng(name.length * 91);
      const sampled = meshes.map((o) => {
        const q = o.geometry.clone();
        q.setAttribute('position', new BufferAttribute(new Float32Array(o.geometry.attributes.position.count * 3), 3));
        for (let i = 0; i < q.attributes.position.count; i++) {
          v.fromBufferAttribute(o.geometry.attributes.position, i).applyMatrix4(o.matrixWorld);
          q.attributes.position.setXYZ(i, v.x, v.y, v.z);
        }
        q.computeBoundingBox();
        const size = q.boundingBox.getSize(new Vector3());
        return { q, w: size.x * size.y + size.z * size.y };
      });
      const sum = sampled.reduce((a, b) => a + b.w, 0);
      sampled.forEach(({ q, w }) => {
        const s = new MeshSurfaceSampler(new Mesh(q)).setRandomGenerator(r).build();
        for (let i = 0; i < (total * w) / sum; i++) { s.sample(v); pts.push(v.x, v.y, v.z); }
        q.dispose();
      });
      cloud(new Float32Array(pts), (i, q) => [0.5 + q() * 0.5, 0, 0.85, q()]);
    });
  }).catch(() => {});

  // ---- camera, seam, frame -------------------------------------------------
  let W = 1, H = 1, focus = 0.62, dprCap = small ? 2 : 1.75;
  const state = { seam: 1.2, dive: 0, px: 0, py: 0, night: 0, red: 0 };
  const cur = { px: 0, py: 0 };
  const target = new Vector3();
  const proj = new Vector3();

  const resize = (w, h) => {
    W = w; H = h;
    const dpr = Math.min(window.devicePixelRatio || 1, dprCap);
    renderer.setPixelRatio(dpr);
    renderer.setSize(w, h, false);
    uPx.value = dpr;
    camera.aspect = w / h;
    camera.fov = tall ? 42 : 33;
    camera.updateProjectionMatrix();
    sky.material.uniforms.uAspect.value = w / h;
  };

  const place = () => {
    const d = state.dive;
    const dist = (tall ? 27 : 23.5) - d * (tall ? 9 : 8);
    const visW = 2 * Math.tan((camera.fov * Math.PI) / 360) * dist * (frame || camera.aspect);
    focus = tall ? 0.56 : 0.66;
    const shift = -(focus - 0.5) * visW * (1 - d);
    const eye = (tall ? 2.1 : 1.9) - d * 5.1;
    const look = (tall ? 7.4 : 3.15) - d * (tall ? 10.7 : 6.3);
    camera.position.set(shift + cur.px * 0.9, eye - cur.py * 0.35, dist);
    target.set(shift + cur.px * 0.15, look, 0);
    camera.lookAt(target);
    camera.updateMatrixWorld();
    proj.set(-9.5, 7.2, -60).project(camera);
    sky.material.uniforms.uSun.value.copy(proj);
    proj.set(0, 0.6, -60).project(camera);
    sky.material.uniforms.uHor.value = proj.y;
  };

  const setMask = () => {
    const x = state.seam * W, o = (SEAM_TILT * H) / 2;
    const top = ((x + o) / W) * 2 - 1, bot = ((x - o) / W) * 2 - 1;
    const p = maskGeo.attributes.position;
    p.setXYZ(0, top, 1, 0);
    p.setXYZ(1, bot, -1, 0);
    p.setXYZ(2, 3, 1, 0);
    p.setXYZ(3, 3, -1, 0);
    p.needsUpdate = true;
    return { hasDay: Math.max(top, bot) > -1, hasTwin: Math.min(top, bot) < 1 };
  };

  const applyNight = () => {
    const n = uNight.value;
    hemi.intensity = 1.75 * (1 - n * 0.9);
    sun.intensity = 3.1 * (1 - n * 0.96);
    fill.intensity = 0.9 * (1 - n * 0.8);
    amb.intensity = 0.2 * (1 - n * 0.7);
    day.fog.color.copy(fogDay).multiplyScalar(1 - n * 0.93);
    day.children.forEach((o) => {
      const u = o.material?.userData;
      if (u?.day) o.material.color.copy(u.day).lerp(u.night, n);
    });
    flies.visible = n > 0.02;
  };

  const render = (time, dt = 0.016) => {
    uTime.value = time;
    const e = still ? 1 : 1 - Math.exp(-dt * 3.2);
    cur.px += (state.px - cur.px) * e;
    cur.py += (state.py - cur.py) * e;
    if (Math.abs(state.night - uNight.value) > 0.001) { uNight.value += (state.night - uNight.value) * e; applyNight(); }
    uRed.value += (state.red - uRed.value) * e;
    place();
    const s = setMask();
    renderer.clear();
    renderer.render(mask, camera);
    if (s.hasDay) renderer.render(day, camera);
    if (s.hasTwin) renderer.render(twin, camera);
  };

  // Screen-space rectangles for the detection labels
  const corner = new Vector3();
  const rects = () => Object.entries(boxes).map(([name, b]) => {
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    for (let i = 0; i < 8; i++) {
      corner.set(i & 1 ? b.max.x : b.min.x, i & 2 ? b.max.y : b.min.y, i & 4 ? b.max.z : b.min.z).project(camera);
      const x = (corner.x * 0.5 + 0.5) * W, y = (-corner.y * 0.5 + 0.5) * H;
      x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
    }
    return { name, x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
  });

  const dispose = () => {
    [day, twin, mask].forEach((sc) => sc.traverse((o) => {
      o.geometry?.dispose?.();
      const m = o.material;
      if (m) { m.map?.dispose?.(); m.dispose?.(); }
    }));
    renderer.dispose();
    renderer.forceContextLoss();
  };

  loadHerd.then(() => onReady?.());
  const lowerQuality = () => {
    if (dprCap <= 1) return false;
    dprCap = Math.max(1, dprCap - 0.5);
    resize(W, H);
    return true;
  };

  return { state, lowerQuality, resize, render, rects, dispose, ready: loadHerd };
}
