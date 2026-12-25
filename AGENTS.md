# 字句抓漏（text-diff）專案規範

本專案遵循 `C:\projects\webApp\webapp-kit` 共用規範，完整規則快照見 `docs/WEBAPP-RULES.md`。開工先按固定順序讀 `README.md` → `docs/HANDOFF.md` → `docs/KNOWLEDGE.md`（**必先完整讀完第一層「願景／憲法／真人原話」與第二層「給人看的技術真相」，絕不擅改真人原話與憲法**），預設嚴格隔離不讀其他專案。使用者說「`收尾`」時依共用庫標準收尾 SOP 辦理。

## 專案定位與例外

- **產品定位**：專為非工程師設計的純本機、零上傳中文合約／文件差異對照工具（無印極簡風）。
- **裝置優先順序**：一般全裝置工具（手機與平板直向觸控優先，兼顧桌面滑鼠與鍵盤）。
- **隱私預設例外**：預設**不將使用者貼上的文字寫入瀏覽器儲存空間**，僅存於分頁記憶體（關閉即清），避免公用電腦外洩合約內容；使用者可於「？」偏好設定手動開啟「記住上次輸入（僅存本機）」。
- **R053 分享按鈕歸類**：純個人即時工具，置於「？」說明頁頂端顯眼處，守住主頁 80/20 極簡。
- **階段 A 語系策略**：共用介面與 R053 分享文案完整支援 18 語系（`locales.js`）；應用專用文案（`APP_COPY`）目前完整提供繁體中文（`zh-TW`）與英文（`en`），其餘語系回退英文。
- **R042 離線外部連結**：`offline.html` 與歷史封存檢查放行 R042 指定的 `https://peterkuo.github.io/webApps/` 外部連結，維持其他所有外部資源禁止原則。

## 常用指令

```powershell
# 產生圖示與離線單檔
node tools/icons.mjs
node tools/offline.mjs

# 執行單元與規範測試
node --test tools/verify.mjs

# 執行無頭瀏覽器煙霧測試（需安裝 playwright 或於 GitHub Actions 執行）
node tools/smoke.mjs

# 啟動本機預覽（預設 http://127.0.0.1:4173）
node tools/preview.mjs
```
