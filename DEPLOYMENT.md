# V2.0 部署手冊｜GitHub Pages + Firebase Realtime Database

## 0. 先備份現有 GitHub 專案

至 https://github.com/oooo2552/database-management-lab ，下載現有 ZIP 或記下目前 commit。新版包含上一版 starter 的首頁、CSS、.nojekyll 及原始 V1.0（改名 offline.html）。若已自行修改首頁或 V1.0，先比較再覆蓋。保留原 LICENSE；不要刪除你新增的其他模組。請勿上傳 ZIP 本身。

## 1. 建立獨立 Firebase Project

1. 開啟 https://console.firebase.google.com/ ，新增專案，例如 `database-management-lab`（實際 project ID 由 Firebase 分配，可能需要不同名稱）。Google Analytics 可不啟用。
2. Project overview → 新增 Web App（</>），名稱 `Database Management Lab`。不用啟用 Firebase Hosting，仍使用 GitHub Pages。
3. Build → Realtime Database → Create database。選擇適合的區域（如亞洲區域，建立後地區不能直接修改），選 Locked mode（不要使用公開 Test mode）。記下完整 databaseURL。
4. Build → Authentication → Get started → Sign-in method：開啟 Email/Password 及 Anonymous。不要開放教師註冊表單；教師帳號由 Console 建立。
5. Authentication → Users → Add user，輸入你自己控制的電子郵件及高強度獨立密碼。建立後複製該帳號 UID。密碼不要存入任何 GitHub 檔案。
6. Authentication → Settings → Authorized domains，加入 `oooo2552.github.io`（只填網域、不填 https:// 或路徑）。若本機測試使用 localhost，必要時也加入 `localhost`。

## 2. 設定 Firebase Web App

在 Project settings → General → Your apps → Web app → SDK setup and configuration，選 Config，複製 firebaseConfig 物件。打開解壓縮資料夾的 `core/firebase-config.js`，將範例物件換成自己的設定，保留 `export const firebaseConfig =`。務必包含第 1 步取得的完整 databaseURL，若設定物件沒有，就自行加上。範例（不可直接使用）：

```js
export const firebaseConfig = {
  apiKey: "你的 Web API Key",
  authDomain: "你的專案.firebaseapp.com",
  databaseURL: "你的完整 Realtime Database URL",
  projectId: "你的專案 ID",
  appId: "你的 Web App ID"
};
```

Web App config 本來就會暴露在前端，不能把它當作存取控制。絕對不要放 service account 私鑰、教師密碼或管理權杖。安全性靠 Auth 與 Rules。

## 3. 發布資料庫安全規則（必要）

開啟本套件 `firebase/database.rules.json`。搜尋並將 **所有** `REPLACE_WITH_TEACHER_UID` 換成步驟 1 的教師 UID（共兩處）。不要改成 email、API key 或 project ID。將完整 JSON 複製到 Firebase Console → Realtime Database → Rules → Publish。只上傳規則檔到 GitHub 不代表規則已生效。

規則預設拒絕全域存取：只有指定 UID 且以 password 登入的教師可讀寫房間完整資料；匿名學生知道有效房號才可讀取活動控制資訊，只能讀寫自己的狀態、在開放投票時投自己的票，不能列出學生或投票集合、修改別人資料或發出全班事件。房號使用八位隨機英數碼，不是強身分認證；不要公開課堂房號。學生的暱稱、配置、反思和投票不會直接提供給其他學生，但教室題目及事件是教室共用資料。若需要防冒名、嚴格人數限制、防刷流量、強制評分，需再加後端或 App Check 與更完整的存取設計。

## 4. 更新 GitHub Pages

1. 解壓縮 ZIP，進入最外層資料夾內部，選取全部內容（包括 `.nojekyll`），拖曳到 repo 的 Add file → Upload files，檢查根目錄直接有 `index.html`、`core/`、`experiments/`、`firebase/`，而非多包一層資料夾。
2. 若 GitHub 提示同名檔案，確認更新原路徑（原 `experiments/data-center/index.html` 變成模式入口；原 V1.0 在 `offline.html`）。保留既有 LICENSE。Commit message：`Upgrade Data Center Lab to V2.0 Live Classroom`。
3. Settings → Pages：Deploy from a branch → main → /(root)。Actions 顯示部署成功後開啟下方網址。

- 課程：https://oooo2552.github.io/database-management-lab/
- 教師：https://oooo2552.github.io/database-management-lab/experiments/data-center/instructor.html
- 學生：https://oooo2552.github.io/database-management-lab/experiments/data-center/student.html
- 離線：https://oooo2552.github.io/database-management-lab/experiments/data-center/offline.html

若你使用其他 GitHub 帳號，請改用實際 GitHub Pages 網域。所有程式內部連結均為相對路徑。

## 5. 正式上課前的雙視窗驗收（非常重要）

教師一般瀏覽器開啟 instructor.html，學生請用無痕視窗或另一裝置（避免共用身分）。

| 測試 | 預期結果 |
|---|---|
| 教師登入／建立新教室 | 產生八位代碼、網址、QR（若 CDN 正常） |
| 兩位不同匿名代號加入 | 教師端新增兩筆資料，更新回報時間 |
| 學生升級 CPU、採購節點 | 教師看到成本、容量和節點變化，通常數秒內 |
| 教師切換 Mission 3 | 兩學生重設當前任務，禁止自行切換 |
| 教師投票 | 學生選擇後教師看見分布；截止後無法再寫入 |
| 教師觸發節點當機 | 每個架構最高單機容量的可用節點故障，結果可能不同 |
| 教師觸發誤刪 | 線上副本清除，獨立備份仍可由學生還原 |
| 學生寫反思並提交 | 教師可查看文字，CSV/JSON 包含紀錄 |
| 重新整理學生分頁、使用原代號加入 | 同一分頁身份及本輪配置可恢復（瀏覽器允許 sessionStorage 時） |
| 暫停網路後恢復 | 教師回報可能逾時；恢復後嘗試同步並套用本輪尚未收到事件 |
| 教師結束教室 | 禁止學生繼續提交與投票，教師仍可匯出 |
| 教師刪除教室 | 教室及學生資料永久移除 |

### 權限驗收

Firebase Rules Playground 或 Emulator 以匿名 UID A 驗證：不可讀取 `rooms/ROOM/students` 整個集合；不可寫入 `rooms/ROOM/students/UID_B` 或 `rooms/ROOM/control`；不可讀其他學生投票。未登入者不應讀取教室控制資訊。教師 UID 必須以 Email/Password 登入才能讀寫整個房間。使用完整有效的學生狀態資料驗證自己的路徑可以寫入；Rules Playground 中測試匿名 provider 需能模擬正確 token claim。切勿為了讓測試通過將 `.read`、`.write` 改成 `true`。

## 6. 課堂建議（40–50 人）

- 前 5 分鐘：掃 QR 加入；每人一個匿名座號代碼，代碼重複請現場更正。教師端顯示參與人數與近期回報。
- Mission 1：先發投票「CPU／RAM／SSD／新增伺服器」，看全班分布再開放 5 分鐘操作，依實際通關比例講解。
- Mission 2：教師先發負載加倍事件，再讓學生提出擴充方案。事件會提高任務目標（不是僅更改滑桿）；部分事件可能使原預算下無解，適合討論而非硬性評分。正式計分前開始新一輪。
- Mission 3：先達成 RF=2，教師同時觸發節點當機，觀察全班仍可讀比例。學生恢復、重新複寫、提交原因。
- Mission 4：先由學生選擇是否建立備份，再觸發誤刪，讓學生比較有無備份的結果。
- Mission 5：每組 4–5 人，指定組別名稱與代表。教師設定 Mission 5，通關後在排序選擇合格成本或容量。組員共同操作或先各自嘗試；只以事先指定代表的提交比較，不將所有個人紀錄當作組別分數。
- 課後：先請學生提交反思、匯出 CSV/JSON，再結束教室；在確認資料保存需求後刪除教室。不要在投影幕顯示學生真實識別資訊。

## 7. 常見問題

- 顯示「尚未設定」：檢查 `core/firebase-config.js` 是否仍為範例，重新部署並硬重新整理。
- `auth/operation-not-allowed`：開啟 Anonymous 和 Email/Password。
- `auth/invalid-credential`：檢查教師 Email/密碼及專案是否相同。
- `permission_denied`：確認 Console Rules 已 Publish、教師 UID 正確、登入 provider 正確、教室未結束，databaseURL 與專案一致。
- `auth/unauthorized-domain`：加入 GitHub Pages 網域。
- QR Code 無法顯示：直接分享學生網址；QR 只是方便加入，不影響同步。
- 無法載入 Firebase：確認網路允許 Google CDN 和 Firebase 網域；可暫時使用 offline.html。
- 無法同步：檢查教師與學生是否在相同房間、是否同一 Firebase 專案，並看學生「同步」訊息。
- 免費方案、連線數及資料傳輸限制請以 Firebase Console Usage 與官方方案為準；本版尚未做 60 人真實負載測試。狀態採 650 ms 去抖、15 秒 heartbeat，學生不要開啟過多重複分頁。課前用數台裝置測試。

## 官方文件

- Web setup: https://firebase.google.com/docs/web/setup
- Realtime Database: https://firebase.google.com/docs/database/web/start
- Anonymous auth: https://firebase.google.com/docs/auth/web/anonymous-auth
- Email/password auth: https://firebase.google.com/docs/auth/web/password-auth
- Rules: https://firebase.google.com/docs/database/security
- Auth persistence: https://firebase.google.com/docs/auth/web/auth-state-persistence
- Usage limits: https://firebase.google.com/docs/database/usage/limits
