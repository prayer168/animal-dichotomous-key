# 動物二分法大挑戰

國小六年級自然科互動教材：[線上使用](https://animal-dichotomous-key.vercel.app/)。也可以直接開啟 `index.html`；保留 `animals.js`、`catalog.js`、`app.js`、`style.css` 與整個 `assets` 資料夾即可離線操作。

三個題庫共用二分法與文氏圖（維恩圖）：常見動物 40 種、臺灣本土動物 60 種、世界動物進階 60 種。跨庫共用 10 種，共有 150 份物種資料與獨立 SVG 圖卡。臺灣篇區分特有種、特有亞種與其他原生種。切換題庫會清空本輪進度。

- **抽圖卡**選 8～12 種動物，從空中、陸地、水中三組均衡抽樣。
- **二分法**左側逐層分類，圖卡下方點「有／沒有」或「是／否」，點已分類圖卡可退回；右側同步呈現由上往下的完整分類樹。全部放同側仍可完成這組。分到各自末端後核對；錯誤可在結果圖拖拉或點選修正，再細分受影響的分支。
- **文氏圖（維恩圖）**可獨立比較同庫中任意兩種動物的已知共同點與差異，每區最多四項；附物種名錄與外形參考連結。未知資料不當成「沒有」。
- **版面**支援桌面、手機及全螢幕，最終分類樹自動縮放到一頁。進階篇抽卡附觀察提示。

教學說明見 [教師指引](teacher-guide.md)，完整名單與來源見 [species-list.csv](species-list.csv)，本次檢核見 [驗收紀錄](QA.md)。

## 維護資料與插圖

網站本身不依賴套件。新增物種修改 `catalog-seeds.cjs`；共用構造及已知／未知狀態在 `build-catalog.cjs`。`species-sources.json` 保存 TaiCOL／GBIF 名錄核對結果；`description-sources.json` 和 `source-overrides.json` 保存外形參考頁。

```powershell
node check-sources.cjs
node build-catalog.cjs
node draw-animals.cjs
node draw-catalog.cjs
node --check app.js
```

新增圖卡由 `draw-catalog.cjs` 獨立輸出，既有 40 張由 `draw-animals.cjs` 維護。這些是觀察用示意圖，沒有共同比例尺。

瀏覽器回歸使用 `test-browser.cjs`。啟動靜態伺服器、安裝 Playwright Core，透過 `PLAYWRIGHT_MODULE` 指定模組路徑，`QA_URL` 指向伺服器即可執行。輸出預設位於系統暫存資料夾 `animal-expanded-qa`。
