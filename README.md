# 鲜食记 (FreshKeep)

> 极致简洁的冰箱食材管理与智能食谱助手

![Version](https://img.shields.io/badge/version-0.1.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)
![Platform](https://img.shields.io/badge/platform-iOS%20%7C%20Android-lightgrey.svg)

## 📱 产品概述

**鲜食记** 是一个极致简洁的食材库存管理应用，帮助用户：

- ✅ **快速录入食材** - 3秒添加一个食材
- ✅ **智能库存提醒** - 红绿灯状态一眼看清
- ✅ **食谱推荐** - 根据现有食材推荐菜肴
- ✅ **每日提醒** - 及时消耗即将过期的食材

## 🎯 核心痛点解决

| 痛点 | 解决方案 |
|------|--------|
| 录入繁琐 | 预设模板 + 简洁表单 |
| 记忆遗忘 | 每日提醒推送 |
| 决策困难 | 智能食谱推荐引擎 |
| 信息过载 | 极简 UI + 卡片设计 |

## 🚀 快速开始

### 环境要求

- Node.js >= 16.0.0
- npm >= 8.0.0
- iOS 14+ 或 Android 9+

### 安装步骤

```bash
# 1. 克隆或进入项目
cd freshkeep

# 2. 安装依赖
npm install

# 3. 启动开发服务器
npm start

# 4. 在手机上运行
# iOS
npm run ios

# Android  
npm run android

# Web (测试)
npm run web
```

## 📂 项目结构

```
freshkeep/
├── src/
│   ├── screens/              # 三大核心屏幕
│   │   ├── InventoryScreen.tsx      # 库存管理
│   │   ├── RecipeDiscoveryScreen.tsx # 食谱发现
│   │   ├── SettingsScreen.tsx        # 设置
│   │   └── AddIngredientScreen.tsx   # 食材录入
│   │
│   ├── components/           # 可复用组件
│   │   └── (待扩展)
│   │
│   ├── services/             # 业务逻辑
│   │   ├── notificationService.ts   # 通知系统
│   │   └── recipeService.ts         # 食谱推荐引擎
│   │
│   ├── store/                # 状态管理 (Zustand)
│   │   └── inventoryStore.ts        # 库存状态
│   │
│   └── utils/                # 工具函数
│       └── helpers.ts               # 日期、食材工具
│
├── assets/                   # 图片资源
├── App.tsx                   # 主应用 + 导航
├── app.json                  # Expo 配置
├── package.json              # 依赖声明
└── README.md                 # 本文件
```

## ✨ 核心功能

### 1️⃣ 库存管理 (Inventory)

**三色标灯系统**
- 🟢 **绿色 (新鲜)** - 保质期 3 天以上
- 🟡 **黄色 (警告)** - 保质期 1-2 天
- 🔴 **红色 (过期)** - 今日过期/已过期

**交互方式**
- ✓ 右滑：标记已消耗
- ✕ 左滑：删除编辑
- 长按：调整数量

### 2️⃣ 食谱发现 (Recipe Discovery)

**智能推荐**
- 勾选 2-3 种食材 → 自动推荐菜谱
- **清库模式** - 优先推荐包含即将过期食材的菜谱

**内置食谱库**
- 西红柿炒鸡蛋
- 青菜炒肉
- (可扩展)

### 3️⃣ 每日提醒 (Notifications)

- 傍晚推送提醒
- 仅在有即将过期食材时发送（无骚扰设计）
- 自定义提醒时间

### 4️⃣ 设置 (Settings)

- 开启/关闭通知
- 调整提醒时间
- 查看应用信息

## 🛠 技术栈

| 层级 | 技术 | 用途 |
|------|------|------|
| **框架** | React Native | 跨平台移动开发 |
| **运行时** | Expo | 简化开发流程 |
| **导航** | React Navigation | 界面路由 |
| **状态管理** | Zustand | 轻量级状态管理 |
| **数据存储** | AsyncStorage | 本地数据持久化 |
| **通知** | expo-notifications | 本地推送通知 |
| **日期处理** | 原生 JavaScript | 时间计算 |

## 📊 食材数据模型

```typescript
interface Ingredient {
  id: string;              // 唯一标识 (时间戳)
  name: string;            // 食材名称 (如: "番茄")
  quantity: number;        // 数量 (如: 2)
  unit: string;            // 单位 (如: "个", "斤")
  expiryDate: string;      // 保质期 (YYYY-MM-DD)
  purchaseDate: string;    // 购入日期 (YYYY-MM-DD)
  category: Category;      // 分类
  notes?: string;          // 备注
}

type Category = 'vegetable' | 'fruit' | 'protein' | 'dairy' | 'grain' | 'other';
```

## 🎨 设计规范

**视觉原则**
- 大留白 + 高对比度
- 卡片式布局
- 极简图标 (emoji)

**色彩系统**
- 主色: #3B82F6 (蓝色)
- 成功: #10B981 (绿色)
- 警告: #F59E0B (黄色)
- 错误: #EF4444 (红色)

**排版**
- 一级标题: 24px, 700 fontWeight
- 二级标题: 16px, 700 fontWeight
- 正文: 14px, 400 fontWeight
- 辅助: 12px, 500 fontWeight

## 📋 使用指南

### 第一次使用

1. 点击底部 **+** 按钮添加食材
2. 输入名称、选择分类、设置数量
3. 系统自动生成保质期（可手动调整）
4. 点击 "添加到库存"

### 日常使用

1. 打开 **库存** 标签查看食材状态
2. 消耗某个食材 → 右滑标记
3. 选择 1-3 种食材 → ** 发现食谱** 获取推荐
4. 在 **设置** 调整提醒时间

### 清库模式

1. 进入 **食谱** 标签
2. 启用 **🎯 清库模式**
3. 优先推荐包含即将过期食材的菜谱

## 🔄 数据持久化

所有食材数据存储在设备本地的 AsyncStorage 中：
- 自动保存
- 无云同步（隐私优先）
- 卸载应用后数据清除

## 🚀 未来规划 (v0.2+)

- [ ] 图片识别 (拍照自动识别)
- [ ] 语音录入 ("买了两斤番茄")
- [ ] 云同步与多设备
- [ ] 高级食谱库 (API 集成)
- [ ] 购物清单生成
- [ ] 营养分析
- [ ] 社区分享

## 🐛 已知问题

- (待补充)

## 💡 开发建议

### 代码规范
- 使用函数式组件 + React Hooks
- 文件名: PascalCase (组件)、camelCase (函数)
- 注释: 中英文结合

### 提交规范
```bash
feat: 添加XX功能
fix: 修复XX bug
docs: 更新文档
refactor: 重构XX代码
```

## 📜 许可证

MIT License

## 👥 贡献

欢迎提交 Issue 和 Pull Request！

---

**最后更新**: 2026-04-15  
**维护者**: FreshKeep Team
