# EDU FORGE 教育 Agent 百寶箱 v0.1

12 套獨立 Skills；與原七大角色互補。

| Skill | 專長 |
|---|---|
| `curriculum-mapper` | 課綱解析師：課綱與教材對齊 |
| `teaching-research-assistant` | 教學研究助理：行動研究與教學研究設計 |
| `worksheet-designer` | 學習單生成師：學生學習單與教師答案 |
| `item-diagnostics` | 試題診斷師：試題品質及作答統計 |
| `presentation-designer` | 簡報設計師：教學或研習簡報規劃 |
| `learning-game-developer` | 教學遊戲開發師：操作型互動教學遊戲與單檔網站 |
| `workshop-needs-analyst` | 研習需求分析師：教師問卷開放題與研習需求 |
| `education-literature-reviewer` | 教育文獻研究員：教育文獻檢索與證據綜整 |
| `education-data-analyst` | 教育數據分析師：匿名教育資料清理統計與視覺化 |
| `classroom-observer` | 教學觀課助理：觀課紀錄與教師回饋 |
| `prompt-optimizer` | 提示詞優化師：提示詞診斷與A/B測試 |
| `teacher-digital-twin` | 教師數位分身：教師個人工作規則與知識資產 |

## 安裝
解壓縮後把 `.agents/skills/` 下的12個目錄複製到專案 `.agents/skills/`。保留原七個目錄。Codex 或 Antigravity 開啟根目錄後，新對話明確指定 `.agents/skills/<name>/SKILL.md`；自動發現依版本而異。獨立使用可直接解壓 packages/<name>/skill.zip 並讀取入口。

原專案驗證器若限定七個角色，請保留原驗證器，另執行本套件 verify.py；擴充角色不代表原有工作流程或 Mission Control 已自動更新。

測試案例為可執行規格，並未在兩個本機平台跑模型行為。
