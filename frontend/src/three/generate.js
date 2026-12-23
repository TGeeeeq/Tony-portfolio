// Pure geometry generators (no DOM, no GL): one tree, one hill, one root
// network. The living world and its digital twin are built from the same data.

export function rng(seed) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

const smooth = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

export function groundY(x, z) {
  const hill = 1.15 * Math.exp(-(x * x * 0.8 + z * z) / 70);
  const roll = 0.14 * Math.sin(x * 0.42 + 1.3) * Math.cos(z * 0.33) + 0.06 * Math.sin(x * 1.1 + z * 0.8);
  return hill + roll - 1.05 - 0.9 * smooth(4, 16, z);
}

// Space colonisation: branches grow towards free "attractor" points.
// Each attractor tracks its nearest node incrementally, so the cost stays
// attractors × nodes instead of that times the number of iterations.
function colonise({ seeds, attractors, step, influence, kill, bias = [0, 0, 0], max = 2600 }) {
  const nodes = seeds.map((s) => ({ ...s, kids: 0 }));
  const att = attractors.map((p) => ({ p, n: -1, d: Infinity }));
  let live = att;
  const test = (a, i) => {
    const n = nodes[i].p;
    const dx = a.p[0] - n[0], dy = a.p[1] - n[1], dz = a.p[2] - n[2];
    const d = Math.sqrt(dx * dx + dy * dy + dz * dz);
    if (d < a.d) { a.d = d; a.n = i; }
  };
  live.forEach((a) => nodes.forEach((_, i) => test(a, i)));
  for (let it = 0; it < 140 && nodes.length < max; it++) {
    const pull = new Map();
    for (const a of live) {
      if (a.d > influence) continue;
      const n = nodes[a.n].p;
      const v = pull.get(a.n) || [0, 0, 0];
      for (let k = 0; k < 3; k++) v[k] += (a.p[k] - n[k]) / a.d;
      pull.set(a.n, v);
    }
    if (!pull.size) break;
    const first = nodes.length;
    pull.forEach((v, i) => {
      const d = v.map((c, k) => c + bias[k]);
      const l = Math.hypot(...d) || 1;
      nodes[i].kids++;
      nodes.push({ p: nodes[i].p.map((c, k) => c + (d[k] / l) * step), parent: i, kids: 0 });
    });
    for (const a of live) for (let i = first; i < nodes.length; i++) test(a, i);
    live = live.filter((a) => a.d > kill);
    if (!live.length) break;
  }
  return nodes;
}

// Pipe model: a parent carries the cross-section of all its children
function addRadii(nodes, tip, exp) {
  const sum = new Float64Array(nodes.length);
  for (let i = nodes.length - 1; i >= 0; i--) {
    const own = sum[i] || Math.pow(tip, exp);
    nodes[i].r = Math.pow(own, 1 / exp);
    if (nodes[i].parent >= 0) sum[nodes[i].parent] += own;
  }
  nodes.forEach((n) => { n.len = n.parent >= 0 ? nodes[n.parent].len + 1 : 0; });
}

export function growTree(base) {
  const r = rng(41);
  const seeds = [];
  const H = 2.5;
  for (let i = 0; i <= 10; i++) {
    const t = i / 10;
    seeds.push({ p: [base[0] + Math.sin(t * 2.4) * 0.16, base[1] - 0.15 + t * H, base[2] + Math.sin(t * 1.7) * 0.1], parent: i - 1 });
  }
  const attractors = [];
  while (attractors.length < 1500) {
    const x = r() * 2 - 1, y = r() * 2 - 1, z = r() * 2 - 1;
    const d = Math.sqrt(x * x + y * y + z * z);
    if (d > 1 || (d < 0.45 && r() < 0.6)) continue;
    const lobes = 1 + 0.16 * Math.sin(x * 5 + 1) * Math.cos(z * 4 + y * 3);
    const flat = y < 0 ? 0.62 : 1;
    attractors.push([base[0] + x * 4.7 * lobes + 0.25, base[1] + 5.0 + y * 3.3 * flat * lobes, base[2] + z * 4.1 * lobes]);
  }
  const nodes = colonise({ seeds, attractors, step: 0.27, influence: 2.6, kill: 0.5, bias: [0, 0.12, 0] });
  addRadii(nodes, 0.017, 2.25);
  return nodes;
}

export function growRoots(base) {
  const r = rng(97);
  const seeds = [{ p: [base[0], base[1] + 0.05, base[2]], parent: -1 }, { p: [base[0], base[1] - 0.35, base[2]], parent: 0 }];
  const attractors = [];
  while (attractors.length < 900) {
    const x = r() * 2 - 1, y = r(), z = r() * 2 - 1;
    if (x * x + z * z > 1) continue;
    const reach = 1 - 0.55 * y;
    attractors.push([base[0] + x * 8.4 * reach, base[1] - 0.45 - y * 4.6, base[2] + z * 4.6 * reach]);
  }
  const nodes = colonise({ seeds, attractors, step: 0.24, influence: 3.4, kill: 0.62, bias: [0, -0.05, 0], max: 2200 });
  addRadii(nodes, 0.012, 2.1);
  return nodes;
}

// Tapered tubes for every parent → child segment, merged in one buffer
export function tubes(nodes) {
  const pos = [], nor = [], idx = [];
  nodes.forEach((n) => {
    if (n.parent < 0) return;
    const a = nodes[n.parent], b = n;
    const sides = b.r > 0.12 ? 9 : b.r > 0.04 ? 5 : 3;
    const d = [b.p[0] - a.p[0], b.p[1] - a.p[1], b.p[2] - a.p[2]];
    const l = Math.hypot(...d) || 1;
    const w = d.map((c) => c / l);
    const up = Math.abs(w[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0];
    let u = [w[1] * up[2] - w[2] * up[1], w[2] * up[0] - w[0] * up[2], w[0] * up[1] - w[1] * up[0]];
    const ul = Math.hypot(...u);
    u = u.map((c) => c / ul);
    const v = [w[1] * u[2] - w[2] * u[1], w[2] * u[0] - w[0] * u[2], w[0] * u[1] - w[1] * u[0]];
    const start = pos.length / 3;
    const flare = (q) => (q.len < 3 ? 1 + 0.32 * (3 - q.len) / 3 : 1);
    const ra = Math.min(a.r, b.r * 1.35) * flare(a), rb = b.r * flare(b);
    for (let s = 0; s <= sides; s++) {
      const t = (s / sides) * Math.PI * 2;
      const c = Math.cos(t), si = Math.sin(t);
      const nx = u[0] * c + v[0] * si, ny = u[1] * c + v[1] * si, nz = u[2] * c + v[2] * si;
      pos.push(a.p[0] + nx * ra, a.p[1] + ny * ra, a.p[2] + nz * ra, b.p[0] + nx * rb, b.p[1] + ny * rb, b.p[2] + nz * rb);
      nor.push(nx, ny, nz, nx, ny, nz);
      if (s < sides) {
        const k = start + s * 2;
        idx.push(k, k + 2, k + 1, k + 1, k + 2, k + 3);
      }
    }
  });
  return { position: new Float32Array(pos), normal: new Float32Array(nor), index: new Uint32Array(idx) };
}

export function leaves(nodes, count, centre) {
  const r = rng(11);
  const twigs = nodes.filter((n) => n.r < 0.034 && n.len > 12);
  const pos = new Float32Array(count * 3), nor = new Float32Array(count * 3), rnd = new Float32Array(count * 4);
  for (let i = 0; i < count; i++) {
    const t = twigs[Math.floor(r() * twigs.length)].p;
    const s = 0.3;
    const p = [t[0] + (r() - 0.5) * 2 * s, t[1] + (r() - 0.5) * 1.6 * s, t[2] + (r() - 0.5) * 2 * s];
    const n = [p[0] - centre[0], (p[1] - centre[1]) * 1.25, p[2] - centre[2]];
    const l = Math.hypot(...n) || 1;
    pos.set(p, i * 3);
    nor.set(n.map((c) => c / l), i * 3);
    rnd.set([r(), r(), r(), Math.min(1, l / 4.2)], i * 4);
  }
  return { pos, nor, rnd };
}

// LiDAR-like ground scan: concentric rings around a virtual scanner
export function scanGround(count) {
  const r = rng(5);
  const out = [];
  const rings = 92;
  for (let i = 0; i < rings; i++) {
    const rad = 1.1 + Math.pow(i / rings, 1.55) * 30;
    const n = Math.round((count / rings) * (0.45 + i / rings * 1.1));
    for (let k = 0; k < n; k++) {
      const a = (k / n) * Math.PI * 2 + r() * 0.004;
      const x = Math.cos(a) * rad, z = 3.5 + Math.sin(a) * rad;
      if (z > 15.5) continue;
      out.push(x, groundY(x, z) + (r() < 0.12 ? r() * 0.4 : 0), z);
    }
  }
  return new Float32Array(out);
}

// Underground nodes linked to their nearest neighbours: the mycelium graph
export function mycelium(roots, n = 150) {
  const r = rng(23);
  const pts = [];
  for (let i = 0; i < n; i++) {
    const a = r() * Math.PI * 2, d = 3.5 + Math.sqrt(r()) * 12;
    pts.push([Math.cos(a) * d, -1.7 - r() * 5.2, Math.sin(a) * d * 0.5]);
  }
  const tips = roots.filter((q) => q.kids === 0);
  const seg = [];
  pts.forEach((p, i) => {
    const near = pts
      .map((q, j) => ({ j, d: Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]) }))
      .filter((q) => q.j > i)
      .sort((a, b) => a.d - b.d)
      .slice(0, 2);
    near.forEach((q) => q.d < 4.2 && seg.push([p, pts[q.j]]));
    let best = null, bd = 2.6;
    tips.forEach((t) => {
      const d = Math.hypot(p[0] - t.p[0], p[1] - t.p[1], p[2] - t.p[2]);
      if (d < bd) { bd = d; best = t.p; }
    });
    if (best) seg.push([best, p]);
  });
  return { pts, seg };
}
