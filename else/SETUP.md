# 🚀 FreshKeep 项目设置指南

## ✅ 已完成的工作

您的 FreshKeep 项目已完全搭建！主要包括：

### 📁 项目结构
```
freshkeep/
├── src/
│   ├── screens/              # 四大核心屏幕
│   │   ├── InventoryScreen.tsx          ✓ 库存管理
│   │   ├── RecipeDiscoveryScreen.tsx    ✓ 食谱推荐
│   │   ├── SettingsScreen.tsx           ✓ 设置
│   │   └── AddIngredientScreen.tsx      ✓ 食材录入
│   ├── services/
│   │   ├── notificationService.ts       ✓ 本地通知
│   │   └── recipeService.ts             ✓ 食谱推荐引擎
│   ├── store/
│   │   └── inventoryStore.ts            ✓ Zustand 状态管理
│   └── utils/
│       └── helpers.ts                   ✓ 日期/食材工具
├── App.tsx                               ✓ 主应用 + 盒底导航
├── app.json                              ✓ Expo 配置
├── package.json                          ✓ 依赖声明
├── README.md                             ✓ 完整文档
└── .github/copilot-instructions.md      ✓ 项目指南
```

### ⚡ 核心特性已实现

✅ **库存管理** - 红绿灯状态、智能排序  
✅ **食材录入** - 预设分类、灵活单位、自动保质期  
✅ **食谱推荐** - 食材匹配、清库模式、智能排序  
✅ **每日提醒** - 可自定义时间、仅在需要时发送  
✅ **本地存储** - AsyncStorage 数据持久化  
✅ **极简 UI** - 卡片设计、高对比度、emoji 图标  

---

## 🔧 本地开发环境设置

### 第一步：安装必要工具

#### macOS / Linux
```bash
# 1. 安装 Node.js (如果未安装)
# 访问 https://nodejs.org/ 或使用 Homebrew
brew install node

# 2. 验证安装
node --version    # 应该 >= 16.0.0
npm --version     # 应该 >= 8.0.0

# 3. 导航到项目目录
cd /path/to/freshkeep
```

#### Windows (cmd 或 PowerShell)
```bash
# 1. 安装 Node.js
# 下载: https://nodejs.org/
# 或使用 Chocolatey: choco install nodejs

# 2. 验证安装
node --version
npm --version

# 3. 导航到项目目录
cd f:\xianshiji
```

### 第二步：安装依赖

```bash
# 进入项目目录
cd freshkeep

# 安装所有依赖 (首次运行)
npm install

# 如果失败，尝试清除缓存后重新安装
npm cache clean --force
npm install
```

### 第三步：启动开发服务器

```bash
# 启动 Expo 开发服务器
npm start

# 您会看到类似这样的输出:
# ┌──────────────────────────────────────────────────┐
# │  To run your app, open the published URL in a    │
# │  web browser or use the Expo App.                │
# │                                                  │
# │  iOS: exp://...                                  │
# │  Android: exp://...                              │
# │  Web: http://localhost:19006                     │
# └──────────────────────────────────────────────────┘

# 按 'i' 在 iOS 模拟器中打开
# 按 'a' 在 Android 模拟器中打开
# 按 'w' 在 Web 浏览器中打开
```

### 第四步：在设备上运行

#### iOS (macOS 用户)
```bash
npm run ios
# 需要 Xcode 和 iOS 14+ 模拟器
```

#### Android (Windows/Mac/Linux)
```bash
npm run android
# 需要 Android Studio 和配置好的模拟器
```

#### 或使用 Expo Go 应用
1. 在真机上下载 **Expo Go** 应用
2. 运行 `npm start` 
3. 扫描显示的二维码


---

## 📦 依赖列表

### 核心依赖
- **react-native**: 0.73.0 - 跨平台移动开发框架
- **expo**: ^50.0.0 - React Native 开发平台
- **@react-navigation/native**: 导航库
- **@react-navigation/bottom-tabs**: 底部标签导航
- **zustand**: ^4.4.0 - 轻量级状态管理
- **@react-native-async-storage/async-storage**: 本地数据存储
- **expo-notifications**: 本地推送通知

### 开发依赖
- TypeScript, Babel, Jest
- React Native Babel Preset

---

## 🎯 首次使用教程

### 1. 添加食材
```
1. 点击底部中央的 "+" 按钮
2. 输入食材名称（如：番茄、鸡蛋）
3. 选择分类（蔬菜/水果/蛋白质等）
4. 设置数量和单位
5. 系统自动设置保质期
6. 点击 "✓ 添加到库存"
```

### 2. 查看库存
```
1. 点击底部 "库存" 标签
2. 绿色 = 新鲜，黄色 = 即将过期，红色 = 已过期
3. 右滑标记已消耗
4. 左滑删除或编辑
```

### 3. 搜索食谱
```
1. 点击底部 "食谱" 标签
2. 选择 2-3 种食材
3. 查看推荐的菜谱
4. 启用 "清库模式" 优先推荐即将过期食材的菜谱
```

### 4. 配置通知
```
1. 点击底部 "设置" 标签
2. 启用 "每日提醒"
3. 调整提醒时间
4. 保存设置
```

---

## 🐛 问题排查

### npm install 失败
```bash
# 清除缓存
npm cache clean --force

# 删除 node_modules
rm -rf node_modules

# 重新安装
npm install
```

### 找不到模块错误
```bash
# 确保所有依赖已安装
npm install

# 清除 Expo 缓存
npx expo start --clear
```

### 通知不工作
- 确保在 iOS/Android 系统设置中允许应用发送通知
- 在 SettingsScreen 中启用通知权限

### 日期选择器问题
- 使用官方 @react-native-community/datetimepicker
- 已在 package.json 中添加（如需要）

---

## 📚 进一步开发

### 添加新的食材分类
编辑 `src/screens/AddIngredientScreen.tsx`:
```typescript
const CATEGORIES: { label: string; value: Category; emoji: string }[] = [
  // ... 现有分类
  { label: '新分类', value: 'newcategory', emoji: '🆕' },
];
```

### 扩展食谱库
编辑 `src/services/recipeService.ts`:
```typescript
const RECIPES: Recipe[] = [
  // ... 现有食谱
  {
    id: '3',
    name: '新菜谱名称',
    ingredients: ['食材1', '食材2'],
    // ... 其他字段
  },
];
```

### 调整保质期默认值
编辑 `src/utils/helpers.ts`:
```typescript
const DEFAULT_EXPIRY_DAYS: Record<string, number> = {
  vegetable: 5,    // 调整天数
  fruit: 7,
  // ... 其他分类
};
```

---

## 🚀 打包和分发

### iOS (需要 Apple Developer 账户)
```bash
npx expo build:ios
# 生成 .ipa 文件用于 App Store
```

### Android
```bash
npx expo build:android
# 生成 .apk 文件用于 Google Play
```

### Web
```bash
npm run web
# 在浏览器中运行 (用于测试)
```

---

## 📞 技术支持

如遇到问题，请检查：
1. Node.js 版本 >= 16.0.0
2. npm 已正确安装
3. 依赖已完全安装
4. Coherence 开发文档 (README.md)

---

**项目创建于**: 2026-04-15  
**当前版本**: 0.1.0  
**状态**: 🟢 开发中
