# 個人簡歷網站｜朱婕寧

## 專案內容
- `index.html`：網頁內容
- `style.css`：版面與視覺樣式
- `script.js`：手機版導覽選單與成果連結提示
- `assets/`：照片及作品成果檔案

## 如何預覽
1. 使用 VS Code 開啟整個 `Personal_Resume_GitHub_Project` 資料夾。
2. 開啟 `index.html`。
3. 可直接用瀏覽器開啟；若已安裝 VS Code Live Server，也可按右鍵選擇 Open with Live Server。

## 更換個人照片
1. 將照片放進 `assets` 資料夾。
2. 開啟 `index.html`，搜尋 `profile-placeholder.svg`。
3. 將圖片路徑改成實際檔名，例如 `assets/myphoto.jpg`。
4. 確認副檔名與檔案名稱完全一致。

## 加入作品成果檔案
將成果 PDF 或照片放入 `assets/projects/`。目前預留的檔名：
- `japanese-culture-report.pdf`
- `service-learning.pdf`
- `chemistry-report.pdf`
- `tug-of-war.jpg`

如果檔名不同，請同步修改 `index.html` 中對應作品卡片的 `href`。

## Git / GitHub 基本流程
在 VS Code 終端機，確認目前位置是專案資料夾，再依序執行：

```bash
git init
git add .
git commit -m "建立個人簡歷網站"
git branch -M main
```

在 GitHub 建立新的 Public repository（例如 `personal-resume`），再依照 GitHub 顯示的指示連結遠端儲存庫：

```bash
git remote add origin https://github.com/Janice-543/personal-resume.git
git push -u origin main
```

若你的 repository 名稱或 GitHub 帳號不同，請替換上方網址。

## GitHub Pages
1. 進入 GitHub 專案頁面。
2. 選擇 Settings → Pages。
3. 在 Build and deployment 選擇 Deploy from a branch。
4. Branch 選 `main`，資料夾選 `/ (root)`，按 Save。
5. 等待部署完成後，GitHub Pages 會提供網站網址。

## 公開前檢查
- 將 Email 範例改成自己願意公開的聯絡方式。
- 確認照片是自己願意公開的照片。
- 檢查 PDF、圖片中是否含有學號、電話、住址或其他不適合公開的個人資料。
- 確認每一項作品介紹與成果檔案均為自己的真實經歷。
