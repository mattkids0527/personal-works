import portrait from './assets/portrait.webp';
import fitnessLogo from './assets/fitness-app/fitness-logo.png';
import togetherDesktop from './assets/fitness-app/together-desktop.webp';
import togetherMobile from './assets/fitness-app/together-mobile.webp';
import mealsDesktop from './assets/fitness-app/meals-desktop.webp';
import mealsMobile from './assets/fitness-app/meals-mobile.webp';
import workoutsDesktop from './assets/fitness-app/workouts-desktop.webp';
import workoutsMobile from './assets/fitness-app/workouts-mobile.webp';
import geminiMeal from './assets/fitness-app/gemini-meal.webp';
import googleLogin from './assets/fitness-app/google-login.webp';
import totpChallenge from './assets/fitness-app/totp-challenge.webp';

// 讓預渲染的 HTML 和前端使用相同相對路徑，支援部署到子目錄。
function assetUrl(url) {
  if (import.meta.env.DEV) return url;
  return `./assets/${url.slice(url.lastIndexOf('/') + 1)}`;
}

export const profile = {
  name: 'Wayne',
  introduction: '我喜歡嘗試不同挑戰，很高興來到AI時代，可以把想法透過轉述交由AI達成設計做成屬於自己心中好用且喜歡的工具。',
  portrait: assetUrl(portrait),
  portraitAlt: 'Wayne 坐在駕駛座的黑白側身照',
};

// 每件作品的第一張圖也是首頁封面，url 有值時才顯示作品連結。
export const projects = [
  {
    id: 'fitness-app',
    title: 'Fitness App',
    logo: assetUrl(fitnessLogo),
    category: '網頁應用',
    summary: '記錄飲食與訓練，還能邀請好友一起練。',
    description: '飲食運動紀錄 App',
    frontend: 'TypeScript、Vue 3、Inertia.js、Tailwind CSS。支援 PWA，可從相容瀏覽器將 App 加到主畫面。',
    backend: 'PHP、Laravel 12、PostgreSQL。',
    aiCollaboration: 'Claude、Gemini、Codex',
    features: [
      '記錄飲食，包括餐點、熱量與營養素。',
      '記錄訓練動作、組數、次數、重量和有氧時間。',
      '透過「一起練」邀請好友共用課表，對照彼此的訓練進度。',
      '使用 Gemini（LLM）從餐點照片、文字描述或營養標示估算營養，也能辨識健身器材。',
      '支援 Google OAuth 登入與驗證器一次性密碼（TOTP）兩步驟驗證。',
    ],
    url: '',
    slides: [
      { src: assetUrl(togetherDesktop), label: '一起練・桌面版', alt: '桌面版一起練，並排比較兩名成員的訓練進度' },
      { src: assetUrl(togetherMobile), label: '一起練・手機版', alt: '手機版一起練，顯示共同課表與成員組數及重量' },
      { src: assetUrl(mealsDesktop), label: '飲食紀錄・桌面版', alt: '桌面版飲食紀錄，顯示早餐、午餐和晚餐的餐點及熱量' },
      { src: assetUrl(mealsMobile), label: '飲食紀錄・手機版', alt: '手機版飲食紀錄，顯示當日各餐內容與熱量' },
      { src: assetUrl(workoutsDesktop), label: '健身紀錄・桌面版', alt: '桌面版健身紀錄，顯示訓練項目、組數與重量' },
      { src: assetUrl(workoutsMobile), label: '健身紀錄・手機版', alt: '手機版健身紀錄，顯示訓練摘要與訓練動作' },
      { src: assetUrl(geminiMeal), label: 'Gemini 餐點分析・結果示意', alt: '餐點分析確認頁，顯示食物熱量、營養估算和飲食分級' },
      { src: assetUrl(googleLogin), label: 'Google 第三方登入', alt: '應用程式登入頁，提供 Google 第三方登入按鈕' },
      { src: assetUrl(totpChallenge), label: 'OTP 兩步驟驗證', alt: '兩步驟驗證頁，提供六位數驗證碼欄位與備用碼選項' },
    ],
  },
];
