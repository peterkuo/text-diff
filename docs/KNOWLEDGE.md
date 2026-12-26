# text-diff 專案知識庫

> 最後壓縮日期：2026-12-25
> 本檔為 `text-diff`（字句抓漏）專案專屬知識（純標準 Markdown、隨專案 Git 保存，換任何 AI 皆可無痛接手；壓縮後 ≤ 150 行，不抄錄全域共通規範）。完整規則見 `../webapp-kit/docs/KNOWLEDGE.md`。

## ⚠️ 待裁決衝突／待確認是否過時

（目前無）

## 🎯 第一層：願景、憲法與真人原話（神聖不可動區）

> 僅在使用者明確拍板後才可增修或廢止；壓縮時不得自動刪除或改寫。任何 AI 接手前必先完整閱讀此區。

### 專案願景與「為什麼要做」
- 專為非工程師（簽約、審稿、報價比對）設計的純本機、零上傳中文合約與文件差異抓漏工具；無印再生紙極簡風，紅綠螢光標示字句增刪，並自動抽出金額、日期、比例與數字異動。

### 🏛️ 不可動憲法原則
- **零上傳與隱私預設**：所有比對 100% 在瀏覽器本機完成；預設不將貼上文字寫入 `localStorage`（僅存分頁記憶體，關閉即清），須由使用者在「？」偏好設定手動開啟「記住上次輸入」。
- **零外部執行期依賴（Zero CDN Drift）**：不使用外部字型、CSS 或 JS CDN；離線單檔 `offline.html` 除 R042 `webApps` 連結外不連任何外站。
- **80/20 極簡主頁**：首屏 1 秒可用、零干擾彈窗；分享按鈕依 R053 歸類為純個人即時工具，置於「？」說明頁頂端顯眼處，不佔用主畫面空間。
- **不改動既有 Beta 標記原則**：`text-diff` 自 `v001` 起即為正式版，不擅自增刪標記；版號固定顯示 `vXXX by TaiOne`。

### 🗣️ 真人關鍵原話摘錄（原汁原味保留，公開專案不含個資）
- `2026-12-25`（v001 拍板）：採納 80/20 極簡預設方案（純文字貼上／`.txt` `.md` 匯入、預設寬鬆忽略 PDF 換行、預設不寫入 `localStorage`），檢查後下達「發布，收尾」。
- `2026-12-25`（v002 R2 全權委任）：全面升級最新 `webapp-kit` 規範（`d6540e5`）、補齊 R053 分享按鈕、防禦性前端、UI 打磨、CI 與歷史封存，並完成 `git & gh` 發布與交接。

## 💡 第二層：給人看的技術真相與決策依據（消滅 AI 黑盒）

> 專門用白話記錄「AI 知道、但真人未必清楚」的平台限制、隱藏假設、技術取捨代價與未來升級選項，供使用者隨時據以下決定。

- `2026-12-25`｜純文字限制與體積取捨｜不直接解析 `.docx`/`.pdf` 二進位檔（需龐大第三方套件，會讓 `offline.html` 膨脹並增加離線維護風險），改以「寬鬆模式自動合併 PDF 複製斷行」降低 90% 使用痛點｜若未來確有需求，可評估獨立擴充版本。
- `2026-12-25`｜超長文件 LCS 保護｜單段詞元乘積 `m * n > 900,000` 時退回整段紅／綠標示，避免瀏覽器卡死或記憶體飆高｜日常合約與報價單不會觸發；超巨型長稿建議分段比對。
- `2026-12-25`｜語系涵蓋範圍｜共用介面、`tools/directory-names.json` 與 R053 分享文案已完整覆蓋 18 語系；應用專用文案（`APP_COPY`）目前完整提供 `zh-TW` 與 `en`，其餘語系回退英文（`zh-CN` 回退 `zh-TW`）｜日後有需要可補齊 16 語系專用文案。
- `2026-12-25`｜離線單檔與快取隔離｜`browser` 與 `manual`（主畫面安裝版）採獨立快取；`offline.html` 不含 `serviceWorker` 與 GoatCounter 且永不自動更新；歷史封存 `history/vXXX.html` 強制 `CSP: default-src 'none'` 且將儲存鍵隔離至 `archive:text-diff:vXXX:`。
- `2026-12-25`｜本機偏好結構與隱私｜偏好設定改採 `text-diff.prefs`（含 `schemaVersion: 1`），舊版分散鍵會自動遷移並清除；若 JSON 損毀或無痕模式阻擋儲存，安全降級回預設值而不白屏。
- `2026-12-25`｜跨裝置分享網址｜R053 分享按鈕固定分享乾淨正式網址 `https://peterkuo.github.io/text-diff/`，絕不夾帶查詢參數、雜湊或任何輸入文字。

## ⭐ 第三層：核心決策與踩坑解法（按重要度排序）

### 關鍵決策（為何這樣做）
- `2026-12-25`｜R2 防禦性前端與微互動契約｜新增 `storageGet/Set/Remove` 安全包裝、`window.onerror`/`unhandledrejection` 逃生橫幅（重設設定＋`history.go(0)` 重新載入）、共用 Design Tokens（`--surface`、`--tap-min: 44px`）、WCAG AA 對比度（加深 `--muted` 與 `.split-empty`）、`prefers-reduced-motion`、Open Graph、非擠動 Toast（1.8s）、`?`／`Esc`／`Ctrl/⌘+S`／`Ctrl/⌘+Enter` 快捷鍵｜守住極簡與穩定。
- `2026-12-25`｜R053 分享回饋可見性｜因 `?` `<dialog>` 位於瀏覽器 Top Layer，分享成功提示設於對話框頂部固定預留空間的 `#shareFeedback`（不擠動版面、1.8s 淡出），避免被 `::backdrop` 遮蔽。
- `2026-12-25`｜GitHub Actions CI 與煙霧測試｜新增 `tools/smoke.mjs` 與 `.github/workflows/verify.yml`，push `main` 後自動跑靜態測試、Playwright 桌機/手機 RWD 與線上 Pages 巡檢。
- `2026-12-25`｜`v001` 歷史封存｜發布 `v002` 時由 `origin/main`（`db9451b`）封存 `history/v001.html` 並登錄 `history/index.json`。

### 踩坑與解法（防重踩）
- `2026-12-25`｜`history.mjs` 儲存隔離正則｜`fixedHTML()` 會拒絕 `offline.html` 中任何非 `.getItem/setItem/removeItem(` 的裸 `localStorage` 字樣（**包含註解**與 `localStorage.clear()`）；`app.js` 一律只能透過 `storageGet/Set/Remove` 操作，重設設定時逐鍵 `removeItem`。
- `2026-12-25`｜`verify.mjs` 禁止字樣｜`offline.html` 嚴禁出現 `location.reload`、`fetch(`、`href=`（除 R042 `webApps` 連結）與 `style.css` 的 `url(`；逃生橫幅重載改用 `history.go(0)`。
- `2026-12-25`｜離線單檔 `dialog` LICENSE `<pre>` 溢位｜`offline.html` 內嵌 LICENSE 純文字 `<pre>` 在 `390px` 手機展開時可能造成水平捲動；補上 `white-space: pre-wrap; overflow-wrap: anywhere;` 根治。
- `2026-12-25`｜複製按鈕文字切換抖動｜原本直接改寫 `copySummary` 按鈕文字會造成寬度抖動與快速連按計時器錯亂；改用單一防抖計時器搭配底部浮動 `#toast`（1.8s），並於貼上／匯入時同步隱藏舊的「復原」按鈕。
- `2026-12-25`｜`scrollIntoView` 被底部工具列遮住｜`.diff-block` 補上 `scroll-margin-top: 24px; scroll-margin-bottom: 96px;` 確保跳轉結果清晰置中且不被底部列蓋住。

## 📥 第四層：近期討論收件區（待壓縮）

> 日常討論拍板、解坑、換題、收尾或點名記錄時自動追加於此；滿 10 則、超過 180 行、滿 30 天或里程碑完成時壓縮上移並清空。

- `2026-12-26`｜v003 依 `docs/REVIEW.md` 修繕｜修正單邊空貼硬比對、貼上／匯入／範例覆蓋保留單步復原（R099）、對調同步復原狀態、單處變動解鎖跳轉；將 `#language` 收進「？」偏好設定並補齊 `zh-CN`/`ja`/`ko` `APP_COPY`；升級純條文修改摘要複製與低調出處；強化 `diff.js` 中文小寫金額、`HH:MM` 時間、分數防誤判與 2-gram 段落相似度配對；`#toast` 升級 `popover="manual"`（R098）與手機 `--top-gap: 20px`（R100）。
