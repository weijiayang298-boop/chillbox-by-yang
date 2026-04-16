# 🌟 FreshKeep Web 版本 - 快速开始指南

> **从 React Native APP 升级为纯 Web 版本** - 更快、更简洁、立即可用！

## ⚡ 快速启动（3 步）

### Step 1️⃣ 安装 Node.js

如果还没安装，先下载：https://nodejs.org/ ✅

验证安装：
```powershell
node --version
npm --version
```

### Step 2️⃣ 安装依赖

```powershell
cd f:\xianshiji
npm install
```

### Step 3️⃣ 启动应用

```powershell
npm start
```

✨ 自动打开浏览器 → http://localhost:3000

---

## 🎯 功能清单

| 功能 | 状态 | 说明 |
|------|------|------|
| 📦 库存管理 | ✅ | 红绿灯状态、智能排序 |
| ➕ 食材录入 | ✅ | 3 秒快速添加 |
| 📖 食谱推荐 | ✅ | 食材匹配 + 清库模式 |
| 🔔 浏览器通知 | ✅ | 每日定时提醒 |
| 💾 本地存储 | ✅ | localStorage 自动保存 |

---

## 📂 项目文件结构

```
f:\xianshiji\
├── src/
│   ├── pages/                # 4 个主页面
│   │   ├── InventoryScreen.tsx         # 库存
│   │   ├── AddIngredientScreen.tsx     # 添加
│   │   ├── RecipeScreen.tsx            # 食谱
│   │   └── SettingsScreen.tsx          # 设置
│   ├── store/
│   │   └── inventoryStore.ts           # Zustand 状态
│   ├── utils/
│   │   └── helpers.ts                  # 工具函数
│   ├── styles/
│   │   └── index.css                   # 全局样式
│   ├── App.tsx                         # 主应用
│   └── main.tsx                        # 入口
├── index.html                # HTML 模板
├── vite.config.ts            # Vite 配置
├── package.json              # 依赖
└── README.md                 # 文档
```

---

## 🔧 常用命令

```bash
# 开发模式（带热重载）
npm start

# 生产构建
npm run build

# 预览生产版本
npm run preview

# 输出目录
dist/  # 所有文件都在这里，可部署到任何web服务器
```

---

## 💾 数据存储

- **位置**: 浏览器 localStorage
- **自动保存**: 添加/删除食材时自动保存
- **清除方法**: F12 → Application → LocalStorage → 删除

---

## 🚀 部署

将 `dist/` 文件夹部署到任何 Web 服务器：

```bash
# Netlify
netlify deploy --prod --dir=dist

# Vercel
npm i -g vercel && vercel --prod

# GitHub Pages
npm run build
# 上传 dist 到 GitHub Pages
```

---

## ✨ 主要改进 (vs APP 版本)

| 特性 | APP | Web |
|------|-----|-----|
| 安装 | 需要打包 APK/IPA | 直接浏览器打开 |
| 体积 | 50+ MB | < 500 KB |
| 启动 | 需要模拟器 | 秒开 |
| 开发 | React Native | React |
| 部署 | App Store/Play | 任何 Web 服务器 |
| 通知 | Expo Notifications | 浏览器 Notifications API |
| 存储 | AsyncStorage | localStorage |

---

## 🎨 UI/UX

- ✅ 响应式设计 (PC/平板/手机)
- ✅ 极简风格 (卡片布局)
- ✅ 深色模式支持 (后续)
- ✅ 触摸友好 (按钮足够大)

---

## 📋 使用流程

1. **添加食材** → 点击 **+** 按钮
2. **查看库存** → 自动按剩余时间排序
3. **查食谱** → 选择食材即时推荐
4. **设置提醒** → 浏览器通知

---

## 🐛 故障排查

### npm install 失败
```bash
npm cache clean --force
rm -r node_modules
npm install
```

### 端口 3000 被占用
```bash
npm start -- --port 3001
```

### 找不到模块
```bash
npm install
npm start
```

---

## 📞 技术栈

- **React** 18.2.0 - UI 框架
- **Vite** 5.0.8 - 构建工具
- **TypeScript** 5.2.2 - 类型安全
- **Zustand** 4.4.0 - 状态管理
- **CSS3** - 样式 (无第三方 CSS 框架)

---

## 🎉 你现在可以：

✅ `npm install && npm start` → 立即运行  
✅ 编辑代码 → 热重载自动更新  
✅ `npm run build` → 生成生产版本  
✅ 部署到任何 Web 服务器  

---

**祝你使用愉快！🚀**

最后更新: 2026-04-15
