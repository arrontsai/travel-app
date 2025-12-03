# Vercel 環境變數設定指南

## 1. 為什麼需要設定？
因為我們在程式碼中使用了 `import.meta.env.VITE_GOOGLE_WEATHER_API_KEY`，這個變數在本地開發時是從 `.env` 檔案讀取的。
但在 Vercel 上部署時，Vercel 不會讀取您的 `.env` 檔案（因為它被 gitignore 了，這是正確的安全做法），所以需要在 Vercel 的後台手動設定。

## 2. 設定步驟

### 方法 A：使用 Vercel 網頁版（推薦）

1. 登入 [Vercel Dashboard](https://vercel.com/dashboard)
2. 點擊您的專案 **travel-app**
3. 進入 **Settings** (設定) > **Environment Variables** (環境變數)
4. 新增變數：
   - **Key**: `VITE_GOOGLE_WEATHER_API_KEY`
   - **Value**: `AIzaSyDH09FCbHY9t5aUyvv0wexNdz4_-4rCnDQ`
   - 勾選 **Production**, **Preview**, **Development** (預設全選)
5. 點擊 **Save**
6. **重要**：設定完後，必須**重新部署 (Redeploy)** 才會生效！
   - 去 **Deployments** 分頁
   - 點擊最新的部署右邊的三個點
   - 選擇 **Redeploy**

### 方法 B：使用 Vercel CLI（如果您有安裝）

在終端機執行：
```bash
vercel env add VITE_GOOGLE_WEATHER_API_KEY
# 貼上數值: AIzaSyDH09FCbHY9t5aUyvv0wexNdz4_-4rCnDQ
# 選擇環境: all
```
然後重新部署：
```bash
vercel --prod
```

## 3. 檢查是否生效

部署完成後，打開您的 App 網址，如果天氣功能正常顯示（或至少沒有報錯），就代表環境變數讀取成功了！
