# 檢查紀錄

已完成：JavaScript 靜態語法檢查（Node.js）；Rules JSON 格式檢查；V1.0 原檔逐位元比對；simulation-smoke.cjs 測試硬體升級、RF 2、故障與復原、教師工作負載／預算／資料／當機事件；ZIP 完整性檢查。

尚未完成：實際 Firebase 連線（沒有專案設定與教師 UID）、Rules Emulator／Playground 實際執行、60 人負載測試、QR 掃碼及瀏覽器端完整操作。嘗試 Chromium 自動化時，執行環境的瀏覽器政策阻擋頁面導覽。請按 DEPLOYMENT.md 雙視窗驗收。

執行核心測試（需 Node.js，無需 npm）：`node tests/simulation-smoke.cjs`。
