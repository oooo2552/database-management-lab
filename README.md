# Database Management Lab V2.0

輔仁大學資訊管理學系｜Data Center Lab – Live Classroom Edition

- `experiments/data-center/index.html`：模式選擇
- `student.html`：學生加入、五關模擬、全班事件、即時投票、提交反思
- `instructor.html`：教師登入、教室／QR、進度、投票、故障、CSV/JSON 匯出
- `offline.html`：原 V1.0 完整保留，可在無網路的本機直接開啟
- `core/firebase-config.js`：唯一需要填寫的 Firebase Web App 設定檔
- `firebase/database.rules.json`：權限規則，需在 Firebase Console 發布並替換教師 UID

## 部署與首次測試

詳細步驟請見 [DEPLOYMENT.md](DEPLOYMENT.md)。請使用獨立 Firebase Project。未完成 Firebase 設定時，離線模式仍可正常使用。此套件不會自動部署 Firebase 或 GitHub。

## 課堂使用

教師建立教室，分享 QR 或網址，讓學生輸入匿名代號及選填組別。教師指定任務，學生自行操作；教師端可看最近回報、通關、投票與提交。教師按下開始任務會重設當前配置；全班事件對本輪所有學生按相同規則執行。學生請使用「提交目前配置與反思」，教師才能收集文字與各關最近一次提交。小組競賽可指定每組一位代表，用同一組別欄位辨識；系統並未提供跨裝置共同編輯或自動合併組別分數。

## 限制

教學用簡化模型，不是實際 HDFS 或正式效能測試。學生資料由瀏覽器回報，不能當作防作弊考試。登入採分頁工作階段，重新整理同一分頁可用原匿名身分及暫存；關閉分頁可能失去身分，須教師處理重複代號。事件在本輪按序保留，切換關卡後舊事件不再重播；歷史進度只記錄曾達成，提交保留每個 Mission 最近一次。QR 依賴外部 CDN（失敗仍可分享連結）；Firebase 需要連網。不要將姓名、學號或密碼寫入公開 repository。課後匯出必要資料，再刪除教室。原專案 LICENSE 請保留。
