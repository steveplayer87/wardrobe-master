# AI_STATUS — Wardrobe Master

> 最後更新：2026-12-01 23:05（Asia/Taipei）
> 本文件為接手時的狀態快照；開工前須重新核對 Git、工作目錄與實際程式。

## 1. 專案資訊與 Git 現況

- 專案定位：可安裝至 iPhone 主畫面的個人衣櫥、穿搭與洗衣管理 PWA。
- 本機路徑：`/Users/youhitoshiyasu/Projects/wardrobe-master`
- 遠端 Repository：`https://github.com/steveplayer87/wardrobe-master.git`
- GitHub Pages：`https://steveplayer87.github.io/wardrobe-master/`
- 當前分支：`main`
- 工作目錄狀態：有使用者未提交變更（`index.html`、`styles.css`、`sw.js` 已修改，另有 `備份json/`、`衣物照片/`、`tools/` 等未追蹤資料與備份檔；**不得擅自覆蓋、清理或整批 commit**）。

## 2. 目前目標與進行中工作

- 目前階段：功能持續迭代與文件標準化。
- 進行中：
  - `index.html`、`styles.css`、`sw.js` 的本機未提交改動（待確認內容後驗證並提交）。

## 3. 功能與任務驗證狀態

| 項目 | 目前狀態 | 驗證方式與證據 | 備註 |
|---|---|---|---|
| 核心衣櫥、穿搭、洗衣與日曆 PWA | 已部署 | GitHub Pages 運作中 | 見 `README.md` 與 `UI_ARCHITECTURE.md` |
| Cloudflare Worker + KV 雲端同步與歷史版本 | 已部署 | 見 `README.md` 紀錄（v91～v97） | 雙向同步採唯讀比對不覆蓋其他欄位 |
| 本機 `index.html` / `styles.css` / `sw.js` 修改 | 已修改 | 尚未提交與驗收 | 須先檢視 diff 再決定測試與提交 |
| 守則整併（`AGENTS.md` + `AI_STATUS.md`） | 已修改 | 已自 `.agents/rules/ui-guidelines.md` 整併 | 待提交至 Git |

## 4. 重要決策與限制

- 嚴格遵守 `AGENTS.md` 第 2 節的 iOS PWA Tab bar 固定定位與視口高度禁令。
- 更新前端檔案時必須同步更新 `index.html` 與 `sw.js` 版本參數。
- 本機 `備份json/` 與 `衣物照片/` 屬使用者資料，禁止納入不相干的 commit 或刪除。

## 5. 已知風險與待釐清

1. 目前工作目錄有未提交的 `index.html`、`styles.css`、`sw.js` 修改，接手功能開發前須先確認其目的並決定是否先測試提交。

## 6. 下一步（接手第一步）

1. 檢視 `git diff index.html styles.css sw.js`，確認未提交變更的範圍與目標。
2. 依變更執行瀏覽器／iPhone PWA 驗證，確認無誤後單獨 stage 並 commit。
