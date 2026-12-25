# 專案交接（text-diff）

## 目標與使用情境
- 專為非工程師（簽約、審稿、報價比對）設計的純靜態、純本機、零上傳中文文字差異抓漏工具。
- 中文顯示名：**字句抓漏**；資料夾、GitHub 儲存庫與 Pages 路徑同名：`text-diff`。
- 裝置定位：一般全裝置工具（手機／平板直向優先，兼顧桌面並排審稿）。

## 使用者已確認的偏好、專案例外及原因
- 使用者授權依設計提案預設方案實作 `v001` 並發布；`v002`（2026-12-25）依使用者全權委任完成 `webapp-kit` `d6540e5` 最新規範升級、R053 分享按鈕、防禦性前端、UI 打磨、GitHub Actions CI 與 `v001` 歷史封存。
- 已採納之 80/20 極簡決策：
  - 僅支援貼上 ＋ 本機 `.txt` / `.md` 匯入（零外部套件，確保離線單檔輕量穩定）。
  - 預設寬鬆模式（自動忽略 PDF 複製常見的單行斷行與多餘空白），「嚴格比對空白與換行」收進「？」偏好設定。
  - 預設不寫入瀏覽器儲存空間以保護公用電腦隱私，「記住上次輸入（僅存本機）」收進「？」偏好設定（預設關）。
  - **R053 分享按鈕歸類**：純個人即時工具，置於「？」說明頁頂端顯眼處（`#shareApp`），守住主頁 80/20 極簡；點擊優先呼叫 `navigator.share`，不支援或失敗時降級複製乾淨正式網址 `https://peterkuo.github.io/text-diff/`（絕不夾帶輸入內容或查詢參數），並於對話框頂部固定預留空間顯示 1.8s 非擠動提示。
  - 頂部固定 `v002 by TaiOne` 純文字署名（非 Beta，維持正式版標記），說明底部附 `https://peterkuo.github.io/webApps/` 原生連結（R042）。

## 檔案分工、資料保存、版本與快取機制
- `diff.js`：純前端中文段落／句子／詞元級差異引擎與金額、日期、百分比、數字異動抽出器。
- `app.js`：UI 互動、防禦性儲存包裝（`text-diff.prefs` 含 `schemaVersion: 1`，自動遷移舊鍵並於 JSON 損毀時安全降級）、全域錯誤逃生橫幅（重設設定＋`history.go(0)` 重載）、R053 分享與剪貼簿降級、1.8s 非擠動 Toast、`?`／`Esc`／`Ctrl/⌘+Enter` 快捷鍵。
- `index.html`、`style.css`：Open Graph meta（`og:type`、`og:title`、`og:description`、`og:url`、`og:image`）、共用 Design Tokens（`--bg`、`--surface`、`--ink`、`--accent`、`--line`、`--radius`、`--tap-min: 44px`）、WCAG AA 對比度修正、≥ 44×44px 觸控目標、`prefers-reduced-motion`、`.diff-block` `scroll-margin` 與離線 LICENSE `<pre>` 防溢位。
- `locales.js`：18 語系共用介面與新增 R053 分享文案（`shareApp`、`shareCopied`、`shareFailed`）。
- `sw.js`、`site.js`、`download.js`、`versions.js`：沿用 `webapp-kit` 標準快取隔離、離線單檔與歷史版本機制。
- `tools/smoke.mjs`、`.github/workflows/verify.yml`：GitHub Actions 自動跑 `node --test tools/verify.mjs`、Playwright 桌機/手機煙霧測試與部署後 Pages 巡檢。
- 版本：`v002`（`version.js`）；歷史封存：`history/v001.html` 與 `history/index.json`（自 `origin/main` `db9451b` 封存）。

## 單檔離線版產生與驗收、授權和素材來源
- 原創無印風 PNG 圖示（180/192/512，由 `tools/icons.mjs` 產生）；`offline.html` 由 `tools/offline.mjs` 重建為 `v002`。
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
- **靜態與單元測試**：`node --check` 全 `.js` 通過；`index.html` / `offline.html` 無重複 ID；`node --test tools/verify.mjs` **19 / 19 全部通過**（含 18 語系 `locales.js` + `directory-names.json`、離線單檔、`history/v001.html` 隔離驗證、快取隔離、GoatCounter 與中文合約差異比對）。
- **無頭 Edge CDP 煙霧測試（7/7 PASS，0 console.error / 0 pageerror / 0 HTTP ≥ 400）**：
  - 桌機 `1280x800` 與手機 `390x844` 無水平溢位、主按鍵可見、觸控目標 ≥ 44×44px、Open Graph meta 齊全。
  - 範例載入 → 開始對照 → 關鍵數字異動摘要 → 複製摘要 1.8s 非擠動 Toast（不改按鈕寬度、自動淡出）→ 只看變動摺疊 → 下一處跳轉 → 返回編輯。
  - 快捷鍵：輸入框內打 `?` 不誤開說明；框外按 `?` 開說明、`Esc` 關閉。
  - R053 分享：位於 `?` 頂端、`≥ 44×44px`，剪貼簿降級僅複製乾淨正式網址且顯示對話框內回饋。
  - 儲存與復原：預設不寫入草稿；開啟「記住上次輸入」後寫入 `schemaVersion: 1` 並重整還原；損毀 JSON 安全降級不白屏。
  - 全域錯誤逃生橫幅：觸發錯誤顯示橫幅，按「重設設定」正常清除並恢復。
  - 離線單檔 `file://`（手機 `390x844`）：`v002` 正常載入比對、展開 MIT LICENSE `<pre>` 無水平溢位。
- **待測（實機）**：iPhone / iPad Safari 與 Android Chrome 實機安全區、系統原生分享面板（`navigator.share`）、螢幕鍵盤捲動、加入主畫面與離線重開。

## 已知限制與下一步
- 第一版與 `v002` 僅處理純文字（`.txt` / `.md` 與複製貼上），不直接解析 `.docx` / `.pdf` 二進位檔。
- `APP_COPY` 應用專用文案完整提供繁體中文（`zh-TW`）與英文（`en`），其餘語系回退英文（共用介面與 R053 分享文案已完整支援 18 語系）。
- 發布後留意 GitHub Actions `Verify Web App` CI 結果，並由協調者統一同步 `webApps` 公開目錄。
