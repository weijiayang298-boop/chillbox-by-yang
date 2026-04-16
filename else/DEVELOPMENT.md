# 📝 开发指南

## 快速参考

### 文件结构
- **screens/** - 完整的屏幕组件（带 UI）
- **services/** - 业务逻辑和 API
- **store/** - Zustand 状态管理
- **utils/** - 纯函数和工具函数
- **components/** - 可复用 UI 组件（待扩展）

### 常见任务

#### 添加新食材
```typescript
import { useInventoryStore } from './store/inventoryStore';

const { addIngredient } = useInventoryStore();

// 添加
await addIngredient({
  name: '番茄',
  category: 'vegetable',
  quantity: 2,
  unit: '个',
  expiryDate: '2026-04-20',
  purchaseDate: '2026-04-15',
});
```

#### 查询或更新食材
```typescript
const { ingredients, updateIngredient, removeIngredient } = useInventoryStore();

// 获取数据
const allIngredients = ingredients;

// 更新
await updateIngredient('ingredient-id', { quantity: 5 });

// 删除
await removeIngredient('ingredient-id');
```

#### 获取食材状态
```typescript
import { DateUtils } from './utils/helpers';

const status = DateUtils.getStatus(expiryDate); // 'fresh' | 'warning' | 'expired'
const daysLeft = DateUtils.getDaysUntilExpiry(expiryDate);
const text = DateUtils.getRemainingTimeText(expiryDate); // "剩3天"
```

#### 推荐食谱
```typescript
import { RecipeService } from './services/recipeService';

// 基于当前食材推荐
const recipes = RecipeService.getRecipesSuggestions(ingredients);

// 清库模式 - 优先推荐过期食材
const clearLibRecipes = RecipeService.getExpiredRecipes(expiringItems, allItems);

// 搜索
const search = RecipeService.searchRecipes('番茄');
```

### 颜色系统

```typescript
const colors = {
  primary: '#3B82F6',      // 蓝色
  success: '#10B981',      // 绿色
  warning: '#F59E0B',      // 黄色
  danger: '#EF4444',       // 红色
  text: '#1F2937',         // 深灰
  textSecond: '#6B7280',   // 中灰
  textTertiary: '#9CA3AF', // 浅灰
  border: '#E5E7EB',       // 边框
  background: '#F9FAFB',   // 背景
  white: '#FFFFFF',        // 白色
};
```

### 常用 Hooks

```typescript
import { useEffect, useState, useCallback } from 'react';

// 页面进入时加载食材
useEffect(() => {
  loadIngredients();
}, [loadIngredients]);

// 处理按钮点击
const handleDelete = useCallback(
  async (id: string) => {
    await removeIngredient(id);
  },
  [removeIngredient]
);
```

## 最佳实践

### 1. 组件创建
```typescript
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

interface MyComponentProps {
  title: string;
  onPress: () => void;
}

export const MyComponent: React.FC<MyComponentProps> = ({ title, onPress }) => {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <Text style={styles.title}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#FFFFFF',
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
  },
});
```

### 2. 异步操作
```typescript
// ✓ 正确 - 使用 async/await
const handleSubmit = async () => {
  try {
    await addIngredient(data);
    Alert.alert('成功');
  } catch (error) {
    Alert.alert('错误', error.message);
  }
};

// ✗ 错误 - 忘记 await
const handleSubmit = () => {
  addIngredient(data); // 不会等待完成
};
```

### 3. 状态管理
```typescript
// ✓ 正确 - 使用 Zustand
const Component = () => {
  const { ingredients, addIngredient } = useInventoryStore();
  return <View>{/* ... */}</View>;
};

// ✗ 错误 - 混乱的 useState
const Component = () => {
  const [ingredients, setIngredients] = useState([]);
  // 跨组件共享很困难
};
```

### 4. 列表性能
```typescript
// ✓ 使用 FlatList 而不是 map
<FlatList
  data={ingredients}
  keyExtractor={item => item.id}
  renderItem={({ item }) => <IngredientItem item={item} />}
/>

// ✗ 避免在 ScrollView 中使用 map
<ScrollView>
  {ingredients.map(item => <IngredientItem key={item.id} item={item} />)}
</ScrollView>
```

### 5. 通知权限
```typescript
// 始终先请求权限
const hasPermission = await notificationService.requestPermissions();
if (hasPermission) {
  await notificationService.scheduleDailyNotification(18, 0, '消息');
}
```

## 调试技巧

### 查看状态
```typescript
// 临时打印状态
const ingredients = useInventoryStore(state => state.ingredients);
useEffect(() => {
  console.log('当前食材:', ingredients);
}, [ingredients]);
```

### 检查存储
```typescript
// 在设置屏幕查看数据
import AsyncStorage from '@react-native-async-storage/async-storage';

const checkStorage = async () => {
  const data = await AsyncStorage.getItem('freshkeep_ingredients');
  console.log('存储数据:', JSON.parse(data || '[]'));
};
```

### 测试通知
```typescript
// 手动触发通知
import * as Notifications from 'expo-notifications';

await Notifications.scheduleNotificationAsync({
  content: { title: '测试', body: '这是一条测试通知' },
  trigger: { seconds: 2 },
});
```

## TypeScript 类型

### Ingredient 类型
```typescript
interface Ingredient {
  id: string;
  name: string;
  quantity: number;
  unit: string;
  expiryDate: string;          // YYYY-MM-DD
  purchaseDate: string;        // YYYY-MM-DD
  category: 'vegetable' | 'fruit' | 'protein' | 'dairy' | 'grain' | 'other';
  notes?: string;
}
```

### Recipe 类型
```typescript
interface Recipe {
  id: string;
  name: string;
  ingredients: string[];
  instructions: string[];
  difficulty: 'easy' | 'medium' | 'hard';
  preparationTime: number;     // minutes
}
```

## 常见错误

### ❌ 错误 1: 忘记依赖数组
```typescript
useEffect(() => {
  loadIngredients();
  // 缺少依赖数组，导致无限循环
});

// ✓ 正确
useEffect(() => {
  loadIngredients();
}, [loadIngredients]);
```

### ❌ 错误 2: 直接修改状态
```typescript
// ✗ 错误
const ingredients = useInventoryStore(state => state.ingredients);
ingredients[0].name = '新名字'; // 直接修改

// ✓ 正确
const { updateIngredient } = useInventoryStore();
await updateIngredient(ingredients[0].id, { name: '新名字' });
```

### ❌ 错误 3: 异步状态更新
```typescript
// ✗ 错误 - 状态还未更新，值是旧的
const [ingredients, setIngredients] = useState([]);
setIngredients([...ingredients, newItem]);
console.log(ingredients); // 还是旧数组

// ✓ 使用 useEffect
useEffect(() => {
  console.log(ingredients); // 现在是新数组
}, [ingredients]);
```

## 下一步任务

- [ ] 实现拍照识别食材(使用 expo-camera)
- [ ] 添加语音输入(使用 expo-speech)
- [ ] 云数据同步(Firebase)
- [ ] 离线模式支持
- [ ] 性能优化
- [ ] 单元测试

---

**最后更新**: 2026-04-15
