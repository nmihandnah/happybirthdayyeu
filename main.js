import * as THREE from 'three';

const CONFIG = {
  herName: 'Em Yêu',
  typedMessage: 'Chúc em sinh nhật vui vẻ, luôn cười tươi như hôm mình gặp nhau nhé 💕',
  musicSrc: 'music.mp3',
  localStorageKey: 'birthday_photos_v1',
  albumPhotos: [
    // THAY ĐỔI ĐƯỜNG DẪN ẢNH Ở ĐÂY — thêm 50 ảnh của bạn
    'photo1.jpg', 'photo2.jpg', 'photo3.jpg', 'photo4.jpg', 'photo5.jpg',
    'photo6.jpg', 'photo7.jpg', 'photo8.jpg', 'photo9.jpg', 'photo10.jpg',
    'photo11.jpg', 'photo12.jpg', 'photo13.jpg', 'photo14.jpg', 'photo15.jpg',
    'photo16.jpg', 'photo17.jpg', 'photo18.jpg', 'photo19.jpg', 'photo20.jpg',
    'photo21.jpg', 'photo22.jpg', 'photo23.jpg', 'photo24.jpg', 'photo25.jpg',
    'photo26.jpg', 'photo27.jpg', 'photo28.jpg', 'photo29.jpg', 'photo30.jpg',
    'photo31.jpg', 'photo32.jpg', 'photo33.jpg', 'photo34.jpg', 'photo35.jpg',
    'photo36.jpg', 'photo37.jpg', 'photo38.jpg', 'photo39.jpg', 'photo40.jpg',
    'photo41.jpg', 'photo42.jpg', 'photo43.jpg', 'photo44.jpg', 'photo45.jpg',
    'photo46.jpg', 'photo47.jpg', 'photo48.jpg', 'photo49.jpg', 'photo50.jpg'
  ]
};

/* ================================================
   1. SCENE 3D NỀN: tim xoay + hạt tim bay lên
   ================================================ */
const canvas = document.getElementById('bg3d');
const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
camera.position.z = 14;

scene.add(new THREE.AmbientLight(0xffffff, 0.7));
const pinkLight = new THREE.PointLight(0xff6b9d, 60, 60);
pinkLight.position.set(5, 5, 8);
scene.add(pinkLight);
const purpleLight = new THREE.PointLight(0xa06bff, 40, 60);
purpleLight.position.set(-6, -3, 6);
scene.add(purpleLight);

function createHeart(size = 1, color = 0xff6b9d) {
  const shape = new THREE.Shape();
  const x = 0, y = 0;
  shape.moveTo(x + 0.5, y + 0.5);
  shape.bezierCurveTo(x + 0.5, y + 0.5, x + 0.4, y, x, y);
  shape.bezierCurveTo(x - 0.6, y, x - 0.6, y + 0.7, x - 0.6, y + 0.7);
  shape.bezierCurveTo(x - 0.6, y + 1.1, x - 0.3, y + 1.54, x + 0.5, y + 1.9);
  shape.bezierCurveTo(x + 1.2, y + 1.54, x + 1.6, y + 1.1, x + 1.6, y + 0.7);
  shape.bezierCurveTo(x + 1.6, y + 0.7, x + 1.6, y, x + 1.0, y);
  shape.bezierCurveTo(x + 0.7, y, x + 0.5, y + 0.5, x + 0.5, y + 0.5);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.45 * size, bevelEnabled: true,
    bevelSegments: 8, steps: 2, bevelSize: 0.22 * size, bevelThickness: 0.22 * size, curveSegments: 24
  });
  geo.center();
  const mat = new THREE.MeshPhysicalMaterial({
    color, roughness: 0.25, metalness: 0.15,
    clearcoat: 1, clearcoatRoughness: 0.15,
    emissive: color, emissiveIntensity: 0.18
  });
  return new THREE.Mesh(geo, mat);
}

const bigHeart = createHeart(1.6);
bigHeart.position.set(0, 0.5, 0);
scene.add(bigHeart);

const smallHearts = [];
const heartGeoCache = createHeart(0.28, 0xff87b0).geometry;
for (let i = 0; i < 35; i++) {
  const m = new THREE.Mesh(
    heartGeoCache,
    new THREE.MeshPhysicalMaterial({
      color: [0xff6b9d, 0xa06bff, 0xffd76b][i % 3],
      roughness: 0.3, emissiveIntensity: 0.3,
      emissive: 0xff6b9d, transparent: true, opacity: 0.85
    })
  );
  resetSmallHeart(m, true);
  smallHearts.push(m);
  scene.add(m);
}
function resetSmallHeart(m, randomY = false) {
  m.position.set(
    (Math.random() - 0.5) * 26,
    randomY ? (Math.random() - 0.5) * 20 : -12,
    (Math.random() - 0.5) * 10 - 2
  );
  m.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
  m.userData.speed = 0.008 + Math.random() * 0.02;
  m.userData.spin = (Math.random() - 0.5) * 0.03;
}

const starGeo = new THREE.BufferGeometry();
const starCount = 400;
const pos = new Float32Array(starCount * 3);
for (let i = 0; i < starCount; i++) {
  pos[i * 3] = (Math.random() - 0.5) * 60;
  pos[i * 3 + 1] = (Math.random() - 0.5) * 40;
  pos[i * 3 + 2] = -10 - Math.random() * 20;
}
starGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({
  color: 0xffffff, size: 0.08, transparent: true, opacity: 0.7
}));
scene.add(stars);

let mouseX = 0, mouseY = 0;
window.addEventListener('pointermove', e => {
  mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
  mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
});

const clock = new THREE.Clock();
function animate() {
  requestAnimationFrame(animate);
  const t = clock.getElapsedTime();

  bigHeart.rotation.y = t * 0.6;
  bigHeart.rotation.z = Math.sin(t * 0.8) * 0.12;
  bigHeart.position.y = 0.5 + Math.sin(t * 1.2) * 0.4;
  const beat = 1 + Math.sin(t * 3.2) * 0.06;
  bigHeart.scale.setScalar(beat);

  smallHearts.forEach(m => {
    m.position.y += m.userData.speed;
    m.rotation.y += m.userData.spin;
    if (m.position.y > 12) resetSmallHeart(m);
  });

  stars.rotation.z = t * 0.01;

  camera.position.x += (mouseX * 2 - camera.position.x) * 0.04;
  camera.position.y += (-mouseY * 2 - camera.position.y) * 0.04;
  camera.lookAt(0, 0, 0);

  renderer.render(scene, camera);
}
animate();

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

/* ================================================
   2. INTRO: mở quà → hiện album
   ================================================ */
const intro = document.getElementById('intro-overlay');
const albumSection = document.getElementById('album-section');
const mainContent = document.getElementById('main-content');
const music = document.getElementById('bg-music');
const musicBtn = document.getElementById('music-btn');

document.getElementById('start-btn').addEventListener('click', () => {
  const gift = document.getElementById('gift-box');
  gift.textContent = '💖';
  gift.classList.add('opened');
  fireConfetti(1.2);
  setTimeout(() => {
    intro.classList.add('fade-out');
    setTimeout(() => { intro.style.display = 'none'; }, 1000);
    albumSection.classList.remove('hidden');
    musicBtn.classList.remove('hidden');
    playMusic();
    initAlbum();
  }, 600);
});

function playMusic() {
  music.volume = 0.6;
  music.play().then(() => { musicBtn.textContent = '🔊'; })
    .catch(() => { musicBtn.textContent = '🔇'; });
}
musicBtn.addEventListener('click', () => {
  if (music.paused) { music.play(); musicBtn.textContent = '🔊'; }
  else { music.pause(); musicBtn.textContent = '🔇'; }
});

/* ================================================
   3. ALBUM ẢNH CHẠY TỰ ĐỘNG
   ================================================ */
const albumTrack = document.getElementById('album-track');
const albumCurrent = document.getElementById('album-current');
const albumTotal = document.getElementById('album-total');
let albumIndex = 0;
let albumPaused = false;
let albumInterval = null;

function initAlbum() {
  // Tạo ảnh trong album
  CONFIG.albumPhotos.forEach((src, i) => {
    const img = document.createElement('img');
    img.src = src;
    img.alt = 'Kỷ niệm ' + (i + 1);
    img.onerror = function() {
      // Nếu ảnh lỗi, dùng ảnh placeholder màu hồng
      this.src = 'data:image/svg+xml,' + encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" width="700" height="500">' +
        '<rect fill="%23ff6b9d" width="700" height="500"/>' +
        '<text x="350" y="250" text-anchor="middle" fill="white" font-size="40" font-family="sans-serif">' +
        '💕