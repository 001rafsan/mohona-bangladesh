import * as T from "three";
import geo from "@/lib/geo.json";
type Ring = number[][]; type Div = { name: string; at: number[]; rings: Ring[] };
const G = geo as unknown as { divs: Div[]; rivers: { n: string; p: Ring }[]; dots: number[][] };
const X = (x: number) => x - 217, Y = (y: number) => 310 - y, H = 15;
const greens = ["#2c7558", "#3d8a68", "#51997a", "#337f66", "#468f73", "#2a6d5c", "#3a8576", "#5ba284"];

/** The eight divisions as slabs of land over a dotted sea. Everything that moves eases towards a target, so it can be told anything at any time. */
export class MapScene {
  private r: T.WebGLRenderer; private s = new T.Scene(); private cam = new T.PerspectiveCamera(30, 1, 10, 4000);
  private land = new Map<string, { m: T.Mesh; top: T.MeshStandardMaterial; side: T.MeshStandardMaterial; base: T.Color; z: number }>();
  private waves: { value: number }; private route: T.Group | null = null; private runner: { c: T.CurvePath<T.Vector3>; m: T.Mesh } | null = null;
  private look = { x: 0, y: -8, d: 1 }; private want = { x: 0, y: -8, d: 1 }; private tilt = { x: 0, y: 0 }; private aim = { x: 0, y: 0 };
  private raf = 0; private last = 0; private t = 0; private active: string | null = null; private hover: string | null = null; private w = 1; private h = 1; private sun: T.DirectionalLight;
  private ray = new T.Raycaster(); private base = 1500; private quiet = 0; private seen = false;
  constructor(private canvas: HTMLCanvasElement, private calm: boolean, private shift: () => number, private onFrame: (p: (x: number, y: number, z?: number) => [number, number]) => void) {
    this.r = new T.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
    this.r.setPixelRatio(Math.min(devicePixelRatio, 1.75)); this.r.shadowMap.enabled = true; this.r.shadowMap.type = T.PCFShadowMap;
    this.s.add(new T.HemisphereLight("#ffffff", "#8fb6ad", 2.1));
    const sun = (this.sun = new T.DirectionalLight("#fff4e0", 2.4)); sun.position.set(-260, 210, 520); sun.castShadow = true; sun.shadow.mapSize.set(1536, 1536); sun.shadow.radius = 5; sun.shadow.bias = -0.0008; Object.assign(sun.shadow.camera, { left: -380, right: 380, top: 420, bottom: -420, near: 50, far: 1300 }); this.s.add(sun);
    const ground = new T.Mesh(new T.PlaneGeometry(1400, 1400), new T.ShadowMaterial({ opacity: 0.2 })); ground.receiveShadow = true; this.s.add(ground);
    G.divs.forEach((d, i) => {
      const shapes = d.rings.map((r) => new T.Shape(r.map(([x, y]) => new T.Vector2(X(x), Y(y)))));
      const g = new T.ExtrudeGeometry(shapes, { depth: H, bevelEnabled: true, bevelSize: 0.9, bevelThickness: 0.9, bevelOffset: -1.5, bevelSegments: 2, curveSegments: 1 });
      const base = new T.Color(greens[i % greens.length]), top = new T.MeshStandardMaterial({ color: base, roughness: 0.85 }), side = new T.MeshStandardMaterial({ color: base.clone().multiplyScalar(0.55), roughness: 1 });
      const m = new T.Mesh(g, [top, side]); m.castShadow = m.receiveShadow = true; m.userData.name = d.name; this.s.add(m); this.land.set(d.name, { m, top, side, base, z: 0 });
    });
    const water = new T.MeshBasicMaterial({ color: "#c4e8ee", depthTest: false, transparent: true, opacity: 0.95 });
    for (const v of G.rivers) { const m = new T.Mesh(ribbon(v.p, v.n ? 3 : 1.8), water); m.position.z = H + 1.4; m.renderOrder = 2; this.s.add(m); }
    this.waves = { value: 0 };
    const dots = new T.BufferGeometry(); dots.setAttribute("position", new T.Float32BufferAttribute(G.dots.flatMap(([x, y]) => [X(x), Y(y), 1]), 3));
    const sea = new T.Points(dots, new T.ShaderMaterial({ transparent: true, uniforms: { t: this.waves, k: { value: 1 } }, vertexShader: "uniform float t,k; varying float a; void main(){ vec3 p=position; float w=sin(p.x*.022+p.y*.031+t*1.1)*.5+.5; p.z+=w*7.; a=.28+w*.6; vec4 q=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*q; gl_PointSize=k*(2.6+w*2.2); }", fragmentShader: "varying float a; void main(){ float d=length(gl_PointCoord-.5); gl_FragColor=vec4(.12,.5,.55,a*smoothstep(.5,.36,d)); }" }));
    this.s.add(sea); (sea.material as T.ShaderMaterial).uniforms.k.value = this.r.getPixelRatio();
    this.size();
  }
  size() {
    const w = this.canvas.clientWidth || 1, h = this.canvas.clientHeight || 1; if (w === this.w && h === this.h) return; this.w = w; this.h = h;
    this.r.setSize(w, h, false); const s = this.shift(); this.cam.aspect = w / h; this.cam.setViewOffset(w, h, -w * s, 0, w, h); this.cam.updateProjectionMatrix(); this.base = 1210 * Math.max(1, 0.86 / ((w * (1 - Math.abs(s) * 2)) / h)); this.wake();
  }
  setActive(n: string | null) { this.active = n; const d = n && G.divs.find((x) => x.name === n); this.want = d ? { x: X(d.at[0]) * 0.42, y: Y(d.at[1]) * 0.42 - 8, d: 0.84 } : { x: 0, y: -8, d: 1 }; this.wake(); }
  setAim(x: number, y: number) { if (!this.calm) { this.aim = { x, y }; this.wake(); } }
  pick(cx: number, cy: number) { this.ray.setFromCamera(new T.Vector2((cx / this.w) * 2 - 1, 1 - (cy / this.h) * 2), this.cam); const h = this.ray.intersectObjects([...this.land.values()].map((l) => l.m), false)[0]; return (h?.object.userData.name as string) ?? null; }
  setHover(n: string | null) { if (n !== this.hover) { this.hover = n; this.wake(); } }
  /** A line that jumps from stop to stop, with a bead running along it. */
  setRoute(p: [number, number][]) {
    if (this.route) { this.s.remove(this.route); this.route.traverse((o) => { if (o instanceof T.Mesh) { o.geometry.dispose(); (o.material as T.Material).dispose(); } }); this.route = null; this.runner = null; }
    if (p.length > 1) {
      const g = new T.Group(), all = new T.CurvePath<T.Vector3>();
      for (let i = 1; i < p.length; i++) {
        const a = new T.Vector3(X(p[i - 1][0]), Y(p[i - 1][1]), H + 3), b = new T.Vector3(X(p[i][0]), Y(p[i][1]), H + 3), d = a.distanceTo(b), m = a.clone().lerp(b, 0.5).setZ(H + 10 + d * 0.32), c = new T.QuadraticBezierCurve3(a, m, b); all.add(c);
        const n = Math.max(4, Math.round(d / 9)), dash = new T.InstancedMesh(new T.SphereGeometry(1.7, 8, 6), new T.MeshBasicMaterial({ color: "#c8371f" }), n - 1), q = new T.Matrix4();
        for (let k = 1; k < n; k++) { const v = c.getPoint(k / n); dash.setMatrixAt(k - 1, q.makeTranslation(v.x, v.y, v.z)); } g.add(dash);
      }
      const bead = new T.Mesh(new T.SphereGeometry(4.6, 18, 14), new T.MeshStandardMaterial({ color: "#ffffff", emissive: "#ffffff", emissiveIntensity: 0.25 })); bead.castShadow = true; g.add(bead); this.runner = { c: all, m: bead }; bead.position.copy(all.getPoint(0)); this.s.add(g); this.route = g;
    }
    this.wake();
  }
  /** Prepares the drawing programs ahead of time and draws one frame, so the first real one does not hold up the scroll. */
  async warm() { await this.r.compileAsync(this.s, this.cam).catch(() => {}); if (!this.seen && !this.raf) { this.last = performance.now(); this.step(this.last); } }
  show(on: boolean) { this.seen = on; if (on) this.wake(); else { cancelAnimationFrame(this.raf); this.raf = 0; } }
  private wake() { this.quiet = 0; if (!this.raf && this.seen) { this.last = performance.now(); this.raf = requestAnimationFrame(this.step); } }
  private step = (now: number) => {
    const dt = Math.min(0.05, (now - this.last) / 1000), e = this.calm ? 1 : 1 - Math.exp(-dt * 4.2); this.last = now; this.t += dt; let move = 0;
    for (const k of ["x", "y", "d"] as const) { const v = (this.want[k] - this.look[k]) * e; this.look[k] += v; move += Math.abs(v); }
    for (const k of ["x", "y"] as const) { const v = (this.aim[k] - this.tilt[k]) * e * 0.6; this.tilt[k] += v; move += Math.abs(v); }
    let lifted = false;
    for (const [n, l] of this.land) {
      const on = n === this.active, hot = n === this.hover, z = on ? 12 : hot ? 6 : 0, v = (z - l.z) * e; l.z += v; if (Math.abs(v) > 0.001) lifted = true; l.m.position.z = l.z;
      const c = on ? RED : hot ? l.base.clone().lerp(WHITE, 0.14) : l.base; l.top.color.lerp(c, e); l.side.color.lerp(c.clone().multiplyScalar(0.55), e);
    }
    if (!this.calm) this.waves.value = this.t;
    if (this.runner && !this.calm) this.runner.m.position.copy(this.runner.c.getPoint((this.t * 0.07 * Math.min(1.6, 4 / this.runner.c.curves.length)) % 1));
    this.sun.shadow.needsUpdate = lifted || !!this.runner; this.r.shadowMap.autoUpdate = true;
    const D = this.base * this.look.d, a = 0.62 + this.tilt.y * 0.05, b = this.tilt.x * 0.09;
    this.cam.position.set(this.look.x + Math.sin(b) * D * 0.6, this.look.y - Math.sin(a) * D, Math.cos(a) * D); this.cam.up.set(0, 1, 0); this.cam.lookAt(this.look.x, this.look.y, 0);
    this.r.render(this.s, this.cam); this.onFrame(this.at);
    this.quiet = move < 0.02 && !lifted ? this.quiet + 1 : 0;
    this.raf = this.seen && !(this.calm && this.quiet > 3) ? requestAnimationFrame(this.step) : 0;
  };
  private v = new T.Vector3();
  /** Where a point of the map is on the canvas, in pixels. */
  private at = (x: number, y: number, z = 0): [number, number] => { this.v.set(X(x), Y(y), H + z).project(this.cam); return [((this.v.x + 1) / 2) * this.w, ((1 - this.v.y) / 2) * this.h]; };
  dispose() { this.seen = false; cancelAnimationFrame(this.raf); this.s.traverse((o) => { if (o instanceof T.Mesh || o instanceof T.Points) { o.geometry.dispose(); for (const m of [o.material].flat()) (m as T.Material).dispose(); } }); this.r.dispose(); }
}
const RED = new T.Color("#c8371f"), WHITE = new T.Color("#ffffff");
/** A flat strip along a line. */
function ribbon(p: Ring, w: number) {
  const v: number[] = [], f: number[] = [];
  p.forEach(([x, y], i) => { const a = p[Math.max(0, i - 1)], b = p[Math.min(p.length - 1, i + 1)]; let dx = b[0] - a[0], dy = b[1] - a[1]; const l = Math.hypot(dx, dy) || 1; dx /= l; dy /= l; const s = (w / 2) * Math.min(1, 0.45 + i / 6, 0.45 + (p.length - 1 - i) / 6); v.push(X(x - dy * s), Y(y + dx * s), 0, X(x + dy * s), Y(y - dx * s), 0); if (i) { const k = i * 2; f.push(k - 2, k - 1, k, k - 1, k + 1, k); } });
  const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(v, 3)); g.setIndex([...f, ...f.slice().reverse()]); return g;
}
