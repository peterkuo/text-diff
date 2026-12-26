# 專案交接（text-diff）

## 目標與使用情境
- 專為非工程師（簽約、審稿、報價比對）設計的純靜態、純本機、零上傳中文文字差異抓漏工具。
- 中文顯示名：**字句抓漏**；資料夾、GitHub 儲存庫與 Pages 路徑同名：`text-diff`。
- 裝置定位：一般全裝置工具（手機／平板直向優先，兼顧桌面並排審稿）。

## 使用者已確認的偏好、專案例外及原因
- 使用者授權依設計提案預設方案實作 `v001` 並發布；`v002`（2026-12-25）依使用者全權委任完成 `webapp-kit` `d6540e5` 最新規範升級、R053 分享按鈕、防禦性前端、UI 打磨、GitHub Actions CI 與 `v001` 歷史封存；`v003`（2026-12-26）依 `docs/REVIEW.md` 完成關鍵 Bug 與 Top 3 修繕。
- 已採納之 80/20 極簡決策：
  - 僅支援貼上 ＋ 本機 `.txt` / `.md` 匯入（零外部套件，確保離線單檔輕量穩定）。
  - 預設寬鬆模式（自動忽略 PDF 複製常見的單行斷行與多餘空白），「嚴格比對空白與換行」收進「？」偏好設定。
  - 預設不寫入瀏覽器儲存空間以保護公用電腦隱私，「記住上次輸入（僅存本機）」收進「？」偏好設定（預設關）。
  - **R053 分享按鈕歸類**：純個人即時工具，置於「？」說明頁頂端顯眼處（`#shareApp`），守住主頁 80/20 極簡；點擊優先呼叫 `navigator.share`，不支援或失敗時降級複製乾淨正式網址 `https://peterkuo.github.io/text-diff/`（絕不夾帶輸入內容或查詢參數），並於對話框頂部固定預留空間顯示 1.8s 非擠動提示。
  - 頂部固定 `v003 by TaiOne` 純文字署名（非 Beta，維持正式版標記），說明底部附 `https://peterkuo.github.io/webApps/` 原生連結（R042）。

## 檔案分工、資料保存、版本與快取機制
- `diff.js`：純前端中文段落／句子／詞元級差異引擎（含 2-gram 相似度段落配對）與金額（含大／小寫中文數字）、時間（`HH:MM`）、日期（排除小分數誤判）、百分比、數字異動抽出器。
- `app.js`：UI 互動（單邊空欄防呆、貼上／匯入／載入範例前備份復原、對調同步復原狀態、單處變動可跳轉、純條文修改摘要複製與低調出處、嚴格模式結果頁徽章）、防禦性儲存包裝（`text-diff.prefs` 含 `schemaVersion: 1`）、全域錯誤逃生橫幅（重設設定＋`history.go(0)` 重載）、R053 分享與剪貼簿降級、R098 Top Layer Popover Toast（1.8s）、`?`／`Esc`／`Ctrl/⌘+Enter` 快捷鍵；`APP_COPY` 完整支援 `zh-TW`、`zh-CN`、`en`、`ja`、`ko` 並優雅回退英文。
- `index.html`、`style.css`：將低頻 `#language` 選單收進「？」偏好設定以維持主頁極簡、手機 `--top-gap` 收斂至 `20px`（R100）、`#toast` 啟用 `popover="manual"`（R098）、Open Graph meta、共用 Design Tokens（`--tap-min: 44px`）、WCAG AA 對比度修正、`prefers-reduced-motion` 與離線 LICENSE `<pre>` 防溢位。
- `locales.js`：18 語系共用介面與新增 R053 分享文案（`shareApp`、`shareCopied`、`shareFailed`）。
- `sw.js`、`site.js`、`download.js`、`versions.js`：沿用 `webapp-kit` 標準快取隔離、離線單檔與歷史版本機制。
- `tools/smoke.mjs`、`.github/workflows/verify.yml`：GitHub Actions 自動跑 `node --test tools/verify.mjs`、Playwright 桌機/手機煙霧測試與部署後 Pages 巡檢。
- 版本：`v003`（`version.js`）；歷史封存：`history/v001.html` 與 `history/index.json`（自 `origin/main` `db9451b` 封存）。

## 單檔離線版產生與驗收、授權和素材來源
- 原創無印風 PNG 圖示（180/192/512，由 `tools/icons.mjs` 產生）；`offline.html` 由 `tools/offline.mjs` 重建為 `v003`。
- 授權：MIT License（`LICENSE`），零外部字型、零 CDN、零第三方執行期套件。

## 本次更新的通用偏好與範本同步狀態
- 對齊 `webapp-kit` `d6540e5`（2026-12-25）：四層 `docs/KNOWLEDGE.md`（≤ 150 行）、`AGENTS.md` 納入開工必讀與 `收尾` SOP、防禦性前端與逃生出口、Design Tokens 與微互動契約、Open Graph、R053 分享按鈕（18 語系）、`.github/workflows/verify.yml` 與 `tools/smoke.mjs`。
- 查核日期：2026-12-25。

## 共用 webApps.html 與 GitHub 公開 webApps 目錄各自的登記及驗收狀態
- **Local 測試清單（`webapp-kit/webApps.html`）**：已於 `v001` 登記（`text-diff` / 「字句抓漏」）。
- **GitHub 公開目錄（`webApps`）**：本輪依協調指示不直接改動 `webApps`，由協調者統一批次同步版號與收錄。

## 本機預覽、測試、建置及發布指令
- 編下一版並重建離線單檔：`node tools/prepare-preview.mjs`
- 單獨重建離線單檔：`node tools/offline.mjs`
- 執行單元與規範測試：`node --test tools/verify.mjs`
- 執行無頭瀏覽器煙霧測試（Playwright / CI）：`node tools/smoke.mjs`
- 啟動本機預覽：`node tools/preview.mjs`（預設 `http://127.0.0.1:4173`）
- 封存舊版：`node tools/history.mjs <origin/main full sha>`
- 標準發布：`node tools/publish.mjs`

## GitHub 儲存庫、分支、Pages 來源、正式網址
- GitHub 儲存庫：`https://github.com/peterkuo/text-diff`（public）
- 分支與 Pages 來源：`main` 根目錄（`/`），`https_enforced: true`
- 正式網址：`https://peterkuo.github.io/text-diff/`
- 上一版：`v001`（`0b6ddccefa98fca5ce89d737ba256fa88eb510de`＋交接文件 `db9451b6be164eab7d33fdba216a7b98950d6104`，已封存至 `history/v001.html`）。

## 如何查核線上版本與本機待發布內容
- `git rev-parse HEAD` 比對 `git ls-remote origin refs/heads/main`
- 查核 `https://peterkuo.github.io/text-diff/version.js`、`history/index.json` 與 GitHub Actions CI `Verify Web App` 狀態。

## 統計、搜尋驗證及索引狀態
- GoatCounter 統計端點已接入 `site.js`（`/text-diff/`），僅於正式站連線瀏覽時觸發；尚未接入 Google Search Console。

## 已測項目與結果、實機待測項目
- **`v003` 自動化驗收（2026-12-26，全數通過）**：
  - `node --check` 全 `.js` 通過；`node tools/offline.mjs` 重建 `offline.html` 通過。
  - `node --test tools/verify.mjs`：**19 / 19 全部通過**（新增測試覆蓋小寫中文金額、`HH:MM` 時間、`1/2` 分數防誤判與插段相似度配對）。
  - `node C:\projects\webApp\webapp-kit\tools\stability-lint.mjs text-diff`：**PASS（0 error, 0 warn）**。
  - `node C:\projects\webApp\webapp-kit\tools\stability-smoke.mjs text-diff`：**PASS（5/5 gates）**。
- **待測（實機）**：iPhone / iPad Safari 與 Android Chrome 實機安全區、系統原生分享面板（`navigator.share`）、螢幕鍵盤捲動、加入主畫面與離線重開。

## 已知限制與下一步
- 本工具僅處理純文字（`.txt` / `.md` 與複製貼上），不直接解析 `.docx` / `.pdf` 二進位檔。
- `APP_COPY` 應用專用文案已完整提供 `zh-TW`、`zh-CN`、`en`、`ja`、`ko`，其餘語系回退英文（共用介面與 R053 分享文案完整支援 18 語系）。
- 尚未收錄至 `webApps` 公開清單，待批次統一處理。
