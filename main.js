/* ================================================
   3. FILM STRIP 3D (DẢI FILM) - TỐC ĐỘ NHANH (1 PHÚT)
   ================================================ */
const filmRail = document.getElementById('film-rail');
const PLACEHOLDER = 'data:image/svg+xml,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400">' +
  '<rect fill="#2d1155" width="400" height="400"/>' +
  '<text x="200" y="210" text-anchor="middle" fill="#ff6b9d" font-size="80">💕</text>' +
  '</svg>'
);

let filmOffset = 0;
let filmDragging = false;
let filmStartX = 0;
let filmStartOffset = 0;
let filmAutoInterval = null;
let filmPaused = false;

// Cấu hình tốc độ
const AUTO_SPEED = 35; // Đơn vị pixel mỗi nhịp chạy (càng cao càng nhanh)
const AUTO_INTERVAL = 40; // ms giữa mỗi lần chạy (càng thấp càng mượt)
// Tổng thời gian xấp xỉ 1 phút nếu kéo hết chiều dài

function initFilmStrip() {
  filmRail.innerHTML = '';
  const total = CONFIG.albumPhotos.length;
  
  // Tạo các thẻ ảnh
  for (let i = 0; i < total; i++) {
    const item = document.createElement('div');
    item.className = 'polaroid-frame';
    
    const img = document.createElement('img');
    img.src = CONFIG.albumPhotos[i];
    img.alt = `Kỷ niệm ${i + 1}`;
    img.draggable = false;
    img.onerror = function () { this.onerror = null; this.src = PLACEHOLDER; };
    
    const caption = document.createElement('div');
    caption.className = 'polaroid-caption';
    caption.textContent = `💕 ${i + 1}`;
    
    item.appendChild(img);
    item.appendChild(caption);
    filmRail.appendChild(item);
  }

  // Sự kiện kéo thả
  filmRail.addEventListener('pointerdown', (e) => {
    filmDragging = true;
    filmStartX = e.clientX;
    filmStartOffset = filmOffset;
    stopFilmAuto(); // Dừng chạy tự động khi kéo
    filmRail.setPointerCapture(e.pointerId);
  });

  filmRail.addEventListener('pointermove', (e) => {
    if (!filmDragging) return;
    const dx = e.clientX - filmStartX;
    filmOffset = filmStartOffset + dx;
    updateFilmTransform();
  });

  filmRail.addEventListener('pointerup', (e) => {
    if (filmDragging) {
      filmDragging = false;
      // Tiếp tục chạy lại sau khi thả
      if (!filmPaused) startFilmAuto();
    }
  });

  // Nút bấm
  document.getElementById('film-prev').addEventListener('click', () => {
    filmOffset += 300; // Tua lùi nhanh
    updateFilmTransform();
  });

  document.getElementById('film-next').addEventListener('click', () => {
    filmOffset -= 300; // Tua tới nhanh
    updateFilmTransform();
  });

  document.getElementById('film-pause').addEventListener('click', (e) => {
    filmPaused = !filmPaused;
    e.target.textContent = filmPaused ? '▶' : '⏸';
    if (filmPaused) stopFilmAuto();
    else startFilmAuto();
  });

  updateFilmTransform();
  startFilmAuto();
}

function updateFilmTransform() {
  const totalItems = CONFIG.albumPhotos.length;
  // Giới hạn kéo
  const maxOffset = 0;
  const minOffset = -(totalItems - 1) * 300;
  
  if (filmOffset > maxOffset) filmOffset = maxOffset;
  if (filmOffset < minOffset) filmOffset = minOffset;

  filmRail.style.transform = `translateX(${filmOffset}px)`;
}

function startFilmAuto() {
  stopFilmAuto();
  if (filmPaused) return;
  filmAutoInterval = setInterval(() => {
    if (!filmDragging && !filmPaused) {
      filmOffset -= AUTO_SPEED; // Di chuyển qua trái nhanh
      updateFilmTransform();
      
      // Nếu chạy hết danh sách thì dừng lại ở cuối
      const totalItems = CONFIG.albumPhotos.length;
      const minOffset = -(totalItems - 1) * 300;
      if (filmOffset <= minOffset) {
        stopFilmAuto();
        filmOffset = minOffset;
        updateFilmTransform();
      }
    }
  }, AUTO_INTERVAL);
}

function stopFilmAuto() {
  if (filmAutoInterval) {
    clearInterval(filmAutoInterval);
    filmAutoInterval = null;
  }
}

function stopFilm() {
  stopFilmAuto();
}