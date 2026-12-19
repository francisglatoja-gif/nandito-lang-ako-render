// Ang Kaibigang Laging "Nandito Lang Ako" — V3.1 Story-Connected 3D Short (62.88s · 1886 frames @ 30 fps)
import * as SETS from './sets3d.js';
import { table3d, chair3d, smartphone3d } from './props3d.js';
import { focusCam } from './focuscam.js';
import { stepFrames } from './events.js';
import { M, clamp, ramp, lerp } from './motion.js';
import LIPS from './lips_data.js';
import { talk } from './lips.js';

export const FPS = 30;
export const TOTAL = 1886;
export const GROUND_Y = 0;

// ---------- 5 Story-Connected V3.1 Scenes ----------
export const SHOTS = [
  { id: 'rainy_sala_11pm',   a: 0,    b: 585,  light: 'rainyIndoorNight' },
  { id: 'cafe_comfort',      a: 586,  b: 1205, light: 'cafeWarm' },
  { id: 'kanto_nextday',     a: 1206, b: 1465, light: 'morningSun' },
  { id: 'incoming_call',     a: 1466, b: 1680, light: 'rainyIndoorNight' },
  { id: 'rainy_closure',     a: 1681, b: 1885, light: 'rainyIndoorNight' },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];

// ---------- 3 Contrasting Cinematic Lighting Moods ----------
export const LIGHTS = {
  rainyIndoorNight: {
    az: 138, el: 32, sun: '#9ab8e4', sunI: 1.15, sky: '#465c84', ground: '#283244', hemi: 0.82,
    fog: '#2c3c56', fogNear: 38, fogFar: 420, skyTop: '#101a2e', skyHor: '#2c3e5e',
    sunDisc: '#000000', sunSize: 0, sat: 0.86, shadow: '#6478a0', shadowExt: 16, cast: '#485a7e',
    vig: 0.40, night: 0.16, sunColCard: '#cde2ff',
  },
  cafeWarm: {
    az: 148, el: 40, sun: '#ffd494', sunI: 2.18, sky: '#e8caa4', ground: '#6e523c', hemi: 1.14,
    fog: '#dfc29e', fogNear: 48, fogFar: 480, skyTop: '#564c6e', skyHor: '#e4c298',
    sunDisc: '#ffe0a0', sunSize: 0, sat: 1.10, shadow: '#bc9e90', shadowExt: 16, cast: '#9a7e72',
    vig: 0.24,
  },
  morningSun: {
    az: 118, el: 48, sun: '#fff5e0', sunI: 2.35, sky: '#cde4ff', ground: '#7e7054', hemi: 1.15,
    fog: '#dcecfb', fogNear: 52, fogFar: 700, skyTop: '#3e80db', skyHor: '#dcecfb',
    sunDisc: '#fff4cc', sunSize: 0.0025, sat: 1.08, shadow: '#cbd4e8', shadowExt: 22, cast: '#b2bcd4',
    vig: 0.18,
  },
};
export const lightFor = (S) => LIGHTS[S.light] || LIGHTS.rainyIndoorNight;

// ---------- Walk Configurations ----------
const WALK_GIRL_KANTO = { f0: 1215, f1: 1455, from: [-2.6, 0, -0.65], to: [2.2, 0, -0.65], run: false, s: 0.96, stride: 0.40 };
const WALK_BF_KANTO   = { f0: 1215, f1: 1455, from: [-2.05, 0, -0.95], to: [2.75, 0, -0.95], run: false, s: 1.0, stride: 0.40 };

// ---------- Custom Story-Connected 3D Props ----------
function makeWallClock11PM(THREE, toon) {
  const g = new THREE.Group();
  const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.05, 20), toon({ color: '#4c3420' }));
  rim.rotation.x = Math.PI / 2; g.add(rim);
  const face = SETS.makeCanvasPlane(THREE, 0.38, 0.38, (ctx, W, H) => {
    ctx.fillStyle = '#faf4e6'; ctx.beginPath(); ctx.arc(W / 2, H / 2, W * 0.48, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#2d241c'; ctx.lineWidth = 5;
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(W / 2 + Math.cos(a) * W * 0.36, H / 2 + Math.sin(a) * H * 0.36);
      ctx.lineTo(W / 2 + Math.cos(a) * W * 0.43, H / 2 + Math.sin(a) * H * 0.43);
      ctx.stroke();
    }
    ctx.lineCap = 'round'; ctx.lineWidth = 8;
    ctx.beginPath(); ctx.moveTo(W / 2, H / 2); ctx.lineTo(W / 2 - W * 0.14, H / 2 - H * 0.22); ctx.stroke();
    ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(W / 2, H / 2); ctx.lineTo(W / 2, H / 2 - H * 0.34); ctx.stroke();
  }, 256);
  face.position.z = 0.03; g.add(face);
  return g;
}

function makeCafeProps(THREE, toon) {
  const g = new THREE.Group();
  for (const cx of [-0.30, 0.30]) {
    const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.04, 0.09, 12), toon({ color: '#f2ece2', shiny: 0.65 }));
    cup.position.set(cx, 0.045, 0); g.add(cup);
    const cof = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.01, 12), toon({ color: '#3b2416' }));
    cof.position.set(cx, 0.088, 0); g.add(cof);
  }
  // Small tissue box in center (for wiping her tears!)
  const box = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.08, 0.11), toon({ color: '#7ea8c8' }));
  box.position.set(0, 0.04, -0.06); g.add(box);
  const tis = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.07, 5), toon({ color: '#ffffff' }));
  tis.position.set(0, 0.10, -0.06); g.add(tis);
  return g;
}

function makeIncomingCallPhone(THREE, toon) {
  const g = new THREE.Group();
  const frame = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.84, 0.03), toon({ color: '#141720', shiny: 0.8 }));
  g.add(frame);

  const screen = SETS.makeCanvasPlane(THREE, 0.42, 0.76, (ctx, W, H) => {
    const grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, '#131d32'); grad.addColorStop(1, '#1e2c48');
    ctx.fillStyle = grad; ctx.fillRect(0, 0, W, H);

    ctx.fillStyle = '#9cb4d4'; ctx.font = '22px system-ui, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('11:14 PM', W / 2, 72);
    ctx.fillStyle = '#7fa6e8'; ctx.font = 'bold 24px system-ui, sans-serif';
    ctx.fillText('Incoming Call...', W / 2, 134);

    // Caller avatar
    ctx.fillStyle = 'rgba(127,166,232,0.18)'; ctx.beginPath(); ctx.arc(W / 2, 270, 96, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#d86c84'; ctx.beginPath(); ctx.arc(W / 2, 270, 68, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffffff'; ctx.font = 'bold 54px system-ui, sans-serif';
    ctx.fillText('C', W / 2, 289);

    ctx.fillStyle = '#ffffff'; ctx.font = 'bold 38px system-ui, sans-serif';
    ctx.fillText('Clara', W / 2, 420);
    ctx.fillStyle = '#9aaec8'; ctx.font = '22px system-ui, sans-serif';
    ctx.fillText('Mobile · Calling again...', W / 2, 458);

    // Decline (red) & Answer (green) buttons
    ctx.fillStyle = '#d94848'; ctx.beginPath(); ctx.arc(W * 0.28, H - 125, 44, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#38b864'; ctx.beginPath(); ctx.arc(W * 0.72, H - 125, 44, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffffff'; ctx.font = 'bold 20px system-ui, sans-serif';
    ctx.fillText('Decline', W * 0.28, H - 56);
    ctx.fillText('Answer', W * 0.72, H - 56);
  }, 512);
  screen.position.z = 0.017;
  g.add(screen);
  return g;
}

// ---------- 3D Sets & Props ----------
export const PROPS = {
  rainySalaSet: {
    make: ({ THREE, kit, toon }) => SETS.makeInteriorRoomSet(THREE, kit, toon, {
      wallCol: '#3c4b66', wainscotCol: '#2b364c', photoLabel: 'KAIBIGAN',
      timeOfDay: 'night', rainWindow: true, calendarText: 'BIYERNES',
    }),
    at: (o, f) => {
      const id = shotAt(f).id;
      o.visible = (id === 'rainy_sala_11pm' || id === 'incoming_call' || id === 'rainy_closure');
    },
  },
  cafeSet: {
    make: ({ THREE, kit, toon }) => SETS.makeCafeRestaurantSet(THREE, kit, toon, { signText: 'KAPEHAN' }),
    at: (o, f) => { o.visible = (shotAt(f).id === 'cafe_comfort'); },
  },
  wallClock: {
    make: ({ THREE, toon }) => makeWallClock11PM(THREE, toon),
    at: (o, f) => {
      const id = shotAt(f).id;
      o.visible = (id === 'rainy_sala_11pm' || id === 'rainy_closure');
      o.position.set(0.0, 2.15, -1.58);
    },
  },
  mainTable: {
    make: (kit) => table3d(kit, { w: 1.38, h: 0.78, d: 0.78 }),
    at: (o, f) => {
      const id = shotAt(f).id;
      o.visible = (id === 'rainy_sala_11pm' || id === 'cafe_comfort' || id === 'rainy_closure');
      o.position.set(0.0, 0.055, -0.78);
    },
  },
  chairL: {
    make: (kit) => chair3d(kit),
    at: (o, f) => {
      const id = shotAt(f).id;
      o.visible = (id === 'rainy_sala_11pm' || id === 'cafe_comfort');
      o.position.set(-0.52, 0.055, -1.14); o.rotation.y = 0.22;
    },
  },
  chairR: {
    make: (kit) => chair3d(kit),
    at: (o, f) => {
      o.visible = (shotAt(f).id === 'cafe_comfort');
      o.position.set(0.52, 0.055, -1.14); o.rotation.y = -0.22;
    },
  },
  cafeProps: {
    make: ({ THREE, toon }) => makeCafeProps(THREE, toon),
    at: (o, f) => {
      o.visible = (shotAt(f).id === 'cafe_comfort');
      o.position.set(0.0, 0.84, -0.78);
    },
  },
  smallPhone: {
    make: (kit) => smartphone3d(kit, { glowColor: '#c4dcff' }),
    at: (o, f) => {
      const id = shotAt(f).id;
      if (id === 'rainy_sala_11pm') {
        o.visible = true;
        const ansU = M.smooth(ramp(f, 480, 535));
        o.position.set(lerp(-0.18, -0.40, ansU), lerp(0.86, 1.34, ansU), lerp(-0.76, -1.04, ansU));
        o.rotation.set(lerp(-1.45, -0.1, ansU), 0.2, 0);
      } else if (id === 'rainy_closure') {
        o.visible = true;
        const vib = Math.sin(f * 1.6) * 0.008;
        o.position.set(-0.10 + vib, 0.86, -0.76); o.rotation.set(-1.45, 0.15, 0);
      } else {
        o.visible = false;
      }
    },
  },
  incomingPhone: {
    make: ({ THREE, toon }) => makeIncomingCallPhone(THREE, toon),
    at: (o, f) => {
      o.visible = (shotAt(f).id === 'incoming_call');
      const vib = Math.sin(f * 1.8) * 0.006;
      o.position.set(vib, 1.24, -0.35);
    },
  },
};

// ---------- Focus Camera (exact word frames) ----------
const walkKantoAt = (f) => {
  const u = clamp((f - WALK_GIRL_KANTO.f0) / (WALK_GIRL_KANTO.f1 - WALK_GIRL_KANTO.f0), 0, 1);
  return [lerp(WALK_GIRL_KANTO.from[0], WALK_GIRL_KANTO.to[0], u) + 0.25, 1.15, -0.80];
};

export const FOCUS = focusCam([
  // Scene 1: Rainy 11 PM Sala
  { f: 0,    scene: 'rainy_sala_11pm', at: [-0.25, 1.25, -0.95], size: 3.8, az: 4, el: 8 },
  { f: 121,  at: [-0.45, 1.20, -1.05], size: 2.6, az: 8, el: 7, say: 'tinatawagan' },
  { f: 354,  at: [-0.25, 1.50, -1.25], size: 3.4, az: 2, el: 6, say: 'Alas-onse' },
  { f: 414,  at: [-0.75, 1.45, -1.25], size: 3.2, az: 6, el: 6, say: 'umuulan' },
  { f: 553,  at: [-0.48, 1.26, -1.05], size: 2.3, az: 10, el: 7, say: 'tawag' },

  // Scene 2: Warm Cafe Comfort
  { f: 586,  scene: 'cafe_comfort', at: [0.0, 1.25, -0.90], size: 3.8, az: 0, el: 8 },
  { f: 733,  at: [0.0, 1.28, -0.95], size: 3.4, az: -4, el: 7, say: 'kapihan' },
  { f: 882,  at: [0.46, 1.26, -1.08], size: 2.2, az: -10, el: 7, say: 'Salamat' },
  { f: 1141, at: [-0.48, 1.26, -1.08], size: 2.1, az: 10, el: 7, say: 'sana' },

  // Scene 3: Sunny Barrio Kanto Next Day
  { f: 1206, scene: 'kanto_nextday', at: [-0.8, 1.25, -1.2], size: 4.8, az: 8, el: 9 },
  { f: 1285, at: walkKantoAt, size: 3.8, az: 6, el: 8, say: 'kanto' },
  { f: 1364, at: walkKantoAt, size: 3.3, az: 4, el: 8, say: 'kamay' },
  { f: 1426, at: walkKantoAt, size: 3.6, az: 6, el: 8, say: 'lumingon' },

  // Scene 4: Rainy Night Window + Ringing Incoming Call Phone
  { f: 1466, scene: 'incoming_call', at: [0.0, 1.24, -0.35], size: 1.05, az: 0, el: 2 },
  { f: 1551, at: [0.0, 1.22, -0.35], size: 0.96, az: 0, el: 2, say: 'bintana' },
  { f: 1639, at: [0.0, 1.18, -0.35], size: 0.90, az: 0, el: 2, say: 'cellphone' },

  // Scene 5: Rainy Closure
  { f: 1681, scene: 'rainy_closure', at: [-0.55, 1.32, -1.05], size: 2.6, az: 6, el: 7 },
  { f: 1865, at: [-0.45, 1.28, -1.05], size: 3.6, az: 4, el: 8, say: 'tahanan' },
], { total: TOTAL });

export const camAt = FOCUS.cam3d;
export const dofAt = FOCUS.dof;
export const worldAt = (f) => ({
  wind: shotAt(f).id === 'kanto_nextday' ? 0.45 : 0.2,
  gust: 0, rain: 0, doorOpen: 0.2, winOpen: 0.8, shutterOpen: 0.85, lightsOn: 0,
  jeep: { x: -45, z: 0.6, dist: 0, engine: 0 },
});

// ---------- Actors ----------
let tracks = null;
function getTracks(T) {
  if (tracks) return tracks;
  tracks = {
    boy: T.faceTrack([
      { f: 0,    mix: { worry: 0.35, tender: 0.45 } },
      { f: 586,  mix: { joy: 0.55, tender: 0.55 } },
      { f: 1050, mix: { tender: 0.6, longing: 0.45, sadness: 0.2 } },
      { f: 1206, mix: { longing: 0.55, sadness: 0.45 } },
      { f: 1681, mix: { tired: 0.4, sadness: 0.45, tender: 0.3 } },
    ], { seed: 401 }),
    girl: T.faceTrack([
      { f: 586,  mix: { sadness: 0.55, tender: 0.3 } },
      { f: 770,  mix: { relief: 0.5, smile: 0.6, tender: 0.4 } },
      { f: 1206, mix: { joy: 0.85, kilig: 0.4 } },
    ], { seed: 402 }),
    bf: T.faceTrack([
      { f: 1206, mix: { joy: 0.75, smug: 0.25 } },
    ], { seed: 403 }),
  };
  return tracks;
}

function makeActor(who, key, x, y, z, s, seed, pose, fl, lipData, T, extra = {}) {
  return {
    key: `${key}-${Math.floor(pose?.f ?? 0)}`,
    fresh: true,
    x, y, z, s,
    draw: (p, ctx) => {
      const o = T.withFace({ seed, pose, ...extra, ...ctx }, fl);
      if (lipData) o.face = talk(o.face, lipData);
      T.romanFront(p, who, o);
    },
  };
}

export const actorsAt = (f, T) => {
  const tr = getTracks(T);
  const id = shotAt(f).id;
  const out = [];

  if (id === 'rainy_sala_11pm') {
    const pBoy = T.pose('sit', { f, seed: 401, seatY: 0.44, yaw: 16, L: 'lap', R: f >= 475 ? 'cheek' : 'reach' });
    out.push(makeActor('binata', 'boy', -0.52, 0.055, -1.10, 1.0, 401, pBoy, tr.boy(f), null, T, { lightDir: [0.2, 0.4, 0.9] }));
    return out;
  }

  if (id === 'cafe_comfort') {
    const pBoy = T.pose('sit', { f, seed: 401, seatY: 0.44, yaw: 26, L: 'lap', R: f < 820 ? 'wave' : 'belly', wv: f * 0.14 });
    const pGirl = T.pose('sit', { f, seed: 402, seatY: 0.44, yaw: -26, L: f < 770 ? 'cheek' : 'lap', R: 'belly' });
    out.push(makeActor('binata', 'boy', -0.52, 0.055, -1.10, 1.0, 401, pBoy, tr.boy(f), null, T));
    out.push(makeActor('dalaga', 'girl', 0.52, 0.055, -1.10, 0.96, 402, pGirl, tr.girl(f), LIPS.girl?.[f], T));
    return out;
  }

  if (id === 'kanto_nextday') {
    // Boy standing quietly watching from the side of the road
    const pBoy = T.pose('stand', { f, seed: 401, yaw: 12, L: 'hang', R: 'cross' });
    out.push(makeActor('binata', 'boy', -1.8, 0, -2.8, 0.98, 401, pBoy, tr.boy(f), null, T));
    // Girl & Boyfriend walking happily past without looking back!
    const wg = T.walkPath(f, WALK_GIRL_KANTO);
    const wb = T.walkPath(f, WALK_BF_KANTO);
    out.push(makeActor('dalaga', 'girl', wg.x, wg.y, wg.z, 0.96, 402, wg.pose, tr.girl(f), null, T));
    out.push(makeActor('kuyaJun', 'bf', wb.x, wb.y, wb.z, 1.0, 403, wb.pose, tr.bf(f), null, T));
    return out;
  }

  if (id === 'rainy_closure') {
    const pBoy = T.pose('lean', { f, seed: 401, dir: -1, yaw: -22, L: 'cross', R: 'cross' });
    out.push(makeActor('binata', 'boy', -0.78, 0.055, -1.15, 1.0, 401, pBoy, tr.boy(f), null, T, { lightDir: [-0.4, 0.5, 0.8] }));
    return out;
  }
  return out;
};

export const fxAt = () => [];

// ---------- Real Recorded Sound Effects (soft wind 0.05!) ----------
export const EVENTS = [
  { f: 0,    sound: 'rain', kind: 'bed', end: 585, gain: 0.42, what: 'ulan sa labas ng bintana ng 11 PM' },
  { f: 485,  sound: 'mouse_click', gain: 0.45, what: 'pagsagot sa tawag sa cellphone' },
  { f: 800,  sound: 'laughing', gain: 0.32, what: 'mahinang ngiti at tawa sa kapihan' },
  { f: 1206, sound: 'chirping_birds', kind: 'bed', end: 1465, gain: 0.38, what: 'maliwanag na umaga sa kanto' },
  ...stepFrames(WALK_GIRL_KANTO).map((f, i) => ({ f, sound: 'footsteps', nth: i, dur: 0.25, gain: 0.42, what: 'masayang lakad sa kanto' })),
  { f: 1466, sound: 'rain', kind: 'bed', end: 1885, gain: 0.40, what: 'ulan ulit sa bintana kinagabihan' },
  { f: 1592, sound: 'clock_alarm', dur: 0.9, gain: 0.35, what: 'pag-ring ng cellphone sa mesa' },
  { f: 1681, sound: 'wind', kind: 'bed', end: 1885, gain: 0.05, what: 'napakahinang hangin ng gabi' },
];
