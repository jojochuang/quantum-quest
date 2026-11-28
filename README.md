# Jet Quantum Quest｜量子任務

給 12–16 歲青少年的繁體中文互動量子電腦課程。包含位元與量子位元、相位干涉、貝爾態、超導與矽自旋晶片，以及五題測驗。前四堂課包含可展開的基礎理論，第一課提供機率振幅向量模擬。進度儲存在目前使用的瀏覽器。

[開啟網站](https://jojochuang.github.io/quantum-quest/)

## 開發與驗證

使用 Node.js 24。執行 `npm ci`、`npm run dev` 啟動開發伺服器。`npm test` 檢查模擬數學，`npm run build` 進行型別檢查並建置靜態網站。安裝 Python 3 並執行 `npx playwright install chromium webkit` 後，執行 `npm run test:browser` 測試桌面及手機版。設定 `QUEST_TEST_URL` 可對已部署網址執行同一套測試。

## 部署

GitHub Pages 使用 GitHub Actions 作為發布來源。`main` 的更新需通過數學、建置和瀏覽器測試，才會發布 `dist`。網站使用相對資產路徑，可部署到子目錄。

## 模擬範圍

單量子位元用實振幅展示 X、H、Z 與 Z 基底測量。干涉實驗使用 H、相位、H 電路的解析機率。糾纏實驗使用理想 Φ⁺ 在 X/Z 基底的聯合機率，沒有儀器雜訊。
