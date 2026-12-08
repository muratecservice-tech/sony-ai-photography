# Sony AI 攝影助手 1.1

手機／平板／桌面響應式 Web App，支援 GitHub Pages 與 PWA 安裝。

## 功能
- Sony 常見 E 接環機身與 FE／E 鏡頭清單
- APS-C／全片幅搭配提醒
- 手動天氣與光線選擇
- 使用瀏覽器定位及 Open-Meteo 免費 API 取得當前天氣（需 HTTPS、允許定位及網路）
- 依拍攝主題、風格、支撐方式及優先目標產生參數起點
- 新增三組 Creative Look 風格建議：自然版、風格版、創作版
- 可選 RAW／JPEG／RAW+JPEG 與白平衡偏好
- 每組風格可獨立收藏
- 收藏設定、自訂器材、攝影紀錄（儲存在目前瀏覽器 localStorage）
- PWA manifest、Service Worker、安裝提示

## GitHub Pages 部署
1. 建立 GitHub repository（例如 sony-ai-photography）。
2. 將本資料夾內所有檔案上傳至 repository 根目錄。
3. Repository → Settings → Pages → Deploy from a branch → `main` / `/(root)` → Save。
4. 等待 Pages 發布，使用 HTTPS 網址開啟。
5. Android Chrome：選單 → 安裝應用程式／加入主畫面。
6. iPhone Safari：分享 → 加入主畫面。
7. 電腦 Chrome／Edge：網址列安裝圖示或選單中的安裝。

## 使用說明與限制
- 自動天氣會請求瀏覽器定位權限，使用 Open-Meteo current weather；定位或網路不可用時可手動選擇。
- 自動天氣只用來預填天氣與光線，請以現場實際光線再次判斷。
- 推薦引擎是本機規則式建議，不是即時 AI 曝光測光；不同主體、焦距、快門及環境會改變最佳參數。
- Sony 機身／鏡頭資料庫為常見型號選單，不代表完整官方型錄；選單內部分新型號規格需使用者核對。
- Creative Look 可用項目及參數依機身韌體而異；建議將推薦值視為創作方向，先拍 RAW+JPEG 測試。
- 收藏、器材與攝影紀錄存在本機瀏覽器 localStorage，不會自動跨手機／電腦同步，也不會上傳雲端。
- 網頁不能直接修改相機實體曝光設定。

## 1.1 風格建議說明
三組風格參數為建議起點，機身可用 Creative Look 選項與參數範圍依型號／韌體而異。RAW 的 Creative Look 主要供機內預覽與後製參考，JPEG 會套用機內成像處理。白平衡 Kelvin 值請依現場光源校正。
