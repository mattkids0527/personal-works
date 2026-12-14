# USER GUIDE

## 工作準則

- 開始 session 時應依序讀取：工作準則 → 工作目錄 → 工作原則。
- 程式碼每個方法上應註解，簡短扼要說明用意。
- 程式碼註解不要包含跟工作有關的編號（R1、N1 等等），這些對程式碼來說不重要。
- 若使用者有要求程式碼撰寫風格，可以依照使用者風格編寫 CLAUDE.md，並可隨著專案進行、因應專案方向不同而變更。
- 撰寫 tests 測試前，應先把測試情境條列給使用者查閱，請使用者回覆是否增減情境，確認後才開始撰寫與執行，並把測試情境條列記錄下來（記錄方式見工作原則）。
- 若使用者要求設計師技術協助，AI Agent 以設計師身份協助，依需求先刻一份 demo 畫面；畫面確認沒問題後才開始開發。

## 工作目錄

請依照以下目錄分配放置各用途的檔案。若開始 session 前缺少以下目錄，請建立並告知使用者：「工作目錄少了以下目錄，會依序建立」。

| 用途 | 目錄 |
|---|---|
| 目錄首頁 | `vibe-coding/` |
| 規格目錄 | `vibe-coding/specs/` |
| 任務目錄 | `vibe-coding/milestones/` |
| 交接任務 | `vibe-coding/handoffs/` |
| 設計畫面：討論中的 demo | `vibe-coding/ui/prototypes/` |
| 設計畫面：已拍板的畫面 | `vibe-coding/ui/features/` |
| 設計畫面：開發紀錄索引 | `vibe-coding/ui/index.md` |
| 測試：情境紀錄索引 | `vibe-coding/tests/index.md` |
| BUG 修復：修復紀錄索引 | `vibe-coding/fixs/index.md` |
| BUG 修復：修復紀錄檔案 | `vibe-coding/fixs/` |
| BUG 修復：修復完成目錄 | `vibe-coding/fixs/done/` |

## 工作原則

- 先討論 spec 規格，之後再決定開始寫程式的方向。
- 討論 spec 規格、確認實作方向後，開始寫 milestone。
- milestone 是計畫書，內容包含：
  - 要實作的 spec 規格書
  - 需要開始的任務，並把任務拆分成 Task 步驟
  - 步驟定義以一個段落為主（請與使用者討論拆分方向後決定）
- 每一份 milestone 依照每一項 Task 依序進行，每執行完一步，詢問使用者是否進行下一步 Task。
- handoff 記錄這次改動的進度交接，下次開始 session 時參考。

### 程式碼風格（模組化）

後端與前端都以「模組」為單位組織程式，一個模組負責一塊功能，自己帶齊需要的東西。

**後端（Laravel）**

- 每個模組是一個 package，放在 `backend/packages/finance/<module>/`，namespace 為 `Finance\<Module>\`，用 composer path repository 載入。
- 每個模組自己帶：`composer.json`、`src/<Module>ServiceProvider.php`、Model、Repository（介面＋實作，在 ServiceProvider 綁定）、Controller、FormRequest、Resource、`routes/api.php`、`database/migrations/`、`database/seeders/`，需要時加 Console command、config。
- ServiceProvider 負責註冊路由、migration、command、Repository 綁定；`backend/app/` 只留框架必要的部分，不放業務邏輯。
- 資料存取一律經過 Repository；跨模組只呼叫對方的 Repository 介面或公開 service，不直接查對方的資料表。
- 模組之間的依賴寫在模組的 `composer.json`，不可循環依賴。
- 測試放專案根目錄 `tests/backend/<Module>/`。

**前端（Vue）**

- 每個模組放在 `frontend/src/modules/<module>/`，自己帶：`index.ts`（對外公開的入口，含路由）、`pages/`、`components/`、`api.ts`，需要時加 `composables/`、`types.ts`。
- 計算公式的模組另外有 `engine/`：純 TypeScript，不引用 Vue 或畫面相關程式，可以單獨測試、放進 Web Worker 執行。
- 跨模組只能 import 對方的 `index.ts`，不直接 import 對方內部檔案。
- 共用的東西放 `frontend/src/shared/`（API client、共用元件、金額工具等）；`frontend/src/app/` 放進入點、版面與路由組裝。
- 測試放專案根目錄 `tests/frontend/<module>/`。
- 若有明確的 Bug 需要修正，把查到的問題依 高／中／低 風險分級，記錄成一份 md 檔放在 `vibe-coding/fixs/`，並在 `vibe-coding/fixs/index.md` 記錄修復狀態（記錄方式見下方「BUG 修復紀錄」）。

### 測試情境紀錄（`vibe-coding/tests/`）

- `vibe-coding/tests/` 只放測試情境的文件；測試程式碼與測試資料仍放在專案根目錄的 `tests/`（pytest 預設從這裡找測試）。

- `vibe-coding/tests/index.md` 若不存在，請建立，並在檔案開頭註記：「該文件記錄專案測試情境，建立原則每個任務或模組建立 日期+測試名稱 並把測試情境簡短扼要條列式紀錄，格式是id/test_name，並在index.md 條列式紀錄  id/name/datetime(YYYY-MM-dd His)」。
- 每個任務或模組建立一份情境檔，檔名為「日期-測試名稱」，例如 `vibe-coding/tests/2026-11-12-parser.md`。檔內把測試情境簡短條列，每條格式為 `id/test_name`，後面附一句情境說明。
- 每新增一份情境檔，就在 `vibe-coding/tests/index.md` 加一條 `id/name/datetime`，datetime 格式為 `YYYY-MM-dd His`（例如 `2026-11-12 113833`）。

### 畫面開發紀錄（`vibe-coding/ui/`）

- `vibe-coding/ui/index.md` 若不存在，請建立，並在檔案開頭註記：「該文件記錄畫面開發紀錄」。
- 討論中的 demo 畫面存在 `vibe-coding/ui/prototypes/<日期時間-畫面名稱>/`（例如 `vibe-coding/ui/prototypes/20261112-1430-dashboard/`），以 html、css、js 檔案存放。
- 討論拍板的 demo 畫面，把檔案轉移到 `vibe-coding/ui/features/` 底下。
- 每個畫面進到 `vibe-coding/ui/features/` 時，在該畫面目錄內把畫面情境簡短條列（例如 `vibe-coding/ui/features/<畫面名稱>/README.md`），每條格式為 `id/ui_name`；並在 `vibe-coding/ui/index.md` 加一條 `id/name/datetime`，datetime 格式為 `YYYY-MM-dd His`。

### BUG 修復紀錄（`vibe-coding/fixs/`）

- `vibe-coding/fixs/index.md` 若不存在，請建立，並在檔案開頭註記：「該文件記錄 Bug 修復狀態，每份修復紀錄一條，status 為 完成／待修復／修復未完成」。
- 每次有明確 Bug 要修正時建立一份修復紀錄，檔名為「任務_日期」，例如 `vibe-coding/fixs/M5-T4_2026-11-23.md`。檔內把問題依 **高／中／低** 風險分區條列，每條寫出問題、發生情境、相關檔案位置與修正方向。
- 修復紀錄的每一條除了「修正方向」（要改什麼、為什麼這樣改、不採用哪種做法及原因），還要附「建議修法」，讓之後照著修時不必重新研究：
  - 附可以直接套用的範例程式（含方法註解），並先核對實際的型別與 cast、欄位名稱、既有測試 helper，避免範例本身就跑不過。
  - 寫出修改涉及的所有檔案（介面與實作、FormRequest、controller、註解、測試情境檔等），資料存取仍照模組規則經過 Repository。
  - 寫出驗證方式：要補或改的測試，以及「暫時改壞程式、確認測試會失敗、再還原」的檢查步驟；測不到的情境（例如同時送出的請求）要註明原因與替代的確認方式。
  - 數個項目可以用同一處修改解決時互相註明，並在檔案開頭寫出建議修復順序。
  - 審查時發現的既有問題（不是這次改動造成的）也列成正式項目並標註「既有問題」，不要只放在「範圍外」帶過。
  - 修完後在該條補上「修正結果」，寫出實際做法；與建議修法不同時說明原因。
- 每新增一份修復紀錄，就在 `vibe-coding/fixs/index.md` 加一條，格式為 `檔名/任務/日期/status`，status 只用以下三種：
  - `待修復`：已記錄、尚未開始修。
  - `修復未完成`：已修一部分，檔內標出哪些已修、哪些未修。
  - `完成`：檔內所有問題都已修正（或與使用者確認不修）。
- 修復完成的紀錄檔移到 `vibe-coding/fixs/done/`，並同步更新 `vibe-coding/fixs/index.md` 該條的狀態與檔案路徑；其他文件引用該紀錄的路徑也一併更新。
- 修復項目延後到其他 milestone 或正式站驗收時：
  - 在修復紀錄該條寫明排入哪個 milestone／Task，以及要怎麼驗收。
  - 在接手的 milestone Task 裡註明對應的修復紀錄檔名與項目編號，讓完成時知道要回頭更新。
- milestone 結案或正式站驗收完成時，檢查 `vibe-coding/fixs/index.md` 中狀態為 `修復未完成` 的紀錄：
  - 有相關項目就在該條補上驗收結果（日期、依據、未提供的驗收輸出也要註明）。
  - 檔內所有項目都完成時，更新檔案開頭的「目前狀態」，把紀錄移到 `done/`，並更新 index 狀態為 `完成`。
  - 原定驗收方式已不適用時（例如正式站資料已不同），寫明原因與改用的驗收方式。

