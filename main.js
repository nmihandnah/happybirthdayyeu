import * as THREE from 'three';

const CONFIG = {
  herName: 'Em Yêu',
  typedMessage: 'Chúc em sinh nhật vui vẻ, luôn cười tươi như hôm mình gặp nhau nhé 💕',
  musicSrc: 'music.mp3',
  localStorageKey: 'birthday_photos_v1'
};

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

const intro = document.getElementById('intro-overlay');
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
    mainContent.classList.remove('hidden');
    musicBtn.classList.remove('hidden');
    playMusic();
    typeMessage();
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

function typeMessage() {
  const el = document.getElementById('typed-message');
  let i = 0;
  (function type() {
    if (i < CONFIG.typedMessage.length) {
      el.textContent += CONFIG.typedMessage[i++];
      setTimeout(type, 55);
    }
  })();
}

function fireConfetti(intensity = 1) {
  const defaults = { spread: 70, ticks: 220, gravity: 0.9, scalar: 1.1 };
  confetti({ ...defaults, particleCount: Math.round(120 * intensity), origin: { y: 0.7 } });
  setTimeout(() => confetti({ ...defaults, particleCount: Math.round(60 * intensity), angle: 60, origin: { x: 0 } }), 250);
  setTimeout(() => confetti({ ...defaults, particleCount: Math.round(60 * intensity), angle: 120, origin: { x: 1 } }), 450);
}
document.getElementById('confetti-btn').addEventListener('click', () => fireConfetti(1.5));

document.getElementById('blow-btn').addEventListener('click', function () {
  document.getElementById('cake').classList.add('blown');
  this.textContent = '🎂 Ước đi, nến tắt rồi!';
  fireConfetti(1);
});

const gallery = document.getElementById('gallery');
const fileInput = document.getElementById('photo-upload');

function loadPhotos() {
  try { return JSON.parse(localStorage.getItem(CONFIG.localStorageKey)) || []; }
  catch { return []; }
}
function savePhotos(photos) {
  try { localStorage.setItem(CONFIG.localStorageKey, JSON.stringify(photos)); }
  catch { alert('Bộ nhớ trình duyệt đầy rồi 😢 Xóa bớt ảnh cũ nhé!'); }
}

function renderPhotos() {
  gallery.innerHTML = '';
  loadPhotos().forEach((src, idx) => {
    const card = document.createElement('div');
    card.className = 'photo-card';
    card.style.animationDelay = idx * 0.1 + 's';
    card.innerHTML = '<img src="' + src + '" alt="Kỷ niệm"><button class="del" title="Xóa ảnh">✕</button>';
    card.addEventListener('pointermove', e => {
      const r = card.getBoundingClientRect();
      const rx = ((e.clientY - r.top) / r.height - 0.5) * -18;
      const ry = ((e.clientX - r.left) / r.width - 0.5) * 18;
      card.style.transform = 'rotateX(' + rx + 'deg) rotateY(' + ry + 'deg) scale(1.05)';
    });
    card.addEventListener('pointerleave', () => { card.style.transform = ''; });
    card.querySelector('.del').addEventListener('click', () => {
      const photos = loadPhotos();
      photos.splice(idx, 1);
      savePhotos(photos);
      renderPhotos();
    });
    gallery.appendChild(card);
  });
}

fileInput.addEventListener('change', e => {
  const files = [...e.target.files];
  const photos = loadPhotos();
  let loaded = 0;
  files.forEach(file => {
    if (!file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = ev => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, 1000 / Math.max(img.width, img.height));
        const c = document.createElement('canvas');
        c.width = img.width * scale;
        c.height = img.height * scale;
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        photos.push(c.toDataURL('image/jpeg', 0.82));
        if (++loaded === files.length) { savePhotos(photos); renderPhotos(); }
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  });
  e.target.value = '';
});

renderPhotos();

document.querySelector('.name-text').textContent = CONFIG.herName + ' 💖';