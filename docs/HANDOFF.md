# 專案交接（text-diff）

## 目標與使用情境
- 專為非工程師（簽約、審稿、報價比對）設計的純靜態、純本機、零上傳中文文字差異抓漏工具。
- 中文顯示名：**字句抓漏**；資料夾與未來 Repo／Pages 名稱：`text-diff`。
- 裝置定位：一般全裝置工具（手機／平板直向優先，兼顧桌面並排審稿）。

## 使用者已確認的偏好、專案例外及原因
- 使用者授權先完全依設計提案預設方案實作第一版（v001），待檢查後再決定後續調整與 Git／GH 發布。
- 已採納之 80/20 極簡決策：
  - 首版僅支援貼上 ＋ 本機 `.txt` / `.md` 匯入（無外部肥大套件，確保離線單檔輕量穩定）。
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
- 已從 `webapp-kit` 產生基準 `.webapp-kit` 與 `docs/WEBAPP-RULES.md`（未執行 `git init`／`git commit`，待使用者同意 Git 後再初始化）。
- 查核日期：2026-12-25。

## 共用 webApps.html 與 GitHub 公開 webApps 目錄各自的登記及驗收狀態
- 尚未登記與發布（待第一版驗收定案並取得 Git & GH 授權後於階段 B 補齊 18 語系 `tools/directory-names.json` 與清單一行介紹）。

## 本機預覽、測試、建置及發布指令
- 產生離線單檔：`node tools/offline.mjs`
- 執行驗證測試：`node --test tools/verify.mjs`
- 啟動本機預覽：`node tools/preview.mjs`（預設 `http://127.0.0.1:4173`）

## GitHub 儲存庫、分支、Pages 來源、正式網址
- 尚未建立 Git 儲存庫（等待使用者確認「要不要 git & gh？」）。

## 已測項目與結果、實機待測項目
- 已測：`node --check` 靜態語法檢查通過；`index.html` / `offline.html` 唯一 ID 檢查通過；`node --test tools/verify.mjs` 18/18 通過（1 項 `directory-names.json` 依階段 A 規範跳過）。
- 待測：無頭瀏覽器自動化煙霧測試（本機未安裝 Playwright）、iPhone / iPad Safari 與 Android Chrome 實機安全區、螢幕鍵盤捲動、加入主畫面與離線重開。

## 已知限制與下一步
- 第一版僅處理純文字（`.txt` / `.md` 與複製貼上），不直接解析 `.docx` / `.pdf` 二進位檔。
- 下一步：請使用者檢查本機預覽與互動體驗，確認是否需微調，或進入階段 B（補齊多語系、公開清單介紹）及確認「要不要 git & gh？」。
