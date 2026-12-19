// Reusable 3D Filipino Location Sets (sets3d.js)
// Import inside web/story.js: import * as SETS from './sets3d.js';
// Every set places its floor at y = 0.055 (above the barangay asphalt road) and encloses the camera
// so non-street narration scenes (school, hospital, indoor house, kitchen, wedding, farm) look 100% authentic.

export function makeCanvasPlane(THREE, w, h, drawFn, cw = 512) {
  const cv = document.createElement('canvas');
  cv.width = cw;
  cv.height = Math.max(64, Math.round(cw * (h / w)));
  const ctx = cv.getContext('2d');
  drawFn(ctx, cv.width, cv.height);
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex }));
}

// 1. Filipino Public School Classroom (Silid-Aralan)
export function makeClassroomSet(THREE, kit, toon, {
  title = 'CAREER DAY — BIYERNES',
  subtitle = 'Ano ang pangarap mo?',
  list = '• Doktor   • Nurse   • Engineer',
} = {}) {
  const g = new THREE.Group();
  const floor = makeCanvasPlane(THREE, 10, 8, (ctx, W, H) => {
    ctx.fillStyle = '#d9ccb6'; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = 'rgba(130,115,92,0.35)'; ctx.lineWidth = 2;
    for (let i = 0; i <= 16; i++) {
      ctx.beginPath(); ctx.moveTo(i * W / 16, 0); ctx.lineTo(i * W / 16, H); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, i * H / 16); ctx.lineTo(W, i * H / 16); ctx.stroke();
    }
  });
  floor.rotation.x = -Math.PI / 2; floor.position.set(0, 0.055, -0.2); g.add(floor);

  const backWall = makeCanvasPlane(THREE, 10, 4.4, (ctx, W, H) => {
    ctx.fillStyle = '#f3ebd8'; ctx.fillRect(0, 0, W, H * 0.62);
    ctx.fillStyle = '#97b59a'; ctx.fillRect(0, H * 0.62, W, H * 0.38);
    ctx.fillStyle = '#6c5238'; ctx.fillRect(0, H * 0.61, W, 12);
  });
  backWall.position.set(0, 2.2, -1.65); g.add(backWall);

  const sideMat = toon({ color: '#ede3cc' });
  const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.12, 4.4, 7.0), sideMat);
  leftWall.position.set(-4.2, 2.2, 0.6); g.add(leftWall);
  const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.12, 4.4, 7.0), sideMat);
  rightWall.position.set(4.2, 2.2, 0.6); g.add(rightWall);

  const boardFrame = new THREE.Mesh(kit.tbox(2.74, 1.24, 0.06, 1), kit.mat.beam());
  boardFrame.position.set(0, 1.72, -1.60); g.add(boardFrame);
  const board = makeCanvasPlane(THREE, 2.60, 1.10, (ctx, W, H) => {
    ctx.fillStyle = '#254a36'; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(255,255,255,0.06)'; ctx.fillRect(24, 18, W - 48, H - 36);
    ctx.fillStyle = '#f5f2e6'; ctx.textAlign = 'center';
    ctx.font = 'bold 34px "Comic Sans MS", cursive, sans-serif';
    ctx.fillText(title, W / 2, 64);
    ctx.strokeStyle = 'rgba(255,245,200,0.65)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(80, 78); ctx.lineTo(W - 80, 78); ctx.stroke();
    ctx.fillStyle = '#ffe58f'; ctx.font = 'italic 26px "Comic Sans MS", cursive, sans-serif';
    ctx.fillText(subtitle, W / 2, 124);
    ctx.fillStyle = '#e8f0e8'; ctx.font = '21px "Comic Sans MS", cursive, sans-serif';
    ctx.fillText(list, W / 2, 170);
  });
  board.position.set(0, 1.72, -1.56); g.add(board);
  const ledge = new THREE.Mesh(kit.tbox(2.74, 0.06, 0.14, 1), kit.mat.beam());
  ledge.position.set(0, 1.10, -1.55); g.add(ledge);

  // Philippine Flag (shifted clear of chalkboard text)
  const fBase = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 0.06, 14), kit.mat.beam());
  fBase.position.set(-1.95, 0.06, -1.35); g.add(fBase);
  const fPole = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 2.2, 10), kit.mat.beam());
  fPole.position.set(-1.95, 1.16, -1.35); g.add(fPole);
  const phFlag = makeCanvasPlane(THREE, 0.62, 0.35, (ctx, W, H) => {
    ctx.fillStyle = '#0038a8'; ctx.fillRect(0, 0, W, H / 2);
    ctx.fillStyle = '#ce1126'; ctx.fillRect(0, H / 2, W, H / 2);
    ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(W * 0.42, H / 2); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#fcd116'; ctx.beginPath(); ctx.arc(W * 0.15, H / 2, H * 0.16, 0, Math.PI * 2); ctx.fill();
  });
  phFlag.position.set(-1.62, 1.98, -1.34); g.add(phFlag);
  return g;
}

// 2. Filipino Public School Campus & Covered Court (Paaralan / Quadrangle)
export function makeSchoolCampusSet(THREE, kit, toon, {
  schoolName = 'MABABANG PAARALAN NG SAN ISIDRO',
} = {}) {
  const g = new THREE.Group();
  const court = makeCanvasPlane(THREE, 14, 10, (ctx, W, H) => {
    ctx.fillStyle = '#cfc8bc'; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = '#2b558c'; ctx.lineWidth = 6; ctx.strokeRect(36, 36, W - 72, H - 72);
    ctx.strokeStyle = 'rgba(242,193,78,0.75)'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(W / 2, H * 0.65, 72, 0, Math.PI * 2); ctx.stroke();
  });
  court.rotation.x = -Math.PI / 2; court.position.set(0, 0.055, 0.2); g.add(court);

  const bldg = makeCanvasPlane(THREE, 12.5, 4.4, (ctx, W, H) => {
    ctx.fillStyle = '#f4ecd8'; ctx.fillRect(0, 0, W, H * 0.66);
    ctx.fillStyle = '#5a8ab5'; ctx.fillRect(0, H * 0.66, W, H * 0.34);
    ctx.fillStyle = '#365b80'; ctx.fillRect(0, H * 0.65, W, 6);
    ctx.fillStyle = '#2e6b46'; ctx.fillRect(0, 0, W, H * 0.16);
    ctx.fillStyle = '#1e4a30'; ctx.fillRect(0, H * 0.15, W, 5);
    ctx.fillStyle = '#1f3e6e'; ctx.fillRect(W * 0.20, H * 0.18, W * 0.60, H * 0.13);
    ctx.strokeStyle = '#f2c14e'; ctx.lineWidth = 3; ctx.strokeRect(W * 0.20 + 3, H * 0.18 + 3, W * 0.60 - 6, H * 0.13 - 6);
    ctx.fillStyle = '#fff9e8'; ctx.font = 'bold 14px system-ui, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(schoolName, W / 2, H * 0.265);
    for (const wx of [0.08, 0.22, 0.36, 0.54, 0.68, 0.82]) {
      ctx.fillStyle = '#5c4028'; ctx.fillRect(W * wx, H * 0.36, W * 0.10, H * 0.24);
      ctx.fillStyle = '#a8cce0'; ctx.fillRect(W * wx + 4, H * 0.36 + 4, W * 0.10 - 8, H * 0.24 - 8);
      ctx.strokeStyle = 'rgba(255,255,255,0.6)'; ctx.lineWidth = 1.5;
      for (let j = 1; j < 6; j++) {
        const ly = H * 0.36 + j * (H * 0.24) / 6;
        ctx.beginPath(); ctx.moveTo(W * wx + 4, ly); ctx.lineTo(W * wx + W * 0.10 - 4, ly); ctx.stroke();
      }
    }
  });
  bldg.position.set(0, 2.2, -2.35); g.add(bldg);

  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.04, 3.6, 10), toon({ color: '#dce2e8', shiny: 0.7 }));
  pole.position.set(2.35, 1.8, -1.65); g.add(pole);
  const flag = makeCanvasPlane(THREE, 0.92, 0.50, (ctx, W, H) => {
    ctx.fillStyle = '#0038a8'; ctx.fillRect(0, 0, W, H / 2);
    ctx.fillStyle = '#ce1126'; ctx.fillRect(0, H / 2, W, H / 2);
    ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(W * 0.42, H / 2); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#fcd116'; ctx.beginPath(); ctx.arc(W * 0.15, H / 2, H * 0.16, 0, Math.PI * 2); ctx.fill();
  });
  flag.position.set(2.82, 3.25, -1.64); g.add(flag);

  const colors = ['#e63946', '#f4a261', '#2a9d8f', '#264653', '#e9c46a', '#457b9d'];
  for (let i = 0; i < 12; i++) {
    const bx = -2.2 + i * 0.40;
    const tri = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.24, 3), toon({ color: colors[i % colors.length] }));
    tri.rotation.z = Math.PI;
    tri.position.set(bx, 3.05 - 0.12 * Math.sin((i / 11) * Math.PI), -1.42);
    g.add(tri);
  }
  return g;
}

// 3. Filipino Hospital / ER Room (Ospital / Ward — with ECG monitor, window, curtain, bedside table & flowers)
export function makeHospitalRoomSet(THREE, kit, toon, { roomLabel = 'EMERGENCY WARD', night = false } = {}) {
  const g = new THREE.Group();
  const floor = makeCanvasPlane(THREE, 10, 8, (ctx, W, H) => {
    ctx.fillStyle = '#dde6eb'; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = 'rgba(130,155,170,0.35)'; ctx.lineWidth = 2;
    for (let i = 0; i <= 14; i++) {
      ctx.beginPath(); ctx.moveTo(i * W / 14, 0); ctx.lineTo(i * W / 14, H); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, i * H / 14); ctx.lineTo(W, i * H / 14); ctx.stroke();
    }
  });
  floor.rotation.x = -Math.PI / 2; floor.position.set(0, 0.055, -0.2); g.add(floor);

  const backWall = makeCanvasPlane(THREE, 10, 4.4, (ctx, W, H) => {
    ctx.fillStyle = '#f2f7fa'; ctx.fillRect(0, 0, W, H * 0.64);
    ctx.fillStyle = '#a8cedb'; ctx.fillRect(0, H * 0.64, W, H * 0.36);
    // Window on left
    ctx.fillStyle = '#5c7285'; ctx.fillRect(W * 0.08, H * 0.14, W * 0.16, H * 0.34);
    ctx.fillStyle = night ? '#152238' : '#b4dcf2'; ctx.fillRect(W * 0.09, H * 0.16, W * 0.14, H * 0.30);
    // Sign + Red cross
    ctx.fillStyle = '#2c6c8a'; ctx.fillRect(W * 0.32, H * 0.14, W * 0.36, H * 0.11);
    ctx.fillStyle = '#ffffff'; ctx.font = 'bold 20px system-ui, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(roomLabel, W / 2, H * 0.215);
    ctx.fillStyle = '#d63e3e';
    ctx.fillRect(W * 0.27 - 7, H * 0.15, 14, 38);
    ctx.fillRect(W * 0.27 - 19, H * 0.15 + 12, 38, 14);
    // Heart-rate ECG monitor screen on right
    ctx.fillStyle = '#1a2430'; ctx.fillRect(W * 0.72, H * 0.22, W * 0.18, H * 0.22);
    ctx.strokeStyle = '#3ef28a'; ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(W * 0.73, H * 0.33); ctx.lineTo(W * 0.77, H * 0.33);
    ctx.lineTo(W * 0.79, H * 0.26); ctx.lineTo(W * 0.81, H * 0.39);
    ctx.lineTo(W * 0.83, H * 0.33); ctx.lineTo(W * 0.89, H * 0.33);
    ctx.stroke();
    ctx.fillStyle = '#3ef28a'; ctx.font = 'bold 14px monospace'; ctx.textAlign = 'right';
    ctx.fillText('78 BPM', W * 0.89, H * 0.26);
  });
  backWall.position.set(0, 2.2, -1.65); g.add(backWall);

  const bed = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.42, 0.95), toon({ color: '#eef4f8' }));
  bed.position.set(-0.2, 0.52, -1.05); g.add(bed);
  const blanket = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.44, 0.97), toon({ color: '#7cb5d1' }));
  blanket.position.set(0.12, 0.53, -1.05); g.add(blanket);
  const ivPole = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.022, 2.0, 8), toon({ color: '#c4cdd4', shiny: 0.8 }));
  ivPole.position.set(0.95, 1.05, -1.10); g.add(ivPole);
  const ivBag = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.22, 0.06), toon({ color: '#e6f7ff', shiny: 0.6 }));
  ivBag.position.set(0.86, 1.85, -1.10); g.add(ivBag);
  const sideTable = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.65, 0.40), toon({ color: '#d8e4ec' }));
  sideTable.position.set(-1.38, 0.38, -1.15); g.add(sideTable);
  return g;
}

// 4. Filipino Home Interior / Sala / Dining Room (Loob ng Bahay — time/weather window, curtains, shelf, calendar & framed photo)
export function makeInteriorRoomSet(THREE, kit, toon, {
  wallCol = '#f2e5cf',
  wainscotCol = '#b88f64',
  photoLabel = 'PAMILYA',
  timeOfDay = 'morning', // 'dawn' | 'morning' | 'dusk' | 'night'
  rainWindow = false,
  calendarText = '',
} = {}) {
  const g = new THREE.Group();
  const floor = makeCanvasPlane(THREE, 10, 8, (ctx, W, H) => {
    ctx.fillStyle = '#8c623d'; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = 'rgba(56,36,18,0.45)'; ctx.lineWidth = 3;
    for (let i = 0; i <= 16; i++) { ctx.beginPath(); ctx.moveTo(0, i * H / 16); ctx.lineTo(W, i * H / 16); ctx.stroke(); }
  });
  floor.rotation.x = -Math.PI / 2; floor.position.set(0, 0.055, -0.2); g.add(floor);

  const skyCols = {
    dawn: ['#2a3c66', '#e8a278'],
    morning: ['#6bb2e8', '#d8effc'],
    dusk: ['#4a4c78', '#f2a26c'],
    night: ['#0e182c', '#203252'],
  }[timeOfDay] || ['#6bb2e8', '#d8effc'];

  const backWall = makeCanvasPlane(THREE, 10, 4.4, (ctx, W, H) => {
    ctx.fillStyle = wallCol; ctx.fillRect(0, 0, W, H * 0.64);
    ctx.fillStyle = wainscotCol; ctx.fillRect(0, H * 0.64, W, H * 0.36);
    ctx.fillStyle = '#5c3c22'; ctx.fillRect(0, H * 0.63, W, 10);

    // Story-connected window on left showing exact time of day & rain!
    const wx = W * 0.12, wy = H * 0.16, ww = W * 0.20, wh = H * 0.36;
    const wg = ctx.createLinearGradient(0, wy, 0, wy + wh);
    wg.addColorStop(0, skyCols[0]); wg.addColorStop(1, skyCols[1]);
    ctx.fillStyle = wg; ctx.fillRect(wx, wy, ww, wh);
    if (timeOfDay === 'night') {
      ctx.fillStyle = '#e6f0ff'; ctx.beginPath(); ctx.arc(wx + ww * 0.72, wy + wh * 0.28, 10, 0, Math.PI * 2); ctx.fill();
    }
    if (rainWindow) {
      ctx.strokeStyle = 'rgba(210,232,255,0.55)'; ctx.lineWidth = 2;
      for (let i = 0; i < 14; i++) {
        const rx = wx + 8 + ((i * 29) % (ww - 16)), ry = wy + 8 + ((i * 37) % (wh - 28));
        ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx - 4, ry + 18); ctx.stroke();
      }
    }
    ctx.strokeStyle = '#5c3c22'; ctx.lineWidth = 6; ctx.strokeRect(wx, wy, ww, wh);
    ctx.beginPath(); ctx.moveTo(wx + ww / 2, wy); ctx.lineTo(wx + ww / 2, wy + wh);
    ctx.moveTo(wx, wy + wh / 2); ctx.lineTo(wx + ww, wy + wh / 2); ctx.stroke();
    // Soft curtains framing the window
    ctx.fillStyle = '#d9cbb2';
    ctx.fillRect(wx - 10, wy - 4, 18, wh + 14);
    ctx.fillRect(wx + ww - 8, wy - 4, 18, wh + 14);

    // Framed family/story photo in center
    ctx.fillStyle = '#5c3c22'; ctx.fillRect(W * 0.42, H * 0.20, W * 0.16, H * 0.24);
    ctx.fillStyle = '#fff9eb'; ctx.fillRect(W * 0.43, H * 0.22, W * 0.14, H * 0.20);
    ctx.fillStyle = '#7a5a3a'; ctx.font = 'bold 14px Georgia, serif'; ctx.textAlign = 'center';
    ctx.fillText(photoLabel, W / 2, H * 0.34);

    // Wall calendar on right (if story mentions a date/anniversary/day)
    if (calendarText) {
      ctx.fillStyle = '#c83e3e'; ctx.fillRect(W * 0.72, H * 0.18, W * 0.12, H * 0.06);
      ctx.fillStyle = '#fffdf8'; ctx.fillRect(W * 0.72, H * 0.24, W * 0.12, H * 0.18);
      ctx.strokeStyle = '#5c3c22'; ctx.lineWidth = 2; ctx.strokeRect(W * 0.72, H * 0.18, W * 0.12, H * 0.24);
      ctx.fillStyle = '#332820'; ctx.font = 'bold 14px system-ui, sans-serif';
      ctx.fillText(calendarText, W * 0.78, H * 0.35);
    }
  });
  backWall.position.set(0, 2.2, -1.65); g.add(backWall);

  // Wall shelf on right with potted plant
  const shelf = new THREE.Mesh(kit.tbox(0.85, 0.05, 0.24, 1), kit.mat.beam());
  shelf.position.set(1.35, 1.55, -1.52); g.add(shelf);
  const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.06, 0.12, 10), toon({ color: '#b55d3c' }));
  pot.position.set(1.25, 1.64, -1.50); g.add(pot);
  const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 8), toon({ color: '#4c8c42' }));
  leaf.position.set(1.25, 1.76, -1.50); g.add(leaf);
  return g;
}

// 5. Filipino Kitchen / Bakery / Restaurant (Kusina / Panaderya — shelves, bread trays/hanging pans, window & counter)
export function makeKitchenBakerySet(THREE, kit, toon, { signText = 'KUSINA', isBakery = false } = {}) {
  const g = new THREE.Group();
  const floor = makeCanvasPlane(THREE, 10, 8, (ctx, W, H) => {
    const s = W / 12;
    for (let y = 0; y < 12; y++) for (let x = 0; x < 12; x++) {
      ctx.fillStyle = (x + y) % 2 ? '#e6ded0' : '#c9bca8';
      ctx.fillRect(x * s, y * s, s, s);
    }
  });
  floor.rotation.x = -Math.PI / 2; floor.position.set(0, 0.055, -0.2); g.add(floor);

  const backWall = makeCanvasPlane(THREE, 10, 4.4, (ctx, W, H) => {
    ctx.fillStyle = '#fff5e4'; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = 'rgba(180,155,130,0.35)'; ctx.lineWidth = 2;
    for (let i = 0; i <= 20; i++) {
      ctx.beginPath(); ctx.moveTo(i * W / 20, H * 0.4); ctx.lineTo(i * W / 20, H); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, H * 0.4 + i * 16); ctx.lineTo(W, H * 0.4 + i * 16); ctx.stroke();
    }
    ctx.fillStyle = '#7c4a2d'; ctx.fillRect(W * 0.34, H * 0.14, W * 0.32, H * 0.12);
    ctx.fillStyle = '#fff6e0'; ctx.font = 'bold 20px Georgia, serif'; ctx.textAlign = 'center';
    ctx.fillText(signText, W / 2, H * 0.22);

    // Kitchen shelves / bakery bread racks on sides
    ctx.fillStyle = '#6c482c';
    ctx.fillRect(W * 0.10, H * 0.32, W * 0.20, 8);
    ctx.fillRect(W * 0.70, H * 0.32, W * 0.20, 8);
    if (isBakery || signText.toUpperCase().includes('PANADERYA')) {
      // Warm bread loaves on wooden rack
      ctx.fillStyle = '#d89242';
      for (let i = 0; i < 4; i++) {
        ctx.beginPath(); ctx.ellipse(W * (0.13 + i * 0.045), H * 0.30, 12, 8, 0, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(W * (0.73 + i * 0.045), H * 0.30, 12, 8, 0, 0, Math.PI * 2); ctx.fill();
      }
    } else {
      // Hanging kitchen pans & spice jars
      ctx.fillStyle = '#4a525e';
      for (const px of [0.15, 0.23]) {
        ctx.fillRect(W * px - 2, H * 0.32, 4, 24);
        ctx.beginPath(); ctx.arc(W * px, H * 0.32 + 34, 14, 0, Math.PI * 2); ctx.fill();
      }
      for (const [jx, col] of [[0.74, '#d85c4a'], [0.79, '#e6b84c'], [0.84, '#6aa85c']]) {
        ctx.fillStyle = col; ctx.fillRect(W * jx, H * 0.26, 16, 22);
      }
    }
  });
  backWall.position.set(0, 2.2, -1.65); g.add(backWall);

  const counter = new THREE.Mesh(kit.tbox(3.4, 0.85, 0.72, 1), toon({ color: '#d8dee3', shiny: 0.7 }));
  counter.position.set(0, 0.48, -1.15); g.add(counter);
  return g;
}

// 6. Wedding Church / Reception Venue (Simbahan / Kasal)
export function makeWeddingVenueSet(THREE, kit, toon, { coupleText = 'CONGRATULATIONS' } = {}) {
  const g = new THREE.Group();
  const floor = makeCanvasPlane(THREE, 12, 9, (ctx, W, H) => {
    ctx.fillStyle = '#efe9dc'; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#b83b4a'; ctx.fillRect(W * 0.40, 0, W * 0.20, H);
    ctx.fillStyle = '#e8c468'; ctx.fillRect(W * 0.39, 0, 6, H); ctx.fillRect(W * 0.60, 0, 6, H);
  });
  floor.rotation.x = -Math.PI / 2; floor.position.set(0, 0.055, 0.0); g.add(floor);

  const backdrop = makeCanvasPlane(THREE, 10, 4.4, (ctx, W, H) => {
    ctx.fillStyle = '#f8f2e6'; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = '#d9b15f'; ctx.lineWidth = 10; ctx.strokeRect(20, 20, W - 40, H - 40);
    ctx.fillStyle = '#c9a050'; ctx.font = 'bold 26px Georgia, serif'; ctx.textAlign = 'center';
    ctx.fillText(coupleText, W / 2, H * 0.25);
  });
  backdrop.position.set(0, 2.2, -2.0); g.add(backdrop);

  const arch = new THREE.Mesh(new THREE.TorusGeometry(1.35, 0.14, 10, 28, Math.PI), toon({ color: '#f5dce0' }));
  arch.position.set(0, 1.35, -1.65); g.add(arch);
  return g;
}

// 7. Rural Rice Farm / Bukid (Palayan)
export function makeFarmFieldSet(THREE, kit, toon) {
  const g = new THREE.Group();
  const paddy = makeCanvasPlane(THREE, 16, 12, (ctx, W, H) => {
    ctx.fillStyle = '#7ba145'; ctx.fillRect(0, 0, W, H);
    // Warm dirt pilapil path across the center
    ctx.fillStyle = '#a38256'; ctx.fillRect(0, H * 0.42, W, H * 0.18);
    ctx.strokeStyle = '#5e8030'; ctx.lineWidth = 4;
    for (let i = 0; i < 24; i++) {
      ctx.beginPath(); ctx.moveTo(0, i * H / 24); ctx.lineTo(W, i * H / 24); ctx.stroke();
    }
  });
  paddy.rotation.x = -Math.PI / 2; paddy.position.set(0, 0.055, 0.0); g.add(paddy);
  return g;
}

// 8. Cozy Filipino Bedroom (Kuwarto — moonlit window, framed mirror, wooden bed, nightstand & lamp)
export function makeBedroomSet(THREE, kit, toon, { night = true } = {}) {
  const g = new THREE.Group();
  const floor = makeCanvasPlane(THREE, 10, 8, (ctx, W, H) => {
    ctx.fillStyle = night ? '#4e3c30' : '#7c5a3e'; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = 'rgba(30,22,16,0.45)'; ctx.lineWidth = 3;
    for (let i = 0; i <= 16; i++) { ctx.beginPath(); ctx.moveTo(0, i * H / 16); ctx.lineTo(W, i * H / 16); ctx.stroke(); }
  });
  floor.rotation.x = -Math.PI / 2; floor.position.set(0, 0.055, -0.2); g.add(floor);

  const backWall = makeCanvasPlane(THREE, 10, 4.4, (ctx, W, H) => {
    ctx.fillStyle = night ? '#33425c' : '#e8dec8'; ctx.fillRect(0, 0, W, H * 0.68);
    ctx.fillStyle = night ? '#253146' : '#c6b496'; ctx.fillRect(0, H * 0.68, W, H * 0.32);
    ctx.fillStyle = night ? '#1b2435' : '#806448'; ctx.fillRect(0, H * 0.67, W, 10);
    // Window on left
    ctx.fillStyle = night ? '#1a2234' : '#5e442c'; ctx.fillRect(W * 0.12, H * 0.15, W * 0.22, H * 0.36);
    ctx.fillStyle = night ? '#101a2e' : '#a8d0ee'; ctx.fillRect(W * 0.13, H * 0.17, W * 0.20, H * 0.32);
    if (night) {
      ctx.fillStyle = 'rgba(210,230,255,0.18)'; ctx.beginPath(); ctx.arc(W * 0.27, H * 0.25, 28, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#e6f0ff'; ctx.beginPath(); ctx.arc(W * 0.27, H * 0.25, 13, 0, Math.PI * 2); ctx.fill();
      for (const [sx, sy] of [[0.16, 0.23], [0.20, 0.33], [0.29, 0.39], [0.18, 0.42]]) {
        ctx.beginPath(); ctx.arc(W * sx, H * sy, 2.5, 0, Math.PI * 2); ctx.fill();
      }
    }
    ctx.strokeStyle = night ? '#3c4a62' : '#5e442c'; ctx.lineWidth = 6;
    ctx.strokeRect(W * 0.12, H * 0.15, W * 0.22, H * 0.36);
    ctx.beginPath();
    ctx.moveTo(W * 0.23, H * 0.15); ctx.lineTo(W * 0.23, H * 0.51);
    ctx.moveTo(W * 0.12, H * 0.33); ctx.lineTo(W * 0.34, H * 0.33);
    ctx.stroke();
    // Framed wall mirror
    ctx.fillStyle = '#6b4c32'; ctx.fillRect(W * 0.41, H * 0.17, W * 0.14, H * 0.34);
    const mGrad = ctx.createLinearGradient(W * 0.42, H * 0.19, W * 0.54, H * 0.49);
    mGrad.addColorStop(0, '#9cb4d4'); mGrad.addColorStop(0.5, '#c6d8ee'); mGrad.addColorStop(1, '#7a92b4');
    ctx.fillStyle = mGrad; ctx.fillRect(W * 0.42, H * 0.19, W * 0.12, H * 0.30);
  });
  backWall.position.set(0, 2.2, -1.65); g.add(backWall);

  const sideMat = toon({ color: night ? '#2b384e' : '#dfd4be' });
  const lw = new THREE.Mesh(new THREE.BoxGeometry(0.12, 4.4, 7.0), sideMat); lw.position.set(-4.0, 2.2, 0.6); g.add(lw);
  const rw = new THREE.Mesh(new THREE.BoxGeometry(0.12, 4.4, 7.0), sideMat); rw.position.set(4.0, 2.2, 0.6); g.add(rw);

  const headboard = new THREE.Mesh(kit.tbox(1.95, 1.05, 0.10, 1), kit.mat.beam());
  headboard.position.set(0.0, 0.62, -1.48); g.add(headboard);
  const mattress = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.38, 1.45), toon({ color: '#c8d2e2' }));
  mattress.position.set(0.0, 0.26, -0.78); g.add(mattress);
  const blanket = new THREE.Mesh(new THREE.BoxGeometry(1.88, 0.32, 0.92), toon({ color: '#4c668a' }));
  blanket.position.set(0.0, 0.29, -0.52); g.add(blanket);
  for (const px of [-0.42, 0.38]) {
    const pillow = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.14, 0.34), toon({ color: '#e6ecf5' }));
    pillow.position.set(px, 0.52, -1.24); g.add(pillow);
  }
  const stand = new THREE.Mesh(kit.tbox(0.46, 0.52, 0.42, 1), kit.mat.planks());
  stand.position.set(1.26, 0.32, -1.28); g.add(stand);
  const lampBase = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.16, 10), toon({ color: '#8a6c4c' }));
  lampBase.position.set(1.26, 0.66, -1.32); g.add(lampBase);
  const lampShade = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.14, 0.18, 12), toon({ color: '#d8cfb8' }));
  lampShade.position.set(1.26, 0.82, -1.32); g.add(lampShade);
  return g;
}

// 9. Office / Workplace Room (Opisina — skyline window, desk, glowing laptop, folders, warm desk lamp)
export function makeOfficeSet(THREE, kit, toon) {
  const g = new THREE.Group();
  const floor = makeCanvasPlane(THREE, 10, 8, (ctx, W, H) => {
    ctx.fillStyle = '#5c6470'; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = 'rgba(30,36,46,0.35)'; ctx.lineWidth = 2;
    for (let i = 0; i <= 14; i++) {
      ctx.beginPath(); ctx.moveTo(i * W / 14, 0); ctx.lineTo(i * W / 14, H); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, i * H / 14); ctx.lineTo(W, i * H / 14); ctx.stroke();
    }
  });
  floor.rotation.x = -Math.PI / 2; floor.position.set(0, 0.055, -0.2); g.add(floor);

  const backWall = makeCanvasPlane(THREE, 10, 4.4, (ctx, W, H) => {
    ctx.fillStyle = '#3a4659'; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#151e30'; ctx.fillRect(W * 0.14, H * 0.12, W * 0.72, H * 0.48);
    const bldgs = [[0.18, 0.24, 0.08], [0.27, 0.30, 0.09], [0.38, 0.20, 0.07], [0.50, 0.28, 0.10], [0.64, 0.22, 0.08], [0.74, 0.26, 0.09]];
    for (const [bx, bh, bw] of bldgs) {
      ctx.fillStyle = '#0d1422'; ctx.fillRect(W * bx, H * (0.60 - bh), W * bw, H * bh);
      ctx.fillStyle = '#ffd98a';
      for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) {
        if ((r + c) % 2 === 0) ctx.fillRect(W * bx + 6 + c * 11, H * (0.60 - bh) + 10 + r * 14, 6, 8);
      }
    }
    ctx.strokeStyle = '#526078'; ctx.lineWidth = 8; ctx.strokeRect(W * 0.14, H * 0.12, W * 0.72, H * 0.48);
  });
  backWall.position.set(0, 2.2, -1.65); g.add(backWall);

  const sideMat = toon({ color: '#333e50' });
  const lw = new THREE.Mesh(new THREE.BoxGeometry(0.12, 4.4, 7.0), sideMat); lw.position.set(-4.0, 2.2, 0.6); g.add(lw);
  const rw = new THREE.Mesh(new THREE.BoxGeometry(0.12, 4.4, 7.0), sideMat); rw.position.set(4.0, 2.2, 0.6); g.add(rw);

  const deskTop = new THREE.Mesh(kit.tbox(1.75, 0.07, 0.82, 1), kit.mat.planks());
  deskTop.position.set(0, 0.78, -0.78); g.add(deskTop);
  for (const lx of [-0.78, 0.78]) {
    const panel = new THREE.Mesh(kit.tbox(0.07, 0.76, 0.76, 1), kit.mat.beam());
    panel.position.set(lx, 0.40, -0.78); g.add(panel);
  }
  const lapBase = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.02, 0.25), toon({ color: '#cfd6e0', shiny: 0.8 }));
  lapBase.position.set(-0.08, 0.83, -0.78); g.add(lapBase);
  const lapLid = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.24, 0.018), toon({ color: '#bcc4d0', shiny: 0.8 }));
  lapLid.position.set(-0.08, 0.94, -0.90); lapLid.rotation.x = -0.18; g.add(lapLid);
  const lapScr = new THREE.Mesh(new THREE.PlaneGeometry(0.32, 0.20), new THREE.MeshBasicMaterial({ color: '#c8e0ff' }));
  lapScr.position.set(-0.08, 0.94, -0.888); lapScr.rotation.x = -0.18; g.add(lapScr);
  for (let i = 0; i < 3; i++) {
    const f = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.035, 0.32), toon({ color: ['#d8b882', '#7a9ec2', '#d28678'][i] }));
    f.position.set(0.55, 0.835 + i * 0.038, -0.82); f.rotation.y = (i - 1) * 0.12; g.add(f);
  }
  const lBase = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.10, 0.03, 12), toon({ color: '#2b3240' }));
  lBase.position.set(-0.62, 0.83, -0.92); g.add(lBase);
  const lStem = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.38, 8), toon({ color: '#8e98a8', shiny: 0.7 }));
  lStem.position.set(-0.62, 1.02, -0.92); g.add(lStem);
  const lShade = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.14, 12), toon({ color: '#e6b85c' }));
  lShade.position.set(-0.56, 1.22, -0.88); lShade.rotation.z = -0.45; g.add(lShade);
  const lBulb = new THREE.Mesh(new THREE.SphereGeometry(0.04, 10, 8), new THREE.MeshBasicMaterial({ color: '#fff2be' }));
  lBulb.position.set(-0.53, 1.18, -0.86); g.add(lBulb);
  return g;
}

// 10. Warm Filipino Café / Restaurant (Kapihan / Kainang May Warm Pendant Lights)
export function makeCafeRestaurantSet(THREE, kit, toon, { signText = 'KAPEHAN' } = {}) {
  const g = new THREE.Group();
  const floor = makeCanvasPlane(THREE, 10, 8, (ctx, W, H) => {
    ctx.fillStyle = '#6e4e36'; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = 'rgba(38,24,14,0.45)'; ctx.lineWidth = 3;
    for (let i = 0; i <= 16; i++) { ctx.beginPath(); ctx.moveTo(0, i * H / 16); ctx.lineTo(W, i * H / 16); ctx.stroke(); }
  });
  floor.rotation.x = -Math.PI / 2; floor.position.set(0, 0.055, -0.2); g.add(floor);

  const backWall = makeCanvasPlane(THREE, 10, 4.4, (ctx, W, H) => {
    ctx.fillStyle = '#4a382c'; ctx.fillRect(0, 0, W, H * 0.62);
    ctx.fillStyle = '#7c563a'; ctx.fillRect(0, H * 0.62, W, H * 0.38);
    ctx.fillStyle = '#2d2018'; ctx.fillRect(W * 0.30, H * 0.14, W * 0.40, H * 0.16);
    ctx.strokeStyle = '#e8c47a'; ctx.lineWidth = 4; ctx.strokeRect(W * 0.31, H * 0.15, W * 0.38, H * 0.14);
    ctx.fillStyle = '#fff2d0'; ctx.font = 'bold 26px Georgia, serif'; ctx.textAlign = 'center';
    ctx.fillText(signText, W / 2, H * 0.245);
    // Warm chalkboard menu on left & coffee cup shelf on right
    ctx.fillStyle = '#222b26'; ctx.fillRect(W * 0.08, H * 0.20, W * 0.18, H * 0.34);
    ctx.strokeStyle = '#8a623c'; ctx.lineWidth = 4; ctx.strokeRect(W * 0.08, H * 0.20, W * 0.18, H * 0.34);
    ctx.fillStyle = '#f2e8cf'; ctx.font = 'bold 14px system-ui, sans-serif';
    ctx.fillText('MENU', W * 0.17, H * 0.26);
    ctx.font = '12px system-ui, sans-serif';
    ctx.fillText('• Kapeng Barako', W * 0.17, H * 0.33);
    ctx.fillText('• Iced Latte', W * 0.17, H * 0.39);
    ctx.fillText('• Ensaymada', W * 0.17, H * 0.45);
    ctx.fillStyle = '#5c3c24'; ctx.fillRect(W * 0.74, H * 0.34, W * 0.18, 8);
    ctx.fillStyle = '#f2e8dc';
    for (let i = 0; i < 3; i++) ctx.fillRect(W * (0.76 + i * 0.05), H * 0.28, 14, 18);
  });
  backWall.position.set(0, 2.2, -1.65); g.add(backWall);

  // Hanging warm pendant lamps
  for (const lx of [-1.1, 0.0, 1.1]) {
    const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.85, 6), toon({ color: '#222222' }));
    cord.position.set(lx, 3.0, -0.85); g.add(cord);
    const shade = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.16, 12), toon({ color: '#c48646', shiny: 0.6 }));
    shade.position.set(lx, 2.55, -0.85); g.add(shade);
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 8), new THREE.MeshBasicMaterial({ color: '#ffeaad' }));
    bulb.position.set(lx, 2.47, -0.85); g.add(bulb);
  }
  return g;
}

