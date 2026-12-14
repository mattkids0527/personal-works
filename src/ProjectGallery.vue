<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, shallowRef } from 'vue';
import ProjectDetails from './ProjectDetails.vue';

const interval = 6000;
const dialog = ref(null);
const closeButton = ref(null);
const rotationButton = ref(null);
const progressFill = ref(null);
const supported = ref(false);
const reducedMotion = ref(false);
const showProgress = ref(false);
const playing = ref(false);
const project = shallowRef(null);
const currentIndex = ref(0);
const direction = ref(0);

const slides = computed(() => project.value?.slides ?? []);
const slide = computed(() => slides.value[currentIndex.value]);
const canRotate = computed(() => slides.value.length > 1);
const projectUrl = computed(() => project.value?.url?.trim());
const rotationLabel = computed(() => playing.value ? '暫停自動輪播' : '播放自動輪播');

let rotationTimer;
let progressAnimation;
let motionPreference;
let hoveringImage = false;
let touchStart = null;

// 停止目前的倒數與進度動畫。
function stopCountdown() {
  window.clearTimeout(rotationTimer);
  progressAnimation?.cancel();
  showProgress.value = false;
}

// 視窗開啟且頁面可見時，安排下一次輪播。
function scheduleRotation() {
  stopCountdown();
  if (!playing.value || !dialog.value?.open || document.hidden || hoveringImage) return;

  if (!reducedMotion.value) {
    showProgress.value = true;
    progressAnimation = progressFill.value?.animate(
      [{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }],
      { duration: interval, fill: 'forwards' },
    );
  }

  // 倒數結束後前進一張，並重新倒數。
  rotationTimer = window.setTimeout(() => {
    if (!dialog.value?.open) return;
    showSlide(currentIndex.value + 1, 1);
    scheduleRotation();
  }, interval);
}

// 同步播放按鈕、計時與讀屏播報。
function setPlaying(enabled) {
  playing.value = enabled && canRotate.value;
  scheduleRotation();
}

// 循環切換圖片，記住方向以帶入對應的轉場。
function showSlide(index, slideDirection) {
  direction.value = slideDirection;
  currentIndex.value = (index + slides.value.length) % slides.value.length;
}

// 手動導覽先暫停自動播放。
function selectSlide(index) {
  setPlaying(false);
  showSlide(index, Math.sign(index - currentIndex.value));
}

// 切換到所選作品，從第一張圖開啟視窗。
function open(newProject) {
  if (!supported.value || !newProject.slides.length) return false;
  project.value = newProject;
  currentIndex.value = 0;
  direction.value = 0;
  hoveringImage = false;
  touchStart = null;

  // 等待 Vue 填入標題與圖片，讓原生視窗正確處理焦點。
  nextTick(() => {
    if (!dialog.value || dialog.value.open) return;
    dialog.value.showModal();
    closeButton.value?.focus();
    setPlaying(!reducedMotion.value);
  });
  return true;
}

defineExpose({ open, supported });

// 原生視窗關閉後停止輪播。
function handleClose() {
  if (!dialog.value?.open) setPlaying(false);
}

// 讓左右方向鍵可切換作品圖片。
function handleKeydown(event) {
  if (!canRotate.value || (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight')) return;
  event.preventDefault();
  selectSlide(currentIndex.value + (event.key === 'ArrowRight' ? 1 : -1));
}

// 鍵盤焦點移到縮圖、方向鍵或連結時，先停在當前圖片。
function handleFocus(event) {
  if (playing.value && event.target !== closeButton.value && event.target !== rotationButton.value) {
    setPlaying(false);
  }
}

// 點擊面板外的背景時關閉視窗。
function handleBackdropClick(event) {
  if (event.target === dialog.value) dialog.value.close();
}

// 滑鼠在大圖上移動時暫停倒數，移開後再繼續。
function handleImageHover(event) {
  if (event.pointerType !== 'mouse') return;
  const hovering = event.type === 'pointermove';
  if (hovering === hoveringImage) return;
  hoveringImage = hovering;
  scheduleRotation();
}

// 記住大圖上的單指手勢起點。
function handleTouchStart(event) {
  touchStart = event.touches.length === 1 && event.target instanceof HTMLImageElement
    ? event.touches[0]
    : null;
}

// 辨識水平滑動，同時保留垂直捲動。
function handleTouchEnd(event) {
  if (!touchStart || !canRotate.value) return;
  const end = event.changedTouches[0];
  const horizontal = end.clientX - touchStart.clientX;
  const vertical = end.clientY - touchStart.clientY;
  clearTouch();
  if (Math.abs(horizontal) > 45 && Math.abs(horizontal) > Math.abs(vertical)) {
    selectSlide(currentIndex.value + (horizontal < 0 ? 1 : -1));
  }
}

// 清除完成或中止的觸控手勢。
function clearTouch() {
  touchStart = null;
}

// 轉場期間只讓讀屏工具讀取新圖片。
function hideLeavingImage(image) {
  image.setAttribute('aria-hidden', 'true');
}

// 系統要求減少動態效果時，停止自動播放並關閉轉場。
function updateMotionPreference() {
  reducedMotion.value = motionPreference.matches;
  if (reducedMotion.value) setPlaying(false);
}

onMounted(() => {
  supported.value = typeof dialog.value?.showModal === 'function';
  motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
  updateMotionPreference();
  motionPreference.addEventListener('change', updateMotionPreference);
  document.addEventListener('visibilitychange', scheduleRotation);
});

onBeforeUnmount(() => {
  stopCountdown();
  motionPreference?.removeEventListener('change', updateMotionPreference);
  document.removeEventListener('visibilitychange', scheduleRotation);
});
</script>

<template>
  <dialog
    ref="dialog"
    class="gallery"
    aria-labelledby="gallery-title"
    @close="handleClose"
    @keydown="handleKeydown"
    @focusin="handleFocus"
    @click="handleBackdropClick"
  >
    <div class="gallery-panel">
      <div class="gallery-header">
        <div>
          <p class="gallery-category">{{ project?.category }}</p>
          <h2 id="gallery-title" class="project-brand">
            <img v-if="project?.logo" class="project-logo" :src="project.logo" alt="">
            {{ project?.title }}
          </h2>
        </div>
        <form method="dialog">
          <button ref="closeButton" class="gallery-button gallery-close" type="submit" aria-label="關閉作品" autofocus>×</button>
        </form>
      </div>

      <div
        class="gallery-stage"
        :style="{ '--slide-direction': direction }"
        @pointermove="handleImageHover"
        @pointerleave="handleImageHover"
        @touchstart.passive="handleTouchStart"
        @touchend.passive="handleTouchEnd"
        @touchcancel="clearTouch"
      >
        <Transition name="gallery-slide" :css="!reducedMotion && direction !== 0" @before-leave="hideLeavingImage">
          <img v-if="slide" :key="`${project.id}-${currentIndex}`" class="gallery-image" :src="slide.src" :alt="slide.alt">
        </Transition>
        <button v-show="canRotate" class="gallery-button gallery-arrow gallery-previous" type="button" aria-label="上一張" @click="selectSlide(currentIndex - 1)">←</button>
        <button v-show="canRotate" class="gallery-button gallery-arrow gallery-next" type="button" aria-label="下一張" @click="selectSlide(currentIndex + 1)">→</button>
        <div v-show="showProgress" class="gallery-progress" aria-hidden="true"><span ref="progressFill"></span></div>
      </div>

      <div class="gallery-navigation">
        <div v-show="canRotate" class="gallery-thumbnails" role="group" aria-label="選擇作品圖片">
          <button
            v-for="(item, index) in slides"
            :key="index"
            type="button"
            :aria-label="`第 ${index + 1} 張：${item.label}`"
            :aria-current="index === currentIndex ? 'true' : undefined"
            @click="selectSlide(index)"
          ><img :src="item.src" alt=""></button>
        </div>
        <div class="gallery-playback">
          <p class="gallery-status" :aria-live="playing ? 'off' : 'polite'" aria-atomic="true">
            {{ slide ? `${slide.label} · ${currentIndex + 1} / ${slides.length}` : '' }}
          </p>
          <button
            v-show="canRotate"
            ref="rotationButton"
            class="gallery-button gallery-rotation"
            type="button"
            :data-playing="playing ? '' : undefined"
            :aria-label="rotationLabel"
            :title="rotationLabel"
            @click="setPlaying(!playing)"
          ><span aria-hidden="true"></span></button>
        </div>
      </div>

      <div v-if="project" class="gallery-footer">
        <ProjectDetails class="gallery-description" :project="project" />
        <a v-if="projectUrl" class="work-link gallery-link" :href="projectUrl">前往作品 <span aria-hidden="true">↗</span></a>
      </div>
    </div>
  </dialog>
</template>

<style scoped>
.gallery-slide-enter-active, .gallery-slide-leave-active {
  transition: opacity .36s cubic-bezier(.22, .61, .36, 1),
    transform .36s cubic-bezier(.22, .61, .36, 1);
}

.gallery-slide-leave-active { position: absolute; inset: 0; pointer-events: none; }
.gallery-slide-enter-from { opacity: 0; transform: translateX(calc(12px * var(--slide-direction))); }
.gallery-slide-leave-to { opacity: 0; transform: translateX(calc(-10px * var(--slide-direction))); }
</style>
