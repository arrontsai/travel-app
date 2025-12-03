# 旅遊規劃 App - 功能說明文件

## 📁 專案位置
所有功能均位於 `/Users/tsaiarron/antigravity/travel-app/` 目錄中

## 🎯 專案概述
這是一個全功能的旅遊規劃網頁應用程式，使用 React + TypeScript + Vite 開發，支援多行程管理、行程 CRUD、記帳、準備清單、天氣查詢等功能。

## 🏗️ 技術架構

### 前端技術棧
- **框架**: React 18 + TypeScript
- **建置工具**: Vite
- **樣式**: TailwindCSS v4
- **路由**: React Router DOM v6
- **圖示**: Lucide React
- **狀態管理**: React Context API + localStorage

### 資料持久化
- 使用 `localStorage` 儲存所有行程資料
- 天氣資料快取 6 小時（減少 API 呼叫）

## ✨ 核心功能

### 1. 多行程管理
**頁面**: `TripListPage.tsx`
- ✅ 顯示所有已建立的行程
- ✅ 建立新行程（包含國家/地區、日期、名稱）
- ✅ 刪除行程（含確認提示）
- ✅ 每個行程顯示國旗、標題、副標題、日期範圍

**元件**: `CreateTripModal.tsx`
- 文字輸入國家名稱（支援 20+ 國家）
- 自動對應幣別與首都
- 視覺化回饋（旗幟圖示、幣別確認）

### 2. 行程編輯
**元件**: `EditTripModal.tsx`
- ✅ 編輯行程名稱
- ✅ 編輯副標題
- ✅ 編輯旅遊日期
- 從行程標題列的「編輯」按鈕開啟

### 3. 互動式行程表（完整 CRUD）
**頁面**: `ItineraryPage.tsx`

**天數管理**:
- ✅ 新增天數（DAY 2, DAY 3...）
- ✅ 刪除天數（含確認提示）
- ✅ 天數標籤切換

**活動管理**:
- ✅ 新增活動
- ✅ 編輯活動（點擊卡片）
- ✅ 刪除活動
- ✅ 活動自動依時間排序
- ✅ 活動包含：時間、標題、描述、備註、地點連結、資訊連結

**元件**: 
- `EditActivityModal.tsx` - 活動編輯彈窗
- `ActivityCard.tsx` - 活動卡片
- `DayTabs.tsx` - 天數標籤切換

### 4. 記帳功能
**頁面**: `AccountingPage.tsx`

**功能**:
- ✅ 支出總額顯示（大標題區塊）
- ✅ 匯率設定（1000 TWD = X 外幣）
- ✅ 幣別選擇（7 種幣別：JPY, TWD, USD, KRW, THB, EUR, GBP）
- ✅ 新增支出（項目、金額、歸屬天數）
- ✅ 刪除支出（含確認提示）
- ✅ 支出依天數分組顯示
- ✅ 每日小計
- ✅ 視覺化分隔（漸層標題 + 左邊框）

**元件**:
- `ExpenseSummary.tsx` - 總額摘要
- `ExpenseForm.tsx` - 支出表單

### 5. 準備清單（完整 CRUD）
**頁面**: `PreparationPage.tsx`

**分類管理**:
- ✅ 新增分類
- ✅ 編輯分類名稱
- ✅ 刪除分類（含確認提示）

**項目管理**:
- ✅ 新增項目
- ✅ 編輯項目
- ✅ 刪除項目
- ✅ 勾選/取消勾選
- ✅ 顯示完成進度（已完成/總數）

**元件**: `ChecklistCategory.tsx`

### 6. 工具頁面
**頁面**: `ToolsPage.tsx`

**天氣查詢**:
- ✅ 使用 OpenWeatherMap API
- ✅ 顯示主要城市天氣（依國家自動設定）
- ✅ 新增其他城市
- ✅ 5 天預報
- ✅ 溫度、天氣狀況、降雨機率
- ✅ 智慧快取（6 小時，減少 API 呼叫）

**元件**: `WeatherCard.tsx`

### 7. 分享功能
**頁面**: `SharePage.tsx`
- ✅ 唯讀模式
- ✅ 顯示行程表
- ✅ **隱藏**記帳資料
- ✅ **隱藏**編輯按鈕
- ✅ 返回主頁按鈕

## 🗂️ 檔案結構

```
travel-app/
├── src/
│   ├── components/          # 可重用元件
│   │   ├── ActivityCard.tsx
│   │   ├── BottomNav.tsx
│   │   ├── ChecklistCategory.tsx
│   │   ├── CreateTripModal.tsx
│   │   ├── DayTabs.tsx
│   │   ├── EditActivityModal.tsx
│   │   ├── EditTripModal.tsx
│   │   ├── ExpenseForm.tsx
│   │   ├── ExpenseSummary.tsx
│   │   ├── Layout.tsx
│   │   ├── TripHeader.tsx
│   │   └── WeatherCard.tsx
│   │
│   ├── context/             # 狀態管理
│   │   └── TripContext.tsx  # 全域行程資料管理
│   │
│   ├── pages/               # 頁面元件
│   │   ├── AccountingPage.tsx
│   │   ├── ItineraryPage.tsx
│   │   ├── PreparationPage.tsx
│   │   ├── SharePage.tsx
│   │   ├── ToolsPage.tsx
│   │   └── TripListPage.tsx
│   │
│   ├── App.tsx              # 路由設定
│   ├── index.css            # 全域樣式 (Tailwind)
│   └── main.tsx             # 應用程式進入點
│
├── package.json             # 專案相依套件
├── vite.config.ts           # Vite 設定
├── tsconfig.json            # TypeScript 設定
└── postcss.config.js        # PostCSS 設定
```

## 🎨 設計特色

### UI/UX
- 📱 行動優先設計（Mobile-first）
- 🎨 漸層標題配色
- 🌈 圓角卡片設計
- ✨ 流暢動畫效果
- 🎯 直覺式操作

### 主題色
- **Primary**: 紫色系
- **Secondary**: 藍色系
- **Accent**: 粉紅色（記帳總額）

## 📊 資料模型

### Trip (行程)
```typescript
{
  id: string
  title: string
  subtitle: string
  dateRange: string
  country: string
  currency: string
  weatherLocation: string
  itinerary: Record<string, Activity[]>
  expenses: Expense[]
  checklist: ChecklistCategoryData[]
}
```

### Activity (活動)
```typescript
{
  id: string
  time: string
  title: string
  description?: string
  note?: string
  locationLink?: string
  infoLink?: string
}
```

### Expense (支出)
```typescript
{
  id: number
  item: string
  amount: number
  day: string
}
```

## 🔌 外部 API

### OpenWeatherMap API
- **用途**: 天氣預報
- **API Key**: 請自行申請 OpenWeatherMap API Key 並設定於環境變數
- **限制**: 免費版 1,000 calls/day
- **優化**: 6 小時快取，實際使用 < 20 calls/day

## 🚀 執行指令

```bash
# 開發模式
cd travel-app
npm run dev

# 建置生產環境
npm run build

# 預覽生產環境
npm run preview
```

## 📝 重要筆記

1. **資料儲存**: 所有資料存於 `localStorage`，清除瀏覽器資料會遺失
2. **天氣快取**: 自動快取 6 小時，降低 API 使用量
3. **國家對應**: 支援 20+ 國家自動對應幣別和首都
4. **刪除保護**: 所有刪除操作均需確認
5. **路由結構**: 
   - `/` - 行程列表
   - `/trip/:tripId/itinerary` - 行程表
   - `/trip/:tripId/accounting` - 記帳
   - `/trip/:tripId/preparation` - 準備
   - `/trip/:tripId/tools` - 工具
   - `/share/:tripId` - 分享頁

## 🐛 已知限制

1. 僅支援單機使用（無雲端同步）
2. 清除瀏覽器資料會遺失所有行程
3. 天氣資料需網路連線

## 📄 授權
此專案為個人專案
