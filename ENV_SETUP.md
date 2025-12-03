# 🔐 環境變數設定指南

## 📝 本地開發

1. **建立 `.env` 檔案**（已完成）
   ```bash
   # 檔案位置：/Users/tsaiarron/antigravity/travel-app/.env
   ```

2. **環境變數說明**
   ```bash
   VITE_OPENWEATHER_API_KEY=您的OpenWeatherMap API Key
   VITE_GOOGLE_WEATHER_API_KEY=您的Google Weather API Key
   ```

3. **檢查 `.gitignore`**
   確保 `.env` 不會被提交到 Git（已設定）

---

## 🚀 Vercel 部署設定

### 方法 1: 使用 Vercel CLI

```bash
# 部署時會提示設定環境變數
vercel

# 或手動設定
vercel env add VITE_OPENWEATHER_API_KEY
vercel env add VITE_GOOGLE_WEATHER_API_KEY
```

### 方法 2: 使用 Vercel 網頁儀表板

1. 前往 https://vercel.com/dashboard
2. 選擇您的專案
3. Settings → Environment Variables
4. 新增以下變數：
   - Name: `VITE_OPENWEATHER_API_KEY`
   - Value: `ff86aa4551a7be0994f5113824c2c1d4`
   - Environment: Production, Preview, Development（全選）
   
   - Name: `VITE_GOOGLE_WEATHER_API_KEY`
   - Value: `AIzaSyDH09FCbHY9t5aUyvv0wexNdz4_-4rCnDQ`
   - Environment: Production, Preview, Development（全選）

5. **重新部署**
   ```bash
   vercel --prod
   ```

---

## 🔍 驗證環境變數

### 本地驗證
```bash
# 重新啟動開發伺服器
npm run dev

# 檢查 console 確認 API Key 已載入
# 不應該看到 'your_api_key_here'
```

### 建置驗證
```bash
npm run build
npm run preview
```

---

## ⚠️ 注意事項

1. **`.env` 檔案**
   - ✅ 本地開發用
   - ❌ 不要提交到 Git
   - ❌ 不要分享給他人

2. **Vite 環境變數規則**
   - 必須以 `VITE_` 開頭
   - 才能在前端程式碼中使用
   - 使用 `import.meta.env.VITE_YOUR_VAR` 存取

3. **安全性**
   - 環境變數會被編譯到最終的 JavaScript 中
   - 前端環境變數仍可能被看到
   - 建議額外搭配 API Key 域名限制

---

## 🛡️ 額外安全建議

### OpenWeatherMap
1. 登入 https://home.openweathermap.org/api_keys
2. 設定 **Application restrictions**
3. 限制只能從 `*.vercel.app` 使用

### Google Cloud
1. 登入 https://console.cloud.google.com/
2. APIs & Services → Credentials
3. 設定 **Application restrictions**
4. 限制 HTTP referrers: `*.vercel.app/*`

---

## 📄 檔案清單

- ✅ `.env` - 實際的 API Keys（本地）
- ✅ `.env.example` - 範例檔案（可提交）
- ✅ `.gitignore` - 確保 `.env` 不被提交
- ✅ `ENV_SETUP.md` - 本說明文件
