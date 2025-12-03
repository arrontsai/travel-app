# PWA 實作規劃 - 旅遊規劃 App

## 📱 目前狀態

### ✅ 已具備的 PWA 基礎
- **離線資料儲存**: 使用 `localStorage` 儲存所有行程資料
- **響應式設計**: 已採用 Mobile-first 設計
- **單頁應用**: React SPA 架構

### ❌ 尚未實作的 PWA 功能
- Service Worker (離線快取)
- Web App Manifest (安裝到主畫面)
- App 圖示資源
- 離線頁面處理

---

## 🎯 PWA 實作步驟

### 步驟 1: 安裝 PWA 支援套件

```bash
cd travel-app
npm install vite-plugin-pwa -D
```

**作用**: Vite 的 PWA 插件，自動生成 Service Worker 和 Manifest

---

### 步驟 2: 更新 `vite.config.ts`

```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.ico', 'apple-touch-icon.png', 'mask-icon.svg'],
      manifest: {
        name: '旅遊規劃 Travel Planner',
        short_name: '旅遊規劃',
        description: '全功能旅遊規劃應用 - 行程表、記帳、準備清單、天氣查詢',
        theme_color: '#8B5CF6',
        background_color: '#ffffff',
        display: 'standalone',
        orientation: 'portrait',
        scope: '/',
        start_url: '/',
        icons: [
          {
            src: '/pwa-192x192.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: '/pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any'
          },
          {
            src: '/pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable'
          }
        ]
      },
      workbox: {
        // 快取策略
        runtimeCaching: [
          {
            // 快取 OpenWeatherMap API 回應
            urlPattern: /^https:\/\/api\.openweathermap\.org\/.*/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'weather-api-cache',
              expiration: {
                maxEntries: 10,
                maxAgeSeconds: 60 * 60 * 6 // 6 小時
              },
              cacheableResponse: {
                statuses: [0, 200]
              }
            }
          },
          {
            // 快取 Google Fonts
            urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'google-fonts-cache',
              expiration: {
                maxEntries: 10,
                maxAgeSeconds: 60 * 60 * 24 * 365 // 1 年
              }
            }
          }
        ]
      },
      devOptions: {
        enabled: true // 開發模式也啟用 PWA
      }
    })
  ]
})
```

---

### 步驟 3: 準備 App 圖示

需要準備以下尺寸的圖示（放在 `public/` 目錄）：

| 檔案名稱 | 尺寸 | 用途 |
|---------|------|------|
| `pwa-192x192.png` | 192×192 | Android 小圖示 |
| `pwa-512x512.png` | 512×512 | Android 大圖示 |
| `apple-touch-icon.png` | 180×180 | iOS 圖示 |
| `favicon.ico` | 32×32 | 瀏覽器分頁圖示 |

**快速生成圖示**:
1. 準備一張 512×512 的設計圖
2. 使用線上工具: https://realfavicongenerator.net/
3. 或使用 AI 生成: 可用 generate_image 工具生成

---

### 步驟 4: 更新 `index.html`

在 `<head>` 中加入 PWA 相關 meta 標籤：

```html
<!-- PWA Meta Tags -->
<meta name="theme-color" content="#8B5CF6">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="apple-mobile-web-app-title" content="旅遊規劃">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
```

---

### 步驟 5: 建置與測試

```bash
# 建置生產版本
npm run build

# 預覽 (測試 PWA 功能)
npm run preview
```

**測試 PWA 功能**:
1. 開啟 Chrome DevTools → Application 標籤
2. 檢查 Manifest 是否正確載入
3. 檢查 Service Worker 是否註冊成功
4. 測試 "Add to Home Screen" 功能

---

## 🌐 部署選項

### 選項 1: Vercel (推薦)
```bash
# 安裝 Vercel CLI
npm i -g vercel

# 部署
cd travel-app
vercel
```

**優點**: 
- 免費 HTTPS
- 自動 CI/CD
- 全球 CDN
- 支援 SPA 路由

### 選項 2: Netlify
```bash
# 安裝 Netlify CLI
npm i -g netlify-cli

# 部署
cd travel-app
netlify deploy --prod
```

### 選項 3: GitHub Pages
需要配置 `base` 路徑和 404 處理

---

## 📱 手機安裝指南

### iOS (Safari)
1. 開啟網站
2. 點擊「分享」按鈕
3. 選擇「加入主畫面螢幕」
4. 確認並新增

### Android (Chrome)
1. 開啟網站
2. 點擊右上角「⋮」選單
3. 選擇「安裝應用程式」或「加到主畫面」
4. 確認安裝

---

## 🔄 離線功能說明

### ✅ 已支援離線功能
- **行程資料**: 完全離線可用（localStorage）
- **頁面瀏覽**: Service Worker 快取所有頁面
- **樣式/圖示**: 完全快取

### ⚠️ 需要網路的功能
- **天氣查詢**: 首次查詢需網路，之後 6 小時內離線可用
- **新增城市天氣**: 需要網路

### 建議的離線提示
可在 App 中加入網路狀態偵測：

```typescript
// 在 App.tsx 中加入
const [isOnline, setIsOnline] = useState(navigator.onLine);

useEffect(() => {
  const handleOnline = () => setIsOnline(true);
  const handleOffline = () => setIsOnline(false);
  
  window.addEventListener('online', handleOnline);
  window.addEventListener('offline', handleOffline);
  
  return () => {
    window.removeEventListener('online', handleOnline);
    window.removeEventListener('offline', handleOffline);
  };
}, []);

// 在 UI 中顯示
{!isOnline && (
  <div className="bg-amber-500 text-white px-4 py-2 text-sm text-center">
    ⚠️ 目前為離線模式，部分功能受限
  </div>
)}
```

---

## 📊 資料備份建議

由於使用 `localStorage`，建議加入：

### 1. 匯出功能
```typescript
const exportData = () => {
  const data = localStorage.getItem('travel-app-trips');
  const blob = new Blob([data || ''], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `travel-backup-${Date.now()}.json`;
  a.click();
};
```

### 2. 匯入功能
```typescript
const importData = (file: File) => {
  const reader = new FileReader();
  reader.onload = (e) => {
    const content = e.target?.result as string;
    localStorage.setItem('travel-app-trips', content);
    window.location.reload();
  };
  reader.readAsText(file);
};
```

---

## 🚀 快速實作檢查清單

- [ ] 安裝 `vite-plugin-pwa`
- [ ] 更新 `vite.config.ts`
- [ ] 準備 App 圖示 (192×192, 512×512, 180×180)
- [ ] 更新 `index.html` meta 標籤
- [ ] 建置並測試 (`npm run build && npm run preview`)
- [ ] 部署到支援 HTTPS 的平台
- [ ] 在手機上測試安裝
- [ ] 測試離線功能
- [ ] (選用) 加入資料備份/還原功能
- [ ] (選用) 加入離線狀態提示

---

## ⏱️ 預估時間

| 步驟 | 時間 |
|------|------|
| 安裝套件與配置 | 30 分鐘 |
| 準備圖示資源 | 20 分鐘 |
| 測試與調整 | 30 分鐘 |
| 部署設定 | 20 分鐘 |
| **總計** | **約 1.5-2 小時** |

---

## 💡 額外建議

1. **版本更新提示**: 當有新版本時提示使用者重新整理
2. **安裝提示**: 主動提示使用者「安裝到主畫面」
3. **離線優先**: 優先使用快取，網路作為備援
4. **資料同步**: 未來可考慮加入雲端同步（Firebase, Supabase）

---

## 📚 參考資源

- [Vite PWA Plugin 文件](https://vite-pwa-org.netlify.app/)
- [PWA 最佳實踐](https://web.dev/progressive-web-apps/)
- [Web App Manifest 規範](https://developer.mozilla.org/en-US/docs/Web/Manifest)
