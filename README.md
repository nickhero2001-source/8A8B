心路洗衣庇護工場網站｜GitHub 部署檔案

檔案結構：
- index.html：網站頁面與樣式
- main.js：詢價表單前端互動程式
- images/：獨立 WebP 圖片
- _headers：Cloudflare Pages HTTP 標頭設定（GitHub Pages 不會套用）

部署方式：將本資料夾內所有檔案與 images 資料夾內容上傳至 GitHub repository 根目錄。
若使用 GitHub Pages，請在 Repository → Settings → Pages 設定部署來源。
若使用 Cloudflare Pages，連接 GitHub repository，Build command 留空，輸出目錄設為 /。

注意：目前詢價表單只會在瀏覽器整理文字並供使用者複製，尚未自動寄信或寫入資料庫。
