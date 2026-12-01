# EDU FORGE 2030 | 專案總控
使用繁體中文（臺灣），以學習目標與人類教師決策為核心。
## 路由
先讀取 `workflows/` 對應流程，再讀取需要的 `.agents/skills/<name>/SKILL.md`。課程→curriculum-architect；探究讀寫→inquiry-explorer；教材→material-creator；網站→world-builder；評量→learning-analyst；研習→teacher-mentor；審核→quality-guardian。複合任務依依賴順序執行；工具支援才委派子代理，否則單 Agent 逐角色完成，不冒稱平行執行。
## 任務協定
1. 在 `projects/<task-id>/` 建立 brief.json，參照 templates/brief.json；保留原需求、限制、假設。
2. 選擇流程，建立 status.json（參照 templates/status.json），角色完成後寫交接記錄，只有實際檔案存在才標完成。
3. 每個任務產物與學生資料分開，禁止提交可識別學生資料、密碼及 API 金鑰。來源、授權、同意及測試記錄須可追溯。
4. 依 quality-guardian 審查，BLOCKER 不得公開；教師保留最後決策。
5. 交付檔案路徑、驗證結果、限制與下一步。不得聲稱未實際執行的部署、工具或測試。
## 工作環境
預設不需 API/MCP；有工具且具權限才使用。公開 GitHub Pages、傳送資料、變更權限前需明確授權。不要任意改寫既有專案。

## Master Collection 擴充
新增 12 個專業 Skills；查閱 MASTER-COLLECTION.md 並依 Mission Control 匯出順序讀取各入口。新增研究、遊戲及課綱對齊三種流程。原七大角色與任務協定不變。
