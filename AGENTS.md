# Wardrobe Master 專案協作守則

本文件是 Wardrobe Master 的專屬專案守則。跨專案共同規範（Git 安全、進度詞彙、禁 Emoji、UI 互動穩定性等）請見父目錄 [`../AGENTS.md`](../AGENTS.md)。

> 規則整併說明：原 `.agents/rules/ui-guidelines.md` 已整併至本文件，不再使用 `.agents/rules/` 作為規則來源。

## 1. 技術架構與唯一來源

- 原生 HTML / CSS / JavaScript + PWA（`index.html`、`styles.css`、`app.js`、`seed-items.js`、`sw.js`），無需 build step。
- UI 元件與樣式架構規範詳見 [`UI_ARCHITECTURE.md`](./UI_ARCHITECTURE.md)；共用衣物卡片使用 `buildItemCard()`，照片、品牌與名稱呈現原語分開維護。
- `main` 分支為 GitHub Pages 正式發布來源；每次更新 JS、CSS 或 HTML 後，須同步更新 `index.html` 與 `sw.js` 的資產版本參數與 Service Worker 快取名稱，避免 iPhone PWA 舊快取殘留。

## 2. iOS PWA 視口與底部導覽列規範（嚴防「下巴」白邊重現）

- **Tab bar 必須永遠為 `position: fixed; bottom: 0; left: 0; right: 0;`**：嚴禁改成 `position: absolute`，否則在 iOS PWA standalone 模式下容易因 safe area 或 viewport 高度差產生底部白邊。
- **嚴禁用 JavaScript 動態設定 `#app.style.height = screen.height` 或強制寫死 height**：這會使 WebKit body 產生溢出並破壞觸控座標映射（導致點擊日期整列位移）。
- `#mainScroll` 必須具備 `padding-bottom: calc(96px + var(--safe-bottom))`，確保內容可平滑捲動至 Tab bar 上方而不被遮擋。
- Header 圖標夜間模式樣式（`.icon-btn` 等）必須嚴格限定在 `#app.is-home-view.is-night-view`，禁止在日曆、衣櫥等淺色背景頁面套用深色夜間按鈕。

## 3. 對話框與資料儲存防禦性設計

- 補登或表單點擊「儲存」時，必須優先寫入 `state`／`localStorage`（與 IndexedDB）並觸發 `render`，再進入後續確認或詢問流程（如洗衣狀態確認）。
- 多步驟確認對話框（`openConfirm`）的動作按鈕若會接續開啟下一個對話框，必須加上 `keepOpen: true`，嚴禁中途被 `forceCloseModal()` 意外關閉中斷。
- 雲端同步（Cloudflare Worker `/api/state`）以衣櫥端為唯一資料修改來源；外部工具若需更新雲端欄位，必須先讀取最新狀態、僅合併目標欄位後再寫回並驗證。

## 4. 指定圖示系統

- 一律使用向量 SVG 圖示（Lucide SVG / `ICONS` 字典或 CSS 圖標），禁止使用系統 Emoji。
