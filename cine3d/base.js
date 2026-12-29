import * as T from 'three'; export { T };
// Calidad: q 0 baja, 1 media, 2 alta
export const CAL = { q: 2, som: 4096, gente: 1 }; export const calidad = q => Object.assign(CAL, [{ q: 0, som: 1024, gente: .4 }, { q: 1, som: 2048, gente: .7 }, { q: 2, som: 4096, gente: 1 }][q] || {});
export const V = (x, y, z) => new T.Vector3(x, y, z), cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mix = (a, b, k) => a + (b - a) * k, sm = x => { x = cl(x); return x * x * (3 - 2 * x) }, io = x => { x = cl(x); return x < .5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2 };
// Sombras que se abren con la distancia: nítidas donde algo toca el suelo y suaves cuando la luz viene de lejos
T.ShaderChunk.shadowmap_pars_fragment = T.ShaderChunk.shadowmap_pars_fragment.replace(/#elif defined\( SHADOWMAP_TYPE_PCF_SOFT \)[\s\S]*?#elif defined\( SHADOWMAP_TYPE_VSM \)/, `#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
      {vec2 tx=1./shadowMapSize;float an=6.2832*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))),z=shadowCoord.z,bz=0.,bn=0.;mat2 rt=mat2(cos(an),sin(an),-sin(an),cos(an));bool per=abs(shadowCoord.w-1.)>1e-4;
      for(int i=0;i<8;i++){float a=float(i)*2.39996;vec2 o=rt*vec2(cos(a),sin(a))*sqrt((float(i)+.5)/8.)*tx*9.;float d=unpackRGBAToDepth(texture2D(shadowMap,shadowCoord.xy+o));if(d<z){bz+=d;bn+=1.;}}
      if(bn>0.){bz/=bn;float r=per?(1.05-bz)/max(1.05-z,.002)-1.:(z-bz)*9.;r=clamp(r*46.,1.15,9.);shadow=0.;for(int i=0;i<14;i++){float a=float(i)*2.39996+1.;vec2 o=rt*vec2(cos(a),sin(a))*sqrt((float(i)+.5)/14.)*tx*r;shadow+=texture2DCompare(shadowMap,shadowCoord.xy+o,z);}shadow/=14.;}}
      #elif defined( SHADOWMAP_TYPE_VSM )`);
// Una luz que no llega o que queda detrás no se calcula: el resultado es el mismo
T.ShaderChunk.lights_fragment_begin = T.ShaderChunk.lights_fragment_begin.replace(/\t\tRE_Direct\( directLight/g, `
      #ifndef USE_CLEARCOAT
      if(directLight.visible&&dot(geometryNormal,directLight.direction)>0.)
      #endif
      RE_Direct( directLight`);
// Material para figuras de pocos puntos de alto: focos y bombillas se calculan por vértice y sin grano ni brillos, que a esa distancia no se ven
const LP = T.ShaderChunk.lights_fragment_begin.replace('( NUM_POINT_LIGHTS > 0 )', '( 0 > 1 )'), LJ = LP.replace('( NUM_SPOT_LIGHTS > 0 )', '( 0 > 1 )');
// pelo = 1: solo las bombillas; el foco con sombra y los brillos siguen punto a punto
export const lejos = (m, pelo) => { if (!CAL.q || !m.isMeshStandardMaterial || m.isMeshPhysicalMaterial) return m; if (m.userData.lejos) return m.userData.lejos; const n = m.clone(), k = m.customProgramCacheKey(); n.userData = {}; n.onBeforeCompile = (s, r) => { m.onBeforeCompile.call(m, s, r);
  s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vIr;\n#include <lights_pars_begin>').replace('#include <project_vertex>', `#include <project_vertex>
    {vec3 nn=normalize(transformedNormal);vIr=vec3(0.);IncidentLight il;
    #if NUM_POINT_LIGHTS > 0
    #pragma unroll_loop_start
    for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
      getPointLightInfo( pointLights[ i ], mvPosition.xyz, il );vIr+=il.color*max(0.,dot(nn,il.direction));
    }
    #pragma unroll_loop_end
    #endif
    #if NUM_SPOT_LIGHTS > 0 && ${pelo ? 0 : 1}
    #pragma unroll_loop_start
    for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
      getSpotLightInfo( spotLights[ i ], mvPosition.xyz, il );vIr+=il.color*max(0.,dot(nn,il.direction));
    }
    #pragma unroll_loop_end
    #endif
    }`);
  if (pelo) { s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vIr;').replace('#include <lights_fragment_begin>', LP).replace('#include <lights_fragment_end>', '#include <lights_fragment_end>\nreflectedLight.directDiffuse+=vIr*RECIPROCAL_PI*(material.diffuseColor+.02);'); return }
  s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vIr;').replace(/\{float w=length\(fwidth\(vPb\)\)[^}]*\}/, '').replace(/if\(pbW>\.01\)\{[^}]*\}/, '').replace('#include <lights_fragment_begin>', LJ).replace('#include <lights_fragment_maps>', `
    #if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
    irradiance+=getIBLIrradiance(geometryNormal);
    #endif`).replace('#include <lights_fragment_end>', 'reflectedLight.directDiffuse+=vIr*RECIPROCAL_PI*(material.diffuseColor+.03);reflectedLight.indirectDiffuse+=irradiance*RECIPROCAL_PI*(material.diffuseColor+.04);') };
  n.customProgramCacheKey = () => k + (pelo ? 'lp' : 'lj'); return m.userData.lejos = n };
// Contraluz: dibuja el borde de las personas para separarlas del fondo. a: color por la izquierda; b: por la derecha
export const RIM = { rA: { value: new T.Color(0, 0, 0) }, rB: { value: new T.Color(0, 0, 0) } };
export const borde = (s, k = 1) => { Object.assign(s.uniforms, RIM); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec3 rA,rB;').replace('#include <opaque_fragment>', `{vec3 rn=normalize(normal),rv=normalize(vViewPosition);float rf=pow(1.-clamp(abs(dot(rn,rv)),0.,1.),2.6),ru=smoothstep(-.55,.7,rn.y);outgoingLight+=(rA*smoothstep(.1,-.75,rn.x)+rB*smoothstep(-.1,.75,rn.x)+(rA+rB)*.22*smoothstep(.2,1.,rn.y))*rf*ru*${k.toFixed(2)}*(diffuseColor.rgb*.75+.16);}
      #include <opaque_fragment>`) };
let sd = 11; export const seed = n => sd = n, R = () => { sd = (sd * 1664525 + 1013904223) >>> 0; return sd / 4294967296 }, U = (a, b) => a + R() * (b - a), pick = a => a[R() * a.length | 0];
export const tex = (w, h, f, o = {}) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = o.clamp ? T.ClampToEdgeWrapping : T.RepeatWrapping; t.anisotropy = CAL.q ? 16 : 4; if (!o.lin) t.colorSpace = T.SRGBColorSpace; if (o.rep) t.repeat.set(...o.rep); return t };
// Materiales con detalle propio: relieve fino, manchas y brillo desigual, calculados en metros para que valgan en cualquier objeto. La rugosidad se guarda en el alfa para los reflejos
const PBV = `varying vec3 vPb;`, PBF = `varying vec3 vPb;float pbH(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}float pbN(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(pbH(i),pbH(i+vec3(1,0,0)),f.x),mix(pbH(i+vec3(0,1,0)),pbH(i+vec3(1,1,0)),f.x),f.y),mix(mix(pbH(i+vec3(0,0,1)),pbH(i+vec3(1,0,1)),f.x),mix(pbH(i+vec3(0,1,1)),pbH(i+vec3(1,1,1)),f.x),f.y),f.z);}float pbL=.5,pbM=.5,pbW=0.;`;
const pbr = (m, o) => {
  const me = o.metalness > .5, ro = o.roughness ?? .8, pe = !!o.vertexColors, te = !!o.map || !!o.emissiveMap, [f, b, al, ru] = pe ? [420, .0011, .07, .1] : me ? [90, .0009, .03, .1] : te ? [60, .0012, .07, .12] : ro < .45 ? [40, .0016, .1, .22] : [26, .007, .17, .12]; if (o.transparent) return m;
  m.onBeforeCompile = s => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + PBV).replace('#include <begin_vertex>', `#include <begin_vertex>
      {mat4 pbm=modelMatrix;vec3 pbo=vec3(0.);
      #ifdef USE_INSTANCING
      pbm=modelMatrix*instanceMatrix;pbo=instanceMatrix[3].xyz*.37;
      #endif
      vPb=position*vec3(length(pbm[0].xyz),length(pbm[1].xyz),length(pbm[2].xyz))+pbo;}`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n' + PBF).replace('#include <map_fragment>', `#include <map_fragment>
      {float w=length(fwidth(vPb));pbW=1.-smoothstep(.12,.55,w*${f.toFixed(1)});float g=1.-smoothstep(.2,1.2,w*1.7);pbL=g>.01?mix(.5,pbN(vPb*1.7)*.6+pbN(vPb*5.3)*.4,g):.5;pbM=pbW>.01?mix(.5,pbN(vPb*${f.toFixed(1)}*${me ? 'vec3(1.,.12,1.)' : 'vec3(1.)'})*.65+pbN(vPb*${(f * 2.7).toFixed(1)})*.35,pbW):.5;diffuseColor.rgb*=1.+((pbL-.5)*1.5+(pbM-.5)*.7)*${al.toFixed(3)}*2.;}`)
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
      roughnessFactor=clamp(roughnessFactor+((pbL-.5)*1.6+(pbM-.5)*.5)*${ru.toFixed(3)}*2.,.03,1.);`);
    if (!o.flatShading) s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
      if(pbW>.01){vec3 a=dFdx(-vViewPosition),b=dFdy(-vViewPosition),e=cross(b,normal),k=cross(normal,a);float q=dot(a,e),hx=dFdx(pbM)*${b.toFixed(5)},hy=dFdy(pbM)*${b.toFixed(5)};normal=normalize(abs(q)*normal-sign(q)*(hx*e+hy*k)*pbW);}`);
    s.fragmentShader = s.fragmentShader.replace('#include <dithering_fragment>', '#include <dithering_fragment>\ngl_FragColor.a=roughnessFactor;')
  }; m.customProgramCacheKey = () => 'pb' + [me, pe, te, ro < .45, !!o.flatShading]; return m
};
export const std = (color, o = {}) => { const m = new T.MeshStandardMaterial({ color, roughness: .8, ...o }); return CAL.q ? pbr(m, o) : m }, glow = (color, k = 1) => new T.MeshBasicMaterial({ color: new T.Color(color).multiplyScalar(k), toneMapped: false });
export const mesh = (g, m, x = 0, y = 0, z = 0, sh = 1) => { const q = new T.Mesh(g, m); q.position.set(x, y, z); if (sh) q.castShadow = q.receiveShadow = true; return q };
export function inst(g, m, L, sh = 1) { const q = new T.InstancedMesh(g, m, L.length), o = new T.Object3D(), c = new T.Color(); L.forEach((e, i) => { o.position.set(e.x || 0, e.y || 0, e.z || 0); o.rotation.set(e.rx || 0, e.ry || 0, e.rz || 0); const s = e.s ?? 1; o.scale.set(s * (e.sx ?? 1), s * (e.sy ?? 1), s * (e.sz ?? 1)); o.updateMatrix(); q.setMatrixAt(i, o.matrix); if (e.c != null) q.setColorAt(i, c.set(e.c)) }); if (sh) q.castShadow = q.receiveShadow = true; q.frustumCulled = false; return q }
// Cámara del último fotograma, para no mover ni dibujar lo que no se ve
export const VIS = { t: 0, n: 0, C: null, fr: new T.Frustum(), pos: new T.Vector3(), k: 1, pon(C) { this.C = C; this.n++; C.updateMatrixWorld(); this.fr.setFromProjectionMatrix(M0.multiplyMatrices(C.projectionMatrix, C.matrixWorldInverse)); this.pos.setFromMatrixPosition(C.matrixWorld); this.k = 540 / Math.tan(C.fov * Math.PI / 360) } }; const M0 = new T.Matrix4();
// Parte los grupos grandes de árboles o de público en trozos: así se saltan los que quedan fuera de cámara y los lejanos usan una figura más simple.
// La geometría lleva en userData: lo (figura más simple, que a su vez puede llevar otra), alto (altura) y px (por debajo de cuántos puntos de alto en pantalla se cambia)
export function trocea(S) {
  const L = [], R = []; S.traverse(o => { if (o.isInstancedMesh && o.geometry.userData.lo) L.push(o) }); const m = new T.Matrix4(), c = new T.Color();
  for (const q of L) {
    const n = q.count, A = q.instanceMatrix.array, H = {}, u = q.geometry.userData, g = q.geometry; const N = []; for (let z = g; z; z = z.userData.lo) N.push([z, z.userData.lo ? z.userData.px : 0]); let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9, v = []; for (let i = 0; i < n; i++) { const e = i * 16; if (!A[e] && !A[e + 1] && !A[e + 2]) continue; v.push(i); const x = A[e + 12], z = A[e + 14]; x0 = Math.min(x0, x); x1 = Math.max(x1, x); z0 = Math.min(z0, z); z1 = Math.max(z1, z) } if (!v.length) { q.parent.remove(q); continue }
    const k = Math.max(1, Math.min(u.ch ? 10 : 7, Math.round(Math.sqrt(v.length / (u.ch || 220))))); for (const i of v) { const e = i * 16, a = Math.min(k - 1, (A[e + 12] - x0) / (x1 - x0 + 1e-6) * k | 0), d = Math.min(k - 1, (A[e + 14] - z0) / (z1 - z0 + 1e-6) * k | 0); (H[a * k + d] ??= []).push(i) }
    for (const w of Object.values(H)) { const t = new T.InstancedMesh(g, q.material, w.length); let s = 0; w.forEach((i, j) => { q.getMatrixAt(i, m); t.setMatrixAt(j, m); s += Math.hypot(m.elements[4], m.elements[5], m.elements[6]); if (q.instanceColor) { q.getColorAt(i, c); t.setColorAt(j, c) } }); t.castShadow = q.castShadow; t.receiveShadow = q.receiveShadow; t.position.copy(q.position); t.quaternion.copy(q.quaternion); t.scale.copy(q.scale); t.computeBoundingSphere(); t.boundingSphere.radius += .3; q.parent.add(t); R.push({ q: t, N, m: q.material, l: lejos(q.material), h: u.alto * s / w.length }) } q.parent.remove(q); q.dispose()
  } S.updateMatrixWorld(true); const p = new T.Vector3(); for (const r of R) { r.s = r.q.boundingSphere.clone().applyMatrix4(r.q.matrixWorld); r.h *= r.q.matrixWorld.getMaxScaleOnAxis(); if (r.l !== r.m) r.q.material = [r.m, r.l] } return () => { for (const r of R) { const d = Math.max(.1, p.copy(r.s.center).sub(VIS.pos).length() - r.s.radius); const k = r.h * VIS.k / d; let i = 0; while (k < r.N[i][1]) i++; r.q.geometry = r.N[i][0]; r.q.material = k < 130 ? r.l : r.m } }
}
// Cielo con nubes y sol
export function sky(o) {
  const m = new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, fog: false, toneMapped: false, uniforms: { a: { value: new T.Color(o.top) }, b: { value: new T.Color(o.mid) }, c: { value: new T.Color(o.hor) }, s: { value: o.sun.clone().normalize() }, sc: { value: new T.Color(o.sunC) }, cc: { value: new T.Color(o.cloud || '#fff') }, k: { value: o.cl ?? .5 }, t: { value: 0 }, st: { value: o.stars || 0 } }, vertexShader: 'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `varying vec3 d;uniform vec3 a,b,c,s,sc,cc;uniform float k,t,st;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}float fb(vec2 p){float v=0.,w=.5;for(int i=0;i<5;i++){v+=w*n(p);p=p*2.03+7.1;w*=.5;}return v;}
    void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 q=mix(c,b,smoothstep(0.,.22,y));q=mix(q,a,smoothstep(.16,.75,y));float m=max(dot(v,s),0.);q+=sc*(pow(m,1400.)*4.+pow(m,60.)*.3+pow(m,8.)*.13);if(v.y>.01){vec2 p=v.xz/(v.y+.12)*1.5+t*.02;float f=smoothstep(.48,.86,fb(p))*k*smoothstep(.01,.2,v.y);q=mix(q,mix(cc,sc,.25+pow(m,5.)*.6)*(.75+.5*pow(m,3.)),f);}if(st>0.){vec2 g=floor(v.xz/(v.y+.3)*170.);float z=h(g);q+=step(.9965,z)*st*smoothstep(.05,.4,v.y);}gl_FragColor=vec4(q,1.);
    }` }); const q = new T.Mesh(new T.SphereGeometry(900, 32, 20), m); q.renderOrder = -1; return q
}
export function env(ren, S, o) { const p = new T.PMREMGenerator(ren), s = new T.Scene(); s.add(sky(o)); const g = new T.Mesh(new T.CircleGeometry(800, 24), new T.MeshBasicMaterial({ color: o.gnd || '#3a3a36' })); g.rotation.x = -Math.PI / 2; g.position.y = -20; s.add(g); S.environment = p.fromScene(s, 0, .1, 2000).texture }
export function sun(S, c, k, p, w = 60, map = 2048) { const l = new T.DirectionalLight(c, k); l.position.copy(p); l.castShadow = true; map = Math.min(map, CAL.som); l.shadow.mapSize.set(map, map); Object.assign(l.shadow.camera, { left: -w, right: w, top: w, bottom: -w, near: 1, far: 500 }); l.shadow.bias = -.0006; l.shadow.normalBias = .04; S.add(l, l.target); return l }
export const noiseN = (n = 256, fr = [3, 7, 13], str = 1.4) => { const H = new Float32Array(n * n), W = []; for (let i = 0; i < 26; i++) { const f = fr[i % fr.length] + (R() * 4 | 0), a = R() * 6.28, kx = Math.round(Math.cos(a) * f), ky = Math.round(Math.sin(a) * f); W.push([kx, ky, R() * 6.28, 1 / (f + 1)]) } for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { let v = 0; for (const [a, b, p, w] of W) v += Math.sin((a * x + b * y) / n * 6.283 + p) * w; H[y * n + x] = v } return tex(n, n, (c) => { const d = c.createImageData(n, n); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const a = (H[y * n + (x + 1) % n] - H[y * n + (x + n - 1) % n]) * str, b = (H[((y + 1) % n) * n + x] - H[((y + n - 1) % n) * n + x]) * str, l = Math.hypot(a, b, 1), i = (y * n + x) * 4; d.data[i] = (-a / l * .5 + .5) * 255; d.data[i + 1] = (-b / l * .5 + .5) * 255; d.data[i + 2] = (1 / l * .5 + .5) * 255; d.data[i + 3] = 255 } c.putImageData(d, 0, 0) }, { lin: 1 }) };
export function sea(w, h, c = '#0d4a63', rep = 130) { const n = noiseN(); n.repeat.set(rep, rep * h / w); const m = std(c, { roughness: .16, metalness: .1, normalMap: n, normalScale: new T.Vector2(.26, .26), envMapIntensity: 1.2 }), q = mesh(new T.PlaneGeometry(w, h), m, 0, 0, 0, 0); q.rotation.x = -Math.PI / 2; q.userData.t = t => n.offset.set(t * .035, t * .02); return q }
const sp = tex(128, 128, (x) => { const g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, '#fff'); g.addColorStop(.25, '#ffffff88'); g.addColorStop(1, '#fff0'); x.fillStyle = g; x.fillRect(0, 0, 128, 128) });
export const halo = (c, s, x, y, z, a = 1) => { const q = new T.Sprite(new T.SpriteMaterial({ map: sp, color: c, blending: T.AdditiveBlending, depthWrite: false, transparent: true, opacity: a, fog: false })); q.scale.set(s, s, 1); q.position.set(x, y, z); return q };
export const dots = (P, size, map = sp) => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(P.length * 3), 3)); g.setAttribute('color', new T.BufferAttribute(new Float32Array(P.length * 3), 3)); const q = new T.Points(g, new T.PointsMaterial({ size, map, vertexColors: true, blending: T.AdditiveBlending, depthWrite: false, transparent: true, sizeAttenuation: true })); q.frustumCulled = false; return q };
export function merge(L) { let n = 0, k = 0; L.forEach(g => { g.i = g.index ? g : (() => { const z = g.clone(); z.setIndex([...Array(g.attributes.position.count).keys()]); return z })(); n += g.i.attributes.position.count; k += g.i.index.count }); const p = new Float32Array(n * 3), m = new Float32Array(n * 3), u = new Float32Array(n * 2), c = new Float32Array(n * 3), ix = new Uint32Array(k); let a = 0, b = 0; for (const g of L) { const q = g.i, v = q.attributes; p.set(v.position.array, a * 3); m.set(v.normal.array, a * 3); if (v.uv) u.set(v.uv.array, a * 2); const w = g.col || [1, 1, 1]; for (let i = 0; i < v.position.count; i++) c.set(w, (a + i) * 3); for (let i = 0; i < q.index.count; i++) ix[b + i] = q.index.array[i] + a; a += v.position.count; b += q.index.count } const o = new T.BufferGeometry(); o.setAttribute('position', new T.BufferAttribute(p, 3)); o.setAttribute('normal', new T.BufferAttribute(m, 3)); o.setAttribute('uv', new T.BufferAttribute(u, 2)); o.setAttribute('color', new T.BufferAttribute(c, 3)); o.setIndex(new T.BufferAttribute(ix, 1)); return o }
const rgb = h => { const c = new T.Color(h); return [c.r, c.g, c.b] };
export function person(o = {}) { // altura 1.8, proporciones reales: caderas, hombros, cuello y capucha
  const q = o.q || 6, P = [], ad = (g, c, x, y, z, rx = 0, rz = 0, ry = 0) => { g.rotateX(rx); g.rotateZ(rz); g.rotateY(ry); g.translate(x, y, z); g.col = c; P.push(g) }, leg = rgb(o.leg || '#1d2230'), skin = rgb(o.skin || '#c99372'), top = o.top ? rgb(o.top) : [1, 1, 1], hair = rgb(o.hair || '#2a1c14'), sho = rgb('#e8e8ee'), up = o.up || 0, T2 = [top[0] * .72, top[1] * .72, top[2] * .72];
  const li = (a, b, r1, r2, c) => { const d = b.clone().sub(a), l = d.length(), g = new T.CylinderGeometry(r2, r1, l, q); g.translate(0, l / 2, 0); g.applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize())); g.translate(a.x, a.y, a.z); g.col = c; P.push(g); if (q > 7) { const e = new T.SphereGeometry(r2, q, q - 2); e.translate(b.x, b.y, b.z); e.col = c; P.push(e) } };
  for (const s of [-1, 1]) { li(V(s * .1, .92, 0), V(s * .125, .5, .015), .098, .075, leg); li(V(s * .125, .5, .015), V(s * .135, .08, -.01), .073, .052, leg); const f = new T.BoxGeometry(.095, .08, .26); ad(f, sho, s * .14, .04, .05) }
  const B = [[.02, .86], [.165, .87], [.175, .98], [.168, 1.1], [.192, 1.27], [.205, 1.39], [.165, 1.47], [.075, 1.52], [.01, 1.53]].map(([a, b]) => new T.Vector2(a, b)), t = new T.LatheGeometry(B, q + 6); t.scale(1.12, 1, .68); ad(t, top, 0, 0, 0); const ca = new T.TorusGeometry(.105, .042, 6, q + 4); ca.rotateX(1.15); ad(ca, T2, 0, 1.5, -.02);
  for (const s of [-1, 1]) { const h = V(s * .222, 1.405, 0); if (up) { const e = V(s * .36, 1.64, .06), m = V(s * .3, 1.93, .1); li(h, e, .062, .052, top); li(e, m, .05, .038, top); ad(new T.SphereGeometry(.045, q, 5), skin, m.x, m.y + .03, m.z) } else if (o.cross) { const e = V(s * .275, 1.13, .1), m = V(-s * .1, 1.19 + s * .035, .215 + s * .02); li(h, e, .062, .054, top); li(e, m, .053, .043, top); ad(new T.SphereGeometry(.045, q, 6), skin, m.x - s * .05, m.y, m.z) } else { const e = V(s * .275, 1.13, -.02), m = V(s * .262, .88, .07); li(h, e, .062, .05, top); li(e, m, .05, .038, top); ad(new T.SphereGeometry(.043, q, 5), skin, m.x, m.y - .04, m.z) } }
  ad(new T.CylinderGeometry(.05, .058, .12, q), skin, 0, 1.54, 0); const h = new T.SphereGeometry(.105, q + 5, q + 3); h.scale(.88, 1.2, 1); ad(h, skin, 0, 1.675, .012); if (q > 9) { const na = new T.ConeGeometry(.018, .05, 5); ad(na, skin, 0, 1.665, .118, .5); for (const s of [-1, 1]) { const oj = new T.SphereGeometry(.0115, 6, 5); ad(oj, [.03, .025, .025], s * .036, 1.692, .103); const ore = new T.SphereGeometry(.024, 6, 5); ore.scale(.5, 1.2, .9); ad(ore, skin, s * .094, 1.675, 0); const ce = new T.BoxGeometry(.035, .007, .012); ad(ce, hair, s * .036, 1.714, .104) } }
  const k = new T.SphereGeometry(.117, q + 5, q + 1, 0, 6.3, 0, 1.55); k.scale(.92, 1.16, 1.02); k.rotateX(-.42); ad(k, hair, 0, 1.692, -.004); if (o.pelo) { const z = new T.SphereGeometry(.11, q + 4, q); z.scale(.95, .8, .7); ad(z, hair, 0, 1.655, -.055) } return merge(P)
}
export const flagG = () => new T.PlaneGeometry(1.6, 1, 14, 6), wave = (g, t, p = 0) => { const a = g.attributes.position; for (let i = 0; i < a.count; i++) { const x = a.getX(i) + .8; a.setZ(i, Math.sin(x * 4 - t * 7 + p) * .13 * x) } a.needsUpdate = true; g.computeVertexNormals() };
