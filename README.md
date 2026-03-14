# Go into Web！mdBook

本專案會用 `agent-browser` 抓取 iThome 鐵人賽系列《Go into Web！》，將 30 篇文章整理成可編譯的 `mdbook` 書籍。

## 快速開始

```bash
make build
make run
```

## 功能

- 抓取 3 個系列分頁，解析 30 篇文章
- 抓取每篇文章內容並轉成 Markdown
- 下載文章圖片到 `src/images/`
- 產生 `src/SUMMARY.md`、`part-*.md`、`day-*.md`
- 使用 `mdbook build` 產生 HTML

## 常用指令

```bash
make
make build
make test
make run
make clean
```

## 輸出內容

- 書籍來源：`src/`
- 圖片目錄：`src/images/`
- HTML 輸出：`book/`

## 使用範例

```bash
make clean
make build
mdbook serve --hostname 0.0.0.0 --port 3000
```

## 備註

- 少數原文外鏈圖片已失效，專案會改寫成本地佔位圖，避免整體建置中斷。
