// 3D miestnosť knižnice (vzhľad „Miestnosť“). index.html tento súbor načíta až po zvolení vzhľadu.
// create(el, H) postaví scénu do prvku el; H sú pomôcky zo stránky (farby, kresby, karta knihy).
// Miestnosť je vypočítaná vopred v Blenderi (geometria, fotografické materiály, svetlo a tiene) a leží v miestnost-data.js (base64, balí ju miestnost-zdroj/export.py).
// Materiály a predmety: Poly Haven a ambientCG (CC0), koberec a obraz z voľných zbierok Metropolitného múzea.
const CDN = ['./three.module.min.js', 'https://cdn.jsdelivr.net/npm/three@0.169.0/build/three.module.min.js', 'https://unpkg.com/three@0.169.0/build/three.module.min.js'];
// farba chrbta podľa skutočnej obálky (id knihy: farba); ostatné knihy majú farbu z palety
const FARBY = {"b-001":"0c0e1a","b-204":"7cb6ce","b-205":"a8642f","b-206":"83743f","b-002":"9497a5","b-003":"e1bb89","b-208":"221219","b-147":"49799a","s-042":"5b574b","q-007":"5c5b1f","b-130":"918b7b","s-023":"bda39b","b-185":"6b5640","b-004":"b45244","b-211":"bc4745","s-006":"6d9076","b-188":"ece3d4","b-194":"e7e8c9","b-203":"b24137","b-184":"f9a319","b-213":"232324","b-140":"d0b16b","q-002":"484d3a","q-003":"74819b","b-215":"030303","b-182":"f9b41a","b-006":"0a3d36","b-186":"b8a997","b-214":"378582","b-154":"0c0c0b","b-175":"cdcbcb","b-178":"f0f5df","b-007":"69625b","b-177":"969598","m-001":"edddd0","b-008":"f0babb","b-181":"757472","b-009":"79c3d0","b-195":"b3a989","b-133":"51888e","b-150":"846b8c","b-202":"201c1f","b-209":"cbc8ce","b-167":"ccc7bc","b-198":"4b3919","b-010":"7dccec","b-189":"8bc0dc","b-011":"8d8c83","b-139":"933d5c","b-187":"6a676d","b-199":"300c15","b-200":"0f0d0a","b-179":"ffffff","b-037":"303874","b-038":"d7db52","b-077":"eaeaea","b-039":"4d4f48","b-040":"cecd34","b-155":"f8f3ec","q-006":"48536c","b-041":"27253a","b-043":"434f71","q-004":"0e0e23","b-123":"877367","b-045":"f5f6f0","b-124":"bdbdbd","b-046":"4c2627","b-047":"1d4b27","m-002":"eeeae4","b-049":"d0d3e1","b-050":"e7c78e","s-028":"bab3d7","b-051":"8e979f","b-127":"6c7380","b-052":"645e5c","b-053":"d5ccc4","s-012":"5e4950","b-169":"c4c7b3","b-170":"1c4762","b-171":"2c2618","b-172":"812224","b-055":"2f418f","b-176":"ddd1d3","b-056":"0e734b","b-192":"606168","b-193":"74654a","b-057":"f5f7f5","b-059":"2f2340","b-058":"a09c66","b-060":"a76f75","b-061":"d1c8a7","b-062":"846959","b-063":"7d6555","b-064":"727070","m-006":"f4d2a1","b-065":"6f6556","b-066":"fafafa","b-067":"0d1138","b-068":"ba404b","b-069":"799fd0","b-071":"f4dad0","b-072":"7c8a90","b-073":"b36648","b-074":"f9f9f8","b-151":"e1e2a6","b-076":"070c05","b-078":"452214","b-138":"757b6e","b-080":"362e1e","b-081":"070498","b-082":"1980bf","b-083":"7a96a1","s-004":"836e3b","b-180":"000000","b-164":"7e2aff","b-149":"546e90","b-084":"190013","b-156":"c3c1a6","b-157":"544a3f","b-158":"8d5e61","b-159":"767046","b-160":"e41d30","b-148":"e2e6e6","m-004":"d8cbc8","b-137":"727185","b-086":"857842","b-087":"8f8e8d","b-088":"8b99b3","b-090":"4c4b3e","b-152":"1c2f27","b-091":"142532","b-092":"5b7b70","b-093":"a8735d","b-174":"4b4265","b-183":"5b5955","b-094":"a89f9a","b-095":"8a7d2b","b-196":"fcfcfc","b-096":"9e9584","b-097":"8f202b","b-098":"72756f","b-099":"1f201d","b-100":"c8a37e","b-134":"291e20","b-135":"477890","b-125":"b28f67","b-101":"007447","b-102":"03255f","b-103":"c52d30","b-104":"d8ac7b","b-118":"241301","b-119":"40776f","s-027":"718b96","b-105":"160e07","b-153":"f5d109","b-106":"07223f","b-173":"726b39","b-107":"fed306","b-108":"a09d96","b-109":"999189","b-161":"018e7d","b-162":"813233","b-163":"f9f8f8","s-038":"00486b","b-110":"ffde00","b-111":"615e5f","b-129":"c8b99d","b-112":"a04144","b-121":"443c40","s-034":"b88691","b-113":"b87850","b-114":"b0724a","m-003":"a69c8d","b-115":"baab6d","b-120":"18171a","m-005":"497784","q-005":"453238","b-165":"7c6b8b","b-116":"e8e8e8","s-039":"90721d","q-001":"181615","b-079":"0a538c","b-191":"cecec1"};
// krátke názvy na mosadzné tabuľky; čo tu nie je, má názov témy zo stránky
const TABULKA = { trading: 'Obchodovanie', financie: 'Financie', psychologia: 'Psychológia a myslenie', podnikanie: 'Podnikanie', filozofia: 'Filozofia', skola: 'Škola', 'mozno-raz': 'Možno raz', vitrina: 'Obľúbené', stol: 'Práve čítam', dennik: 'Čitateľský denník' };
// miesta regálov: id, šírka, x, z, natočenie. Musia sedieť s miestnosťou v miestnost.bin.
const L = Math.PI / 2;
const MIESTA = [
  ['investovanie', 1.88, -4.8, 3.05, L], ['trading', 1.88, -4.8, 1.15, L], ['osobne', 1.88, -4.8, -.75, L], ['financie', 1.88, -4.8, -2.65, L],
  ['ekonomia', 1.66, -3.68, -3.8, 0], ['dejiny', 1.66, -2, -3.8, 0], ['zivotopisy', 1.66, 2, -3.8, 0], ['podnikanie', 1.66, 3.68, -3.8, 0],
  ['filozofia', 1.88, 4.8, -2.65, -L], ['psychologia', 1.88, 4.8, -.75, -L], ['veda', 1.88, 4.8, 1.15, -L], ['romany', 1.88, 4.8, 3.05, -L],
  ['skola', 1.66, -3.45, 4.32, Math.PI], ['mozno-raz', .9, 3.84, 4.32, Math.PI], ['vitrina', 1.1, 2.76, 4.32, Math.PI],
];
const TEMY = new Set(MIESTA.slice(0, 12).map(m => m[0]));
const POLICE = [.74, 1.09, 1.44, 1.79, 2.14, 2.49, 2.84], VPOLICE = [.8, 1.18, 1.56, 1.94], D2 = .18, OCI = 1.62, CELO = .205;
// koľko políc sa použije a v akom poradí (knihy idú zhora nadol, najprv vo výške očí)
const RADY = [[4], [4, 3], [4, 3, 2], [5, 4, 3, 2], [5, 4, 3, 2, 1], [6, 5, 4, 3, 2, 1], [6, 5, 4, 3, 2, 1, 0]];
const STOL = { x: -2.42, y: .6, z: -1.72 };
const PREKAZKY = [[-1.42, -1.7, .66], [1.38, -1.95, .66], [-2.42, -1.72, .5], [-1.71, 3.95, .72], [.95, 4.12, .36]]; // kreslá, stolík, lavica, kvet: x, z, polomer

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ease = t => { t = clamp(t); return t * t * (3 - 2 * t) };
const EXPO = .95;
const wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
const norm = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

// osvetlenie je zapečené: mapa svetla (lm), svetlo vo vrcholoch (vx), svetlo na čelách kníh (px) alebo jedna hodnota (cn)
const SVETLO = {
  lm: ['attribute vec2 lmuv; varying vec2 vL;', 'vL=lmuv;', 'uniform sampler2D lmT; uniform float lmS; varying vec2 vL;', 'vec3 li=texture2D(lmT,vL).rgb; li*=li*lmS;'],
  vx: ['attribute vec3 irr; varying vec3 vL;', 'vL=irr*irr;', 'uniform float irS; varying vec3 vL;', 'vec3 li=vL*irS;'],
  px: ['attribute vec3 pxa; varying vec3 vL;', 'vL=pxa;', 'uniform sampler2D pxT; uniform float pxS; varying vec3 vL;', 'vec3 li=texture2D(pxT,vL.xy).rgb; li*=li*pxS*vL.z;'],
  cn: ['', '', 'uniform vec3 irC;', 'vec3 li=irC*(.75+.25*wn.y);'],
};
const ODRAZ = `
#if defined( RE_IndirectDiffuse )
  vec3 wn=inverseTransformDirection(normal,viewMatrix), wg=inverseTransformDirection(nonPerturbedNormal,viewMatrix);
  @LI@
  li*=uDim*clamp(1.+dot(wn-wg,vec3(-vW.x*.12,.9,-vW.z*.12))*1.1,.35,1.7);
  float lum=dot(li,vec3(.3,.59,.11));
  vec3 od=uOrb.xyz-vW; float o2=dot(od,od); li+=vec3(1.,.74,.42)*uOrb.w*max(0.,dot(wn,od)/sqrt(o2)*.8+.2)/(o2+.06);
  vec3 fd=vec3(0.,.42,-3.55)-vW; float f2=dot(fd,fd); li+=vec3(1.,.33,.08)*uFire*max(0.,dot(wn,fd)/sqrt(f2))/(f2+.4);
  irradiance+=max(li,0.)*PI;
#endif
#if defined( RE_IndirectSpecular )
  vec3 rv=reflect(-geometryViewDir,geometryNormal); rv=normalize(mix(rv,geometryNormal,material.roughness*material.roughness)); rv=inverseTransformDirection(rv,viewMatrix);
  vec3 b1=(vec3(4.62,3.9,4.4)-vW)/rv, b2=(vec3(-4.62,0.,-3.65)-vW)/rv, bm=max(b1,b2); float bt=max(0.,min(min(bm.x,bm.y),bm.z));
  radiance+=textureCubeUV(envMap,vW+rv*bt-vec3(0.,1.7,.4),material.roughness).rgb*envMapIntensity*uDim*mix(@SO@,1.,smoothstep(.0,.55,lum));
#endif`;

export async function create(el, H) {
  let T;
  for (const u of CDN) { try { T = await import(u); break } catch (e) { console.warn(e) } }
  if (!T) throw new Error('three.js sa nenačítal');
  const [raw] = await Promise.all([import('./miestnost-data.js').then(m => { const s = atob(m.default), a = new Uint8Array(s.length); for (let i = 0; i < a.length; i++) a[i] = s.charCodeAt(i); return a.buffer }),
    Promise.all([document.fonts.load("600 30px 'EB Garamond'", 'čťžA'), document.fonts.load("30px 'Libre Caslon Text'", 'čťžA')]).catch(() => {})]);
  const hl = new DataView(raw).getUint32(0, true), IZBA = JSON.parse(new TextDecoder().decode(new Uint8Array(raw, 4, hl))), at0 = 4 + hl;
  const part = (A, [o, l]) => new A(raw, at0 + o, l / A.BYTES_PER_ELEMENT);

  const touch = matchMedia('(pointer:coarse)').matches, calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  let seed = 7;
  const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647, rr = (a, b) => a + rnd() * (b - a);

  // fotografický prevod jasu (AgX s väčším kontrastom)
  T.ShaderChunk.tonemapping_pars_fragment = T.ShaderChunk.tonemapping_pars_fragment.replace(/vec3 CustomToneMapping\(\s*vec3 color\s*\)\s*\{\s*return color;\s*\}/, 'vec3 CustomToneMapping(vec3 color){ color=AgXToneMapping(color); float l=dot(color,vec3(.2126,.7152,.0722)); color=max(mix(vec3(l),color,1.12),0.); return pow(color,vec3(1.18))*1.12; }');
  const ren = new T.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  ren.toneMapping = T.CustomToneMapping; ren.autoClear = false;
  const canvas = ren.domElement;
  el.querySelector('.view').append(canvas);
  const aniso = Math.min(8, ren.capabilities.getMaxAnisotropy());
  const scene = new T.Scene(), front = new T.Scene(), cam = new T.PerspectiveCamera(55, 1, .05, 40);
  scene.background = new T.Color('#050302');

  /* ---------- textúry a materiály ---------- */
  const cnv = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); return c };
  const tex = c => { const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = aniso; return t };
  const mat = o => new T.MeshStandardMaterial(o);
  const U = { lmT: { value: null }, lmS: { value: IZBA.lmS }, pxT: { value: null }, pxS: { value: IZBA.pxS }, uDim: { value: 1 }, uOrb: { value: new T.Vector4(0, 1, 0, 0) }, uFire: { value: 0 } };
  const real = (o, mode, more) => { // skutočný materiál s vopred vypočítaným svetlom
    const m = new T.MeshStandardMaterial(o), [va, vb, fa, fb] = SVETLO[mode];
    m.onBeforeCompile = s => {
      Object.assign(s.uniforms, U, more);
      s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nvarying vec3 vW;${va}`).replace('#include <project_vertex>', `#include <project_vertex>\nvW=(modelMatrix*vec4(transformed,1.)).xyz;${vb}`);
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vW;uniform float uDim,uFire;uniform vec4 uOrb;${fa}`).replace('#include <lights_fragment_maps>', ODRAZ.replace('@LI@', fb).replace('@SO@', mode === 'vx' ? '.5' : '.12'));
    };
    m.envMap = scene.environment; m.customProgramCacheKey = () => 'izba-' + mode; return m;
  };
  const picOf = async (n, { srgb = false, wrap = true, mip = true } = {}) => {
    const b = await createImageBitmap(new Blob([part(Uint8Array, IZBA.img[n])], { type: 'image/webp' }), { colorSpaceConversion: 'none', premultiplyAlpha: 'none' });
    const t = new T.Texture(b); t.flipY = false; if (srgb) t.colorSpace = T.SRGBColorSpace; if (wrap) t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = wrap ? aniso : 1; t.generateMipmaps = mip; if (!mip) t.minFilter = T.LinearFilter; t.needsUpdate = true;
    t.onUpdate = () => { b.close?.(); t.onUpdate = null }; return t;
  };
  const PIC = {};
  await Promise.all(Object.keys(IZBA.img).map(async n => { PIC[n] = await picOf(n, { srgb: n.endsWith('_c') || n === 'okno', wrap: !['lm', 'px', 'okno'].includes(n), mip: !['lm', 'px'].includes(n) }) }));
  U.lmT.value = PIC.lm; U.pxT.value = PIC.px;
  { // odrazy: skutočný pohľad zo stredu tejto miestnosti
    const s = part(Uint8Array, IZBA.env), n = s.length / 4, d = new Uint16Array(n * 4);
    for (let i = 0; i < n; i++) { const k = 2 ** (s[i * 4 + 3] - 128) / 255; for (let c = 0; c < 3; c++) d[i * 4 + c] = T.DataUtils.toHalfFloat(Math.min(60, s[i * 4 + c] * k)); d[i * 4 + 3] = 15360 }
    const t = new T.DataTexture(d, 512, 256, T.RGBAFormat, T.HalfFloatType); t.mapping = T.EquirectangularReflectionMapping; t.minFilter = t.magFilter = T.LinearFilter; t.needsUpdate = true;
    const p = new T.PMREMGenerator(ren); scene.environment = p.fromEquirectangular(t).texture; p.dispose(); t.dispose();
  }

  /* ---------- miestnosť z miestnost.bin ---------- */
  const MATY = {
    wood: {}, dusty: { t: 'wood', color: [.8, .8, .8] }, floor: { color: [.78, .66, .5], roughness: .2 }, wall: {}, ceil: {}, marble: { roughness: .16 }, soot: { t: 'brick', color: [.35, .35, .35], roughness: .95 }, velvet: { roughness: .95, two: 1, color: [.5, .4, .42] },
    leather: { color: [.6, .6, .6] }, bark: { roughness: .95 }, rug: { roughness: 1 }, rugedge: { color: [.12, .05, .035], roughness: 1, env: 0 }, paint: { roughness: .45 }, gold: { color: [.83, .58, .24], metalness: 1, roughness: .34 },
    brass: { color: [.98, .76, .4], metalness: 1, roughness: .22 }, iron: { color: [.02, .02, .02], metalness: .6 }, candle: { color: [.87, .8, .64], emissive: [.5, .3, .12], k: .3 }, glass: { color: [.012, .13, .06], roughness: .08, emissive: [.02, .3, .11], k: .16, two: 1 },
    shade: { color: [.8, .78, .7], roughness: .4, emissive: [1, .75, .45], k: .8, two: 1 }, board: { roughness: .8 }, vase: { metalness: .8, roughness: .3 }, table: {}, chair: { color: [.62, .62, .68] }, chairB: { t: 'chair', color: [.62, .62, .68] },
  };
  // tabuľa na stene: strany po dňoch a dni čítania, kreslí sa kriedou zo zápisov v denníku
  const TABULA = tex(cnv(touch ? 1536 : 2048, touch ? 1024 : 1366, () => {})); TABULA.flipY = false;
  const kresli = J => {
    const c = TABULA.image, g = c.getContext('2d'), w = 2048, h = 1366; g.setTransform(c.width / w, 0, 0, c.height / h, 0, 0); seed = 5;
    g.globalAlpha = 1; g.fillStyle = '#24302a'; g.fillRect(0, 0, w, h); for (let i = 0; i < 240; i++) { g.strokeStyle = `rgba(225,235,228,${rr(.006, .028)})`; g.lineWidth = rr(20, 80); g.beginPath(); const x = rnd() * w, y = rnd() * h; g.moveTo(x, y); g.lineTo(x + rr(-520, 520), y + rr(-120, 120)); g.stroke() }
    const B = '#f1f2e8', Y = '#f6d778', S = "'EB Garamond',Georgia,serif"; g.lineCap = 'round';
    const txt = (t, x, y, f, { c = B, a = .94, al = 'left', max = 1e4, it = 'italic ' } = {}) => { g.globalAlpha = a; g.fillStyle = c; g.textAlign = al; do { g.font = `${it}600 ${f}px ${S}`; f -= 2 } while (g.measureText(t).width > max && f > 24); g.fillText(t, x, y); g.globalAlpha = 1 };
    const line = (x0, y0, x1, y1, lw = 5, c = B, a = .8) => { g.globalAlpha = a; g.strokeStyle = c; g.lineWidth = lw; g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo((x0 + x1) / 2, (y0 + y1) / 2 + rr(-4, 4), x1, y1); g.stroke(); g.globalAlpha = 1 };
    const pl = (n, a, b, c) => n === 1 ? a : n > 1 && n < 5 ? b : c, D = k => new Date(k + 'T12:00'), add = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x }, K = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`, T0 = D(J.today);
    txt('Čitateľský denník', w / 2, 128, 112, { al: 'center' }); line(660, 160, 1390, 156);
    // vľavo dni čítania a kalendár mesiaca
    txt(String(J.streak), 110, 400, 250, { c: Y, it: '' }); const nw = g.measureText(String(J.streak)).width; txt(pl(J.streak, 'deň', 'dni', 'dní'), 140 + nw, 316, 84); txt('v rade', 140 + nw, 400, 84);
    txt(`Spolu ${J.total} ${pl(J.total, 'deň', 'dni', 'dní')} čítania`, 110, 494, 62, { max: 640 });
    const m0 = new Date(T0.getFullYear(), T0.getMonth(), 1, 12), off = (m0.getDay() + 6) % 7, nd = new Date(T0.getFullYear(), T0.getMonth() + 1, 0).getDate(), cw = 92, y0 = 676, rh = 74;
    txt(T0.toLocaleDateString('sk', { month: 'long' }), 110, 590, 56, { a: .8 }); ['p', 'u', 's', 'š', 'p', 's', 'n'].forEach((t, i) => txt(t, 140 + i * cw, 640, 38, { al: 'center', a: .55 }));
    for (let i = 1; i <= nd; i++) { const q = off + i - 1, x = 140 + q % 7 * cw, y = y0 + (q / 7 | 0) * rh, k = K(new Date(T0.getFullYear(), T0.getMonth(), i, 12)), r = J.read[k], now = k === J.today;
      if (r) { g.globalAlpha = .92; g.fillStyle = Y; g.beginPath(); g.arc(x, y + 8, 32, 0, 7); g.fill(); g.globalAlpha = 1 } else if (now) { g.globalAlpha = .8; g.strokeStyle = Y; g.lineWidth = 4; g.beginPath(); g.arc(x, y + 8, 32, .2, 6.4); g.stroke(); g.globalAlpha = 1 }
      txt(String(i), x, y + 24, 46, { al: 'center', it: '', c: r ? '#24302a' : B, a: r ? 1 : k > J.today ? .32 : .72 }) }
    // vpravo strany za posledných 14 dní
    txt('Prečítané strany po dňoch', 880, 262, 66, { a: .9 }); const V = [...Array(14)].map((_, i) => { const d = add(T0, i - 13), k = K(d); return { d, n: J.read[k] || 0, now: !i ? 0 : i === 13 } }), mx = Math.max(20, ...V.map(v => v.n)), by = 960, bh = 560, bw = 78;
    line(870, by, 1975, by, 6);
    V.forEach((v, i) => { const x = 886 + i * bw, c = v.now ? Y : B; if (v.n) { const bh1 = Math.max(10, v.n / mx * bh); g.save(); g.beginPath(); g.rect(x, by - bh1, 58, bh1); g.clip(); g.globalAlpha = .3; g.fillStyle = c; g.fillRect(x, by - bh1, 58, bh1); g.globalAlpha = .75; g.strokeStyle = c; g.lineWidth = 5; for (let q = -60; q < bh1 + 60; q += 13) { g.beginPath(); g.moveTo(x - 4, by - q + rr(-2, 2)); g.lineTo(x + 62, by - q - 46 + rr(-2, 2)); g.stroke() } g.restore(); g.globalAlpha = .95; g.strokeStyle = c; g.lineWidth = 5; g.strokeRect(x, by - bh1, 58, bh1); g.globalAlpha = 1; txt(String(v.n), x + 29, by - bh1 - 18, 46, { al: 'center', c, it: '' }) }
      txt(v.d.getDate() + '.', x + 31, by + 54, 40, { al: 'center', c, a: v.now ? 1 : .65, it: '' }) });
    if (!J.total) { txt('Zapíš prvé strany', 1430, 600, 92, { al: 'center', c: Y }); txt('do denníka na stole.', 1430, 700, 92, { al: 'center', c: Y }) }
    // dole rozčítaná kniha
    line(100, 1090, 1948, 1086, 4, B, .5); const b = J.book;
    if (b) { txt(b.title, 110, 1186, 74, { max: 1150 }); txt(`strana ${b.page}${b.total ? ` z ${b.total}` : ''}`, 1938, 1186, 66, { al: 'right', it: '' });
      if (b.total) { g.globalAlpha = .85; g.strokeStyle = B; g.lineWidth = 5; g.strokeRect(110, 1220, 1828, 38); g.fillStyle = Y; g.fillRect(118, 1228, 1812 * Math.min(1, b.page / b.total), 22); g.globalAlpha = 1 }
      if (b.end) txt(`Týmto tempom knihu dočítaš asi ${b.end}.`, 110, 1326, 54, { a: .9 }) }
    else txt('Práve nečítaš žiadnu knihu.', 110, 1200, 70);
    for (let i = 0; i < 26000; i++) { g.fillStyle = 'rgba(36,48,42,.4)'; g.fillRect(rnd() * w, rnd() * h, rr(1, 5), rr(1, 4)) } TABULA.needsUpdate = true;
  };
  const bulbMat = new T.MeshBasicMaterial({ color: new T.Color(9, 6.2, 3.4) }), GEO = {};
  for (const [n, g] of Object.entries(IZBA.geo)) {
    const G = new T.BufferGeometry(), src = part(Int16Array, g.p), pos = new Float32Array(src.length); for (let i = 0; i < pos.length; i++) pos[i] = src[i] / 32767 * 6;
    const us = part(Uint16Array, g.u), uv = new Float32Array(us.length); for (let i = 0; i < uv.length; i++) uv[i] = g.u0[i % 2] + us[i] / 65535 * g.ur[i % 2];
    G.setAttribute('position', new T.BufferAttribute(pos, 3)); G.setAttribute('normal', new T.BufferAttribute(part(Int8Array, g.nn), 4, true)); G.setAttribute('uv', new T.BufferAttribute(uv, 2));
    if (g.l) G.setAttribute('lmuv', new T.BufferAttribute(part(Uint16Array, g.l), 2, true)); if (g.c) G.setAttribute('irr', new T.BufferAttribute(part(Uint8Array, g.c), 4, true));
    G.setIndex(new T.BufferAttribute(part(g.i32 ? Uint32Array : Uint16Array, g.i), 1)); GEO[n] = G;
    let m = bulbMat;
    if (n !== 'bulb') {
      const d = MATY[n] || {}, t = d.t || n, o = { roughness: d.roughness ?? (PIC[t + '_r'] ? 1 : .5), metalness: d.metalness || 0, side: d.two || n.startsWith('plant') ? T.DoubleSide : T.FrontSide };
      if (PIC[t + '_c']) o.map = PIC[t + '_c']; if (PIC[t + '_n']) { o.normalMap = PIC[t + '_n']; o.normalScale = new T.Vector2(d.nk || 1, -(d.nk || 1)) } if (PIC[t + '_r'] && d.roughness === undefined) o.roughnessMap = PIC[t + '_r'];
      if (d.metalness > .7) o.envMapIntensity = 1.9; if (d.env === 0) o.envMapIntensity = 0; if (n === 'board') o.map = TABULA; o.color = new T.Color(...(d.color || [1, 1, 1])); if (d.emissive) { o.emissive = new T.Color(...d.emissive); o.emissiveIntensity = d.k }
      m = real(o, g.l ? 'lm' : 'vx', { irS: { value: g.cs || 1 } });
    }
    const mesh = new T.Mesh(G, m); mesh.matrixAutoUpdate = false; scene.add(mesh);
  }
  { const p = new T.Mesh(new T.PlaneGeometry(2.6, 3.05), new T.MeshBasicMaterial({ map: PIC.okno, color: new T.Color(.34, .42, .62) })); const uv = p.geometry.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setY(i, 1 - uv.getY(i)); p.position.set(1.75, 1.8, 5.6); p.rotation.y = Math.PI; scene.add(p); // zimný podvečer za oknom
    const g = new T.Mesh(new T.PlaneGeometry(.8, 1.7), real({ color: '#000', roughness: .03, transparent: true, opacity: .16, depthWrite: false }, 'cn', { irC: { value: new T.Vector3(1, 1, 1) } })); g.position.set(1.55, 1.8, 4.57); g.rotation.y = Math.PI; scene.add(g) }

  // oheň v krbe, plamene sviečok, žiara žiaroviek
  const time = { value: 0 };
  const flame = new T.Mesh(new T.PlaneGeometry(.92, .74), new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms: { t: time, d: U.uDim }, vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `varying vec2 u;uniform float t,d;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float f(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return s;}
void main(){vec2 p=vec2(u.x*2.-1.,u.y);float w=f(vec2(p.x*2.6,p.y*1.7-t*1.15));p.x+=(w-.5)*.42*(.25+p.y);
float tongues=.42+.4*f(vec2(p.x*3.4+3.,t*.42))+.12*sin(p.x*9.+t*2.1);float body=(1.-smoothstep(.35,.95,abs(p.x)))*tongues;
float q=body-p.y*.98+.34*(f(vec2(p.x*5.2,p.y*3.1-t*2.1))-.5);q*=smoothstep(0.,.07,u.y);
float a=smoothstep(.0,.30,q),c=smoothstep(.10,.62,q);vec3 k=mix(vec3(1.,.13,.012),vec3(1.,.46,.07),c);k=mix(k,vec3(1.,.8,.38),smoothstep(.62,.95,c));
gl_FragColor=vec4(k*a*(1.1+3.*c)*(.6+.4*d),1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}` })); flame.position.set(0, .49, -3.7); scene.add(flame);
  const glowTex = tex(cnv(128, 128, g => { const q = g.createRadialGradient(64, 64, 0, 64, 64, 64); for (const [a, c] of [[0, 1], [.12, .62], [.3, .2], [.6, .05], [1, 0]]) q.addColorStop(a, `rgba(255,255,255,${c})`); g.fillStyle = q; g.fillRect(0, 0, 128, 128) }));
  const glow = (x, y, z, s, c, k, p = scene) => { const o = new T.Sprite(new T.SpriteMaterial({ map: glowTex, color: new T.Color(c).multiplyScalar(k), blending: T.AdditiveBlending, depthWrite: false, transparent: true })); o.position.set(x, y, z); o.scale.setScalar(s); p.add(o); return o };
  const lampy = []; for (let i = 0; i < 8; i++) { const a = i / 8 * 2 * Math.PI + .2; lampy.push(glow(Math.cos(a) * .54, 3.175, -.7 + Math.sin(a) * .54, .3, '#ffc178', .5)) } lampy.push(glow(-2.54, .93, -1.85, .34, '#ffcf8c', .25));
  const flTex = tex(cnv(64, 128, (g, w, h) => { const q = g.createRadialGradient(32, 92, 2, 32, 84, 40); for (const [a, c] of [[0, 'rgba(255,240,200,1)'], [.35, 'rgba(255,190,90,.95)'], [.7, 'rgba(255,120,30,.35)'], [1, 'rgba(255,80,10,0)']]) q.addColorStop(a, c); g.fillStyle = q; g.beginPath(); g.moveTo(32, 4); g.bezierCurveTo(44, 50, 56, 74, 50, 100); g.bezierCurveTo(44, 124, 20, 124, 14, 100); g.bezierCurveTo(8, 74, 20, 50, 32, 4); g.fill() }));
  const candles = [[-1.02, 1.985, -3.42], [-.86, 1.915, -3.47], [1, 1.945, -3.44]].map(([x, y, z]) => { const s = new T.Sprite(new T.SpriteMaterial({ map: flTex, color: new T.Color(3, 2.4, 1.6), transparent: true, depthWrite: false, blending: T.AdditiveBlending })); s.center.set(.5, .1); s.position.set(x, y, z); s.scale.set(.02, .046, 1); scene.add(s); glow(x, y + .02, z, .26, '#ffab55', .35); return s });

  /* ---------- knihy: kreslenie chrbtov a obálok ---------- */
  const colorOf = b => Object.hasOwn(FARBY, b.id) && H.hasCover(b) ? '#' + FARBY[b.id] : H.paint(b)[0];
  const inkOn = c => { const n = parseInt(c.slice(1), 16), l = (n >> 16) * .3 + (n >> 8 & 255) * .59 + (n & 255) * .11; return l < 140 ? '#f3e6c8' : '#1d140e' };
  const cut = (g, t, w) => { if (g.measureText(t).width <= w) return t; while (t && g.measureText(t + '…').width > w) t = t.slice(0, -1); return t.trimEnd() + '…' };
  const nameOf = b => String(b.title || '').split(/[:(]/)[0].trim();
  const grain = cnv(256, 256, g => { const d = g.createImageData(256, 256); for (let i = 0; i < d.data.length; i += 4) { const v = rnd() * 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 20 } g.putImageData(d, 0, 0) });
  const SERIF = "'EB Garamond',Georgia,serif", SANS = "'Helvetica Neue',Arial,sans-serif", CASLON = "'Libre Caslon Text',Georgia,serif";
  // chrbát knihy; písmo ide zdola nahor ako na slovenských knihách. ghost = kniha, ktorú treba zohnať
  const drawSpine = (g, w, h, b, ghost) => {
    const c = colorOf(b), k = h / 640, s = H.hash(b.id + 's') % 5, ink = ghost ? '#fff3d6' : inkOn(c), F = ghost ? SERIF : [SERIF, SANS, CASLON, SERIF, SANS][s], up = !ghost && (s === 1 || s === 4);
    if (ghost) { g.clearRect(0, 0, w, h); g.fillStyle = 'rgba(28,17,9,.46)'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(255,236,196,.75)'; g.lineWidth = 2.5 * k; g.strokeRect(g.lineWidth / 2, g.lineWidth / 2, w - g.lineWidth, h - g.lineWidth) }
    else {
      g.fillStyle = c; g.fillRect(0, 0, w, h); g.fillStyle = ink;
      if (s === 0) { g.globalAlpha = .8; g.fillRect(w * .08, 26 * k, w * .84, 2.5 * k); g.fillRect(w * .08, 33 * k, w * .84, 1.2 * k); g.fillRect(w * .08, h - 29 * k, w * .84, 2.5 * k); g.fillRect(w * .08, h - 34 * k, w * .84, 1.2 * k) }
      if (s === 1) { g.globalAlpha = .9; g.fillRect(0, h - 62 * k, w, 3 * k) }
      if (s === 2) { g.globalAlpha = .16; g.fillRect(0, 0, w, h * .1); g.fillRect(0, h * .9, w, h * .1) }
      if (s === 4) { g.globalAlpha = .85; g.fillRect(0, 0, w, 14 * k) }
      g.globalAlpha = 1;
    }
    g.fillStyle = ink; g.save(); g.translate(w / 2, h / 2); g.rotate(-L); g.textBaseline = 'middle';
    const m = ghost ? 22 * k : 48 * k, fa = Math.min((ghost ? 26 : 23) * k, w * .44); g.font = `600 ${fa}px ${F}`;
    const au = cut(g, up ? H.sur(b).toUpperCase() : H.sur(b), h * .28), aw = g.measureText(au).width; g.globalAlpha = .9; g.textAlign = 'right'; g.fillText(au, h / 2 - m, 1); g.globalAlpha = 1;
    let t = nameOf(b); if (up) t = t.toUpperCase(); let f = Math.min((ghost ? 50 : up ? 36 : 46) * k, w * (up ? .5 : .68)); const room = h - 2 * m - aw - 20 * k;
    do { g.font = `600 ${f}px ${F}`; f -= 1 } while (g.measureText(t).width > room && f > 19 * k);
    g.textAlign = 'left'; g.fillText(cut(g, t, room), m - h / 2, 1); g.restore();
    if (!ghost) { g.drawImage(grain, 0, 0, w, Math.min(256, h)); g.drawImage(grain, 0, 256, w, 256); g.drawImage(grain, 0, 512, w, Math.max(1, h - 512)); g.fillStyle = 'rgba(255,255,255,.13)'; g.fillRect(0, 0, w, 2 * k); g.fillRect(0, h - 2 * k, w, 2 * k) }
  };
  const lines = (g, text, max, f0, f1, room) => { let f = f0, l; const words = text.split(/\s+/); do { g.font = `600 ${f}px ${SERIF}`; l = ['']; for (const x of words) { const n = (l.at(-1) + ' ' + x).trim(); if (g.measureText(n).width > max && l.at(-1)) l.push(x); else l[l.length - 1] = n } f -= 3 } while (f > f1 && (l.length * f * 1.12 > room || l.some(x => g.measureText(x).width > max))); return [l, f + 3] };
  const drawCover = b => cnv(600, 900, (g, w, h) => { // kniha bez obálky má kreslenú, rovnakú ako v zozname
    const [bg, fg] = H.paint(b); g.fillStyle = bg; g.fillRect(0, 0, w, h); g.strokeStyle = g.fillStyle = fg; g.lineWidth = 5; g.globalAlpha = .75; g.strokeRect(50, 44, 510, 812); g.globalAlpha = 1; g.textAlign = 'center';
    const [l, f] = lines(g, String(b.title || ''), 430, 76, 34, 340);
    l.slice(0, 8).forEach((x, i) => g.fillText(cut(g, x, 440), 305, 150 + i * f * 1.1));
    g.font = `500 46px ${SERIF}`; g.fillText(cut(g, H.sur(b), 440), 305, 805);
    g.save(); g.translate(209, 500); g.scale(3, 3); g.lineWidth = 2.2; g.lineCap = g.lineJoin = 'round'; g.stroke(new Path2D(H.motif(b))); g.restore();
  });
  const drawGhost = (b, i) => cnv(touch ? 300 : 400, touch ? 450 : 600, (g, w, h) => { // priesvitná obálka s čitateľným názvom
    const r = w / 400; if (i) { g.globalAlpha = .4; g.drawImage(i, 0, 0, w, h); g.globalAlpha = 1 } else { g.fillStyle = 'rgba(28,17,9,.4)'; g.fillRect(0, 0, w, h) }
    const [l, f] = lines(g, nameOf(b), w - 40 * r, 58 * r, 26 * r, 250 * r), n = Math.min(l.length, 5), hh = n * f * 1.08 + 74 * r, y = h - hh - 22 * r; g.fillStyle = 'rgba(24,14,7,.74)'; g.fillRect(0, y, w, hh);
    g.fillStyle = '#fff3d6'; g.textAlign = 'center'; l.slice(0, n).forEach((x, j) => g.fillText(cut(g, x, w - 24 * r), w / 2, y + f * .95 + j * f * 1.08)); g.font = `500 ${32 * r}px ${SERIF}`; g.globalAlpha = .85; g.fillText(cut(g, H.sur(b), w - 40 * r), w / 2, y + hh - 20 * r); g.globalAlpha = 1;
    g.strokeStyle = 'rgba(255,236,196,.8)'; g.lineWidth = 4 * r; g.strokeRect(2 * r, 2 * r, w - 4 * r, h - 4 * r);
  });
  const pictures = new Map(); // id obálky -> Promise<obrázok, ktorý smie do WebGL, alebo null>
  const picture = id => {
    if (!pictures.has(id)) pictures.set(id, (async () => {
      const url = H.blob(id); if (!url) return null;
      const load = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src });
      const usable = i => { const g = cnv(1, 1, () => {}).getContext('2d'); g.drawImage(i, 0, 0, 1, 1); g.getImageData(0, 0, 1, 1); return i };
      try { return usable(await load(url)) } catch { }
      try { return usable(await load(URL.createObjectURL(await (await fetch(url)).blob()))) } catch (e) { console.warn(e); pictures.delete(id); return null }
    })());
    return pictures.get(id);
  };
  const scaled = (i, max) => { // zmenšenie po poliach, aby obálka ostala ostrá
    let c = i, w = i.naturalWidth || i.width, h = i.naturalHeight || i.height; const k = Math.min(1, max / h), W = Math.round(w * k), Hh = Math.round(h * k);
    do { w = Math.max(W, Math.ceil(w / 2)); h = Math.max(Hh, Math.ceil(h / 2)); const s = c; c = cnv(w, h, g => { g.imageSmoothingQuality = 'high'; g.drawImage(s, 0, 0, w, h) }) } while (w > W || h > Hh);
    return c;
  };

  /* ---------- regály a ukladanie kníh ---------- */
  let shelves = new T.Group(), ghosts = new T.Group(), cases = [], items = [], order = [], sig = '', ghostOn = true;
  try { ghostOn = localStorage.getItem('kniznica-obrysy') !== '0' } catch { }
  const WARM = v => ({ irC: { value: new T.Vector3(v, v * .78, v * .52) } });
  const plate = t => real({ metalness: .55, roughness: .32, map: tex(cnv(1024, 150, (g, a, b) => {
    const q = g.createLinearGradient(0, 0, 0, b); q.addColorStop(0, '#d9ae58'); q.addColorStop(1, '#a87a2c'); g.fillStyle = q; g.fillRect(0, 0, a, b); g.strokeStyle = '#5a3a10'; g.lineWidth = 5; g.strokeRect(11, 11, a - 22, b - 22);
    g.fillStyle = '#1f1003'; g.textAlign = 'center'; g.textBaseline = 'middle'; let f = 84; do { g.font = `${f}px ${CASLON}`; f -= 2 } while (g.measureText(t).width > a - 90); g.fillText(t, a / 2, b / 2 + 4);
  })) }, 'cn', WARM(1.25));
  const mini = t => real({ metalness: .4, roughness: .4, map: tex(cnv(192, 40, (g, a, b) => { g.fillStyle = '#cfa24c'; g.fillRect(0, 0, a, b); g.fillStyle = '#1f1003'; g.font = `600 32px ${SERIF}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, a / 2, b / 2 + 2) })) }, 'cn', WARM(1.7));
  // jeden spoločný objekt pre veľa kníh: plochy sa zbierajú a dajú sa skryť po knihách
  const batch = () => { const pos = [], nor = [], uv = [], px = [], ix = [], v = new T.Vector3(), nm = new T.Matrix3(); return {
    quad(m, p, n, u, l) { const k = pos.length / 3; nm.getNormalMatrix(m); p.forEach((q, i) => { v.set(...q).applyMatrix4(m); pos.push(v.x, v.y, v.z); v.set(...(n[i] || n[0])).applyMatrix3(nm).normalize(); nor.push(v.x, v.y, v.z); uv.push(...u[i]); px.push(...(l[i] || l[0])) }); ix.push(k, k + 1, k + 2, k, k + 2, k + 3) },
    get at() { return pos.length / 3 },
    mesh(m) { const g = new T.BufferGeometry(); for (const [n, a, s] of [['position', pos, 3], ['normal', nor, 3], ['uv', uv, 2], ['pxa', px, 3]]) g.setAttribute(n, new T.Float32BufferAttribute(a, s)); g.setIndex(ix); return this.o = new T.Mesh(g, m) } } };
  const wires = () => { const pos = [], v = new T.Vector3(); return { box(m, w, h, d) { const X = w / 2, Y = h / 2, Z = d / 2; for (const [a, b] of [[[-X, -Y, Z], [X, -Y, Z]], [[-X, Y, Z], [X, Y, Z]], [[-X, -Y, Z], [-X, Y, Z]], [[X, -Y, Z], [X, Y, Z]], [[-X, Y, Z], [-X, Y, -Z]], [[X, Y, Z], [X, Y, -Z]], [[-X, Y, -Z], [X, Y, -Z]], [[-X, -Y, Z], [-X, -Y, -Z]], [[X, -Y, Z], [X, -Y, -Z]]]) for (const p of [a, b]) { v.set(...p).applyMatrix4(m); pos.push(v.x, v.y, v.z) } },
    get at() { return pos.length / 3 }, mesh(m) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); return this.o = new T.LineSegments(g, m) } } };
  // miesto na mape svetla pre bod police: x od stredu, h nad policou
  const NR = Math.ceil(IZBA.proxy.length / 4), PX0 = {}; IZBA.proxy.forEach(([id, i], k) => { if (!i) PX0[id] = k });
  const pxAt = (C, si, x, h) => { const k = PX0[C.id] + si, W2 = C.w / 2 - .07; return [(k % 4 + .03 + .94 * clamp((x + W2) / (2 * W2))) / 4, ((k / 4 | 0) + .92 - .84 * clamp(h / .3)) / NR] };
  // kniha w × h × d so stredom v počiatku a chrbtom k +z; r je vypuklosť chrbta; lx(x, y) dá miesto na mape svetla
  const putBook = (cover, pages, m, w, h, d, [u0, v0, u1, v1], r, lx) => {
    const X = w / 2, Y = h / 2, Z = d / 2, e = [u0 + (u1 - u0) * .5, v0 + (v1 - v0) * .012], E = [e, e, e, e], n = 6, P = (x, y, a) => [...lx(x, y), a];
    for (let i = 0; i < n; i++) { const a = -1 + 2 * i / n, b = -1 + 2 * (i + 1) / n, za = Z + r * (1 - a * a), zb = Z + r * (1 - b * b), ua = u0 + (u1 - u0) * i / n, ub = u0 + (u1 - u0) * (i + 1) / n, sa = 1 - .5 * a * a * a * a, sb = 1 - .5 * b * b * b * b;
      cover.quad(m, [[a * X, -Y, za], [b * X, -Y, zb], [b * X, Y, zb], [a * X, Y, za]], [[a * .7, 0, 1], [b * .7, 0, 1], [b * .7, 0, 1], [a * .7, 0, 1]], [[ua, v0], [ub, v0], [ub, v1], [ua, v1]], [P(a * X, -Y, sa * .72), P(b * X, -Y, sb * .72), P(b * X, Y, sb), P(a * X, Y, sa)]) }
    const f = P(0, 0, .55), k = P(0, -.08, .12);
    cover.quad(m, [[X, -Y, Z], [X, -Y, -Z], [X, Y, -Z], [X, Y, Z]], [[1, 0, 0]], E, [f, k, k, f]); cover.quad(m, [[-X, -Y, -Z], [-X, -Y, Z], [-X, Y, Z], [-X, Y, -Z]], [[-1, 0, 0]], E, [k, f, f, k]);
    cover.quad(m, [[-X, Y, Z], [X, Y, Z], [X, Y, -Z], [-X, Y, -Z]], [[0, 1, 0]], E, [f, f, k, k]);
    const p = X - .002, y = Y + .0006; pages.quad(m, [[-p, y, Z - .008], [p, y, Z - .008], [p, y, -Z], [-p, y, -Z]], [[0, 1, 0]], [[0, 0], [w * 60, 0], [w * 60, 1], [0, 1]], [f, f, k, k]);
  };
  const thick = (b, g) => Math.max(g ? .034 : .024, b.totalPages > 0 ? clamp(b.totalPages * .00011, .02, .062) : .028 + H.hash(b.id) % 9 * .0012); // bez počtu strán bežná hrúbka
  const free = o => { o.traverse(x => { x.geometry?.dispose(); if (x.userData.own) { x.material.map?.dispose(); x.material.dispose() } }) };
  // mäkký tieň okolo skupiny kníh (tma, ktorá sa drží v kútoch)
  const dusk = new T.ShaderMaterial({ transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1, vertexShader: 'attribute vec3 pxa;varying vec2 p;varying vec3 b;void main(){p=uv;b=pxa;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 p;varying vec3 b;void main(){float d=length(max(abs(p)-b.xy,0.));float a=1.-clamp(d/.055,0.,1.);gl_FragColor=vec4(0.,0.,0.,b.z*a*a);}' });
  const pageTex = tex(cnv(128, 16, g => { for (let i = 0; i < 128; i++) { const v = 214 + rnd() * 30 | 0; g.fillStyle = `rgb(${v},${v - 13},${v - 38})`; g.fillRect(i, 0, 1, 16) } })); pageTex.wrapS = pageTex.wrapT = T.RepeatWrapping;
  const pagesMat = real({ map: pageTex, roughness: .95 }, 'px');

  const build = books => {
    free(shelves); free(ghosts); scene.remove(shelves, ghosts); shelves = new T.Group(); ghosts = new T.Group(); ghosts.visible = ghostOn; scene.add(shelves, ghosts); cases = []; items = []; order = []; seed = 11;
    // každá kniha stojí práve na jednom mieste
    const put = new Map(MIESTA.map(m => [m[0], []])), read = [], inCase = [], extra = [];
    for (const b of [...books].sort(H.byA)) {
      if (b.read === 'citam' && read.length < 5) read.push(b); else if (b.star && inCase.length < 16) inCase.push(b); else if (b.section === 'skola' || b.section === 'mozno-raz') put.get(b.section).push(b); else if (TEMY.has(b.theme)) put.get(b.theme).push(b); else extra.push(b);
    }
    put.set('vitrina', inCase);
    const pages = batch(), soft = batch(), line = wires();
    const RH = touch ? 420 : 640, SCALE = RH / .28, sheets = [];
    const cell = (b, w, gh) => { // chrbty s nápismi na spoločných listoch 2048 px po troch radoch
      const pw = Math.min(2048, Math.round(w * SCALE)); let s = sheets.findLast(q => q.gh === gh);
      if (!s || s.x + pw > 2048) { if (s && s.y < 2) { s.y++; s.x = 0 } else { const c = document.createElement('canvas'); c.width = 2048; c.height = RH * 3; sheets.push(s = { c, g: c.getContext('2d'), b: batch(), gh, x: 0, y: 0 }) } }
      const { g } = s, H3 = RH * 3; g.save(); g.translate(s.x, s.y * RH); g.beginPath(); g.rect(0, 0, pw, RH); g.clip(); drawSpine(g, pw, RH, b, gh); g.restore();
      const uv = [(s.x + .5) / 2048, 1 - ((s.y + 1) * RH - .5) / H3, (s.x + pw - .5) / 2048, 1 - (s.y * RH + .5) / H3]; s.x += pw; return [s, uv] };

    const shelf = (C, list, POL, rows, label) => { // rozloží knihy A–Z na police rows
      if (!list.length) return; const { w, G, d } = C, vit = C.id === 'vitrina', W = w - (vit ? .12 : .18), GAP = .0015, FACE = CELO + .012, n = rows.length;
      const A = list.map(b => { const gh = !H.own(b) && b.read !== 'citam'; return { b, gh, t: thick(b, gh), h: .235 + H.hash(b.id + 'h') % 46 / 1000, face: vit && H.hasCover(b) } });
      const slot = a => a.face ? FACE : a.t + GAP, sum = () => A.reduce((s, a) => s + slot(a), 0);
      if (sum() > n * W * .97) { const k = n * W * .97 / sum(); for (const a of A) a.t *= k } // plný regál: knihy sa stenšia, žiadna nevypadne
      const lay = () => { const out = [], goal = sum() / n; let i = 0; for (let r = 0; r < n; r++) { const row = []; let x = 0; while (i < A.length) { const s = slot(A[i]); if (x + s > W || (r < n - 1 && x + s / 2 > goal)) break; row.push(A[i++]); x += s } out.push({ row, x }) } return i < A.length ? null : out };
      let done = lay() || [];
      if (!vit) { // časť kníh stojí obálkou von: najprv označené, potom tie, ktoré Martin má
        const cand = A.filter(a => H.hasCover(a.b)).sort((p, q) => !!q.b.star - !!p.b.star || p.gh - q.gh || H.hash(p.b.id + 'f') % 97 - H.hash(q.b.id + 'f') % 97), top = Math.ceil(A.length * .5); let k = 0;
        for (const c of cand) { if (k >= top || sum() + FACE > n * W * .84) break; c.face = true; const l = lay(); if (l) { done = l; k++ } else c.face = false } done = lay() || done }
      done.forEach(({ row, x: used }, ri) => {
        if (!row.length) return; const si = rows[ri], y = POL[si], slack = W - used, faces = row.filter(a => a.face).length, sp = vit ? slack / (row.length + 1) : faces ? Math.min(.15, slack * .85 / (faces * 2)) : 0; let X = -W / 2 + (vit ? 0 : faces ? sp * .4 : .004), run = null;
        if (label) { const lt = [H.letter(row[0].b), H.letter(row.at(-1).b)], tag = new T.Mesh(new T.PlaneGeometry(.135, .027), mini(lt[0] === lt[1] ? lt[0] : lt.join(' – '))); tag.position.set(0, y - .014, .1615); tag.userData.own = true; G.add(tag) }
        const FR = vit ? .07 : d / 2 - .045, Q = new T.Quaternion(), lead = [];
        row.forEach((a, i) => {
          if (vit && a.face) X = [-.385, -.155, .155, .385][i % 4] - FACE / 2; else if (a.face && i) X += sp;
          const last = i === row.length - 1, prev = row[i - 1], tilt = last && !a.face && prev && !prev.face && W / 2 - X > .16 ? .1 + H.hash(a.b.id) % 8 / 100 : 0, wd = a.h * .67, s = a.face ? FACE : a.t;
          const it = { b: a.b, C, si, gh: a.gh, t: a.t, h: a.h, w: wd, face: a.face, parts: [], q: new T.Quaternion().setFromEuler(G.rotation).multiply(Q.setFromAxisAngle(new T.Vector3(0, 0, 1), tilt)), out: new T.Vector3(0, 0, .27).applyEuler(G.rotation) };
          it.p = tilt ? new T.Vector3(X + a.t / 2 * Math.cos(tilt) + a.h / 2 * Math.sin(tilt), y + a.t / 2 * Math.sin(tilt) + a.h / 2 * Math.cos(tilt), FR - wd / 2) : new T.Vector3(X + s / 2, y + a.h / 2 + .0004, a.face ? FR - .03 - a.t / 2 : FR - wd / 2 - H.hash(a.b.id + 'z') % 12 / 1000);
          const M = new T.Matrix4().compose(it.p, Q.clone(), new T.Vector3(1, 1, 1)); if (!tilt) M.makeTranslation(it.p); M.premultiply(G.matrixWorld); it.pw = it.p.clone().applyMatrix4(G.matrixWorld);
          const lx = (x, yy) => pxAt(C, si, it.p.x + x, it.p.y + yy - y);
          if (a.face) faceOut(it, a, M, lx, y); else {
            const [s, uv] = cell(a.b, a.t, a.gh), k = s.b.at;
            if (a.gh) { const X2 = a.t / 2, Y = a.h / 2, Z = wd / 2, z = [0, 0, 1]; s.b.quad(M, [[-X2, -Y, Z], [X2, -Y, Z], [X2, Y, Z], [-X2, Y, Z]], [z], [[uv[0], uv[1]], [uv[2], uv[1]], [uv[2], uv[3]], [uv[0], uv[3]]], [z]); const l = line.at; line.box(M, a.t, a.h, wd); it.parts = [[s.b, k, s.b.at], [line, l, line.at]] }
            else { const p = pages.at; putBook(s.b, pages, M, a.t, a.h, wd, uv, .0035, lx); it.parts = [[s.b, k, s.b.at], [pages, p, pages.at]] }
          }
          const e = s / 2 + .001 + (tilt ? .03 : 0); it.box = new T.Box3(new T.Vector3(it.p.x - e, y - .03, FR - .22), new T.Vector3(it.p.x + e, y + .3, FR + .03)).applyMatrix4(G.matrixWorld);
          items.push(it); order.push(it);
          if (!a.gh) { const x0 = X, x1 = tilt ? X + a.t + a.h * Math.sin(tilt) : X + s - (a.face ? .012 : 0), z0 = a.face ? it.p.z - a.t / 2 : FR - wd; if (run && !a.face && !run.face && x0 - run.x1 < .02) { run.x1 = x1 } else lead.push(run = { x0, x1, z0, z1: a.face ? it.p.z + a.t / 2 : FR - .004, face: a.face, h: a.h }) } else run = null;
          X += s + (a.face ? sp : GAP);
        });
        for (const r of lead) { // tieň na polici a na zadnej stene
          const m = .055, cx = (r.x0 + r.x1) / 2, a = (r.x1 - r.x0) / 2, cz = (r.z0 + r.z1) / 2, b = (r.z1 - r.z0) / 2, back = vit ? -.166 : -.166, zf = Math.min(cz + b + m, .158), e = [[0, 1, 0]];
          soft.quad(G.matrixWorld, [[cx - a - m, y + .0008, zf], [cx + a + m, y + .0008, zf], [cx + a + m, y + .0008, cz - b - m], [cx - a - m, y + .0008, cz - b - m]], e, [[-a - m, zf - cz], [a + m, zf - cz], [a + m, -b - m], [-a - m, -b - m]], [[a, b, .82]]);
          const hh = r.h / 2, dz = r.face ? .55 : .8; soft.quad(G.matrixWorld, [[cx - a - m, y, back], [cx + a + m, y, back], [cx + a + m, y + r.h + m, back], [cx - a - m, y + r.h + m, back]], [[0, 0, 1]], [[-a - m, -hh], [a + m, -hh], [a + m, hh + m], [-a - m, hh + m]], [[a, hh, dz]]);
        }
      });
    };
    const side = new Map(), sideOf = c => { if (!side.has(c)) side.set(c, real({ color: c, roughness: .6 }, 'px')); return side.get(c) };
    const boxPx = (it, lx) => { const g = new T.BoxGeometry(1, 1, 1), p = g.attributes.position, n = g.attributes.normal, a = []; for (let i = 0; i < p.count; i++) a.push(...lx(p.getX(i) * it.w, p.getY(i) * it.h), n.getZ(i) > .5 ? (p.getY(i) < 0 ? .86 : 1) : n.getY(i) > .5 ? (p.getZ(i) > 0 ? .7 : .4) : p.getZ(i) > 0 ? .5 : .2); g.setAttribute('pxa', new T.Float32BufferAttribute(a, 3)); return g };
    const faceOut = (it, a, M, lx, y) => {
      const fit = i => { const k = Math.min(CELO / (i.naturalWidth / i.naturalHeight * a.h), 1); it.w = i.naturalWidth / i.naturalHeight * a.h * k; it.h = a.h * k; it.pw.y = y + it.h / 2 };
      if (a.gh) { const m = new T.MeshBasicMaterial({ transparent: true, depthWrite: false, opacity: 0, color: '#d8cbb2' }), o = new T.Mesh(new T.PlaneGeometry(1, 1), m); o.scale.set(it.w, a.h, 1); o.applyMatrix4(M); o.renderOrder = 3; o.userData.own = true; ghosts.add(o); it.mesh = o;
        picture(a.b.cover).then(i => { if (!items.includes(it)) return; if (i) { fit(i); o.scale.set(it.w, it.h, 1); o.position.y = it.pw.y } m.map = tex(drawGhost(a.b, i)); m.opacity = 1; m.needsUpdate = true; dirty = 2 }); return }
      const c = colorOf(a.b), m = real({ color: c, roughness: .42 }, 'px'), s = sideOf(c), o = new T.Mesh(boxPx(it, lx), [pagesMat, s, pagesMat, s, m, s]); o.scale.set(it.w, a.h, a.t); o.applyMatrix4(M); shelves.add(o); it.mesh = o; o.userData.cover = m;
      picture(a.b.cover).then(i => { if (!items.includes(it)) return; m.map = tex(i ? scaled(i, touch ? 320 : 512) : drawCover(a.b)); m.color.set('#fff'); m.needsUpdate = true; if (i) { fit(i); o.scale.set(it.w, it.h, a.t); o.position.y = it.pw.y } dirty = 2 });
    };

    for (const [id, w, x, z, ry] of MIESTA) {
      const G = new T.Group(), vit = id === 'vitrina', POL = vit ? VPOLICE : POLICE, list = put.get(id); G.position.set(x, 0, z); G.rotation.y = ry; shelves.add(G); G.updateMatrixWorld(true);
      const name = TABULKA[id] || H.TH.find(t => t[0] === id)?.[1] || id, C = { id, name, G, w, x, z, ry, d: 2 * D2, list, tall: vit ? [1.15, 1.75] : [1.05, 2.75], y: vit ? 1.5 : 1.78, where: vit ? 'vitrína s obľúbenými' : id === 'skola' ? 'školský kút' : id === 'mozno-raz' ? 'polica Možno raz' : `regál ${name}` };
      const pl = new T.Mesh(new T.PlaneGeometry(vit ? .42 : Math.min(1.15, w * .7), vit ? .062 : .165), plate(name)); pl.position.set(0, vit ? 2.41 : 3.32, vit ? .186 : .214); pl.userData.own = true; G.add(pl);
      C.box = new T.Box3(new T.Vector3(-w / 2, 0, -.2), new T.Vector3(w / 2, vit ? 2.6 : 3.6, .24)).applyMatrix4(G.matrixWorld); cases.push(C);
      if (vit) shelf(C, list, POL, [[2], [2, 1], [3, 2, 1], [3, 2, 1, 0]][clamp(Math.ceil(list.length / 4), 1, 4) - 1]);
      else if (id === 'mozno-raz' && extra.length) { shelf(C, list, POL, RADY[clamp(Math.ceil(list.length / 3), 1, 3) - 1], true); shelf(C, extra, POL, [1, 0], false); C.list = [...list, ...extra] }
      else shelf(C, list, POL, RADY[clamp(Math.ceil(list.length / (w < 1 ? 3 : 4.5)), 1, 7) - 1], true);
      if (vit) { // sklo vo dverách
        const gl = real({ color: '#000', roughness: .02, transparent: true, opacity: .13, depthWrite: false }, 'cn', WARM(1.2)); for (const s of [-1, 1]) { const p = new T.Mesh(new T.PlaneGeometry(.46, 1.5), gl); p.position.set(s * w / 4, 1.57, .184); p.renderOrder = 5; G.add(p) } }
      if (id === 'mozno-raz') { // prach a pavučina
        const dust = new T.MeshBasicMaterial({ map: tex(cnv(256, 128, (g, a, b) => { for (let i = 0; i < 5200; i++) { g.fillStyle = `rgba(${170 + rnd() * 30 | 0},${160 + rnd() * 24 | 0},${140 + rnd() * 20 | 0},${rr(.05, .3)})`; g.fillRect(rnd() * a, rnd() * b, rr(1, 3), rr(1, 2)) } })), transparent: true, opacity: .6, depthWrite: false });
        for (const y of POLICE) { const p = new T.Mesh(new T.PlaneGeometry(w - .15, .32), dust); p.rotation.x = -L; p.position.set(0, y + .0014, 0); G.add(p) }
        const web = new T.MeshBasicMaterial({ map: tex(cnv(512, 512, g => { g.strokeStyle = 'rgba(225,220,208,.55)'; g.lineWidth = 1.4; const R = []; for (let i = 0; i < 8; i++) { const a = i / 7 * L; R.push([Math.cos(a), Math.sin(a), rr(380, 505)]) } for (const [c, s, r] of R) { g.beginPath(); g.moveTo(0, 0); g.lineTo(c * r, s * r); g.stroke() } for (let k = 1; k < 13; k++) { g.beginPath(); R.forEach(([c, s, r], i) => { const q = r * k / 13.5; if (!i) g.moveTo(c * q, s * q); else { const [c0, s0, r0] = R[i - 1], q0 = r0 * k / 13.5; g.quadraticCurveTo((c * q + c0 * q0) / 2 * .93, (s * q + s0 * q0) / 2 * .93, c * q, s * q) } }); g.globalAlpha = rr(.4, 1); g.stroke() } })), transparent: true, opacity: .75, depthWrite: false, side: T.DoubleSide });
        for (const [px, py, s, k] of [[-w / 2 + .07, 2.46, 1, .22], [w / 2 - .07, 2.81, -1, .19], [w / 2 - .07, 1.76, -1, .15]]) { const p = new T.Mesh(new T.PlaneGeometry(k, k), web); p.scale.x = s; p.position.set(px + s * k / 2, py - k / 2, .1); p.rotation.y = s * .35; G.add(p) }
      }
    }
    { // rozčítané knihy ležia na stolíku pri kresle
      const C = { id: 'stol', name: TABULKA.stol, where: 'stolík pri kresle', w: .5, x: STOL.x, z: STOL.z, ry: 0, list: read, stol: true, box: new T.Box3(new T.Vector3(STOL.x - .3, .5, STOL.z - .3), new T.Vector3(STOL.x + .3, 1.1, STOL.z + .3)) }; let y = STOL.y + .001;
      read.forEach((b, i) => { const it = { b, C, t: Math.max(.028, thick(b)), h: .235, w: .16, face: true, parts: [], out: new T.Vector3(.02, .22, .06) }, yaw = [.22, -.12, .3, -.2, .1][i];
        it.q = new T.Quaternion().setFromEuler(new T.Euler(0, yaw, 0)).multiply(new T.Quaternion().setFromEuler(new T.Euler(-L, 0, 0))); it.pw = new T.Vector3(STOL.x + .075 - i * .006, y + it.t / 2, STOL.z + .06); y += it.t + .0006;
        const g = makeBook(it, true); g.position.copy(it.pw); g.quaternion.copy(it.q); shelves.add(g); it.mesh = g; it.box = new T.Box3().setFromCenterAndSize(it.pw, new T.Vector3(.27, it.t, .29)); items.push(it); order.unshift(it);
        if (!i) { const m = .055, M = new T.Matrix4().compose(new T.Vector3(it.pw.x, STOL.y + .0012, it.pw.z), new T.Quaternion().setFromEuler(new T.Euler(0, yaw, 0)), new T.Vector3(1, 1, 1)), a = .078, c = .115; soft.quad(M, [[-a - m, 0, c + m], [a + m, 0, c + m], [a + m, 0, -c - m], [-a - m, 0, -c - m]], [[0, 1, 0]], [[-a - m, c + m], [a + m, c + m], [a + m, -c - m], [-a - m, -c - m]], [[a, c, .75]]) } });
      cases.push(C, { id: 'dennik', name: TABULKA.dennik, list: [], x: -1.72, z: 4.5, ry: Math.PI, dennik: true, box: new T.Box3(new T.Vector3(-2.4, .6, 3.95), new T.Vector3(-1.05, 2.05, 4.52)) });
    }
    const own = (o, p, keep) => { if (!keep) o.userData.own = true; p.add(o); return o };
    for (const s of sheets) { const t = tex(s.c); if (s.gh) own(s.b.mesh(new T.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, color: '#e4d6bb' })), ghosts).renderOrder = 3; else own(s.b.mesh(real({ map: t, roughness: .5 }, 'px')), shelves) }
    own(pages.mesh(pagesMat), shelves, true); own(soft.mesh(dusk), shelves, true).renderOrder = 1; own(line.mesh(new T.LineBasicMaterial({ color: '#c9ac78', transparent: true, opacity: .34, depthWrite: false })), ghosts).renderOrder = 2;
    dirty = 2;
  };
  const showOnShelf = (it, on) => { if (it.mesh) it.mesh.visible = on; for (const [b, i, j] of it.parts) { const a = b.o.geometry.attributes.position, k = b.o.userData; k.src ||= a.array.slice(); if (on) a.array.set(k.src.subarray(i * 3, j * 3), i * 3); else a.array.fill(0, i * 3, j * 3); a.needsUpdate = true } dirty = 2 };

  /* ---------- kniha v ruke ---------- */
  const veil = new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, uniforms: { a: { value: 0 } }, vertexShader: 'void main(){gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: 'uniform float a;void main(){gl_FragColor=vec4(.02,.01,.005,a);}' }));
  veil.frustumCulled = false; const dim = new T.Scene(); dim.add(veil); front.add(new T.HemisphereLight('#fff1da', '#7a5a40', 1.7)); { const l = new T.DirectionalLight('#fff', 1.8); l.position.set(-2, 3, 4); front.add(l) }
  let held = null; // {it, group, k: 0 na polici až 1 v ruke, dir, rx, ry}
  const pagePic = cnv(128, 128, g => { g.fillStyle = '#e9dec4'; g.fillRect(0, 0, 128, 128); for (let i = 0; i < 64; i++) { g.fillStyle = `rgba(90,60,30,${rr(.05, .3)})`; g.fillRect(i * 2, 0, 1, 128) } });
  const hinge = tex(cnv(256, 4, g => { const q = g.createLinearGradient(0, 0, 256, 0); for (const [a, c] of [[0, 'rgba(255,255,255,.14)'], [.018, 'rgba(255,255,255,.02)'], [.036, 'rgba(0,0,0,.26)'], [.05, 'rgba(255,255,255,.12)'], [.085, 'rgba(0,0,0,0)'], [.98, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,.14)']]) q.addColorStop(a, c); g.fillStyle = q; g.fillRect(0, 0, 256, 4) })), hingeMat = new T.MeshBasicMaterial({ map: hinge, transparent: true, depthWrite: false, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
  const irTable = (() => { const g = GEO.table, p = g.attributes.position, n = g.attributes.normal, c = g.attributes.irr, s = IZBA.geo.table.cs, a = [0, 0, 0]; let k = 0; for (let i = 0; i < p.count; i++) if (n.getY(i) > .8 && p.getY(i) > .57) { k++; [c.getX(i), c.getY(i), c.getZ(i)].forEach((v, j) => a[j] += v * v * s) } return { irC: { value: new T.Vector3(...a.map(v => v / Math.max(1, k))) } } })();
  // otvorený denník na písacom stole; na stranách sú posledné zápisy
  const DEN = new T.Group(), denTex = tex(cnv(1024, 704, () => {}));
  { const near = GEO.leather, p = near.attributes.position, c = near.attributes.irr, s = IZBA.geo.leather.cs, a = [0, 0, 0]; let k = 0; for (let i = 0; i < p.count; i++) if (p.getY(i) > .755 && p.getY(i) < .77 && p.getZ(i) > 3.9) { k++; [c.getX(i), c.getY(i), c.getZ(i)].forEach((v, j) => a[j] += v * v * s) }
    const ir = { irC: { value: new T.Vector3(...a.map(v => v / Math.max(1, k) * 1.15)) } }, W = .155, D = .215, G = new T.PlaneGeometry(1, D, 40, 1), q = G.attributes.position; // dve mierne vypuklé strany
    for (let i = 0; i < q.count; i++) { const u = q.getX(i) * 2, v = Math.abs(u); q.setXYZ(i, u * W, .006 + .013 * Math.sqrt(v) * (1 - .55 * v), -q.getY(i)) } G.computeVertexNormals();
    const M = o => real(o, 'cn', ir), b = (w, h, d, x, y, z, m) => { const o = new T.Mesh(new T.BoxGeometry(w, h, d), m); o.position.set(x, y, z); DEN.add(o); return o };
    b(2 * W + .016, .005, D + .014, 0, .0025, 0, M({ color: '#4a130f', roughness: .45 })); for (const s of [-1, 1]) b(W - .002, .006, D - .002, s * W / 2, .0055, 0, M({ map: tex(pagePic), roughness: .95 })); DEN.add(new T.Mesh(G, M({ map: denTex, roughness: .9 })));
    const r = b(.008, .0008, .06, .012, .012, D / 2 + .02, M({ color: '#a3161a', roughness: .5 })); r.rotation.x = .22;
    const pen = new T.Mesh(new T.CylinderGeometry(.0042, .0036, .125, 14), M({ color: '#15110e', roughness: .18 })), tip = new T.Mesh(new T.ConeGeometry(.0034, .02, 12), M({ color: '#ffd27a', metalness: 1, roughness: .2 })), clip = new T.Mesh(new T.CylinderGeometry(.0044, .0044, .008, 14), tip.material); tip.position.y = -.0725; tip.rotation.x = Math.PI; clip.position.y = .012; const P = new T.Group(); P.add(pen, tip, clip); P.rotation.set(L, 0, -.5, 'YXZ'); P.rotation.y = .5; P.position.set(W + .045, .0045, .01); DEN.add(P);
    DEN.position.set(-1.72, .7616, 4.13); DEN.rotation.y = Math.PI + .1; scene.add(DEN);
    const m = .055, a2 = W + .008, c2 = D / 2 + .007, sh = batch(); DEN.updateMatrixWorld(true); sh.quad(DEN.matrixWorld, [[-a2 - m, .0004, c2 + m], [a2 + m, .0004, c2 + m], [a2 + m, .0004, -c2 - m], [-a2 - m, .0004, -c2 - m]], [[0, 1, 0]], [[-a2 - m, c2 + m], [a2 + m, c2 + m], [a2 + m, -c2 - m], [-a2 - m, -c2 - m]], [[a2, c2, .7]]); scene.add(sh.mesh(dusk)) }
  const zapisy = J => { const g = denTex.image.getContext('2d'), w = 1024, h = 704; g.fillStyle = '#f0e7d0'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(90,110,150,.35)'; g.lineWidth = 2; for (let y = 130; y < h - 30; y += 62) { g.beginPath(); g.moveTo(40, y); g.lineTo(w / 2 - 34, y); g.moveTo(w / 2 + 34, y); g.lineTo(w - 40, y); g.stroke() }
    const q = g.createLinearGradient(w / 2 - 90, 0, w / 2 + 90, 0); q.addColorStop(0, 'rgba(60,35,10,0)'); q.addColorStop(.5, 'rgba(60,35,10,.5)'); q.addColorStop(1, 'rgba(60,35,10,0)'); g.fillStyle = q; g.fillRect(w / 2 - 90, 0, 180, h);
    g.fillStyle = '#1f2c52'; const f = n => g.font = `italic 600 ${n}px ${SERIF}`; f(60); g.fillText('Denník', 52, 92); f(44); J.recent.forEach(([d, t], i) => { g.fillText(d, 52, 180 + i * 62); g.fillText(t, 210, 180 + i * 62) }); if (!J.recent.length) g.fillText('Prvý zápis čaká.', 52, 180);
    f(50); g.fillText('Práve čítam', w / 2 + 48, 92); f(42); if (J.book) { const [l] = lines(g, J.book.title, 400, 44, 30, 190); l.slice(0, 4).forEach((x, i) => g.fillText(x, w / 2 + 48, 180 + i * 62)); g.fillText(`strana ${J.book.page}${J.book.total ? ` z ${J.book.total}` : ''}`, w / 2 + 48, 180 + Math.min(4, l.length) * 62) } denTex.needsUpdate = true };
  const makeBook = (it, lit) => { // predná obálka k +z, chrbát k -x; lit = leží v miestnosti a svieti na ňu lampa
    const { b, t, h } = it, g = new T.Group(), c = colorOf(b), M = o => lit ? real(o, 'cn', irTable) : mat(o), skin = M({ color: c, roughness: .5 }), e = .0022; let w = it.w;
    const pt = tex(pagePic), st = tex(pagePic); st.center.set(.5, .5); st.rotation = L; const pg = M({ map: pt, roughness: .95 }), sg = M({ map: st, roughness: .95 });
    const cover = lit ? M({ color: c, roughness: .4 }) : new T.MeshBasicMaterial({ color: c, toneMapped: false }), spineTex = tex(cnv(Math.round(t * 3600), 1008, (q, W, Hh) => drawSpine(q, W, Hh, b))), sp = M({ map: spineTex, roughness: .5 });
    const box = m => new T.Mesh(new T.BoxGeometry(1, 1, 1), m), F = box([skin, skin, skin, skin, cover, skin]), B = box(skin), S = box([skin, sp, skin, skin, skin, skin]), P = box([pg, pg, sg, sg, pg, pg]), Q = new T.Mesh(new T.PlaneGeometry(1, 1), hingeMat); g.add(F, B, S, P, Q);
    const mark = b.read === 'citam' && (() => { const k = clamp((b.pagesRead || 20) / (b.totalPages || 300), .06, .94), r = box(M({ color: '#a3161a', roughness: .5 })); r.scale.set(.011, .034, .0008); r.position.set(w * .12, -h / 2 - .011, (t / 2 - e) * (1 - 2 * k)); g.add(r); return r })(); // záložka
    const size = () => { F.scale.set(w, h, e); F.position.z = t / 2 - e / 2; B.scale.set(w, h, e); B.position.z = -t / 2 + e / 2; S.scale.set(e, h, t); S.position.x = -w / 2 + e / 2 - .0004; P.scale.set(w - .008, h - .01, t - 2 * e); P.position.x = -.003; Q.scale.set(w, h, 1); Q.position.z = t / 2 + .0003; g.userData.w = w }; size();
    const paint = i => { const k = tex(i ? scaled(i, lit ? 768 : 2048) : drawCover(b)); cover.map = k; cover.color.set('#fff'); cover.needsUpdate = true; if (i) { g.userData.max = Math.max(360, i.naturalHeight * 1.5); w = clamp(i.naturalWidth / i.naturalHeight, .5, 1.1) * h; if (lit) it.w = w; size() } dirty = 2 };
    if (H.hasCover(b)) picture(b.cover).then(i => { paint(i); if (!i && held?.group === g) card.classList.add('flat') }); else paint(null);
    g.userData.free = () => { free(g); cover.map?.dispose(); for (const m of [cover, sp, skin, pg, sg]) m.dispose(); for (const x of [spineTex, pt, st]) x.dispose() };
    return g;
  };
  const card = el.querySelector('.card');
  const drop = () => { if (!held) return; front.remove(held.group); held.group.userData.free(); showOnShelf(held.it, true); held = null; dirty = 2 };
  const take = it => {
    drop(); const group = makeBook(it); front.add(group); held = { it, group, k: calm ? 1 : 0, dir: 1, rx: 0, ry: .24 }; showOnShelf(it, false);
    card.classList.remove('flat'); card.innerHTML = H.card(it.b, it.C.name); card.hidden = false; card.scrollTop = 0; el.classList.add('held'); tip.hidden = true; card.querySelector('h2')?.focus({ preventScroll: true });
  };
  const putBack = () => { if (!held) return; held.dir = -1; card.hidden = true; el.classList.remove('held'); if (calm) drop(); dirty = 2; canvas.focus({ preventScroll: true }) };
  const step = d => { const L2 = order.filter(o => ghostOn || !o.gh), i = L2.findIndex(o => o.b.id === held?.it.b.id); if (i >= 0) choose(L2[(i + d + L2.length) % L2.length]) };
  const choose = it => { if (at !== it.C || (!it.C.stol && Math.abs(it.pw.y - me.y) > reach() * .7)) go(it.C, () => take(it), it.pw.y); else take(it) };

  /* ---------- chôdza a pohľad ---------- */
  const me = { x: .1, z: 3.7, y: OCI, yaw: 0, pitch: -.03, zoom: 1 }; // yaw 0 je pohľad na krb
  let walk = null, at = null, dirty = 2, keys = new Set(), W = 1, Hh = 1;
  const solid = p => { p.x = clamp(p.x, -3.95, 3.95); p.z = clamp(p.z, -3.05, 3.75); for (const [x, z, r] of PREKAZKY) { const a = p.x - x, b = p.z - z, l = Math.hypot(a, b) || .01; if (l < r) { p.x = x + a / l * r; p.z = z + b / l * r } } return p };
  const fov0 = () => W < Hh ? 70 : 55, tanF = () => Math.tan(fov0() * Math.PI / 360);
  const glide = (to, then) => { // plynulý presun na miesto
    at = null; const d = Math.hypot(to.x - me.x, to.z - me.z); walk = { from: { ...me }, to: { y: OCI, yaw: me.yaw, pitch: me.pitch, zoom: 1, ...to }, t: calm ? 1 : 0, s: clamp(d / 2.4, .5, 3), then }; hideHint();
  };
  const reach = () => at ? tanF() * Math.hypot(me.x - at.x, me.z - at.z) : 1; // koľko regálu vidno nad a pod očami
  const stand = (C, y) => { // miesto pred regálom, z ktorého dobre vidno police
    if (C.stol) { const p = { x: C.x + .1, z: C.z + (W < Hh ? 1.1 : .98) }; return { ...p, yaw: .04, pitch: -.7, y: 1.5 } }
    if (C.dennik) { const d = Math.max(1.55, .72 / (tanF() * W / Hh)); return { x: C.x, z: 4.5 - d, yaw: Math.PI, pitch: W < Hh ? -.08 : -.03, y: W < Hh ? 1.55 : 1.58 } }
    const f = tanF(), dist = clamp((C.w + .06) / 2 / (f * W / Hh), C.id === 'vitrina' ? 1.25 : 1.2, 3) + .2, p = solid({ x: C.x + Math.sin(C.ry) * dist, z: C.z + Math.cos(C.ry) * dist });
    const half = f * dist, lo = C.tall[0] + .1, hi = C.tall[1] + .1; return { ...p, yaw: C.ry, pitch: 0, y: half > 1.3 ? 2.03 : clamp(y ?? C.y, lo, hi) };
  };
  const go = (C, then, y) => { if (held?.dir > 0) { drop(); card.hidden = true; el.classList.remove('held') } pick.value = C.id; glide(stand(C, y), () => { at = C; then?.() }) };
  const pick = el.querySelector('select'), hint = el.querySelector('.hint'), tip = el.querySelector('.tip');
  hint.textContent = touch ? 'Ťahaním sa rozhliadaš, dvoma prstami priblížiš. Ťukni na podlahu, regál alebo knihu.' : 'Chodíš klávesmi W, A, S, D alebo šípkami, ťahaním myšou sa rozhliadaš. Klikni na regál alebo na knihu.';
  let hintOff; const hideHint = () => { hintOff ||= setTimeout(() => hint.hidden = true, 9000) };
  pick.onchange = () => { stopSeek(); if (pick.value === '*') { if (held) putBack(); glide({ x: .1, z: 3.7, yaw: 0, pitch: -.03 }) } else { const C = cases.find(c => c.id === pick.value); C && go(C) } };
  const eye = el.querySelector('.ghost'); eye.setAttribute('aria-pressed', ghostOn);
  eye.onclick = () => { ghostOn = !ghostOn; ghosts.visible = ghostOn; eye.setAttribute('aria-pressed', ghostOn); try { localStorage.setItem('kniznica-obrysy', ghostOn ? '1' : '0') } catch { } dirty = 2 };

  /* ---------- vyhľadávanie: svetielko dovedie ku knihe ---------- */
  const find = el.querySelector('.find'), inp = find.querySelector('input'), sug = find.querySelector('ul'); let hits = [], cur = 0, seek = null;
  const TN = 90, trail = new T.Mesh(new T.PlaneGeometry(1, 1), new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms: { t: time, p: { value: 0 }, a: { value: 0 } },
    vertexShader: 'attribute vec2 k;varying vec2 u;varying vec2 q;void main(){u=uv;q=k;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: 'varying vec2 u;varying vec2 q;uniform float t,p,a;void main(){float r=length(u*2.-1.);float g=pow(max(0.,1.-r),2.6)*.8+smoothstep(.17,.03,r)*1.3;float on=smoothstep(q.x-.004,q.x+.03,p);float tw=.72+.28*sin(t*3.+q.y*6.28);gl_FragColor=vec4(vec3(1.,.66,.26)*g*on*tw*a,1.);\n#include <colorspace_fragment>\n}' }));
  trail.frustumCulled = false; trail.visible = false; trail.renderOrder = 2; scene.add(trail);
  const orb = glow(0, 0, 0, .42, '#ffc36b', 2.2), core = glow(0, 0, 0, .1, '#fff3d6', 5), halo = glow(0, 0, 0, 1, '#ffb655', .55); orb.visible = core.visible = halo.visible = false;
  const stopSeek = () => { if (!seek) return; seek = null; orb.visible = core.visible = halo.visible = false; dirty = 2 };
  const guide = it => { // cesta po podlahe od návštevníka ku knihe
    if (held) { drop(); card.hidden = true; el.classList.remove('held') } stopSeek(); if (it.gh && !ghostOn) eye.click(); if (calm) return choose(it);
    const to = stand(it.C, it.pw.y), nx = Math.sin(it.C.ry), nz = Math.cos(it.C.ry), end = { x: it.pw.x + nx * .42, z: it.pw.z + nz * .42 }, P = [], s0 = { x: me.x - Math.sin(me.yaw) * 1.7, z: me.z - Math.cos(me.yaw) * 1.7 };
    solid(s0); const n0 = 60; for (let i = 0; i <= n0; i++) { const k = i / n0; P.push(solid({ x: s0.x + (end.x - s0.x) * k, z: s0.z + (end.z - s0.z) * k })) } P[n0] = end;
    for (let r = 0; r < 14; r++) for (let i = 1; i < n0; i++) { P[i].x = (P[i - 1].x + P[i].x * 2 + P[i + 1].x) / 4; P[i].z = (P[i - 1].z + P[i].z * 2 + P[i + 1].z) / 4 }
    const D = [0]; for (let i = 1; i <= n0; i++) D.push(D[i - 1] + Math.hypot(P[i].x - P[i - 1].x, P[i].z - P[i - 1].z)); const len = D[n0], on = u => { const d = u * len; let i = 1; while (i < n0 && D[i] < d) i++; const k = clamp((d - D[i - 1]) / (D[i] - D[i - 1] || 1)); return [P[i - 1].x + (P[i].x - P[i - 1].x) * k, P[i - 1].z + (P[i].z - P[i - 1].z) * k] };
    const n = Math.min(TN, Math.max(4, len / .13 | 0)), pos = [], uv = [], kk = [], ix = []; for (let i = 0; i < n; i++) { const u = i / (n - 1), [x, z] = on(u), s = .085 + .03 * (i % 3), j = ((i * 37) % 11 / 11 - .5) * .1, v = i * 4; for (const [a, b] of [[-1, 1], [1, 1], [1, -1], [-1, -1]]) { pos.push(x + a * s + j, .022, z + b * s + j); uv.push((a + 1) / 2, (b + 1) / 2); kk.push(u, (i * 7 % 13) / 13) } ix.push(v, v + 1, v + 2, v, v + 2, v + 3) }
    const G = new T.BufferGeometry(); G.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); G.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); G.setAttribute('k', new T.Float32BufferAttribute(kk, 2)); G.setIndex(ix); trail.geometry.dispose(); trail.geometry = G; trail.visible = true;
    const same = at === it.C; seek = { it, on, t: 0, dur: clamp(len / 1.55, 1.5, 4.2), wait: same ? .2 : .55, went: false, there: false, hold: 0, to }; pick.value = it.C.id;
  };
  const seekStep = dt => {
    const S = seek; if (!S) return; S.t += dt; const u = ease((S.t - .25) / S.dur), [x, z] = S.on(Math.min(1, u * 1.12)), k = ease((u - .72) / .28), by = S.it.pw.y + .02, nx = S.it.out.x * .5, nz = S.it.out.z * .5;
    const px = x + (S.it.pw.x + nx - x) * k, pz = z + (S.it.pw.z + nz - z) * k, py = 1.02 + .07 * Math.sin(S.t * 3.1) * (1 - k) + (by - 1.02) * k; orb.visible = core.visible = true; orb.position.set(px, py, pz); core.position.copy(orb.position); orb.scale.setScalar(.42 + .04 * Math.sin(S.t * 7));
    U.uOrb.value.set(px, py, pz, .34 * ease(S.t / .5) * (1 + .5 * k)); trail.material.uniforms.p.value = ease(S.t / 1.5) * 1.05; trail.material.uniforms.a.value = ease(S.t / .4);
    if (!S.went && S.t > S.wait) { S.went = true; const d = Math.hypot(S.to.x - me.x, S.to.z - me.z); glide(S.to, () => { at = S.it.C; S.there = true }); walk.s = Math.max(walk.s, d > .4 ? S.dur + .3 : .7); if (d > 1.2) walk.dip = .26 }
    if (S.there && u >= 1) { S.hold += dt; halo.visible = true; halo.position.copy(S.it.pw).addScaledVector(S.it.out, S.it.C.stol ? .2 : .5); const s = S.it.h * (3 + .25 * Math.sin(S.hold * 6)); halo.scale.set(s * .8, s, 1); halo.material.opacity = ease(S.hold / .4); if (S.hold > .95) { const it = S.it; stopSeek(); take(it) } }
  };
  const list = () => {
    const q = norm(inp.value).trim().split(/\s+/).filter(Boolean); hits = !q.length ? [] : items.map(it => { const t = norm(it.b.title), a = norm(it.b.author), f = t + ' ' + a; if (!q.every(x => f.includes(x))) return null; return { it, s: (t.startsWith(q.join(' ')) ? 0 : t.split(/\s+/).some(w => w.startsWith(q[0])) ? 1 : 2) } }).filter(Boolean).sort((a, b) => a.s - b.s || H.byA(a.it.b, b.it.b)).slice(0, W < 760 ? 5 : 7).map(x => x.it); cur = 0;
    sug.innerHTML = hits.length ? hits.map((it, i) => `<li role="option" id="hit${i}" aria-selected="${i === cur}"><b>${H.esc(it.b.title)}</b><span>${H.esc(H.sur(it.b))}, ${H.esc(it.C.where)}${it.gh ? ' · chcem zohnať' : ''}</span></li>`).join('') : q.length ? '<li class="no">Taká kniha na policiach nie je.</li>' : '';
    sug.hidden = !q.length; inp.setAttribute('aria-expanded', !sug.hidden); hits.length ? inp.setAttribute('aria-activedescendant', 'hit0') : inp.removeAttribute('aria-activedescendant');
  };
  const pickHit = i => { const it = hits[i]; if (!it) return; inp.value = ''; list(); inp.blur(); canvas.focus({ preventScroll: true }); hideHint(); hint.hidden = true; guide(it) };
  inp.oninput = list; inp.onfocus = list; inp.onblur = () => setTimeout(() => { if (document.activeElement !== inp) sug.hidden = true }, 150);
  inp.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); pickHit(cur) } else if (e.key === 'Escape') { inp.value = ''; list(); inp.blur() } else if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && hits.length) { e.preventDefault(); cur = (cur + (e.key === 'ArrowDown' ? 1 : -1) + hits.length) % hits.length; [...sug.children].forEach((l, i) => l.setAttribute('aria-selected', i === cur)); inp.setAttribute('aria-activedescendant', 'hit' + cur); sug.children[cur].scrollIntoView({ block: 'nearest' }) } };
  sug.onpointerdown = e => e.preventDefault(); sug.onclick = e => { const l = e.target.closest('li[id]'); if (l) pickHit(+l.id.slice(3)) };

  const denBox = new T.Box3().setFromObject(DEN).expandByScalar(.03); el.querySelector('.diary').onclick = () => { stopSeek(); H.diary() };
  const ray = new T.Raycaster(), hitAt = (x, y) => { const r = canvas.getBoundingClientRect(); ray.setFromCamera(new T.Vector2((x - r.left) / r.width * 2 - 1, 1 - (y - r.top) / r.height * 2), cam); const o = ray.ray, v = new T.Vector3(); let best = null, bd = 1e9;
    for (const C of cases) if (o.intersectBox(C.box, v)) { const d = v.distanceTo(o.origin); if (d < bd) { bd = d; best = { C, d, p: v.clone() } } }
    if (best?.C.dennik) best.open = !!o.intersectBox(denBox, v);
    if (best) { let id = 1e9; for (const it of items) if (it.C === best.C && (ghostOn || !it.gh) && o.intersectBox(it.box, v)) { const d = v.distanceTo(o.origin); if (d < id) { id = d; best.it = it } } }
    if (o.direction.y < 0) { const t = -o.origin.y / o.direction.y; if (t < bd) { o.at(t, v); if (Math.abs(v.x) < 5 && v.z < 4.5 && v.z > -4) return { floor: v } } } return best };
  const tap = (x, y) => { if (seek) return stopSeek(); if (held) return putBack(); const h = hitAt(x, y); if (!h) return;
    if (h.floor) { const p = solid({ x: h.floor.x, z: h.floor.z }); return glide(p) }
    if (h.C.dennik) return at === h.C ? H.diary() : go(h.C, h.open ? () => H.diary() : null);
    if (h.it && (at === h.C || h.d < 2.4)) return choose(h.it); if (at !== h.C) go(h.C, null, h.p.y) };

  const fingers = new Map(); let moved = 0, pinch = 0;
  const slide = d => { me.y = clamp(me.y + d, at.tall[0], at.tall[1] + .1); dirty = 2 };
  canvas.tabIndex = 0; canvas.setAttribute('aria-label', '3D miestnosť knižnice. Regál vyberieš v zozname dole, knihu nájdeš hľadaním hore.');
  canvas.addEventListener('pointerdown', e => { canvas.setPointerCapture(e.pointerId); fingers.set(e.pointerId, [e.clientX, e.clientY]); if (fingers.size === 1) moved = 0; else { moved = 99; pinch = 0 } canvas.focus({ preventScroll: true }) });
  canvas.addEventListener('pointermove', e => {
    const p = fingers.get(e.pointerId); if (!p) { if (!touch && !held && !walk) hover(e.clientX, e.clientY); return }
    const dx = e.clientX - p[0], dy = e.clientY - p[1]; p[0] = e.clientX; p[1] = e.clientY; moved += Math.abs(dx) + Math.abs(dy); if (moved < 7) return; dirty = 2; tip.hidden = true;
    if (fingers.size > 1) { const [a, b] = [...fingers.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pinch) me.zoom = clamp(me.zoom * d / pinch, 1, 3.2); pinch = d; return }
    if (held) { held.ry += dx * .008; held.rx = clamp(held.rx + dy * .006, -1, 1); return }
    if (walk) return; const k = 2 * Math.tan(cam.fov * Math.PI / 360) / Hh; me.yaw += dx * k; hideHint();
    if (at?.tall) slide(dy * k * Math.hypot(me.x - at.x, me.z - at.z)); else me.pitch = clamp(me.pitch + dy * k, -1.1, 1.1); // pri regáli sa ťahaním posúva po policiach
  });
  const up = e => { const had = fingers.delete(e.pointerId); if (had && e.type === 'pointerup' && moved < 7 && !fingers.size) tap(e.clientX, e.clientY) };
  canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up); canvas.addEventListener('pointerleave', () => tip.hidden = true);
  canvas.addEventListener('wheel', e => { e.preventDefault(); if (held || walk) return; hideHint(); tip.hidden = true; if (at?.tall) return slide(clamp(-e.deltaY * .0016, -.3, .3)); const d = clamp(-e.deltaY * .0022, -.35, .35); me.x -= Math.sin(me.yaw) * d; me.z -= Math.cos(me.yaw) * d; solid(me); at = null; dirty = 2 }, { passive: false });
  const hover = (x, y) => { const h = hitAt(x, y), it = h?.it && (at === h.C || h.d < 2.4) ? h.it : null; canvas.style.cursor = it || h?.C ? 'pointer' : 'grab'; const den = !it && h?.C?.dennik; tip.hidden = !it && !den; if (it || den) { tip.textContent = den ? 'Čitateľský denník: klikni a zapíš strany' : `${H.sur(it.b)}: ${it.b.title}${it.gh ? ' (chcem zohnať)' : ''}`; const w = tip.offsetWidth; tip.style.transform = `translate(${clamp(x + 14, 8, W - w - 8)}px,${Math.max(8, y - 44)}px)` } };
  const busy = e => document.querySelector('dialog[open]') || /^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName);
  const KEY = { KeyW: 'f', ArrowUp: 'f', KeyS: 'b', ArrowDown: 'b', KeyA: 'l', KeyD: 'r', ArrowLeft: 'tl', ArrowRight: 'tr' };
  addEventListener('keydown', e => { if (!on || busy(e) || e.ctrlKey || e.metaKey || e.altKey) return; if (held) { if (e.key === 'Escape') putBack(); else if (e.key === 'ArrowLeft') step(-1); else if (e.key === 'ArrowRight') step(1); return } if (e.key === '/') { e.preventDefault(); inp.focus(); return }
    if (at?.tall && !walk && (e.key === 'ArrowUp' || e.key === 'ArrowDown')) { e.preventDefault(); slide(e.key === 'ArrowUp' ? .12 : -.12); return } const k = KEY[e.code]; if (k) { stopSeek(); keys.add(k); e.preventDefault(); hideHint() } });
  addEventListener('keyup', e => keys.delete(KEY[e.code])); addEventListener('blur', () => keys.clear());
  card.onclick = e => { const b = e.target.closest('button'); if (!b) return; if ('back' in b.dataset) putBack(); else if (b.dataset.go) step(+b.dataset.go); else if (b.dataset.log) H.diary(b.dataset.log); else if (b.dataset.change) H.edit(b.dataset.change) };

  /* ---------- vykresľovanie ---------- */
  let jsig = '', on = false, raf = 0, last = 0, drawn = 0, ratio = Math.min(devicePixelRatio || 1, touch ? 1.75 : 2), slow = 0, sharp = false, expo = 1;
  const best = Math.min(devicePixelRatio || 1, 2.5);
  const size = () => { W = Math.max(1, el.clientWidth); Hh = Math.max(1, el.clientHeight); find.style.top = H.top() + 'px'; ren.setPixelRatio(sharp ? best : ratio); ren.setSize(W, Hh); cam.aspect = W / Hh; dirty = 2 };
  new ResizeObserver(() => { if (el.clientWidth) { const C = at, y = me.y; size(); if (C && !held) go(C, null, y) } }).observe(el);
  const v1 = new T.Vector3(), v2 = new T.Vector3(), q1 = new T.Quaternion(), q2 = new T.Quaternion(), eu = new T.Euler();
  const place = () => { // kniha medzi policou a rukou
    const { it, group, k } = held, a = ease(k / .4), b = ease((k - .3) / .7), f = Math.tan(cam.fov * Math.PI / 360);
    const r = card.hidden ? null : card.getBoundingClientRect(), o = el.getBoundingClientRect(), side = r && r.width < W * .6; if (r) held.area = side ? [16, H.top(), r.left - o.left - 16, Hh - 70] : [12, H.top(), W - 12, r.top - o.top - 10];
    const [x0, y0, x1, y1] = held.area || [0, 0, W, Hh], w = group.userData.w + it.t * .4, fit = Math.max(it.h * 1.1 / (2 * f * Math.max(.1, (y1 - y0) / Hh)), w * 1.12 / (2 * f * cam.aspect * Math.max(.1, (x1 - x0) / W)), .3, it.h * Hh / (2 * f * (group.userData.max || 1e4))); // obálku s malým rozlíšením nenafukovať do rozmazania
    v2.set(((x0 + x1) / W - 1) * fit * f * cam.aspect, (1 - (y0 + y1) / Hh) * fit * f, -fit).applyMatrix4(cam.matrixWorld);
    v1.copy(it.pw).addScaledVector(it.out, a); group.position.copy(v1).lerp(v2, b);
    q1.copy(it.q); if (!it.face) q1.multiply(q2.setFromEuler(eu.set(0, L, 0))); q2.copy(cam.quaternion).multiply(new T.Quaternion().setFromEuler(eu.set(held.rx, held.ry, 0))); group.quaternion.copy(q1).slerp(q2, b);
    veil.material.uniforms.a.value = .66 * b;
  };
  const draw = now => {
    const t = calm ? 3 : now / 1000; time.value = t % 1000; const fl = calm ? 0 : Math.sin(t * 11) * .35 + Math.sin(t * 17.3 + 1) * .3 + Math.sin(t * 5.1) * .35; U.uFire.value = (.1 + .22 * fl) * U.uDim.value;
    const d = U.uDim.value; bulbMat.color.setRGB(9 * d, 6.2 * d, 3.4 * d); for (const g of lampy) g.material.opacity = d * d; candles.forEach((s, i) => s.scale.set(.02 + .0015 * Math.sin(t * 13 + i * 2), .046 * (1 + .09 * Math.sin(t * 9.7 + i * 3) + .05 * Math.sin(t * 23 + i)), 1));
    cam.fov = 2 * Math.atan(tanF() / me.zoom) * 180 / Math.PI; cam.position.set(me.x, me.y, me.z); cam.rotation.set(me.pitch, me.yaw, 0, 'YXZ'); cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    ren.toneMappingExposure = EXPO * expo; if (held) place(); ren.clear(); ren.render(scene, cam); if (held) { ren.render(dim, cam); ren.clearDepth(); ren.toneMappingExposure = 1; ren.render(front, cam) }
  };
  const tick = now => {
    raf = on ? requestAnimationFrame(tick) : 0; const dt = Math.min(.05, (now - last) / 1000 || 0), gap = now - last; last = now; let move = false;
    if (seek) { move = true; seekStep(dt) }
    if (walk) { move = true; walk.t = Math.min(1, walk.t + dt / walk.s); const { from: a, to: b } = walk, k = ease(walk.t), g = ease(walk.t * 1.15); me.x = a.x + (b.x - a.x) * k; me.z = a.z + (b.z - a.z) * k; if (walk.t < 1) solid(me); me.y = a.y + (b.y - a.y) * k; me.yaw = a.yaw + wrap(b.yaw - a.yaw) * g; me.pitch = a.pitch + (b.pitch - a.pitch) * g - (walk.dip || 0) * Math.sin(Math.PI * Math.min(1, walk.t * 1.1)); me.zoom = a.zoom + (b.zoom - a.zoom) * k; if (walk.t === 1) { const f = walk.then; walk = null; f?.() } }
    else if (keys.size && !held) { move = true; at = null; const f = keys.has('f') - keys.has('b'), s = keys.has('r') - keys.has('l'), v = 2.1 * dt / (f && s ? 1.414 : 1); me.yaw += (keys.has('tl') - keys.has('tr')) * 1.7 * dt; me.x += (-Math.sin(me.yaw) * f + Math.cos(me.yaw) * s) * v; me.z += (-Math.cos(me.yaw) * f - Math.sin(me.yaw) * s) * v; me.y += (OCI - me.y) * Math.min(1, dt * 4); solid(me) }
    if (held && ((held.dir > 0 && held.k < 1) || held.dir < 0)) { move = true; held.k += held.dir * dt / (held.dir > 0 ? 1.15 : .75); if (held.k >= 1) held.k = 1; if (held.k <= 0) drop() }
    // stíšenie miestnosti pri hľadaní a prispôsobenie očí pri regáli
    const wd = seek ? .3 : 1, we = at ? 1.22 : 1, near = (v, to, r) => Math.abs(v - to) < .004 ? to : v + (to - v) * Math.min(1, dt * r); if (U.uDim.value !== wd || expo !== we) { move = true; U.uDim.value = near(U.uDim.value, wd, 3.2); expo = near(expo, we, 2.5) }
    if (!seek && trail.visible) { move = true; const a = trail.material.uniforms.a; a.value -= dt * 1.4; U.uOrb.value.w *= Math.max(0, 1 - dt * 6); if (a.value <= 0) { trail.visible = false; U.uOrb.value.w = 0 } }
    // pomalší počítač dostane menej bodov počas pohybu; pokojná kniha v ruke sa vždy dokreslí naplno
    if (move && gap < 400) { slow = slow * .92 + gap * .08; if (slow > 30 && ratio > .8) { ratio = Math.max(.8, ratio * .82); slow = 16; if (!sharp) size() } }
    const want = !!held && held.k === 1; if (want !== sharp && best > ratio) { sharp = want; size() }
    if (move || dirty > 0 || (!calm && !held && now - drawn > 45)) { draw(now); drawn = now; if (!move && dirty > 0) dirty-- }
  };
  const wake = () => { if (on && !raf && !document.hidden) { last = performance.now(); dirty = 2; raf = requestAnimationFrame(tick) } };
  document.addEventListener('visibilitychange', () => { if (document.hidden) { cancelAnimationFrame(raf); raf = 0 } else wake() });
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); H.lost() });

  return {
    set(books, J) { // prestavia police, len keď sa zmenilo niečo, čo je na nich vidno
      const js = JSON.stringify(J); if (js !== jsig) { jsig = js; kresli(J); zapisy(J); dirty = 2 }
      const s = JSON.stringify(books.map(b => [b.id, b.title, b.author, b.theme, b.section, H.own(b), b.cover, b.totalPages, b.pagesRead, b.star, b.read, H.paint(b)[0]])); const id = held?.dir > 0 ? held.it.b.id : null;
      if (s !== sig) { sig = s; const c0 = at?.id; stopSeek(); drop(); build(books); at = cases.find(c => c.id === c0) || null;
        const v = pick.value; pick.innerHTML = '<option value="*">Celá miestnosť</option>' + cases.map(c => `<option value="${H.esc(c.id)}">${H.esc(H.TH.find(t => t[0] === c.id)?.[1] || c.name)}${c.dennik ? '' : ' ' + c.list.length}</option>`).join(''); pick.value = v || '*'; if (!pick.value) pick.value = '*' }
      else for (const it of items) it.b = books.find(b => b.id === it.b.id) || it.b;
      if (id) { const it = items.find(i => i.b.id === id); if (!it) { card.hidden = true; el.classList.remove('held') } else if (!held) { if (at === it.C) { take(it); held.k = 1 } else choose(it) } else card.innerHTML = H.card(it.b, it.C.name) }
    },
    show() { on = true; size(); wake() }, hide() { on = false; keys.clear(); stopSeek(); cancelAnimationFrame(raf); raf = 0 },
    // na skúšanie: stav a skok bez animácie
    test: { me, cam, trail, get cases() { return cases }, get items() { return items }, get held() { return held }, get seek() { return seek }, go, choose, guide, draw, U, set expo(v) { expo = v }, finish() { while (walk) { walk.t = 1; last = performance.now(); tick(performance.now()) } if (held?.dir > 0) held.k = 1; dirty = 2 }, info: () => ren.info },
  };
}
