import * as T from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

export function createPond(
  canvas: HTMLCanvasElement,
  still: boolean,
  discover: () => void,
  fail: () => void
) {
  const renderer = new T.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.65));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFSoftShadowMap;
  const scene = new T.Scene();
  const camera = new T.OrthographicCamera(-9, 9, 7, -7, 0.1, 90);
  const sun = new T.DirectionalLight(0xffe3ae, 2.6);
  sun.position.set(-7, 10, 3);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1536, 1536);
  Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 0.1, far: 35 });
  sun.shadow.normalBias = 0.024;
  sun.shadow.bias = -0.00023;
  const sky = new T.HemisphereLight(0xd5eaff, 0xffc38e, 1.6);

  const rim = new T.DirectionalLight(0xffce91, 1.3);
  rim.position.set(4, 4, -7);
  scene.add(sun, sky, rim);
  const cube = new T.BoxGeometry();
  const loader = new T.TextureLoader();
  const textures = new Map<string, T.Texture>();
  const paints = new Map<string, T.MeshStandardMaterial>();
  function paint(color: string, map?: string, glow = false) {
    const key = color + (map || '') + glow;
    let material = paints.get(key);
    if (!material) {
      let tex = map ? textures.get(map) : undefined;
      if (map && !tex) {
        tex = loader.load(
          `/pond/${  map  }.png`,
          () => {
            dirty = true;
          },
          undefined,
          fail
        );
        tex.colorSpace = T.SRGBColorSpace;
        tex.magFilter = T.NearestFilter;
        tex.minFilter = T.NearestMipmapLinearFilter;
        textures.set(map, tex);
      }
      material = new T.MeshStandardMaterial({
        color,
        map: tex || null,
        roughness: 0.86,
        alphaTest: 0.45,
        emissive: glow ? color : 0,
        emissiveIntensity: 1.35,
      });
      paints.set(key, material);
    }
    return material;
  }
  function block(
    group: T.Object3D,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    color: string,
    map?: string,
    glow = false
  ) {
    const mesh = new T.Mesh(cube, paint(color, map, glow));
    mesh.position.set(x, y, z);
    mesh.scale.set(w, h, d);
    mesh.castShadow = !glow;
    mesh.receiveShadow = true;
    group.add(mesh);
    return mesh;
  }
  let seed = 927;
  function random() {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  }
  const ground = new T.Group();
  scene.add(ground);
  const terrain = new Map<
    string,
    { x: number; y: number; z: number; map: string; color: string }
  >();
  function voxel(x: number, y: number, z: number, map: string, color = '#ffffff') {
    terrain.set([x, y, z].join(), { x, y, z, map, color });
  }
  for (let x = -4; x <= 4; x++)
    {for (let z = -4; z <= 4; z++) {
      const radius = Math.hypot(x, z);
      if (radius > 5.45) {continue;}
      const bank = radius > 3.12;
      const top = bank ? (z <= -2 || x === -4 ? 1 : 0) : -1;
      for (let y = -2; y <= top; y++) {
        if (y === -2 && radius > 4.75) {continue;}
        const soil = top < 0 ? 'sand' : z >= 3 && x < 3 ? 'sand' : 'moss_block';
        voxel(
          x,
          y,
          z,
          y === top ? soil : y === -2 ? 'stone' : 'dirt',
          y === top && soil === 'moss_block' ? '#ddff9e' : '#ffffff'
        );
      }
    }}
  // The tree grows over the back of the pond.
  for (let i = 2; i <= 5; i++) {voxel(-3, i, -2, 'oak_log');}
  voxel(-2, 4, -2, 'oak_log');
  voxel(-1, 4, -2, 'oak_log');
  for (let y = 5; y <= 7; y++)
    {for (let x = -5; x <= 0; x++)
      {for (let z = -4; z <= 0; z++) {
        const size = Math.hypot(x + 2.65, z + 2, (y - 5) * 1.16);
        if (size < 2.7 + random() * 0.47)
          {voxel(x, y, z, 'oak_leaves', ['#aadd49', '#95c643', '#78ba44'][Math.floor(random() * 3)]);}
      }}}
  // Bake a single diffuse bounce. Trace short hemisphere rays from each exposed
  // face into the voxel grid, accumulating sky visibility and sunlit neighbours.
  const axes = [
    new T.Vector3(1, 0, 0),
    new T.Vector3(-1, 0, 0),
    new T.Vector3(0, 1, 0),
    new T.Vector3(0, -1, 0),
    new T.Vector3(0, 0, 1),
    new T.Vector3(0, 0, -1),
  ];
  const sunDir = sun.position.clone().normalize();
  const tint: Record<string, number> = {
    moss_block: 0x9cc55a,
    oak_leaves: 0xa6d539,
    stone: 0x999999,
    dirt: 0x99633b,
    sand: 0xffe4ab,
    oak_log: 0xbc9161,
  };
  function trace(origin: T.Vector3, dir: T.Vector3, length: number) {
    for (let t = 0.15; t < length; t += 0.35) {
      const hit = terrain.get(
        [
          Math.round(origin.x + dir.x * t),
          Math.round(origin.y + dir.y * t),
          Math.round(origin.z + dir.z * t),
        ].join()
      );
      if (hit) {return hit;}
    }
    return undefined;
  }
  const tiles = new Map<string, (typeof cube)[]>();
  terrain.forEach(({ x, y, z, map, color }) => {
    const geo = cube.clone();
    const colors = [];
    const point = new T.Vector3(x, y, z);
    for (const normal of axes) {
      const origin = point.clone().addScaledVector(normal, 0.53);
      const indirect = new T.Color(0);
      let occluded = 0;
      if (!trace(origin, normal, 0.22)) {
        for (let k = 0; k < 12; k++) {
          const ray = new T.Vector3(random() - 0.5, random() - 0.5, random() - 0.5)
            .normalize()
            .add(normal)
            .normalize();
          const hit = trace(origin, ray, 3.5);
          if (!hit) {continue;}
          occluded++;
          const face = axes.reduce((best, axis) => (axis.dot(ray) < best.dot(ray) ? axis : best));
          const lit = new T.Vector3(hit.x, hit.y, hit.z).addScaledVector(face, 0.56);
          if (!trace(lit, sunDir, 10))
            {indirect.add(
              new T.Color(tint[hit.map]).multiplyScalar(Math.max(0, face.dot(sunDir)) * 0.075)
            );}
        }
      }
      const shade = new T.Color(color).multiplyScalar(1 - occluded * 0.053).add(indirect);
      for (let j = 0; j < 4; j++) {colors.push(shade.r, shade.g, shade.b);}
    }
    geo.setAttribute('color', new T.Float32BufferAttribute(colors, 3));
    geo.translate(x, y, z);
    if (!tiles.has(map)) {tiles.set(map, []);}
    tiles.get(map)!.push(geo);
  });
  tiles.forEach((parts, map) => {
    const material = paint('#ffffff', map);
    material.vertexColors = true;
    const geo = mergeGeometries(parts);
    const mesh = new T.Mesh(geo, material);
    mesh.receiveShadow = true;
    mesh.castShadow = true;
    ground.add(mesh);
    parts.forEach((g) => g.dispose());
  });

  const haloCanvas = document.createElement('canvas');
  haloCanvas.width = 128;
  haloCanvas.height = 128;
  const ctx = haloCanvas.getContext('2d')!;
  const glow = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  glow.addColorStop(0, '#fff4ab');
  glow.addColorStop(0.21, '#ffa32c99');
  glow.addColorStop(1, '#ff690000');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 128, 128);
  const halo = new T.CanvasTexture(haloCanvas);
  const glowPaint = new T.SpriteMaterial({
    map: halo,
    transparent: true,
    opacity: 0.52,
    blending: T.AdditiveBlending,
    depthWrite: false,
  });
  const lights: T.PointLight[] = [];

  function lantern(x: number, y: number, z: number) {
    block(ground, x, y, z, 0.3, 0.4, 0.3, '#ffaf32', undefined, true);
    for (const side of [-1, 1]) {block(ground, x, y + side * 0.24, z, 0.4, 0.09, 0.4, '#47323a');}
    block(ground, x, y + 0.33, z, 0.12, 0.11, 0.12, '#38232a');
    const sprite = new T.Sprite(glowPaint);
    sprite.scale.setScalar(2.9);
    sprite.position.set(x, y, z);
    scene.add(sprite);
    const light = new T.PointLight(0xff8c30, 3, 4);
    light.position.set(x, y + 0.22, z + 0.18);
    lights.push(light);
    scene.add(light);
  }
  for (let i = 0; i < 8; i++)
    {block(ground, 2.5 + i * 0.26, 0.66, 0.4, 0.24, 0.18, 1.68, '#f3c48c', 'oak_planks');}
  for (const z of [-0.26, 1.06]) {block(ground, 2.58, 0.23, z, 0.2, 1.45, 0.2, '#ffffff', 'oak_log');}
  lantern(2.58, 1.25, 1.06);
  lantern(-1, 3.08, -2);
  block(ground, -1, 3.63, -2, 0.05, 0.55, 0.05, '#352524');
  for (let i = 0; i < 70; i++) {
    const x = random() * 8 - 4,
      z = random() * 8 - 4;
    const top =
      terrain.get([Math.round(x), 1, Math.round(z)].join()) ||
      terrain.get([Math.round(x), 0, Math.round(z)].join());
    if (!top || top.map !== 'moss_block' || (z > -1 && z < 1.5 && x > 2)) {continue;}
    const y = top.y + 0.5;
    const h = 0.2 + random() * 0.42;
    block(ground, x, y + h / 2, z, 0.066, h, 0.064, '#6c9b28');
    if (i % 3 === 0)
      {block(ground, x, y + h, z, 0.22, 0.16, 0.22, ['#ff4e58', '#fff2b3', '#ffad30'][(i % 5) % 3]);}
    else {block(ground, x + 0.09, y + 0.13, z, 0.06, 0.36, 0.1, '#acd943').rotation.z = -0.42;}
  }

  for (const [x, z] of [
    [-2, 1.7],
    [-2.1, 1.04],
    [1.1, -2.45],
    [-0.84, 2.22],
    [1.78, -1.81],
  ]) {
    block(ground, x, 0.197, z, 0.52, 0.045, 0.52, '#5b942f').rotation.y = x;
    if (z > 1.5 || x > 1.5) {
      for (let i = 0; i < 4; i++)
        {block(
          ground,
          x + Math.cos(i * 1.57) * 0.105,
          0.25,
          z + Math.sin(i * 1.57) * 0.105,
          0.1,
          0.11,
          0.1,
          '#ff8ac1'
        );}
      block(ground, x, 0.28, z, 0.12, 0.13, 0.12, '#ffcf47');
    }
  }
  for (let i = 0; i < 28; i++) {
    const x = random() * 1.72 - 2.41,
      z = -2.6 + random() * 0.14;
    const height = 0.35 + random() * 0.88;
    block(ground, x, height / 2 + 0.12, z, 0.055, height, 0.055, '#879d2b');
    if (i % 4 === 0) {block(ground, x, height + 0.1, z, 0.092, 0.29, 0.09, '#ae4f1e');}
  }
  const ape = new T.Group();
  scene.add(ape);
  ape.position.set(-2.19, 2.36, -1.47);
  block(ape, 0, 0, 0, 0.69, 0.91, 0.54, '#a93e13');
  block(ape, 0, 0.48, 0.06, 0.83, 0.76, 0.65, '#e06719');
  block(ape, 0, 0.43, 0.37, 0.64, 0.48, 0.18, '#532723');
  block(ape, 0, 0.31, 0.46, 0.44, 0.23, 0.15, '#985a3c');
  for (const side of [-1, 1]) {
    block(ape, side * 0.166, 0.53, 0.47, 0.09, 0.09, 0.055, '#130e12');
    block(ape, side * 0.48, 0.46, 0, 0.19, 0.28, 0.18, '#8c371a');
    block(ape, side * 0.46, -0.2, 0.02, 0.26, 0.95, 0.29, '#d45119').rotation.z = side * 0.2;
    block(ape, side * 0.36, -0.69, 0.02, 0.25, 0.25, 0.27, '#522723');
    block(ape, side * 0.21, -0.62, 0.08, 0.29, 0.5, 0.3, '#853416');
  }
  const duck = new T.Group();
  scene.add(duck);
  block(duck, 0, 0.19, 0, 0.73, 0.47, 1.09, '#ffbf14');
  block(duck, 0, 0.64, 0.29, 0.67, 0.66, 0.64, '#ffda28');
  block(duck, 0, 0.55, 0.73, 0.43, 0.15, 0.28, '#fc6519');
  block(duck, 0, 0.36, -0.58, 0.39, 0.27, 0.29, '#ffe13b').rotation.x = 0.4;
  for (const side of [-1, 1]) {
    block(duck, side * 0.18, 0.72, 0.614, 0.09, 0.119, 0.05, '#161311');
    block(duck, side * 0.38, 0.23, -0.07, 0.16, 0.29, 0.69, '#ffdb31');
  }
  duck.rotation.y = 0.67;

  const brood = [0, 1, 2].map((i) => {
    const chick = duck.clone();
    chick.scale.setScalar(0.47);
    chick.position.set(-1.6 + i * 0.52, 0.18, 1.02);
    chick.visible = false;
    scene.add(chick);
    return chick;
  });
  function reveal() {
    discover();
    ape.rotation.z = ape.rotation.z ? 0 : -0.2;
    brood.forEach((chick) => {
      chick.visible = true;
    });
    dirty = true;
  }
  const crumb = block(scene, 0, 0, 0, 0.14, 0.13, 0.17, '#ffe3a6');
  crumb.visible = false;
  // Finite difference wave equation with damped boundaries.
  const n = 64;
  const waterGeo = new T.PlaneGeometry(7, 7, n, n);
  waterGeo.rotateX(-Math.PI / 2);
  const water = new T.Mesh(
    waterGeo,
    new T.MeshStandardMaterial({
      color: '#169fb7',
      roughness: 0.25,
      flatShading: true,
      metalness: 0.06,
    })
  );
  water.material.onBeforeCompile = (shader) => {
    // Fresnel tint and narrow highlights follow the changing wave normals.
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <opaque_fragment>',
      `
 vec3 worldNormal = inverseTransformDirection(normal,viewMatrix);
 float grazing = pow(1.0 - abs(dot(normal,vec3(0.,0.,1.))), 3.);
 float glint = smoothstep(.12,.23,worldNormal.x-worldNormal.z*.6);
 outgoingLight += reflectedLight.indirectDiffuse * vec3(.45,1.25,1.5) * (grazing + glint*.7);
 #include <opaque_fragment>
 `
    );
  };
  water.receiveShadow = true;
  scene.add(water);
  water.position.y = 0.16;
  const pos = waterGeo.attributes.position;

  const speed = new Float32Array(pos.count);
  const displacement = new Float32Array(pos.count);
  function surface() {
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i),
        z = pos.getZ(i);
      pos.setY(
        i,
        displacement[i] +
          0.021 * Math.sin(x * 4 + z * 3 + time * 2) +
          0.016 * Math.sin(z * 7 - x * 2 + time * 1.5) +
          0.012 * Math.cos(z * 12 + x * 4 - time * 1.8)
      );
    }
    pos.needsUpdate = true;
    waterGeo.computeVertexNormals();
  }

  function splash(x: number, z: number, amount: number) {
    const k = Math.round((z / 7 + 0.5) * n) * (n + 1) + Math.round((x / 7 + 0.5) * n);
    speed[k] += amount;
  }
  function step() {
    for (let j = 1; j < n; j++)
      {for (let i = 1; i < n; i++) {
        const k = j * (n + 1) + i;
        const laplace =
          displacement[k - 1] +
          displacement[k + 1] +
          displacement[k - n - 1] +
          displacement[k + n + 1] -
          4 * displacement[k];
        speed[k] = (speed[k] + laplace * 0.24) * 0.973;
      }}
    for (let k = 0; k < pos.count; k++) {displacement[k] += speed[k];}
  }
  const flakes = new T.BufferGeometry();
  const points = [];
  for (let i = 0; i < 160; i++)
    {points.push(random() * 19 - 9.5, random() * 11 - 2, random() * 14 - 7);}
  flakes.setAttribute('position', new T.Float32BufferAttribute(points, 3));
  const motes = new T.Points(
    flakes,
    new T.PointsMaterial({ color: '#fff6ab', size: 0.065, transparent: true, opacity: 0.82 })
  );
  scene.add(motes);
  const startAngle = 0.62;
  let angle = startAngle,
    pitch = 0.56,
    time = 0,
    dirty = true,
    paused = still,
    active = true;
  let frame = 0,
    last = 0,
    accumulator = 0;
  const target = new T.Vector3();
  const velocity = new T.Vector3();
  const throwStart = new T.Vector3();
  let flight = -1,
    wave = 0;
  function orient() {
    const center = new T.Vector3(0, 2.72, 0);
    camera.position
      .set(Math.sin(angle) * Math.cos(pitch), Math.sin(pitch), Math.cos(angle) * Math.cos(pitch))
      .multiplyScalar(23)
      .add(center);
    camera.lookAt(center);
    camera.updateMatrixWorld();
    dirty = true;
  }
  function resize() {
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    if (!w || !h) {return;}
    renderer.setSize(w, h, false);
    const ratio = w / h;
    const width = Math.max(8.1, ratio * 8.15);
    Object.assign(camera, {
      left: -width,
      right: width,
      top: width / ratio,
      bottom: -width / ratio,
    });
    camera.updateProjectionMatrix();
    orient();
  }
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  resize();
  function light(night: boolean) {
    sun.color.set(night ? 0x91baff : 0xffe3ae);
    sun.intensity = night ? 1.12 : 2.6;
    rim.color.set(night ? 0x6ebdff : 0xffce91);
    rim.intensity = night ? 1.25 : 1.3;
    sky.color.set(night ? 0x617bd3 : 0xd5eaff);
    sky.intensity = night ? 0.96 : 1.6;
    sky.groundColor.set(night ? 0x422551 : 0xffc38e);
    glowPaint.opacity = night ? 1 : 0.56;
    lights.forEach((l) => {
      l.intensity = night ? 14 : 3;
    });
    water.material.color.set(night ? '#174b7a' : '#169fb7');
    motes.material.size = night ? 0.092 : 0.065;
    dirty = true;
  }
  function feed(x = random() * 3 - 1.5, z = random() * 2.5 - 1.25) {
    target.set(x, 0, z).clampLength(0, 2.05);
    if (paused) {
      duck.position.set(target.x, 0.22, target.z);
      crumb.visible = false;
      flight = -1;
      velocity.setScalar(0);
      dirty = true;
      return;
    }
    flight = 0;
    crumb.visible = true;
    throwStart.copy(camera.position).setLength(5);
    throwStart.y = 3;
  }
  function update(dt: number) {
    time += dt;
    motes.position.y = Math.sin(time * 0.54) * 0.36;
    motes.rotation.y = time * 0.034;
    if (flight >= 0 && flight < 1) {
      flight = Math.min(1, flight + dt * 1.45);
      crumb.position.lerpVectors(throwStart, target, flight);
      crumb.position.y += 0.23 + Math.sin(flight * Math.PI) * 1.8;
      crumb.rotation.x = flight * 7;
      if (flight === 1) {splash(target.x, target.z, 0.25);}
    }
    if (flight === 1) {
      const delta = target.clone().sub(duck.position);
      delta.y = 0;
      if (delta.length() < 0.2) {
        crumb.visible = false;
        flight = -1;
        wave = 0.45;
        splash(duck.position.x, duck.position.z, 0.18);
      } else {
        const turn = Math.atan2(delta.x, delta.z) - duck.rotation.y;
        duck.rotation.y += Math.atan2(Math.sin(turn), Math.cos(turn)) * dt * 6;
        velocity.addScaledVector(delta.normalize(), dt * 5);
      }
    }
    velocity.multiplyScalar(Math.exp(-dt * 3));
    duck.position.addScaledVector(velocity, dt);
    if (velocity.length() > 0.1) {splash(duck.position.x, duck.position.z, 0.009);}
    wave = Math.max(0, wave - dt);
    duck.position.y = 0.18 + 0.039 * Math.sin(time * 3.2);

    brood.forEach((chick, i) => {
      if (!chick.visible) {return;}
      const parent = i ? brood[i - 1] : duck;
      const dx = parent.position.x - chick.position.x,
        dz = parent.position.z - chick.position.z;
      const distance = Math.hypot(dx, dz);
      const stepSize = Math.max(0, distance - (i ? 0.58 : 0.9)) * dt * 2.7;
      chick.position.x += (stepSize * dx) / (distance || 1);
      chick.position.z += (stepSize * dz) / (distance || 1);
      chick.rotation.y = Math.atan2(dx, dz);
      chick.position.y = 0.2 + 0.025 * Math.sin(time * 4 + i);
    });
    duck.rotation.z = Math.sin(time * 2.5) * 0.06;
    duck.rotation.x = 0.5 * Math.sin(wave * 7);
    ape.rotation.y = 0.46 + Math.sin(time) * 0.19;
    accumulator += dt;
    while (accumulator >= 1 / 60) {
      step();
      accumulator -= 1 / 60;
    }
    surface();
  }
  function tick(now: number) {
    if (!active) {return;}
    if (!document.hidden && (dirty || (!paused && now - last > 25))) {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!paused) {update(dt);}
      renderer.render(scene, camera);
      dirty = false;
    }
    frame = requestAnimationFrame(tick);
  }
  surface();
  duck.position.y = 0.2;
  ape.rotation.y = 0.46;
  let drag: { x: number; y: number; a: number; p: number } | null = null;
  function down(e: PointerEvent) {
    canvas.setPointerCapture(e.pointerId);
    drag = { x: e.clientX, y: e.clientY, a: angle, p: pitch };
  }
  function move(e: PointerEvent) {
    if (!drag) {return;}
    angle = drag.a - (e.clientX - drag.x) * 0.012;
    pitch = T.MathUtils.clamp(drag.p + (e.clientY - drag.y) * 0.008, 0.15, 1.28);
    orient();
  }
  function up(e: PointerEvent) {
    const tap = drag && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 6;
    drag = null;
    if (!tap) {return;}
    const box = canvas.getBoundingClientRect();
    const ray = new T.Raycaster();
    ray.setFromCamera(
      new T.Vector2(
        ((e.clientX - box.left) / box.width) * 2 - 1,
        1 - ((e.clientY - box.top) / box.height) * 2
      ),
      camera
    );
    if (ray.intersectObject(ape, true).length) {
      reveal();
      return;
    }
    const hit = ray.intersectObject(water)[0];
    if (hit && Math.hypot(hit.point.x, hit.point.z) < 3.3) {feed(hit.point.x, hit.point.z);}
  }
  function key(e: KeyboardEvent) {
    if (e.key.toLowerCase() === 'o') {reveal();}
  }
  function cancel() {
    drag = null;
  }
  function lost() {
    active = false;
    fail();
  }
  canvas.addEventListener('keydown', key);
  canvas.addEventListener('pointerdown', down);
  canvas.addEventListener('pointermove', move);
  canvas.addEventListener('pointerup', up);
  canvas.addEventListener('pointercancel', cancel);
  canvas.addEventListener('webglcontextlost', lost);
  frame = requestAnimationFrame(tick);
  return {
    feed,
    light,
    pause(value: boolean) {
      paused = value;
      dirty = true;
    },
    rotate(delta: number) {
      angle += delta;
      orient();
    },
    reset() {
      angle = startAngle;
      pitch = 0.56;
      orient();
    },
    dispose() {
      active = false;
      cancelAnimationFrame(frame);
      observer.disconnect();
      canvas.removeEventListener('keydown', key);
      canvas.removeEventListener('pointerdown', down);
      canvas.removeEventListener('pointermove', move);
      canvas.removeEventListener('pointerup', up);
      canvas.removeEventListener('pointercancel', cancel);
      canvas.removeEventListener('webglcontextlost', lost);
      scene.traverse((node) => {
        if (node instanceof T.Mesh && node.geometry !== cube) {node.geometry.dispose();}
      });
      cube.dispose();
      water.material.dispose();
      flakes.dispose();
      motes.material.dispose();
      sun.shadow.dispose();
      halo.dispose();
      glowPaint.dispose();
      textures.forEach((t) => t.dispose());
      paints.forEach((m) => m.dispose());
      renderer.dispose();
    },
  };
}
