# 字句抓漏（text-diff）專案規範

本專案遵循 `C:\projects\webApp\webapp-kit` 共用規範，完整規則快照見 `docs/WEBAPP-RULES.md`。

## 專案定位與例外

- **產品定位**：專為非工程師設計的純本機、零上傳中文合約／文件差異對照工具（無印極簡風）。
- **裝置優先順序**：一般全裝置工具（手機與平板直向觸控優先，兼顧桌面滑鼠與鍵盤）。
- **隱私預設例外**：預設**不將使用者貼上的文字寫入 `localStorage`**，僅存於分頁記憶體（關閉即清），避免公用電腦外洩合約內容；使用者可於「？」偏好設定手動開啟「記住上次輸入（僅存本機）」。
- **階段 A 語系策略**：依 `EFFICIENCY.md`，探索與 UI 調整期先以繁體中文（`zh-TW`）與英文（`en`）為主要應用文案（集中於 `app.js` 的 `APP_COPY`），其餘 16 語系先保留 `locales.js` 共用介面翻譯並回退至英文；待介面定案後、發布前（階段 B）一次補齊 18 語系與 `tools/directory-names.json`。
- **R042 離線外部連結**：`offline.html` 與歷史封存檢查放行 R042 指定的 `https://peterkuo.github.io/webApps/` 外部連結，維持其他所有外部資源禁止原則。

## 常用指令

```powershell
# 產生圖示與離線單檔
node tools/icons.mjs
node tools/offline.mjs

# 執行單元與規範測試
node --test tools/verify.mjs

# 啟動本機預覽（預設 http://127.0.0.1:4173）
node tools/preview.mjs
```
