# 故事網站 Ver. 0.1

## 本機預覽

解壓縮後，用瀏覽器開啟 `index.html`。整份網站可離線使用，請將 HTML、CSS、JavaScript 和 `art` 資料夾放在一起。

網站沿用《整理故事介紹》對話中更新露米埃爾離鄉段落後的完整版本。「故事與世界觀介紹」是暫用頁名。日後定案時，在 `content.js` 的 `title` 填入正式作品名稱，網站便會更新首頁標題、導覽列名稱及瀏覽器分頁標題。

## 更新文字與圖片

- 故事文案集中在 `content.js`。每個段落各占一個字串，可直接修改引號內的文字。角色文案和頁尾的作者署名與自我介紹也在這個檔案。
- 將圖片放入 `art`，在 `art/manifest.js` 對應項目的 `src` 填入相對位置，例如 `./art/landrina.png`，並更新 `alt` 來描述畫面。空路徑或載入失敗時會顯示「還在做」。草圖換成正式立繪時，可移除該項目的 `caption`。
- `index.html` 管理導覽和版面結構，`styles.css` 管理外觀，`site.js` 管理互動。能量流程的簡短標籤可在 `index.html` 的 `energy-flow` 區塊修改。

## 自繪素材準備順序

| 優先度 | 素材 | 建議交付格式 |
| --- | --- | --- |
| 1 | 蘭德琳娜、露米埃爾、瑟爾菲希雅角色立繪，每人一檔 | 透明背景 PNG，直式，高約 1,600–2,400 px。有完成的角色即可先交 |
| 2 | 世界觀代表性場景 | 橫式 JPG、WebP 或 PNG，寬約 1,600–2,400 px，主體留在中央以容納窄版裁切 |
| 3 | 首頁主視覺 | 橫式 JPG、WebP 或 PNG，寬約 1,920–2,560 px，重要細節靠中央。可等作品視覺定案後補 |
| 日後 | 聖堂遺址、暮隱事務所室內、表情差分、作品標誌 | 場景用橫式 JPG、WebP 或 PNG；表情差分用透明 PNG；標誌定名後再準備透明 PNG 或 SVG |

## 日後免費發布

使用 [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) 時，GitHub Free 可使用公開儲存庫。公開後，訪客可以讀取頁面與來源檔案。

1. 建立公開的 GitHub 儲存庫。以 ZIP 解壓縮後的網站檔案為準，把 `index.html`、`styles.css`、`content.js`、`site.js` 與完整的 `art` 資料夾上傳到儲存庫根目錄。
2. 進入儲存庫的 **Settings → Pages**。在 **Build and deployment** 選 **Deploy from a branch**，指定網站所在分支（通常是 `main`）與 `/ (root)`，再儲存。
3. 等 Pages 顯示網址後，打開網址檢查角色切換與圖片。日後更新同一分支的檔案即可更新網站。

目前交付的是本機原型，尚未發布。
