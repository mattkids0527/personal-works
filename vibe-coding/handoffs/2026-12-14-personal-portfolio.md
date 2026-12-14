# 個人作品集正式版交接

2026-12-14 已完成 [Milestone Task 1 至 Task 5](../milestones/2026-12-14-personal-portfolio.md)，並通過本機驗收。網站尚未部署至公開站。

- 拍板稿已移到 [ui/features/personal-portfolio](../ui/features/personal-portfolio/README.md)，並登記於 UI 索引。
- 正式網站由根目錄的 Vite 入口與 Vue 元件提供。拍板稿的樣式及圖片由正式站引用，並隨建置輸出。
- `npm run build` 已確認成功。以 Chromium 打開部署在子目錄的建置產物，確認圖片載入、人像浮動、輪播自動播放、鍵盤與手機手勢，並確認停用 JavaScript 時仍可讀取首頁與展開作品說明。
- 姓名、自介、正式頭像和 Fitness App 作品內容可從 [src/content.js](../../src/content.js) 更新。作品連結欄位目前留空。
- 首件作品已收錄九張本機展示截圖，存放於 `src/assets/fitness-app/`。Gemini 分析使用預先寫入的示意結果，Google 登入僅展示入口，TOTP 截圖拍攝於示範帳號登入後的驗證頁。
- 正式內容已重新執行 `npm run build`，並透過 Chromium 在 390 px 與 1360 px 寬度驗證頭像、簡述與九張輪播圖片。停用 JavaScript 時可展開作品說明。
- 頭像固定使用圖示浮動，預設持續播放並遵循系統減少動態效果設定。Fitness App 的作品卡與詳情使用原專案的 PWA 圖示，詳情以條列呈現專案、前後端技術、PWA 支援、AI 協作與功能。
- 開發時可在專案根目錄執行 `npm run dev`。要預覽靜態產物，先執行 `npm run build`，再執行 `npm run preview`。部署時使用整個 `dist/` 目錄。
- 本機規範檔 `AGETNS.md` 已排除 Git 追蹤，檔案保留在本機。
