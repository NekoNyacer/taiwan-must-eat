# Taiwan must-eat 台灣必吃

給外國朋友看的台灣小吃網頁，專為手機設計。每張卡片有照片、中文名、拼音、英文名、推薦程度、挑戰程度、個人小備註，以及一個會在 Google 地圖搜尋該食物的按鈕。

純前端（Svelte 5 + Vite），部署在 GitHub Pages。

## 修改內容

所有食物都在 [`src/data/foods.ts`](src/data/foods.ts)，一道菜一段：

```ts
{
  id: 'stinky-tofu',          // 同時是照片檔名
  category: 'night-market',   // 分類，見 src/data/categories.ts
  zh: '臭豆腐',
  pinyin: 'chòu dòufǔ',       // 採台灣讀音
  en: 'Stinky tofu',
  recommend: 5,               // 推薦程度 1–5
  dare: 5,                    // 挑戰程度 1–5
  what: '這是什麼（英文）',
  note: '個人小備註（英文，可省略）',
  shops: [{ zh: '50嵐', en: '50 Lan' }],  // 推薦店家，可省略，會變成地圖按鈕
  mapQuery: '火雞肉飯',        // 可省略，想用別的關鍵字搜尋地圖時才需要
}
```

餐廳也寫在同一個檔案，`category` 用 `restaurants`，`zh` 填店名。另外有兩個可省略的欄位：

- `tag`：照片上的小標籤，例如 `'Jensen Huang ate here'`。
- `photoOf`：還沒有自己的照片時，借用另一道菜的照片（填那道菜的 `id`），卡片會註明照片不是在這家店拍的。兩者都沒有時，會顯示磁磚牆和招牌。

中文字型會在 build 時自動縮成只含網站用到的字，新增食物不用另外處理。

## 照片

- **用自己拍的：** 把照片放到 `src/assets/foods/<id>.jpg`（webp、png 也可以），並刪掉同名的舊檔。建議 5:4、寬 900px 左右。如果原本那張來自 Wikimedia，也要刪掉 `src/data/photo-credits.json` 裡對應的那一段。
- **用 Wikimedia Commons 的：** 在 `scripts/photos.json` 填檔名，再執行 `npm run photos -- <id>`。腳本會下載、裁切，並記下作者與授權，顯示在頁尾。

## 開發

```sh
npm install
npm run dev      # 同一個 Wi-Fi 下的手機也能打開
npm run check    # 型別檢查
npm test
npm run build
```

## 部署

推到 `main` 就會由 GitHub Actions 自動部署。第一次要先到 repo 的 Settings → Pages，把 Source 設成 **GitHub Actions**。

## 授權

字型 [Huninn 粉圓](https://github.com/justfont/Huninn) 與 [Asap](https://github.com/Omnibus-Type/Asap) 採 SIL Open Font License，全文在 `fonts/`。
