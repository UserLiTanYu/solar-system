window.THREE || document.write('<script src="https://unpkg.com/three@0.160.0/build/three.min.js"><\/script>');

(function () {
  'use strict';

  var container = document.getElementById('app');
  var loading = document.getElementById('loading');
  var isMobile = /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent) || window.innerWidth < 768;

  // ---------- 渲染器 / 场景 / 相机 ----------
  var renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.1;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  container.appendChild(renderer.domElement);

  var scene = new THREE.Scene();
  scene.background = new THREE.Color(0x010208);

  var camera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.05, 2000);
  camera.position.set(0, 32, 58);

  // ---------- 灯光 ----------
  var ambient = new THREE.AmbientLight(0x223344, 0.45);
  scene.add(ambient);
  var sunLight = new THREE.PointLight(0xfff5e0, 2.6, 0, 0);
  sunLight.position.set(0, 0, 0);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.set(isMobile ? 512 : 1024, isMobile ? 512 : 1024);
  sunLight.shadow.camera.near = 1;
  sunLight.shadow.camera.far = 200;
  sunLight.shadow.bias = -0.002;
  scene.add(sunLight);

  // ---------- 星空 ----------
  function makeStars() {
    var N = isMobile ? 3000 : 7000;
    var positions = new Float32Array(N * 3);
    var colors = new Float32Array(N * 3);
    var color = new THREE.Color();
    for (var i = 0; i < N; i++) {
      var r = 500 + Math.random() * 300;
      var theta = Math.random() * Math.PI * 2;
      var phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.cos(phi);
      positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
      var t = Math.random();
      if (t < 0.15) color.setHSL(0.6, 0.6, 0.9);
      else if (t < 0.3) color.setHSL(0.08, 0.7, 0.85);
      else color.setHSL(0, 0, 0.7 + Math.random() * 0.3);
      colors[i * 3] = color.r; colors[i * 3 + 1] = color.g; colors[i * 3 + 2] = color.b;
    }
    var geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    return new THREE.Points(geo, new THREE.PointsMaterial({
      size: 1.2, vertexColors: true, sizeAttenuation: true, transparent: true, depthWrite: false
    }));
  }
  scene.add(makeStars());

  // 银河带
  function makeGalaxy() {
    var N = 3000;
    var positions = new Float32Array(N * 3);
    var colors = new Float32Array(N * 3);
    var color = new THREE.Color();
    for (var i = 0; i < N; i++) {
      var a = Math.random() * Math.PI * 2;
      var rr = 350 + Math.random() * 180;
      var spread = (Math.random() - 0.5) * 30;
      var tilt = 0.5;
      var x = rr * Math.cos(a);
      var z = rr * Math.sin(a);
      var y = spread;
      var y2 = y * Math.cos(tilt) - z * Math.sin(tilt);
      var z2 = y * Math.sin(tilt) + z * Math.cos(tilt);
      positions[i * 3] = x;
      positions[i * 3 + 1] = y2;
      positions[i * 3 + 2] = z2;
      color.setHSL(0.58 + Math.random() * 0.1, 0.5, 0.3 + Math.random() * 0.25);
      colors[i * 3] = color.r; colors[i * 3 + 1] = color.g; colors[i * 3 + 2] = color.b;
    }
    var geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    return new THREE.Points(geo, new THREE.PointsMaterial({
      size: 2.0, vertexColors: true, sizeAttenuation: true, transparent: true, opacity: 0.65,
      depthWrite: false, blending: THREE.AdditiveBlending
    }));
  }
  scene.add(makeGalaxy());

  // 星云光斑
  function makeNebula(color, pos, scale) {
    var c = document.createElement('canvas');
    c.width = 256; c.height = 256;
    var ctx = c.getContext('2d');
    var g = ctx.createRadialGradient(128, 128, 10, 128, 128, 128);
    var col = new THREE.Color(color);
    g.addColorStop(0, 'rgba(' + (col.r*255|0) + ',' + (col.g*255|0) + ',' + (col.b*255|0) + ',0.25)');
    g.addColorStop(0.5, 'rgba(' + (col.r*255|0) + ',' + (col.g*255|0) + ',' + (col.b*255|0) + ',0.08)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 256);
    var tex = new THREE.CanvasTexture(c);
    var sprite = new THREE.Sprite(new THREE.SpriteMaterial({
      map: tex, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true
    }));
    sprite.position.copy(pos);
    sprite.scale.set(scale, scale, 1);
    return sprite;
  }
  scene.add(makeNebula(0x6644aa, new THREE.Vector3(-140, 30, -100), 120));
  scene.add(makeNebula(0xaa5544, new THREE.Vector3(160, -20, -120), 90));
  scene.add(makeNebula(0x4488cc, new THREE.Vector3(60, 80, -160), 110));

  // ---------- 贴图加载（带缓存 + 进度） ----------
  var loader = new THREE.TextureLoader();
  var texCache = {};
  var totalTex = 0, loadedTex = 0;
  function updateLoading() {
    var el = document.getElementById('loading');
    if (!el) return;
    var pct = totalTex ? Math.round(loadedTex / totalTex * 100) : 100;
    el.textContent = '正在生成太阳系… ' + pct + '%';
    if (totalTex > 0 && loadedTex >= totalTex) {
      setTimeout(function () { el.style.display = 'none'; }, 150);
    }
  }
  function loadTex(dataUri, repeatX) {
    if (texCache[dataUri]) return texCache[dataUri];
    totalTex++;
    var tex = loader.load(dataUri, function () {
      loadedTex++;
      updateLoading();
    }, undefined, function () {
      loadedTex++;
      updateLoading();
    });
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    if (repeatX) {
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.ClampToEdgeWrapping;
    }
    texCache[dataUri] = tex;
    return tex;
  }

  // 视觉增强贴图
  var bumpTexFor = { mercury: 'https://cdn.jsdelivr.net/gh/UserLiTanYu/solar-system@gh-pages/textures/2k_mercury.jpg', earth: 'https://cdn.jsdelivr.net/gh/UserLiTanYu/solar-system@gh-pages/textures/earth_normal_2048.jpg', mars: 'https://cdn.jsdelivr.net/gh/UserLiTanYu/solar-system@gh-pages/textures/2k_mars.jpg' };
  var nightTexUri = 'https://cdn.jsdelivr.net/gh/UserLiTanYu/solar-system@gh-pages/textures/earth_lights_2048.png';
  var moonBumpUri = 'https://cdn.jsdelivr.net/gh/UserLiTanYu/solar-system@gh-pages/textures/moon_1024.jpg';

  // ---------- 太阳 ----------
  var sunMesh = new THREE.Mesh(
    new THREE.SphereGeometry(3, 64, 48),
    new THREE.MeshBasicMaterial({ map: loadTex('https://cdn.jsdelivr.net/gh/UserLiTanYu/solar-system@gh-pages/textures/2k_sun.jpg') })
  );
  scene.add(sunMesh);

  var glowCanvas = document.createElement('canvas');
  glowCanvas.width = 256; glowCanvas.height = 256;
  var gctx = glowCanvas.getContext('2d');
  var grad = gctx.createRadialGradient(128, 128, 10, 128, 128, 128);
  grad.addColorStop(0, 'rgba(255,220,140,0.9)');
  grad.addColorStop(0.4, 'rgba(255,160,60,0.35)');
  grad.addColorStop(1, 'rgba(255,120,20,0)');
  gctx.fillStyle = grad;
  gctx.fillRect(0, 0, 256, 256);
  var sunGlow = new THREE.Sprite(new THREE.SpriteMaterial({
    map: new THREE.CanvasTexture(glowCanvas),
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    transparent: true
  }));
  sunGlow.scale.set(14, 14, 1);
  scene.add(sunGlow);
  sunMesh.material.map.wrapS = THREE.RepeatWrapping;
  sunMesh.material.map.wrapT = THREE.RepeatWrapping;

  // ---------- 行星真实数据 ----------
  var planetDefs = window.SOLAR_CONFIG.planetDefs;

  // 计算视觉半径/距离
  planetDefs.forEach(function (def) {
    def.radius = Math.pow(def.radiusKm / 6371, 0.55) * 0.45;
    def.distance = 4 + Math.pow(def.distAU, 0.55) * 6;
    def.incRad = def.inc * Math.PI / 180;
    def.axisTiltRad = def.axisTilt * Math.PI / 180;
  });

  var planets = {};
  var orbitGroups = [];
  var atmoMeshes = [];

  // ---------- 工具函数 ----------
  function makeOrbitEllipse(def) {
    var pts = [];
    var steps = 180;
    for (var i = 0; i <= steps; i++) {
      var M = i / steps * Math.PI * 2;
      var E = solveKepler(M, def.ecc);
      var x = def.distance * (Math.cos(E) - def.ecc);
      var z = def.distance * Math.sqrt(1 - def.ecc * def.ecc) * Math.sin(E);
      var y = z * Math.sin(def.incRad);
      z = z * Math.cos(def.incRad);
      pts.push(new THREE.Vector3(x, y, z));
    }
    var geo = new THREE.BufferGeometry().setFromPoints(pts);
    return new THREE.Line(geo, new THREE.LineBasicMaterial({ color: 0x66aaff, transparent: true, opacity: 0.7 }));
  }

  function solveKepler(M, e) {
    var E = M;
    for (var i = 0; i < 6; i++) {
      E = E - (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E));
    }
    return E;
  }

  function orbitPosition(def, angle) {
    var M = angle;
    var E = solveKepler(M, def.ecc);
    var x = def.distance * (Math.cos(E) - def.ecc);
    var z = def.distance * Math.sqrt(1 - def.ecc * def.ecc) * Math.sin(E);
    var y = z * Math.sin(def.incRad);
    z = z * Math.cos(def.incRad);
    return new THREE.Vector3(x, y, z);
  }

  function makeRingGeometry(innerR, outerR, segments, rings) {
    var positions = [], uvs = [], indices = [];
    for (var j = 0; j <= rings; j++) {
      var v = j / rings;
      var r = innerR + (outerR - innerR) * v;
      for (var i = 0; i <= segments; i++) {
        var u = i / segments;
        var theta = u * Math.PI * 2;
        positions.push(r * Math.cos(theta), 0, r * Math.sin(theta));
        uvs.push(u, v);
      }
    }
    for (var jj = 0; jj < rings; jj++) {
      for (var ii = 0; ii < segments; ii++) {
        var a = jj * (segments + 1) + ii;
        var b = a + 1;
        var c = a + segments + 1;
        var d = c + 1;
        indices.push(a, c, b, b, c, d);
      }
    }
    var geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    return geo;
  }

  function makeAtmosphere(radius, color) {
    var mat = new THREE.ShaderMaterial({
      vertexShader: [
        'varying vec3 vNormal;',
        'varying vec3 vView;',
        'varying vec3 vSunDir;',
        'uniform vec3 uSunDir;',
        'void main() {',
        '  vNormal = normalize(normalMatrix * normal);',
        '  vec4 mv = modelViewMatrix * vec4(position, 1.0);',
        '  vView = -mv.xyz;',
        '  vSunDir = normalize(mat3(viewMatrix) * uSunDir);',
        '  gl_Position = projectionMatrix * mv;',
        '}'
      ].join('\n'),
      fragmentShader: [
        'uniform vec3 uColor;',
        'varying vec3 vNormal;',
        'varying vec3 vView;',
        'varying vec3 vSunDir;',
        'void main() {',
        '  vec3 viewDir = normalize(vView);',
        '  vec3 norm = normalize(vNormal);',
        '  vec3 sunDir = normalize(vSunDir);',
        '  float rim = 1.0 - max(0.0, dot(viewDir, norm));',
        '  float day = max(0.0, dot(norm, sunDir));',
        '  float intensity = pow(rim, 2.4) * (0.35 + 0.75 * day);',
        '  vec3 col = mix(uColor * 0.35, uColor * 1.5, day);',
        '  gl_FragColor = vec4(col * intensity, 1.0);',
        '}'
      ].join('\n'),
      uniforms: {
        uColor: { value: new THREE.Color(color) },
        uSunDir: { value: new THREE.Vector3(1, 0, 0) }
      },
      side: THREE.BackSide,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    var mesh = new THREE.Mesh(new THREE.SphereGeometry(radius * 1.06, 48, 32), mat);
    mesh.visible = false;
    return mesh;
  }

  // 土星环阴影覆盖层：用着色器计算环投射到土星表面的阴影
  function makeRingShadowMesh(radius, inner, outer, tiltRad) {
    var normal = new THREE.Vector3(0, 1, 0).applyAxisAngle(new THREE.Vector3(0, 0, 1), tiltRad);
    var mat = new THREE.ShaderMaterial({
      vertexShader: [
        'varying vec3 vWorld;',
        'void main() {',
        '  vec4 world = modelMatrix * vec4(position, 1.0);',
        '  vWorld = world.xyz;',
        '  gl_Position = projectionMatrix * viewMatrix * world;',
        '}'
      ].join('\n'),
      fragmentShader: [
        'uniform vec3 uSunPos;',
        'uniform vec3 uCenter;',
        'uniform vec3 uRingNormal;',
        'uniform float uInner;',
        'uniform float uOuter;',
        'varying vec3 vWorld;',
        'void main() {',
        '  vec3 P = vWorld;',
        '  vec3 C = uCenter;',
        '  vec3 N = normalize(uRingNormal);',
        '  vec3 L = normalize(uSunPos - P);',
        '  float d = dot(P - C, N);',
        '  float denom = dot(L, N);',
        '  if (abs(denom) < 0.001) discard;',
        '  float t = -d / denom;',
        '  if (t <= 0.0 || t >= length(uSunPos - P)) discard;',
        '  vec3 Q = P + t * L;',
        '  vec3 Qc = Q - C;',
        '  float r = length(Qc - N * dot(Qc, N));',
        '  if (r < uInner || r > uOuter) discard;',
        '  gl_FragColor = vec4(0.0, 0.0, 0.0, 0.55);',
        '}'
      ].join('\n'),
      uniforms: {
        uSunPos: { value: new THREE.Vector3(0, 0, 0) },
        uCenter: { value: new THREE.Vector3() },
        uRingNormal: { value: normal },
        uInner: { value: inner },
        uOuter: { value: outer }
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending
    });
    var mesh = new THREE.Mesh(new THREE.SphereGeometry(radius * 1.002, 48, 32), mat);
    mesh.renderOrder = 2;
    return mesh;
  }

  // ---------- 创建行星 ----------
  planetDefs.forEach(function (def) {
    var group = new THREE.Group();
    scene.add(group);
    orbitGroups.push(makeOrbitEllipse(def));
    scene.add(orbitGroups[orbitGroups.length - 1]);

    var mat = new THREE.MeshStandardMaterial({
      map: loadTex(def.tex, def.drift > 0),
      roughness: 0.9,
      metalness: 0.02
    });
    if (bumpTexFor[def.key]) {
      if (def.key === 'earth') {
        var normalTex = loadTex(bumpTexFor[def.key]);
        normalTex.colorSpace = THREE.NoColorSpace;
        mat.normalMap = normalTex;
        mat.normalScale.set(0.8, 0.8);
      } else {
        mat.bumpMap = loadTex(bumpTexFor[def.key]);
        mat.bumpScale = 0.4;
      }
    }
    var geoHigh = new THREE.SphereGeometry(def.radius, 48, 32);
    var geoMed = new THREE.SphereGeometry(def.radius, 24, 16);
    var geoLow = new THREE.SphereGeometry(def.radius, 12, 8);
    var mesh = new THREE.Mesh(geoHigh, mat);
    mesh.userData.lods = { high: geoHigh, med: geoMed, low: geoLow };
    mesh.rotation.z = def.axisTiltRad;
    mesh.receiveShadow = def.ring ? true : false;
    group.add(mesh);

    // 地球云层
    if (def.key === 'earth') {
      var cloudMat = new THREE.MeshBasicMaterial({
        map: loadTex('https://cdn.jsdelivr.net/gh/UserLiTanYu/solar-system@gh-pages/textures/fair_clouds_4k.png', true),
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending
      });
      var cloudMesh = new THREE.Mesh(new THREE.SphereGeometry(def.radius * 1.015, 48, 32), cloudMat);
      cloudMesh.rotation.z = def.axisTiltRad;
      group.add(cloudMesh);
      mesh.userData.cloud = cloudMesh;

      // 地球夜景灯光
      var nightMat = new THREE.ShaderMaterial({
        vertexShader: [
          'varying vec2 vUv;',
          'varying vec3 vNormal;',
          'varying vec3 vSunDir;',
          'uniform vec3 uSunDir;',
          'void main() {',
          '  vUv = uv;',
          '  vNormal = normalize(normalMatrix * normal);',
          '  vec4 mv = modelViewMatrix * vec4(position, 1.0);',
          '  vSunDir = normalize(mat3(viewMatrix) * uSunDir);',
          '  gl_Position = projectionMatrix * mv;',
          '}'
        ].join('\n'),
        fragmentShader: [
          'uniform sampler2D uNight;',
          'varying vec2 vUv;',
          'varying vec3 vNormal;',
          'varying vec3 vSunDir;',
          'void main() {',
          '  vec3 norm = normalize(vNormal);',
          '  vec3 sunDir = normalize(vSunDir);',
          '  float ndl = dot(norm, sunDir);',
          '  if (ndl > -0.05) discard;',
          '  vec3 light = texture2D(uNight, vUv).rgb;',
          '  gl_FragColor = vec4(light * (0.35 + 0.65 * abs(ndl)), 1.0);',
          '}'
        ].join('\n'),
        uniforms: {
          uNight: { value: loadTex(nightTexUri) },
          uSunDir: { value: new THREE.Vector3(1, 0, 0) }
        },
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending
      });
      var nightMesh = new THREE.Mesh(new THREE.SphereGeometry(def.radius * 1.002, 48, 32), nightMat);
      nightMesh.rotation.z = def.axisTiltRad;
      group.add(nightMesh);
      mesh.userData.night = nightMesh;
    }

    // 土星环
    if (def.ring) {
      var ringTex = loadTex('https://cdn.jsdelivr.net/gh/UserLiTanYu/solar-system@gh-pages/textures/2k_saturn_ring_alpha.png', true);
      var ringMat = new THREE.MeshBasicMaterial({
        map: ringTex,
        alphaMap: ringTex,
        transparent: true,
        side: THREE.DoubleSide,
        depthWrite: false
      });
      var ring = new THREE.Mesh(makeRingGeometry(def.radius * 1.3, def.radius * 2.4, 256, 2), ringMat);
      ring.rotation.z = def.axisTiltRad;
      ring.castShadow = true;
      group.add(ring);
      mesh.userData.ring = ring;

      // 环阴影覆盖层（更明显、更真实的环影）
      var shadow = makeRingShadowMesh(def.radius, def.radius * 1.3, def.radius * 2.4, def.axisTiltRad);
      group.add(shadow);
      mesh.userData.ringShadow = shadow;
    }

    // 大气
    if (def.hasAtmo) {
      var atmoColor = def.key === 'earth' ? 0x3a86ff : (def.key === 'venus' ? 0xffcc88 : 0xc8755a);
      var atmo = makeAtmosphere(def.radius, atmoColor);
      group.add(atmo);
      atmoMeshes.push(atmo);
      mesh.userData.atmo = atmo;
    }

    // 卫星
    def.moons.forEach(function (m, idx) {
      var moonMat;
      if (m.tex) {
        moonMat = new THREE.MeshStandardMaterial({ map: loadTex(m.tex), roughness: 1, metalness: 0 });
      } else {
        moonMat = new THREE.MeshStandardMaterial({ color: 0x999999, roughness: 1, metalness: 0 });
      }
      // 月球凹凸感
      if (def.key === 'earth' && idx === 0) {
        moonMat.bumpMap = loadTex(moonBumpUri);
        moonMat.bumpScale = 0.4;
      }
      var moonMesh = new THREE.Mesh(new THREE.SphereGeometry(m.size, 16, 12), moonMat);
      var moonPivot = new THREE.Group();
      moonPivot.add(moonMesh);
      moonMesh.position.x = m.r;
      group.add(moonPivot);
      if (!mesh.userData.moons) mesh.userData.moons = [];
      mesh.userData.moons.push({ pivot: moonPivot, speed: m.speed, phase: idx * 2.1 });
    });

    planets[def.key] = {
      def: def,
      group: group,
      mesh: mesh
    };
  });

  // 可点击对象
  var clickable = [];
  clickable.push({ mesh: sunMesh, key: 'sun' });
  Object.keys(planets).forEach(function (key) {
    clickable.push({ mesh: planets[key].mesh, key: key });
  });

  // ---------- 小行星带 ----------
  var ASTEROID_COUNT = isMobile ? 1200 : 2600;
  var astGeo = new THREE.SphereGeometry(0.07, 12, 8);
  var astMat = new THREE.MeshStandardMaterial({ color: 0x887766, roughness: 1, metalness: 0 });
  var asteroids = new THREE.InstancedMesh(astGeo, astMat, ASTEROID_COUNT);
  asteroids.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  var astData = [];
  var dummy = new THREE.Object3D();
  for (var ai = 0; ai < ASTEROID_COUNT; ai++) {
    var r = 13 + Math.random() * 4.5;
    var a = Math.random() * Math.PI * 2;
    var y = (Math.random() - 0.5) * 1.4;
    var scale = 0.5 + Math.random() * 1.5;
    astData.push({ r: r, a: a, y: y, speed: 0.04 / Math.pow(r, 0.6), scale: scale });
    dummy.position.set(Math.cos(a) * r, y, Math.sin(a) * r);
    dummy.scale.set(scale, scale, scale);
    dummy.updateMatrix();
    asteroids.setMatrixAt(ai, dummy.matrix);
  }
  asteroids.instanceMatrix.needsUpdate = true;
  scene.add(asteroids);

  // ---------- 状态 ----------
  var target = new THREE.Vector3(0, 0, 0);
  var spherical = new THREE.Spherical().setFromVector3(camera.position.clone().sub(target));
  var isDragging = false, lastX = 0, lastY = 0, autoRotate = true, paused = false;
  var focusKey = 'sun';
  var mode = 'demo';        // demo / real
  var timeScale = 1;        // 真实模式下：每秒钟模拟多少天
  var atmoVisible = false;
  var orbitVisible = true;
  var asteroidVisible = true;
  var helpVisible = false;
  var focusAnim = null;
  var raycaster = new THREE.Raycaster();
  var mouse = new THREE.Vector2();
  var downX = 0, downY = 0;

  function applyCamera() {
    var pos = new THREE.Vector3().setFromSpherical(spherical).add(target);
    camera.position.copy(pos);
    camera.lookAt(target);
  }
  applyCamera();

  function setFocus(key) {
    focusKey = key;
    var toTarget, toRadius, toPhi;

    if (key === 'sun') {
      toTarget = new THREE.Vector3(0, 0, 0);
      toRadius = 20;
      toPhi = 1.15;
      document.getElementById('infoName').textContent = '太阳';
      document.getElementById('infoBody').innerHTML = '太阳系中心恒星<br>半径：696,340 km<br>表面温度：约 5,500°C';
    } else {
      var p = planets[key];
      if (!p) return;
      toTarget = p.group.position.clone();
      toRadius = p.def.radius * 7;
      toPhi = 1.2;
      var d = p.def;
      document.getElementById('infoName').textContent = d.name;
      document.getElementById('infoBody').innerHTML =
        '半径：' + d.radiusKm.toLocaleString() + ' km<br>' +
        '质量：' + d.mass + '<br>' +
        '距太阳：' + d.distAU + ' AU<br>' +
        '公转周期：' + d.periodDays.toLocaleString() + ' 天<br>' +
        '自转周期：' + (d.rotPeriodDays < 0 ? '-' : '') + Math.abs(d.rotPeriodDays).toFixed(3) + ' 天<br>' +
        '轴倾角：' + d.axisTilt + '°<br>' +
        '温度：' + d.temp + '<br>' +
        '已知卫星：' + d.moonsKnown + ' 颗';
    }

    // 平滑镜头过渡
    focusAnim = {
      active: true,
      t: 0,
      duration: 0.8,
      fromTarget: target.clone(),
      toTarget: toTarget,
      fromRadius: spherical.radius,
      toRadius: toRadius,
      fromPhi: spherical.phi,
      toPhi: toPhi,
      fromTheta: spherical.theta,
      toTheta: spherical.theta
    };

    var btns = document.querySelectorAll('#focus button');
    for (var i = 0; i < btns.length; i++) {
      btns[i].classList.toggle('active', btns[i].getAttribute('data-target') === key);
    }
  }

  // ---------- 控制 ----------
  renderer.domElement.addEventListener('mousedown', function (e) {
    isDragging = true; autoRotate = false;
    lastX = e.clientX; lastY = e.clientY;
    downX = e.clientX; downY = e.clientY;
    focusAnim = null;
  });
  window.addEventListener('mouseup', function () { isDragging = false; });
  window.addEventListener('mousemove', function (e) {
    if (!isDragging) return;
    var dx = e.clientX - lastX, dy = e.clientY - lastY;
    lastX = e.clientX; lastY = e.clientY;
    spherical.theta -= dx * 0.005;
    spherical.phi -= dy * 0.005;
    spherical.phi = Math.max(0.05, Math.min(Math.PI - 0.05, spherical.phi));
    applyCamera();
  });
  renderer.domElement.addEventListener('wheel', function (e) {
    e.preventDefault();
    focusAnim = null;
    spherical.radius *= Math.exp(e.deltaY * 0.001);
    spherical.radius = Math.max(2, Math.min(200, spherical.radius));
    applyCamera();
  }, { passive: false });

  // 点击星球聚焦
  renderer.domElement.addEventListener('click', function (e) {
    if (Math.abs(e.clientX - downX) > 5 || Math.abs(e.clientY - downY) > 5) return;
    var rect = renderer.domElement.getBoundingClientRect();
    mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(mouse, camera);
    var meshes = clickable.map(function (c) { return c.mesh; });
    var hits = raycaster.intersectObjects(meshes, false);
    if (hits.length) {
      var hitObj = hits[0].object;
      for (var i = 0; i < clickable.length; i++) {
        if (clickable[i].mesh === hitObj) {
          setFocus(clickable[i].key);
          break;
        }
      }
    }
  });

  function toggleMode() {
    mode = mode === 'demo' ? 'real' : 'demo';
    document.getElementById('modeBtn').textContent = '模式：' + (mode === 'demo' ? '演示' : '真实');
  }
  function changeTimeScale(delta) {
    timeScale = Math.max(0.1, Math.min(2000, timeScale * delta));
  }
  function updateTimeButtons() {
    document.getElementById('timeDown').textContent = '时间 - (' + timeScale + '天/秒)';
    document.getElementById('timeUp').textContent = '时间 +';
  }
  function toggleAtmo() {
    atmoVisible = !atmoVisible;
    for (var i = 0; i < atmoMeshes.length; i++) atmoMeshes[i].visible = atmoVisible;
    document.getElementById('atmoBtn').textContent = '大气：' + (atmoVisible ? '开' : '关');
  }
  function toggleOrbit() {
    orbitVisible = !orbitVisible;
    for (var i = 0; i < orbitGroups.length; i++) orbitGroups[i].visible = orbitVisible;
    document.getElementById('orbitBtn').textContent = '轨道线：' + (orbitVisible ? '开' : '关');
    document.getElementById('orbitBtn').classList.toggle('active', orbitVisible);
  }
  function toggleAsteroid() {
    asteroidVisible = !asteroidVisible;
    asteroids.visible = asteroidVisible;
    document.getElementById('asteroidBtn').textContent = '小行星带：' + (asteroidVisible ? '开' : '关');
    document.getElementById('asteroidBtn').classList.toggle('active', asteroidVisible);
  }
  function toggleFullscreen() {
    if (document.fullscreenElement) {
      document.exitFullscreen();
    } else {
      document.documentElement.requestFullscreen();
    }
  }
  function toggleHelp() {
    helpVisible = !helpVisible;
    document.getElementById('helpOverlay').classList.toggle('show', helpVisible);
  }

  document.getElementById('modeBtn').addEventListener('click', toggleMode);
  document.getElementById('timeDown').addEventListener('click', function () { changeTimeScale(0.5); updateTimeButtons(); });
  document.getElementById('timeUp').addEventListener('click', function () { changeTimeScale(2); updateTimeButtons(); });
  document.getElementById('atmoBtn').addEventListener('click', toggleAtmo);
  document.getElementById('orbitBtn').addEventListener('click', toggleOrbit);
  document.getElementById('asteroidBtn').addEventListener('click', toggleAsteroid);
  document.getElementById('fullscreenBtn').addEventListener('click', toggleFullscreen);
  document.getElementById('helpBtn').addEventListener('click', toggleHelp);
  document.getElementById('closeHelp').addEventListener('click', toggleHelp);

  window.addEventListener('keydown', function (e) {
    if (e.code === 'KeyR') { setFocus(focusKey); }
    else if (e.code === 'Space') { e.preventDefault(); paused = !paused; }
    else if (e.code === 'KeyM') { toggleMode(); }
    else if (e.code === 'KeyA') { toggleAtmo(); }
    else if (e.code === 'KeyO') { toggleOrbit(); }
    else if (e.code === 'KeyB') { toggleAsteroid(); }
    else if (e.code === 'KeyF') { toggleFullscreen(); }
    else if (e.code === 'KeyH') { toggleHelp(); }
    else if (e.code === 'BracketLeft') { changeTimeScale(0.5); updateTimeButtons(); }
    else if (e.code === 'BracketRight') { changeTimeScale(2); updateTimeButtons(); }
    else if (e.code === 'Digit0') { setFocus('sun'); }
    else if (e.code === 'Digit1') { setFocus('mercury'); }
    else if (e.code === 'Digit2') { setFocus('venus'); }
    else if (e.code === 'Digit3') { setFocus('earth'); }
    else if (e.code === 'Digit4') { setFocus('mars'); }
    else if (e.code === 'Digit5') { setFocus('jupiter'); }
    else if (e.code === 'Digit6') { setFocus('saturn'); }
    else if (e.code === 'Digit7') { setFocus('uranus'); }
    else if (e.code === 'Digit8') { setFocus('neptune'); }
  });
  var buttons = document.querySelectorAll('#focus button');
  for (var bi = 0; bi < buttons.length; bi++) {
    buttons[bi].addEventListener('click', function () {
      setFocus(this.getAttribute('data-target'));
    });
  }

  // ---------- Bloom 辉光后处理 ----------
  var bloomRT = new THREE.WebGLRenderTarget(window.innerWidth, window.innerHeight, { minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, format: THREE.RGBAFormat });
  var brightRT = new THREE.WebGLRenderTarget(window.innerWidth, window.innerHeight, { minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, format: THREE.RGBAFormat });
  var blurHRT = new THREE.WebGLRenderTarget(window.innerWidth, window.innerHeight, { minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, format: THREE.RGBAFormat });
  var blurVRT = new THREE.WebGLRenderTarget(window.innerWidth, window.innerHeight, { minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, format: THREE.RGBAFormat });

  var quadScene = new THREE.Scene();
  var quadCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  var quadMat = new THREE.MeshBasicMaterial();
  var quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), quadMat);
  quad.frustumCulled = false;
  quadScene.add(quad);

  var brightMat = new THREE.ShaderMaterial({
    uniforms: { tDiffuse: { value: bloomRT.texture }, uThreshold: { value: 0.55 } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.0,1.0); }',
    fragmentShader: 'uniform sampler2D tDiffuse; uniform float uThreshold; varying vec2 vUv; void main(){ vec4 c=texture2D(tDiffuse,vUv); float b=max(c.r,max(c.g,c.b)); float f=max(b-uThreshold,0.0); gl_FragColor=vec4(c.rgb*f,1.0); }',
    depthTest: false, depthWrite: false
  });
  var blurHMat = new THREE.ShaderMaterial({
    uniforms: {
      tDiffuse: { value: brightRT.texture },
      uTexelSize: { value: new THREE.Vector2(1 / window.innerWidth, 1 / window.innerHeight) },
      uDirection: { value: new THREE.Vector2(1, 0) }
    },
    vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.0,1.0); }',
    fragmentShader: 'uniform sampler2D tDiffuse; uniform vec2 uTexelSize; uniform vec2 uDirection; varying vec2 vUv; void main(){ vec4 sum=texture2D(tDiffuse,vUv)*0.2270270270; sum+=texture2D(tDiffuse,vUv+uDirection*1.3846153846*uTexelSize)*0.3162162162; sum+=texture2D(tDiffuse,vUv-uDirection*1.3846153846*uTexelSize)*0.3162162162; sum+=texture2D(tDiffuse,vUv+uDirection*3.2307692308*uTexelSize)*0.0702702703; sum+=texture2D(tDiffuse,vUv-uDirection*3.2307692308*uTexelSize)*0.0702702703; gl_FragColor=sum; }',
    depthTest: false, depthWrite: false
  });
  var blurVMat = new THREE.ShaderMaterial({
    uniforms: {
      tDiffuse: { value: blurHRT.texture },
      uTexelSize: { value: new THREE.Vector2(1 / window.innerWidth, 1 / window.innerHeight) },
      uDirection: { value: new THREE.Vector2(0, 1) }
    },
    vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.0,1.0); }',
    fragmentShader: 'uniform sampler2D tDiffuse; uniform vec2 uTexelSize; uniform vec2 uDirection; varying vec2 vUv; void main(){ vec4 sum=texture2D(tDiffuse,vUv)*0.2270270270; sum+=texture2D(tDiffuse,vUv+uDirection*1.3846153846*uTexelSize)*0.3162162162; sum+=texture2D(tDiffuse,vUv-uDirection*1.3846153846*uTexelSize)*0.3162162162; sum+=texture2D(tDiffuse,vUv+uDirection*3.2307692308*uTexelSize)*0.0702702703; sum+=texture2D(tDiffuse,vUv-uDirection*3.2307692308*uTexelSize)*0.0702702703; gl_FragColor=sum; }',
    depthTest: false, depthWrite: false
  });
  var compositeMat = new THREE.ShaderMaterial({
    uniforms: {
      tScene: { value: bloomRT.texture },
      tBloom: { value: blurVRT.texture },
      uStrength: { value: 0.8 }
    },
    vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.0,1.0); }',
    fragmentShader: 'uniform sampler2D tScene; uniform sampler2D tBloom; uniform float uStrength; varying vec2 vUv; void main(){ vec4 scene=texture2D(tScene,vUv); vec4 bloom=texture2D(tBloom,vUv); gl_FragColor=scene+bloom*uStrength; }',
    depthTest: false, depthWrite: false
  });

  function renderBloom() {
    renderer.setRenderTarget(bloomRT);
    renderer.render(scene, camera);

    quad.material = brightMat;
    renderer.setRenderTarget(brightRT);
    renderer.render(quadScene, quadCam);

    blurHMat.uniforms.tDiffuse.value = brightRT.texture;
    quad.material = blurHMat;
    renderer.setRenderTarget(blurHRT);
    renderer.render(quadScene, quadCam);

    blurVMat.uniforms.tDiffuse.value = blurHRT.texture;
    quad.material = blurVMat;
    renderer.setRenderTarget(blurVRT);
    renderer.render(quadScene, quadCam);

    compositeMat.uniforms.tScene.value = bloomRT.texture;
    compositeMat.uniforms.tBloom.value = blurVRT.texture;
    quad.material = compositeMat;
    renderer.setRenderTarget(null);
    renderer.render(quadScene, quadCam);
  }

  // ---------- 窗口自适应 ----------
  window.addEventListener('resize', function () {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    var pr = renderer.getPixelRatio();
    var w = Math.round(window.innerWidth * pr), h = Math.round(window.innerHeight * pr);
    bloomRT.setSize(w, h);
    brightRT.setSize(w, h);
    blurHRT.setSize(w, h);
    blurVRT.setSize(w, h);
    blurHMat.uniforms.uTexelSize.value.set(1 / w, 1 / h);
    blurVMat.uniforms.uTexelSize.value.set(1 / w, 1 / h);
  });

  // ---------- 动画 ----------
  var clock = new THREE.Clock();
  var elapsed = 0;
  var phaseOffset = [0, 1.2, 2.4, 3.6, 4.8, 6.0, 7.2, 8.4];

  function animate() {
    requestAnimationFrame(animate);
    var dt = Math.min(clock.getDelta(), 0.05);
    if (!paused) elapsed += dt;

    if (!paused) {
      // 平滑镜头过渡
      if (focusAnim && focusAnim.active) {
        focusAnim.t += dt / focusAnim.duration;
        var k = Math.min(1, focusAnim.t);
        var ease = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
        spherical.radius = focusAnim.fromRadius + (focusAnim.toRadius - focusAnim.fromRadius) * ease;
        spherical.phi = focusAnim.fromPhi + (focusAnim.toPhi - focusAnim.fromPhi) * ease;
        spherical.theta = focusAnim.fromTheta + (focusAnim.toTheta - focusAnim.fromTheta) * ease;
        target.lerpVectors(focusAnim.fromTarget, focusAnim.toTarget, ease);
        applyCamera();
        if (k >= 1) focusAnim.active = false;
      } else if (!isDragging && autoRotate) {
        spherical.theta += dt * 0.03;
        applyCamera();
      }
    }

    if (!paused) {
      // 太阳动态表面 + 日冕脉动
      if (sunMesh.material.map) {
        sunMesh.material.map.offset.x += dt * 0.015;
        sunMesh.material.map.offset.y += dt * 0.008;
      }
      var pulse = 1 + Math.sin(elapsed * 0.8) * 0.12;
      sunGlow.scale.set(14 * pulse, 14 * pulse, 1);
      sunGlow.material.opacity = 0.75 + 0.25 * Math.sin(elapsed * 1.2);

      var keys = Object.keys(planets);
      for (var i = 0; i < keys.length; i++) {
        var key = keys[i];
        var p = planets[key];
        var def = p.def;

        // 公转角度
        var angle;
        if (mode === 'real') {
          angle = (elapsed * timeScale / def.periodDays) * Math.PI * 2 + phaseOffset[i];
        } else {
          angle = elapsed * (0.1 / Math.pow(def.distance, 0.8)) + phaseOffset[i];
        }
        var pos = orbitPosition(def, angle);
        p.group.position.copy(pos);

        // LOD：根据距离切换行星模型精度
        var lods = p.mesh.userData.lods;
        var dist = camera.position.distanceTo(p.group.position);
        if (dist < 12) p.mesh.geometry = lods.high;
        else if (dist < 30) p.mesh.geometry = lods.med;
        else p.mesh.geometry = lods.low;

        // 大气光照方向（从行星指向太阳）
        if (p.mesh.userData.atmo) {
          p.mesh.userData.atmo.material.uniforms.uSunDir.value.copy(p.group.position).negate().normalize();
        }

        // 地球夜景灯光方向
        if (p.mesh.userData.night) {
          p.mesh.userData.night.material.uniforms.uSunDir.value.copy(p.group.position).negate().normalize();
        }

        // 土星环阴影中心跟随行星
        if (p.mesh.userData.ringShadow) {
          p.mesh.userData.ringShadow.material.uniforms.uCenter.value.copy(p.group.position);
        }

        // 自转
        var rotSpeed;
        if (mode === 'real') {
          rotSpeed = (Math.PI * 2 / def.rotPeriodDays) * timeScale;
        } else {
          rotSpeed = def.demoSpin;
        }
        p.mesh.rotation.y += dt * rotSpeed;
        if (p.mesh.userData.cloud) p.mesh.userData.cloud.rotation.y += dt * rotSpeed;

        // 气态行星云带漂移
        if (def.drift > 0 && p.mesh.material.map) {
          p.mesh.material.map.offset.x += dt * def.drift;
        }

        // 卫星绕转
        var moons = p.mesh.userData.moons || [];
        for (var m = 0; m < moons.length; m++) {
          moons[m].pivot.rotation.y = elapsed * moons[m].speed + moons[m].phase;
        }
      }

      // 小行星带公转（隐藏时跳过更新）
      if (asteroidVisible) {
        for (var a = 0; a < ASTEROID_COUNT; a++) {
          var ast = astData[a];
          ast.a += dt * ast.speed;
          dummy.position.set(Math.cos(ast.a) * ast.r, ast.y, Math.sin(ast.a) * ast.r);
          dummy.scale.set(ast.scale, ast.scale, ast.scale);
          dummy.updateMatrix();
          asteroids.setMatrixAt(a, dummy.matrix);
        }
        asteroids.instanceMatrix.needsUpdate = true;
      }

      // 聚焦行星时相机跟随公转（镜头过渡期间不抢镜头）
      if (focusKey !== 'sun' && planets[focusKey] && (!focusAnim || !focusAnim.active)) {
        target.copy(planets[focusKey].group.position);
        applyCamera();
      }
    }

    renderBloom();
  }

  updateTimeButtons();
  window.dispatchEvent(new Event('resize'));
  // 兜底：最多 8 秒后强制隐藏加载层，避免某个纹理异常导致卡死
  setTimeout(function () {
    var el = document.getElementById('loading');
    if (el) el.style.display = 'none';
  }, 8000);
  updateLoading();
  animate();
})();