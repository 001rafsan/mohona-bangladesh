import * as T from "three";
import { base } from "@/lib/base";
import shape from "@/lib/fish.json";
/** One transparent canvas over the whole window: the breaking water behind the top of the food page, and a hilsa that swims down the page with you.
 *  The fish is a real photo, blown up into a body: every column of the picture has a middle and a half height (lib/fish.json), and the flanks bulge out like an ellipse. */
export type Pose = { /** Middle, as a part of the window */ x: number; y: number; /** Length, as a part of the window width */ s: number; /** Turns in degrees: around the upright, and nose up or down */ ry: number; rz: number };
const at = (v: number[], u: number) => { const p = Math.min(v.length - 1, Math.max(0, u * v.length - 0.5)), i = Math.floor(p), f = p - i; return v[i] * (1 - f) + v[Math.min(v.length - 1, i + 1)] * f; };

function body(side: 1 | -1) {
  const X = 150, Y = 44, h = 1 / shape.ratio, pos: number[] = [], uv: number[] = [], idx: number[] = [];
  for (let j = 0; j <= Y; j++) for (let i = 0; i <= X; i++) { const u = i / X, v = j / Y, r = at(shape.r, u), d = r > 0.001 ? (v - at(shape.c, u)) / r : 9, z = Math.abs(d) < 1 ? r * h * 0.52 * Math.sqrt(1 - d * d) : 0; pos.push(u - 0.5, (0.5 - v) * h, side * (z + 0.0012)); uv.push(u, 1 - v); }
  for (let j = 0; j < Y; j++) for (let i = 0; i < X; i++) { const a = j * (X + 1) + i, b = a + 1, c = a + X + 1, d = c + 1; if (side > 0) idx.push(a, c, b, b, c, d); else idx.push(a, b, c, b, d, c); }
  const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); return g;
}
const fishV = `uniform float t,wag; varying vec2 vUv; varying vec3 vN,vP;
void main(){ vUv=uv; vec3 p=position,n=normal; float s=.5-p.x; float k=.018+.11*s*s; float a=6.2*s-t; p.z+=wag*k*sin(a); float dz=wag*(.22*s*sin(a)+k*6.2*cos(a)); n=normalize(vec3(n.x+n.z*dz,n.y,n.z)); p.x+=abs(dz)*.02*s;
 vec4 m=modelViewMatrix*vec4(p,1.); vP=m.xyz; vN=normalize(normalMatrix*n); gl_Position=projectionMatrix*m; }`;
const fishF = `uniform sampler2D map; uniform float t,fade; varying vec2 vUv; varying vec3 vN,vP;
void main(){ vec4 c=texture2D(map,vUv); if(c.a<.35) discard; vec3 n=normalize(vN); if(!gl_FrontFacing) n=-n; vec3 v=normalize(-vP), l=normalize(vec3(-.35,.9,.55)); float d=max(dot(n,l),0.); float s=pow(max(dot(n,normalize(l+v)),0.),34.); float f=pow(1.-max(dot(n,v),0.),3.);
 float w=sin(vP.x*26.+t*.7+sin(vP.y*31.-t*.9)*1.6)*.5+.5; vec3 o=c.rgb*(.62+.52*d); o+=c.rgb*pow(w,6.)*.22*d; o+=vec3(1.,.96,.93)*s*.34; o+=mix(vec3(.75,.55,.7),vec3(.45,.85,.85),w)*f*.3*c.a; gl_FragColor=vec4(o,smoothstep(.35,.7,c.a)*fade);
 #include <colorspace_fragment>
}`;
const seaV = `varying vec2 q; void main(){ q=uv; gl_Position=vec4(position.xy,0.,1.); }`;
// top: where the section begins in the window, tall: its height, both in window heights. up: 1 on upright screens.
const seaF = `uniform float t,top,tall,ratio,up; varying vec2 q;
float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
float fb(vec2 p){ float a=.5,s=0.; for(int i=0;i<4;i++){ s+=a*n(p); p=mat2(1.6,1.2,-1.2,1.6)*p; a*=.5; } return s; }
float lace(vec2 p){ vec2 w=vec2(fb(p*1.3+t*.05),fb(p*1.3+7.-t*.04)); float v=1.-abs(2.*fb(p*2.4+w*1.7)-1.); return smoothstep(.80,.985,v); }
void main(){
 float y=(1.-q.y-top)/tall; if(y<0.||y>1.) discard; vec2 p=vec2(q.x*ratio,y*tall); float breath=sin(t*.42)*.5+.5;
 // distance out to sea, zero at the water line
 float along=mix(p.y,p.x,up), out0=mix(q.x-.40,y-.50,up); float d=out0+(fb(vec2(along*1.9,t*.06))-.5)*.34+(fb(vec2(along*5.,t*.11+3.))-.5)*.09-.05*breath+.02;
 vec3 sand=mix(vec3(.965,.930,.855),vec3(.985,.965,.92),fb(p*3.)); sand-=.018*h(floor(p*620.)); vec3 wet=vec3(.79,.80,.73); sand=mix(sand,wet,smoothstep(-.11,-.0,d)*.75);
 vec3 shallow=vec3(.42,.80,.78), deep=vec3(.035,.40,.45); vec3 sea=mix(shallow,deep,smoothstep(.0,.52,d)); sea+=vec3(.10,.14,.13)*lace(p*2.3+vec2(t*.03,0.))*(1.-smoothstep(.1,.7,d)*.55); sea*=.93+.14*fb(p*6.+vec2(-t*.12,t*.05));
 vec3 c=mix(sand,sea,smoothstep(-.012,.02,d));
 float foam=0.; for(int i=0;i<4;i++){ float f=float(i); float o=.055+f*.125+.03*sin(t*.33+f*1.9)+(fb(vec2(along*3.+f*9.,t*.07))-.5)*.10; float band=1.-smoothstep(0.,.055+.02*f,abs(d-o)); foam=max(foam,band*smoothstep(.30,.72,fb(p*(7.-f)+f*4.+vec2(t*.05,-t*.03)))*(1.-f*.17)); }
 foam=max(foam,(1.-smoothstep(.0,.022,abs(d-.008)))*.95); foam=max(foam,lace(p*3.4-vec2(t*.05,t*.02))*smoothstep(-.0,.07,d)*(1.-smoothstep(.12,.46,d))*.85); c=mix(c,vec3(.985,.995,.99),clamp(foam,0.,1.)*smoothstep(-.03,.0,d));
 // the wave that hands over to the dark part of the page
 float e=1.-(.085+.035*sin(p.x*2.6+t*.35)+.022*sin(p.x*5.7-t*.5)+.05*(fb(vec2(p.x*2.2,t*.1))-.5))*mix(1.,.8,up); float g=(y-e)*tall; float crest=1.-smoothstep(0.,.05,abs(g+.018)); crest=max(crest,(1.-smoothstep(.0,.13,-g))*step(g,0.)*smoothstep(.36,.62,fb(p*8.+vec2(t*.1,-t*.06)))); c=mix(c,vec3(.99,1.,.995),clamp(crest,0.,1.));
 c=mix(c,vec3(.0235,.2157,.2235),smoothstep(-.004,.006,g-.012-.012*fb(p*20.))); gl_FragColor=vec4(c,1.); }`;

export class Sea {
  private r: T.WebGLRenderer; private back = new T.Scene(); private front = new T.Scene(); private cam = new T.PerspectiveCamera(30, 1, 0.1, 50); private fish = new T.Group(); private sea: T.ShaderMaterial; private skin: T.ShaderMaterial; private raf = 0; private last = 0; private time = 0; private W = 1; private H = 1; private tex: T.Texture | null = null; private geo: T.BufferGeometry[] = [];
  private now: Pose = { x: 1.4, y: 0.5, s: 0.5, ry: 0, rz: 0 }; private aim = { x: 0, y: 0 }; private speed = 0;
  constructor(private cv: HTMLCanvasElement, private pose: () => Pose, private hero: () => { top: number; height: number } | null, private still: boolean) {
    this.r = new T.WebGLRenderer({ canvas: cv, alpha: true, antialias: true, powerPreference: "high-performance" }); this.r.setClearColor(0, 0); this.r.autoClear = false;
    this.sea = new T.ShaderMaterial({ vertexShader: seaV, fragmentShader: seaF, uniforms: { t: { value: 0 }, top: { value: 0 }, tall: { value: 1 }, ratio: { value: 1 }, up: { value: 0 } }, depthTest: false, depthWrite: false });
    const quad = new T.Mesh(new T.PlaneGeometry(2, 2), this.sea); quad.frustumCulled = false; this.back.add(quad); this.geo.push(quad.geometry);
    this.skin = new T.ShaderMaterial({ vertexShader: fishV, fragmentShader: fishF, uniforms: { t: { value: 0 }, wag: { value: 1 }, fade: { value: 1 }, map: { value: null } }, transparent: true, side: T.DoubleSide });
    for (const s of [1, -1] as const) { const g = body(s); this.geo.push(g); this.fish.add(new T.Mesh(g, this.skin)); } this.front.add(this.fish); this.cam.position.z = 5; this.size();
  }
  async warm() { const t = await new T.TextureLoader().loadAsync(`${base}/photos/ilish.webp`); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; this.tex = t; this.skin.uniforms.map.value = t; this.r.initTexture(t); await Promise.all([this.r.compileAsync(this.front, this.cam), this.r.compileAsync(this.back, this.cam)]); this.now = { ...this.pose() }; }
  size() { this.W = this.cv.clientWidth || 1; this.H = this.cv.clientHeight || 1; this.r.setPixelRatio(Math.min(devicePixelRatio, this.W < 700 ? 1.5 : 1.25)); this.r.setSize(this.W, this.H, false); this.cam.aspect = this.W / this.H; this.cam.updateProjectionMatrix(); this.sea.uniforms.ratio.value = this.W / this.H; this.sea.uniforms.up.value = this.W / this.H < 0.9 ? 1 : 0; if (this.still) this.draw(0); }
  setAim(x: number, y: number) { this.aim = { x, y }; }
  show(on: boolean) { cancelAnimationFrame(this.raf); this.raf = 0; if (!on) return; if (this.still) { this.now = { ...this.pose() }; return this.draw(0); } this.last = performance.now(); const f = (n: number) => { this.raf = requestAnimationFrame(f); this.draw(Math.min(0.05, (n - this.last) / 1000)); this.last = n; }; this.raf = requestAnimationFrame(f); }
  private draw(dt: number) {
    const g = this.pose(), n = this.now, k = 1 - Math.exp(-dt * 4.2), px = n.x; if (dt) { n.x += (g.x - n.x) * k; n.y += (g.y - n.y) * k; n.s += (g.s - n.s) * k; n.ry += (g.ry - n.ry) * k; n.rz += (g.rz - n.rz) * k; } else Object.assign(n, g);
    const v = dt ? Math.min(2.2, (Math.abs(n.x - px) / dt) * 3) : 0; this.speed += (v - this.speed) * Math.min(1, dt * 3); this.time += dt * (2.4 + this.speed * 4.5);
    const high = 2 * Math.tan((15 * Math.PI) / 180) * 5, wide = high * this.cam.aspect, f = this.fish; f.scale.setScalar(n.s * wide);
    f.position.set((n.x - 0.5) * wide + this.aim.x * 0.05, (0.5 - n.y) * high - this.aim.y * 0.04 + Math.sin(this.time * 0.28) * 0.035, 0); f.rotation.set(0.10 + this.aim.y * 0.10, (n.ry * Math.PI) / 180 + this.aim.x * 0.16 + Math.sin(this.time * 0.21) * 0.05, (n.rz * Math.PI) / 180 + Math.sin(this.time * 0.17) * 0.02, "ZYX");
    this.skin.uniforms.t.value = this.time; this.skin.uniforms.wag.value = this.still ? 0.4 : 1 + this.speed * 0.5; this.r.clear();
    const s = this.hero(); if (s) { const u = this.sea.uniforms; u.t.value = (u.t.value as number) + dt; u.top.value = s.top / this.H; u.tall.value = s.height / this.H; if (s.top < this.H && s.top + s.height > 0) this.r.render(this.back, this.cam); }
    if (n.x > -0.5 && n.x < 1.5 && n.y > -0.6 && n.y < 1.6) this.r.render(this.front, this.cam);
  }
  dispose() { this.show(false); this.geo.forEach((g) => g.dispose()); this.sea.dispose(); this.skin.dispose(); this.tex?.dispose(); this.r.dispose(); this.r.forceContextLoss(); }
}
