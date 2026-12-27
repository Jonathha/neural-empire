const T = THREE,
  canvas = document.querySelector("canvas"),
  R = new T.WebGLRenderer({ canvas, antialias: true }),
  world = new T.Scene(),
  cam = new T.OrthographicCamera(-10, 10, 6, -6, 0.1, 160),
  light = new T.DirectionalLight(0xffdea3, 2.25),
  sky = new T.HemisphereLight(0xf6faff, 0xb8aecf, 1.85);
world.add(light, sky);
light.position.set(-6, 12, 6);
world.background = new T.Color(0x536e88);
world.fog = new T.FogExp2(0x69879e, 0.011);
let angle = 0.62,
  zoom = 1,
  pan = 0,
  tilt = 0,
  people = [],
  targets = [],
  room,
  sign;
const cube = new T.BoxGeometry(),
  round = new T.CylinderGeometry(0.5, 0.5, 1, 10),
  mat = new T.MeshLambertMaterial(),
  obj = new T.Object3D(),
  ink = 0x192934,
  oak = 0xd79459,
  mint = 0x54ffcd,
  cream = 0xffe9bf;
function build() {
  if (room) {
    world.remove(room);
    room.traverse((m) => {
      m.dispose?.();
      if (m.material && m.material !== mat) m.material.dispose();
    });
    sign.material.map.dispose();
    sign.material.dispose();
  }
  room = new T.Group();
  world.add(room);
  people = [];
  targets = [];
  let batch = [[], []],
    seed = 189,
    rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  function b(x, y, z, w, h, d, c, r = 0, roll = 0) {
    obj.position.set(x, y, z);
    obj.scale.set(w, h, d);
    obj.rotation.set(0, 0, roll);
    obj.updateMatrix();
    batch[r].push([obj.matrix.clone(), c]);
  }
  function hit(x, y, z, w, h, d, page) {
    targets.push([
      new T.Box3().setFromCenterAndSize(
        new T.Vector3(x, y, z),
        new T.Vector3(w, h, d),
      ),
      page,
    ]);
  }
  for (let i = -4; i <= 4; i++)
    for (let j = -4; j <= 4; j++) {
      if (Math.abs(i) < 2 && Math.abs(j) < 2) continue;
      let x = i * 7,
        z = j * 7,
        y = -3 - rand() * 12,
        c = [0x30455d, 0x405971, 0x344b66][Math.floor(rand() * 3)];
      b(x, y - 12, z, 5, 24, 5, c);
      b(x, y, z, 5.2, 0.2, 5.2, 0x516683);
      b(x, y + 0.45, z, 2, 0.9, 1.4, c);
      for (let k = 0; k < 5; k++)
        for (let n = -2; n < 3; n++) {
          let col = rand() < 0.17 ? 0xffcd88 : 0x253951;
          b(x + n, y - 1 - k * 1.55, z + 2.5, 0.64, 0.76, 0.04, col);
          b(x + 2.5, y - 1 - k * 1.55, z + n, 0.04, 0.76, 0.64, col);
        }
    }
  b(0, -10.5, 0, 16, 20, 11, ink);
  b(0, -0.46, 0, 16.4, 0.65, 11.4, 0x233e4a);
  b(0, -0.22, 0, 16.43, 0.06, 11.43, mint);
  for (let i = 0; i < 44; i++)
    b(
      0,
      -0.08,
      i * 0.25 - 5.375,
      16,
      0.16,
      0.242,
      [0xd89e71, 0xe3b181, 0xe9b888][i % 3],
    );
  for (let i = 0; i < 9; i++) b(-8 + i * 2, 1.85, -5.45, 0.12, 3.7, 0.14, ink);
  for (let i = 0; i < 6; i++) b(-8, 1.85, -5.5 + i * 2.2, 0.14, 3.7, 0.14, ink);
  for (let h of [0.3, 1.25, 3.65]) {
    b(0, h, -5.45, 16, 0.14, 0.18, ink);
    b(-8, h, 0, 0.18, 0.14, 11, ink);
  }
  b(-3.1, 1.85, -5.32, 5.8, 3.7, 0.25, 0x124950);
  for (let i = 0; i < 12; i++)
    b(-5.9 + i * 0.13, 1.85, -5.13, 0.06, 3.7, 0.08, oak);
  let label = document.createElement("canvas");
  label.width = 768;
  label.height = 160;
  let ctx = label.getContext("2d");
  ctx.font = "bold 93px Arial";
  ctx.fillStyle = "#84ffcd";
  ctx.fillText((s?.name || "Guarly AI").toUpperCase(), 8, 115, 750);
  sign = new T.Mesh(
    new T.PlaneGeometry(3.9, 0.85),
    new T.MeshBasicMaterial({
      map: new T.CanvasTexture(label),
      transparent: true,
    }),
  );
  sign.position.set(-2.12, 2.15, -5.16);
  room.add(sign);
  function plant(x, z) {
    b(x, 0.35, z, 0.66, 0.7, 0.66, cream, 1);
    for (let k = -3; k <= 3; k++)
      b(
        x + k * 0.11,
        1 + rand() * 0.5,
        z + rand() * 0.4 - 0.2,
        0.19,
        1.17,
        0.21,
        k % 2 ? 0x389567 : 0x196956,
        1,
        -k * 0.21,
      );
  }
  for (let a of [
    [-7, 4.8],
    [-7, -4.6],
    [0.7, -4.6],
    [7.3, 4.7],
    [4, -1],
  ])
    plant(...a);
  b(-2, 0.012, 0, 9, 0.02, 8, 0x46616c);
  for (let i = 0; i < 4; i++) {
    let x = 4.12 + i * 1.02;
    b(x, 1.5, -4.25, 0.97, 3, 1.43, ink);
    for (let j = 0; j < 13; j++) {
      b(x, 0.24 + j * 0.21, -3.52, 0.82, 0.16, 0.05, 0x354857);
      b(
        x + 0.27,
        0.24 + j * 0.21,
        -3.48,
        0.15,
        0.045,
        0.04,
        j % 4 ? mint : 0xff9040,
      );
    }
  }
  hit(5.6, 1.5, -4.25, 4, 3, 1.6, "Infra");
  b(5.45, 0.02, 2.25, 4.6, 0.03, 4.1, 0xf2ce97);
  for (let j = 0; j < 3; j++) {
    b(7, 0.49, 1 + j * 1.12, 1.15, 0.81, 1.08, 0xd56c39);
    b(7.46, 1, 1 + j * 1.12, 0.35, 1, 1.08, 0xf08b47);
  }
  b(5.2, 0.65, 2.2, 1.8, 0.14, 1.8, cream, 1);
  b(5.2, 0.32, 2.2, 0.59, 0.65, 0.59, ink, 1);
  b(5.3, 0.76, 2, 0.6, 0.09, 0.43, 0x23818a);
  hit(6, 0.65, 2, 4, 1.3, 4, "Capital");
  for (let n = 0; n < 8; n++) {
    let kind = s?.layout?.[n] || 0;
    if (kind === 3) continue;
    if (kind === 1 || kind === 2) {
      let X = -5.1 + (n % 4) * 2.42,
        Z = -2.52 + Math.floor(n / 4) * 3.7;
      if (kind === 1) {
        b(X, 1.35, Z, 1.24, 2.7, 1.4, ink);
        for (let i = 0; i < 9; i++) {
          b(X, 0.25 + i * 0.27, Z + 0.71, 1.1, 0.22, 0.06, 0x30465a);
          b(X + 0.33, 0.25 + i * 0.27, Z + 0.75, 0.24, 0.07, 0.04, mint);
        }
        hit(X, 1.35, Z, 1.24, 2.7, 1.4, "Infra");
      } else {
        plant(X - 0.7, Z);
        b(X + 0.4, 0.45, Z, 1.4, 0.87, 1, 0x2f9189);
        b(X + 0.4, 0.97, Z - 0.47, 1.4, 0.85, 0.22, 0x267972);
      }
      continue;
    }
    let x = -5.1 + (n % 4) * 2.42,
      z = -2.52 + Math.floor(n / 4) * 3.7;
    b(x, 0.96, z, 2.36, 0.14, 1.36, cream);
    for (let a of [-1, 1]) b(x + a, 0.47, z, 0.09, 0.94, 1.14, ink);
    b(x, 1.33, z - 0.32, 0.1, 0.6, 0.1, ink);
    b(x, 1.69, z - 0.31, 1.38, 0.8, 0.1, ink);
    for (let k = 0; k < 7; k++)
      b(
        x - 0.51 + rand() * 0.25,
        1.44 + k * 0.08,
        z - 0.246,
        0.12 + rand() * 0.39,
        0.028,
        0.01,
        k % 3 ? mint : 0xffb565,
      );
    b(x, 1.055, z + 0.31, 0.86, 0.052, 0.31, ink);
    b(x + 0.82, 1.15, z + 0.19, 0.19, 0.26, 0.19, 0xff894e, 1);
    b(x, 0.4, z + 1, 0.13, 0.8, 0.13, ink, 1);
    b(x, 0.8, z + 1, 0.85, 0.17, 0.81, ink);
    b(x, 1.17, z + 1.39, 0.81, 0.94, 0.16, 0x283944);
    hit(x, 1, z + 0.6, 2.2, 2.2, 2.5, "Equipe");
    if (n >= (s?.team.length || 7)) continue;
    let shirt = [0x197e84, 0xde6335, 0xf7cb62, 0x4361a3][n % 4],
      skin = [0xe6a373, 0x995d41, 0xf3bf91][n % 3];
    b(x, 1.28, z + 0.95, 0.65, 0.89, 0.44, shirt);
    for (let a of [-1, 1])
      b(x + a * 0.36, 1.23, z + 0.67, 0.19, 0.22, 0.68, skin);
    let head = new T.Group();
    for (let [y, h, w, c] of [
      [0, 0.54, 0.52, skin],
      [0.26, 0.24, 0.58, ink],
    ]) {
      let m = new T.Mesh(cube, new T.MeshLambertMaterial({ color: c }));
      m.scale.set(w, h, w);
      m.position.y = y;
      head.add(m);
    }
    head.position.set(x, 2, z + 0.89);
    room.add(head);
    people.push(head);
  }
  batch.forEach((arr, k) => {
    let m = new T.InstancedMesh(k ? round : cube, mat, arr.length);
    arr.forEach(([v, c], i) => {
      m.setMatrixAt(i, v);
      m.setColorAt(i, new T.Color(c));
    });
    room.add(m);
  });
}
let fingers = {},
  moved = 0;
canvas.onpointerdown = (e) => {
  canvas.setPointerCapture(e.pointerId);
  fingers[e.pointerId] = e;
  moved = 0;
};
canvas.onpointermove = (e) => {
  let p = fingers[e.pointerId];
  if (!p) return;
  let dx = e.x - p.x,
    dy = e.y - p.y,
    q = Object.values(fingers).find((a) => a !== p);
  moved += Math.abs(dx) + Math.abs(dy);
  if (q)
    scale(
      (Math.hypot(e.x - q.x, e.y - q.y) - Math.hypot(p.x - q.x, p.y - q.y)) *
        0.006,
    );
  else if (e.shiftKey || e.buttons === 2) {
    pan += (dx / innerHeight) * 14;
    tilt += (dy / innerHeight) * 14;
  } else angle += dx * 0.007;
  fingers[e.pointerId] = e;
};
function scale(d) {
  zoom = Math.min(2.7, Math.max(0.55, zoom + d));
}
canvas.onwheel = (e) => scale(-e.deltaY * 0.001);
canvas.oncontextmenu = (e) => e.preventDefault();
canvas.onpointercancel = (e) => delete fingers[e.pointerId];
canvas.onpointerup = (e) => {
  delete fingers[e.pointerId];
  if (moved > 5 || !s || page) return;
  let ray = new T.Raycaster();
  ray.setFromCamera(
    { x: (e.x / innerWidth) * 2 - 1, y: 1 - (e.y / innerHeight) * 2 },
    cam,
  );
  for (let [box, p] of targets) if (ray.ray.intersectsBox(box)) return show(p);
};
function draw(t) {
  let ratio = innerWidth / innerHeight,
    h = Math.max(8.9, 12 / ratio) / zoom,
    w = h * ratio,
    x = !s ? w * 0.215 : pan;
  Object.assign(cam, {
    left: -w - x,
    right: w - x,
    top: h + tilt,
    bottom: -h + tilt,
  });
  cam.position.set(28 * Math.sin(angle), 21, 28 * Math.cos(angle));
  cam.lookAt(0, 0, 0);
  cam.updateProjectionMatrix();
  people.forEach((p, i) => {
    p.rotation.y = Math.sin(t * 0.001 + i) * 0.32;
    p.rotation.x = 0.13 + 0.09 * Math.sin(t * 0.003 + i);
  });
  light.intensity = s ? 1.6 + 0.85 * Math.cos(s.day * 0.53) : 2.2;
  R.render(world, cam);
  requestAnimationFrame(draw);
}
onresize = () => {
  R.setPixelRatio(Math.min(devicePixelRatio, 1.4));
  R.setSize(innerWidth, innerHeight);
};
