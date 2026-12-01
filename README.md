# EDU FORGE 2030 — Phase 01 / v0.1.0
臺灣教師專用教育 Agent Skills 基礎專案。七個角色可獨立執行或依工作流程協作；不是已上線的多代理伺服器。
## 快速開始（Windows / macOS / Linux）
1. 解壓縮，保留隱藏目錄 `.agents`。
2. 使用 Codex 或 Antigravity 開啟 EDU-FORGE-2030 根目錄，而非單一文件。
3. 開新對話，要求「讀取 AGENTS.md，列出七個 Skills，執行 workflows/lesson-design.md」。
4. Codex 可嘗試 `$curriculum-architect`；Antigravity 可嘗試 `/curriculum-architect`，若版本不支援，直接指定 SKILL.md 相對路徑。
5. 有 Python 3.9+ 時執行 `python scripts/validate.py`；無需額外套件。
## 範例指令
- 設計國小五年級 40 分鐘 SEL 同理心課程，使用 lesson-design 工作流程。
- 將教案製成 360 校園互動網站，使用 immersive-learning；先做場景提示詞與可操作原型，不公開部署。
- 依 teacher-workshop 設計三小時探究讀寫 AI 研習。
## 目錄
`.agents/skills/` 七大 Skills；`workflows/` 三大流程；`templates/` 共用任務規格；`knowledge/` 知識索引；`projects/demo-sel/` 示範任務；`tests/` 驗收案例；`scripts/` 結構檢查。
## 相容性及限制
使用兩平台共用 `.agents/skills/`，未在使用者本機實際啟動 Codex 或 Antigravity。此版以檔案協定調度，尚無並行執行服務、資料庫或帳號連線。
官方參考：https://antigravity.google/docs/skills 、https://developers.openai.com/blog/skills-agents-sdk 、https://developers.openai.com/plugins/build/skills


## 智慧之鑰 PRO｜50 個進階教育 AI 提示詞

- [互動工作台](docs/wisdom-key-pro/index.html)（單一 HTML，無外部 API）
- [Markdown 知識庫](docs/wisdom-key-pro/wisdom-key-pro.md)
- [JSON 資料庫](docs/wisdom-key-pro/wisdom-key-pro.json)
- 預定 Pages 網址：https://moodlela914.github.io/EDU-FORGE-2030/wisdom-key-pro/ （須啟用 Pages，來源 main /docs，並確認部署成功）。

## EDU FORGE Studio v2.0

[教育資源中心](docs/index.html) 提供六項教學資源、19 項教育 Skills、Mission Control 與生日紀念館。操作在瀏覽器本機進行；AI 指令須交給外部工具執行。詳見 [完整資源清冊](MASTER-COLLECTION.md)。

### 本機驗證
安裝 Node.js 和 Python 後，執行 `npm ci`，再執行 `npx playwright install chromium`（若尚未安裝）及 `npx playwright test --timeout=45000`。測試伺服器只監聽本機 8766 埠，使用隔離的瀏覽器資料；不代表實機或正式部署已驗證。

## 欄位範例（2026-12-01）

- 所有可編輯文字與數字欄位提供對應案例；空白欄位按 Tab 帶入並繼續移動焦點，觸控裝置可按「帶入範例」。既有輸入不覆蓋，Shift+Tab 維持向前移動。選單、勾選及檔案上傳維持原行為。
- 時光膠囊及 Mission Control 的模擬成果文字明確標示非實際成果，不能直接作為完成證據。
- 共用原生 JavaScript 原始碼位於 `scripts/example-helper.js`；執行 `python scripts/sync-examples.py` 更新各頁內嵌副本，互動工具仍維持單一 HTML。
