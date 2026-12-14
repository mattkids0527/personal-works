const projectSlides = {
  expense: [
    { src: 'expense.webp', label: '記帳介面', alt: '手機上的支出總覽，顯示環形圖與近期支出' },
    { src: 'expense-dashboard.webp', label: '支出總覽', alt: '桌面記帳介面，並排顯示分類圖表與交易紀錄' },
  ],
  city: [
    { src: 'city.webp', label: '散步地圖', alt: '鈷藍色街區地圖與一張黑白街景明信片' },
    { src: 'city-guide.webp', label: '路線手冊', alt: '攤開的散步手冊，左頁是街景，右頁是步行路線' },
  ],
  coffee: [
    { src: 'coffee.webp', label: '手沖紀錄', alt: '手沖咖啡器具放在沖煮筆記旁' },
    { src: 'coffee-recipe.webp', label: '配方介面', alt: '手機上的手沖配方介面，旁邊放著一杯咖啡' },
  ],
};

const gallery = document.querySelector('.gallery');
const category = gallery.querySelector('.gallery-category');
const title = gallery.querySelector('#gallery-title');
const description = gallery.querySelector('.gallery-description');
const stage = gallery.querySelector('.gallery-stage');
const image = gallery.querySelector('.gallery-image');
const thumbnails = gallery.querySelector('.gallery-thumbnails');
const status = gallery.querySelector('.gallery-status');
const previous = gallery.querySelector('.gallery-previous');
const next = gallery.querySelector('.gallery-next');
const link = gallery.querySelector('.gallery-link');
const closeButton = gallery.querySelector('.gallery-close');
const rotation = gallery.querySelector('.gallery-rotation');
const progress = gallery.querySelector('.gallery-progress');
const progressFill = progress.querySelector('span');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const slideInterval = 6000;

let slides = [];
let currentSlide = 0;
let touchStart = null;
let playing = false;
let hoveringImage = false;
let rotationTimer;
let progressAnimation;

// 讓上一張與新圖片交疊淡入淡出，並沿切換方向微幅移動。
function animateSlide(direction) {
  stage.querySelector('.gallery-outgoing')?.remove();
  image.getAnimations().forEach(animation => animation.cancel());
  if (!direction || reducedMotion.matches || !image.complete || !image.naturalWidth) return;

  const outgoing = image.cloneNode();
  outgoing.classList.add('gallery-outgoing');
  outgoing.alt = '';
  outgoing.setAttribute('aria-hidden', 'true');
  image.before(outgoing);

  const timing = { duration: 360, easing: 'cubic-bezier(.22, .61, .36, 1)' };
  const fadeOut = outgoing.animate([
    { opacity: 1, transform: 'translateX(0)' },
    { opacity: 0, transform: `translateX(${-10 * direction}px)` },
  ], timing);
  // 舊圖淡出後移除暫時的圖片層。
  fadeOut.onfinish = () => outgoing.remove();

  image.animate([
    { opacity: 0, transform: `translateX(${12 * direction}px)` },
    { opacity: 1, transform: 'translateX(0)' },
  ], timing);
}

// 顯示指定圖片並更新張數與縮圖選取狀態。
function showSlide(index, direction = 0) {
  animateSlide(direction);
  currentSlide = (index + slides.length) % slides.length;
  const slide = slides[currentSlide];
  image.src = `./assets/${slide.src}`;
  image.alt = slide.alt;
  status.textContent = `${slide.label} · ${currentSlide + 1} / ${slides.length}`;

  for (const [thumbnailIndex, button] of Array.from(thumbnails.children).entries()) {
    if (thumbnailIndex === currentSlide) {
      button.setAttribute('aria-current', 'true');
    } else {
      button.removeAttribute('aria-current');
    }
  }
}

// 讓進度條與計時器同步，並在隱藏頁面或滑鼠停留時暫停排程。
function scheduleRotation() {
  window.clearTimeout(rotationTimer);
  progressAnimation?.cancel();
  const canAdvance = playing && gallery.open && !document.hidden && !hoveringImage;
  progress.hidden = !canAdvance || reducedMotion.matches;
  if (!canAdvance) return;

  if (!progress.hidden) {
    progressAnimation = progressFill.animate(
      [{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }],
      { duration: slideInterval, fill: 'forwards' },
    );
  }

  // 倒數結束後前進一張，再安排下一次輪播。
  rotationTimer = window.setTimeout(() => {
    if (!gallery.open) return;
    showSlide(currentSlide + 1, 1);
    scheduleRotation();
  }, slideInterval);
}

// 更新播放控制與即時播報狀態。
function setPlaying(enabled) {
  playing = enabled && slides.length > 1;
  const label = playing ? '暫停自動輪播' : '播放自動輪播';
  rotation.toggleAttribute('data-playing', playing);
  rotation.setAttribute('aria-label', label);
  rotation.title = label;
  status.setAttribute('aria-live', playing ? 'off' : 'polite');
  scheduleRotation();
}

// 手動換圖時暫停自動輪播，直到讀者再次按播放。
function selectSlide(index, direction = Math.sign(index - currentSlide)) {
  setPlaying(false);
  if ((index + slides.length) % slides.length !== currentSlide) showSlide(index, direction);
}

// 將各張作品圖片做成可直接選取的縮圖按鈕。
function createThumbnail(slide, index) {
  const button = document.createElement('button');
  button.type = 'button';
  button.setAttribute('aria-label', `第 ${index + 1} 張：${slide.label}`);
  const preview = document.createElement('img');
  preview.src = `./assets/${slide.src}`;
  preview.alt = '';
  button.append(preview);
  // 從縮圖切換到對應圖片。
  button.addEventListener('click', () => selectSlide(index));
  return button;
}

// 讀取點選的作品，填入圖片、說明與可用的作品連結。
function openGallery(project) {
  slides = projectSlides[project.dataset.project];
  category.textContent = project.querySelector('.project-category').textContent;
  title.textContent = project.querySelector('.project-title').textContent;
  description.textContent = project.querySelector('.project-detail').textContent;

  const url = project.dataset.projectUrl?.trim();
  link.hidden = !url;
  if (url) {
    link.href = url;
  } else {
    link.removeAttribute('href');
  }

  const singleSlide = slides.length === 1;
  previous.hidden = next.hidden = thumbnails.hidden = rotation.hidden = singleSlide;
  thumbnails.replaceChildren(...slides.map(createThumbnail));
  touchStart = null;
  hoveringImage = false;
  showSlide(0);
  gallery.showModal();
  setPlaying(!reducedMotion.matches);
}

if (typeof gallery.showModal === 'function') {
  for (const project of document.querySelectorAll('.project[data-project]')) {
    const trigger = project.querySelector('summary');
    trigger.setAttribute('aria-haspopup', 'dialog');
    // 有大圖視窗支援時，以輪播呈現作品。
    trigger.addEventListener('click', event => {
      event.preventDefault();
      openGallery(project);
    });
  }
}

// 在目前的作品內查看前一張或後一張。
previous.addEventListener('click', () => selectSlide(currentSlide - 1));
next.addEventListener('click', () => selectSlide(currentSlide + 1));

// 讓讀者隨時切換自動播放狀態。
rotation.addEventListener('click', () => setPlaying(!playing));

// 鍵盤瀏覽作品控制或連結時，保留目前畫面。
gallery.addEventListener('focusin', event => {
  if (playing && event.target !== closeButton && event.target !== rotation) setPlaying(false);
});

// 讓左右方向鍵也能切換圖片。
gallery.addEventListener('keydown', event => {
  if (slides.length < 2 || (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight')) return;
  event.preventDefault();
  selectSlide(currentSlide + (event.key === 'ArrowRight' ? 1 : -1));
});

// 點擊面板外的背景時關閉視窗。
gallery.addEventListener('click', event => {
  if (event.target === gallery) gallery.close();
});

// 離開作品或切換分頁時，清除或重新安排下一次輪播。
gallery.addEventListener('close', () => {
  if (!gallery.open) setPlaying(false);
});
document.addEventListener('visibilitychange', scheduleRotation);

// 尊重作業系統的減少動態效果設定。
reducedMotion.addEventListener('change', () => {
  if (reducedMotion.matches) setPlaying(false);
});

// 滑鼠停在大圖時留在當前圖片，移開後重新倒數。
function handleImageHover(event) {
  if (event.pointerType !== 'mouse') return;
  const hovering = event.type === 'pointermove';
  if (hovering === hoveringImage) return;
  hoveringImage = hovering;
  scheduleRotation();
}
stage.addEventListener('pointermove', handleImageHover);
stage.addEventListener('pointerleave', handleImageHover);

// 記住單指滑動的起點，保留多指縮放。
stage.addEventListener('touchstart', event => {
  touchStart = event.touches.length === 1 && event.target === image ? event.touches[0] : null;
}, { passive: true });

// 辨識水平滑動，讓垂直手勢維持捲動。
stage.addEventListener('touchend', event => {
  if (!touchStart || slides.length < 2) return;
  const end = event.changedTouches[0];
  const horizontal = end.clientX - touchStart.clientX;
  const vertical = end.clientY - touchStart.clientY;
  touchStart = null;
  if (Math.abs(horizontal) > 45 && Math.abs(horizontal) > Math.abs(vertical)) {
    selectSlide(currentSlide + (horizontal < 0 ? 1 : -1));
  }
}, { passive: true });

// 取消中斷的觸控手勢。
stage.addEventListener('touchcancel', () => { touchStart = null; }, { passive: true });
