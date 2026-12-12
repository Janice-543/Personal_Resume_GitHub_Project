# 個人簡歷網站｜朱婕寧

## 一、專案簡介

本專案是個人簡歷網站，使用 HTML、CSS 與 JavaScript 製作，呈現個人基本資料、技能、學習經歷及作品成果。

網站採用響應式設計，讓使用者可以透過電腦或手機瀏覽。

**網站網址：**  
https://janice-543.github.io/Personal_Resume_GitHub_Project/

**GitHub Repository：**  
https://github.com/Janice-543/Personal_Resume_GitHub_Project

## 二、專案檔案架構

- `index.html`：網頁主要內容。
- `style.css`：網頁版面與視覺樣式。
- `script.js`：手機版導覽選單及互動功能。
- `assets/`：個人照片及作品成果檔案。
- `README.md`：專案說明與 Git 操作紀錄。

## 三、使用技術與功能

### 使用技術
- HTML：建立網頁結構。
- CSS：設計網頁版面、色彩及響應式樣式。
- JavaScript：處理網頁互動功能。
- Git / GitHub：進行版本控制及專案管理。
- GitHub Pages：發布個人簡歷網站。

### 網站功能
- 個人基本資料與自我介紹。
- 技能項目展示。
- 學習經歷時間軸。
- 作品成果展示。
- 手機與電腦版面調整。
- 導覽選單及互動效果。

## 四、Git / GitHub 版本控制紀錄

本專案使用 Git 進行版本管理，並透過 GitHub 儲存程式碼。

實作項目包含：

- 建立及使用不同功能分支。
- 透過 Pull Request 提交修改。
- 將確認後的版本合併至 main 分支。
- 使用 `git revert` 還原指定的修改，保留原始版本紀錄。

### A/B Test：技能區塊設計比較

本次針對網站的技能區塊進行兩種呈現方式的測試。

**A 版本：技能進度條（Skills Progress Bars）**
- 使用進度條呈現技能熟悉程度。
- 可以透過視覺比例快速了解各項技能的程度。
- 使用分支：`feature/skills-bars`
- Pull Request：#2
- 結果：已合併至 main。

**B 版本：技能標籤雲（Skills Tag Cloud）**
- 使用文字標籤呈現不同技能。
- 版面較簡潔，可以同時展示多項技能。
- 使用分支：`feature/skills-tags`
- Pull Request：#1
- 結果：保留為開啟狀態，未合併至 main。

**最終採用版本與原因：**

最後採用 A 版本的技能進度條設計。相較於標籤雲，進度條除了列出技能名稱，也能呈現技能熟悉程度，讓瀏覽者更容易了解目前的學習情況。因此選擇將 A 版本合併至 main 分支。

## 五、Git Revert 操作紀錄

本次實作使用 `git revert` 還原先前對技能區塊描述所做的修改。

由於希望保留原本的 Commit 歷史紀錄，因此使用 `git revert` 建立新的還原 Commit，而不是刪除原本的 Commit。

- 被還原的 Commit：`918b82c`
- Revert Commit：`a809f2d`
- 原始 Commit 訊息：`Modify skills section description for clarity`
- 還原後 Commit 訊息：`Revert "Modify skills section description for clarity"`

這次操作保留了原始修改紀錄，也讓版本回復的過程能夠在 Git 歷史中查看。

## 六、GitHub Pages 部署

本專案使用 GitHub Pages 發布網站。

部署設定如下：

- Source：Deploy from a branch
- Branch：`main`
- Folder：`/(root)`
- Repository Visibility：Public

網站部署完成後，可以透過 GitHub Pages 網址公開瀏覽。

## 七、公開前檢查

- 確認個人照片及聯絡資訊是否適合公開。
- 確認作品介紹與實際經歷相符。
- 確認 PDF 與圖片連結可以正常開啟。
- 檢查檔案中是否包含不適合公開的個人資料。
- 確認網站在電腦及手機上都能正常瀏覽。
---

我在這次作業中使用 git revert 回復某個 commit（`918b82c`），原因是先前修改了技能區塊的描述文字，為了在保留完整 Commit 歷史紀錄的前提下撤銷該次修改，因此建立新的還原 Commit（`a809f2d`）進行版本回復。

**A/B 版本採用說明：** 本次測試 eature/skills-bars（PR #2）與 eature/skills-tags（PR #1）兩種技能呈現方式，最終採用 A 版進度條並合併至 main，原因是進度條能同時呈現技能項目與熟悉程度；B 版標籤雲則保留 PR 開啟未合併，以維持版面資訊的完整度。
