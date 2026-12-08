# 交易枱管理 / Trading Desk Manager

現場支援用嘅離線交易枱平面圖工具。資料只存喺呢部電腦嘅瀏覽器，唔使登入、唔使後端。

Offline floor-plan tool for on-site desk support. Data stays in the browser — no login, no backend.

## 點樣開啟 / How to open

1. 用檔案總管打開呢個資料夾 / Open this folder in File Explorer.
2. 雙擊 `index.html`，用 Chrome、Edge 或 Firefox 開啟 / Double-click `index.html`.
3. 唔使安裝、唔使上網（匯出／匯入檔案除外） / No install; offline except file export/import.

## 語言同外觀 / Language & theme

- 右上 **EN** / **中文**：切換英文同繁體中文（香港）/ Toggle English ↔ Traditional Chinese (HK).
- **☾ / ☀**：深色／淺色模式 / Dark / light mode.
- 兩個設定都會記住 / Both preferences are saved in the browser.

## 基本用法 / Basics

- **＋ 用戶 / + User**：姓名必填，電郵可留空 / Name required; email optional.
- **預設平面圖**：4 組 × 6 張（2×3 背靠背）＋左側 3 張斜枱（戊）＋右側 **Bar** / Default: 24 desks in 4 clusters + 3 angled desks + Bar.
- **物理限制**：枱同枱唔可以重疊 / Desks cannot overlap when dragged.
- **顯示器 / Monitors**：＋／− 或直接輸入 / Adjust with +/− or type a number.
- **分配／調動 / Assign**：拖用戶上枱，或喺詳情入面分配／對調 / Drag users or assign/swap in details.
- **個案 / Cases**：標題、發生咩事、做咗咩、未完／已完 / Title, what happened, what was done, open/done.
- **搜尋 / Search**：按姓名或電郵 / By name or email.

## 備份 / Backup

| 按鈕 / Button | 用途 / Purpose |
|------|------|
| **匯出 / Export** | JSON 完整備份 / Full JSON backup |
| **匯入 / Import** | 還原（會覆蓋） / Restore (overwrites) |
| **個案 CSV / Cases CSV** | 匯出個案表 / Export cases for Excel |

建議定期按「匯出」存檔 / Export regularly to USB or cloud.

## 檔案 / Files

- `index.html` · `styles.css` · `app.js`
