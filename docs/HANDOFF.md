# 專案交接（text-diff）

## 目標與使用情境
- 專為非工程師（簽約、審稿、報價比對）設計的純靜態、純本機、零上傳中文文字差異抓漏工具。
- 中文顯示名：**字句抓漏**；資料夾、GitHub 儲存庫與 Pages 路徑同名：`text-diff`。
- 裝置定位：一般全裝置工具（手機／平板直向優先，兼顧桌面並排審稿）。

## 使用者已確認的偏好、專案例外及原因
- 使用者授權依設計提案預設方案實作 v001 並於檢查後下達「發布，收尾」。
- 已採納之 80/20 極簡決策：
  - 首版僅支援貼上 ＋ 本機 `.txt` / `.md` 匯入（零外部套件，確保離線單檔輕量穩定）。
  - 預設寬鬆模式（自動忽略 PDF 複製常見的單行斷行與多餘空白），「嚴格比對空白與換行」收進「？」偏好設定。
  - 預設不寫入 `localStorage` 保護公用電腦隱私，「記住上次輸入（僅存本機）」收進「？」偏好設定（預設關）。
  - 頂部固定 `v001 by TaiOne` 純文字署名，說明底部附 `https://peterkuo.github.io/webApps/` 原生連結（R042）。

## 檔案分工、資料保存、版本與快取機制
- `diff.js`：純前端中文段落／句子／詞元級差異引擎與金額、日期、百分比、數字異動抽出器。
- `app.js`：UI 互動、範例載入、匯入／貼上／清空復原、檢視切換、跳轉與偏好設定。
- `index.html`、`style.css`：無印極簡再生紙風格版面、安全區留白、響應式配置與「？」對話框。
- `sw.js`、`site.js`、`download.js`、`versions.js`、`locales.js`：沿用 `webapp-kit` 標準快取隔離、離線單檔與歷史版本機制。
- 版本：`v001`（`version.js`）。

## 單檔離線版產生與驗收、授權和素材來源
- 已透過 `node tools/icons.mjs` 產生原創無印風 PNG 圖示（180/192/512），並透過 `node tools/offline.mjs` 產出 `offline.html`。
- 授權：MIT License（`LICENSE`），無外部字型、無 CDN、無第三方套件。

## 本次更新的通用偏好與範本同步狀態
- 已從 `webapp-kit` 產生基準 `.webapp-kit` 與 `docs/WEBAPP-RULES.md`，已補齊 `tools/directory-names.json` 全部 18 語系自然在地名稱。
- 查核日期：2026-12-25。

## 共用 webApps.html 與 GitHub 公開 webApps 目錄各自的登記及驗收狀態
- **Local 測試清單（`webapp-kit/webApps.html`）**：已執行 `node tools/catalog.mjs --add text-diff "字句抓漏"` 與 `--refresh` 完成登記與刷新。
- **GitHub 公開目錄（`webApps`）**：因當下 `webApps` 寫入鎖正由多筆既有排程持有／排隊中（`night-light` 等 7 筆），為遵守不搶鎖規範，首次公開收錄留待 `webApps` 鎖空閒後再以 `node tools/public-directory.mjs` 補登並驗證。

## 本機預覽、測試、建置及發布指令
- 產生離線單檔：`node tools/offline.mjs`
- 執行驗證測試：`node --test tools/verify.mjs`
- 啟動本機預覽：`node tools/preview.mjs`（預設 `http://127.0.0.1:4173`）
- 標準發布：`node tools/publish.mjs`

## GitHub 儲存庫、分支、Pages 來源、正式網址
- GitHub 儲存庫：`https://github.com/peterkuo/text-diff`（public）
- 分支與 Pages 來源：`main` 根目錄（`/`），`https_enforced: true`
- 正式網址：`https://peterkuo.github.io/text-diff/`
- 首次發布提交：`0b6ddccefa98fca5ce89d737ba256fa88eb510de`（`v001`）

## 如何查核線上版本與本機待發布內容
- `git rev-parse HEAD` 比對 `git ls-remote origin refs/heads/main`
- 查核 `https://peterkuo.github.io/text-diff/version.js` 與 GitHub Pages 最新建置狀態（`gh api repos/peterkuo/text-diff/pages/builds/latest`）

## 統計、搜尋驗證及索引狀態
- GoatCounter 統計端點已接入 `site.js`（`/text-diff/`），僅於正式站連線瀏覽時觸發；尚未接入 Google Search Console。

## 已測項目與結果、實機待測項目
- 已測：`node --check` 靜態語法檢查通過；`index.html` / `offline.html` 唯一 ID 檢查通過；`node --test tools/verify.mjs` **19 / 19 全部通過**（含 18 語系 `directory-names.json`、離線單檔、歷史封存、快取隔離與中文合約比對單元測試）；GitHub Pages 建置狀態 `built`（commit `0b6ddccefa98fca5ce89d737ba256fa88eb510de`）。
- 待測：iPhone / iPad Safari 與 Android Chrome 實機安全區、螢幕鍵盤捲動、加入主畫面與離線重開；公開目錄 `webApps` 首次收錄同步。

## 已知限制與下一步
- 第一版僅處理純文字（`.txt` / `.md` 與複製貼上），不直接解析 `.docx` / `.pdf` 二進位檔。
- 介面專用文案目前優先完整提供繁體中文（`zh-TW`）與英文（`en`），其餘 16 語系共用介面完整翻譯、專用文案回退英文；待後續迭代可按需補齊全部 18 語系專用文案。
- 待 `webApps` 專案鎖空閒後，補跑公開目錄收錄同步並確認 `https://peterkuo.github.io/webApps/` 出現「字句抓漏」。
