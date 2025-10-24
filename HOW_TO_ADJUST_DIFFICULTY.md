# 🎮 如何调整游戏难度

## 📂 配置文件位置

```
frontend/lib/game-config.ts  ← 在这里调整！
```

---

## 🚀 快速开始

### 1. 打开配置文件

```bash
# 使用任何文本编辑器打开
code frontend/lib/game-config.ts

# 或者
vim frontend/lib/game-config.ts

# 或者
open frontend/lib/game-config.ts
```

### 2. 找到 DIFFICULTY_CONFIG

```typescript
export const DIFFICULTY_CONFIG = {
  0: {  // 简单难度
    name: '简单',
    gridSize: 6,       // ← 这里！
    colors: 4,         // ← 这里！
    targetScore: 300,  // ← 这里！
    timeLimit: 120,    // ← 这里！
    fee: '0.1',
  },
  // ... 其他难度
};
```

### 3. 修改参数

### 4. 保存文件

### 5. 刷新浏览器

**完成！新配置立即生效！**

---

## 🎯 参数说明

### gridSize - 网格大小

```typescript
gridSize: 6  // 表示 6×6 = 36 个方块
```

**效果：**
- 更大 = 更多方块 = 更复杂 = **更难**
- 更小 = 更少方块 = 更简单 = **更容易**

**建议范围：** 5-10
- `5` = 超简单（25个方块）
- `6` = 简单（36个方块）
- `7` = 中等（49个方块）
- `8` = 困难（64个方块）
- `10` = 极难（100个方块）

---

### colors - 颜色种类

```typescript
colors: 4  // 只有 4 种不同颜色
```

**效果：**
- 更少 = 相同颜色更多 = 更容易匹配 = **更容易**
- 更多 = 相同颜色更少 = 更难匹配 = **更难**

**建议范围：** 3-7
- `3` = 超简单（几乎随便都能匹配）
- `4` = 简单
- `5` = 中等
- `6` = 困难
- `7` = 极难（很难找到匹配）

---

### targetScore - 目标分数

```typescript
targetScore: 300  // 需要达到 300 分才能成功
```

**效果：**
- 更低 = 更容易达成 = **更容易**
- 更高 = 更难达成 = **更难**

**计分参考：**
- 连接 3 个方块 = 10 分
- 连接 4 个方块 = 25 分
- 连接 5 个方块 = 50 分
- 连接 6 个方块 = 100 分

**建议值：**
- `150-300` = 简单（15-30 次成功匹配）
- `500-1000` = 中等（20-40 次成功匹配）
- `1500-2500` = 困难（30-50 次成功匹配）
- `3000+` = 极难（60+ 次成功匹配）

---

### timeLimit - 时间限制

```typescript
timeLimit: 120  // 120 秒 = 2 分钟
```

**效果：**
- 更多 = 更从容 = **更容易**
- 更少 = 更紧迫 = **更难**

**建议值：**
- `60` = 1 分钟（非常紧张）
- `120` = 2 分钟（适度紧张）
- `180` = 3 分钟（比较从容）
- `240` = 4 分钟（很从容）
- `300+` = 5 分钟以上（非常从容）

---

### fee - 入场费

```typescript
fee: '0.1'  // 0.1 USDC
```

**注意：**
- 这只是前端显示的费用
- **实际支付金额由智能合约控制**
- 合约中的费用是固定的：
  - 简单：0.1 USDC
  - 一般：0.5 USDC
  - 地狱：1 USDC
- 建议不要修改这个参数

---

## 📝 配置示例

### 示例 1：让简单难度更简单

```typescript
0: {
  name: '简单',
  gridSize: 5,       // 从 6 减少到 5
  colors: 3,         // 从 4 减少到 3
  targetScore: 200,  // 从 300 降低到 200
  timeLimit: 180,    // 从 120 增加到 180 (3分钟)
  fee: '0.1',
},
```

**效果：** 难度降低约 70%

---

### 示例 2：让地狱难度真的像地狱

```typescript
2: {
  name: '地狱',
  gridSize: 10,      // 从 8 增加到 10
  colors: 7,         // 从 6 增加到 7
  targetScore: 3500, // 从 2000 提高到 3500
  timeLimit: 300,    // 从 360 减少到 300 (5分钟)
  fee: '1',
},
```

**效果：** 难度提高约 80%

---

### 示例 3：平衡的三个难度

```typescript
export const DIFFICULTY_CONFIG = {
  0: {  // 新手友好
    name: '简单',
    gridSize: 6,
    colors: 4,
    targetScore: 300,
    timeLimit: 150,
    fee: '0.1',
  },
  1: {  // 休闲玩家
    name: '一般',
    gridSize: 7,
    colors: 5,
    targetScore: 800,
    timeLimit: 240,
    fee: '0.5',
  },
  2: {  // 有挑战但可完成
    name: '地狱',
    gridSize: 8,
    colors: 6,
    targetScore: 2000,
    timeLimit: 360,
    fee: '1',
  },
};
```

---

## 🎨 使用预设模板

配置文件中包含了多个预设模板：

```typescript
// 超级简单
export const PRESET_SUPER_EASY = {
  gridSize: 5,
  colors: 3,
  targetScore: 150,
  timeLimit: 180,
  fee: '0.05',
};

// 简单
export const PRESET_EASY = { ... };

// 中等
export const PRESET_MEDIUM = { ... };

// 困难
export const PRESET_HARD = { ... };

// 极难
export const PRESET_VERY_HARD = { ... };
```

### 如何使用预设：

```typescript
export const DIFFICULTY_CONFIG = {
  0: PRESET_SUPER_EASY,  // 使用超简单预设
  1: PRESET_MEDIUM,      // 使用中等预设
  2: PRESET_HARD,        // 使用困难预设
};
```

### 基于预设微调：

```typescript
0: {
  ...PRESET_EASY,        // 使用简单预设作为基础
  targetScore: 250,      // 但降低目标分数
  timeLimit: 150,        // 并增加时间
},
```

---

## 🧪 测试建议

修改配置后，建议测试：

### 1. 检查基本功能
- [ ] 游戏能否正常启动
- [ ] 网格显示是否正确
- [ ] 颜色是否符合设置

### 2. 检查可玩性
- [ ] 是否能找到匹配
- [ ] 时间是否足够
- [ ] 目标分数是否合理

### 3. 检查难度曲线
- [ ] 简单 < 一般 < 地狱
- [ ] 难度递增是否平滑
- [ ] 是否有成就感

---

## 💡 调整技巧

### 让游戏更简单

```
1. 减少颜色（最有效）
2. 降低目标分数
3. 增加时间
4. 减少网格大小
```

### 让游戏更难

```
1. 增加颜色（最有效）
2. 提高目标分数
3. 减少时间
4. 增加网格大小
```

### 保持平衡

```
- 简单模式应该让 60% 以上的人能通过
- 一般模式应该让 30-40% 的人能通过
- 地狱模式应该让 10-20% 的人能通过
```

---

## ⚠️ 注意事项

1. **修改后必须刷新浏览器**
2. **gridSize 不要超过 12**（会卡顿）
3. **colors 不要少于 3**（太简单）
4. **colors 不要超过 8**（太难）
5. **timeLimit 至少给 60 秒**
6. **targetScore 要根据时间和网格合理设置**
7. **fee 建议不要修改**（与合约不匹配）

---

## 🔍 实时预览

如果想实时看到效果：

1. 打开浏览器开发者工具（F12）
2. 在 Console 中输入：
   ```javascript
   console.log(DIFFICULTY_CONFIG)
   ```
3. 可以看到当前加载的配置

---

## 📊 配置对比工具

你可以在配置文件底部添加注释来记录不同版本：

```typescript
// ============================================================
// 📊 配置历史
// ============================================================
//
// v1.0 - 初始配置（太难）
//   简单: gridSize=6, colors=5, target=500, time=60
//   一般: gridSize=8, colors=6, target=1500, time=180
//   地狱: gridSize=10, colors=7, target=3500, time=300
//
// v2.0 - 降低难度（当前）
//   简单: gridSize=6, colors=4, target=300, time=120
//   一般: gridSize=7, colors=5, target=800, time=240
//   地狱: gridSize=8, colors=6, target=2000, time=360
//
// v3.0 - 你的自定义配置
//   简单: ...
//
// ============================================================
```

---

## 🎉 总结

### 修改流程

1. 打开 `frontend/lib/game-config.ts`
2. 找到 `DIFFICULTY_CONFIG`
3. 修改参数
4. 保存文件
5. 刷新浏览器

### 最常用的调整

- **让游戏更简单：** 减少 `colors` 和 `targetScore`
- **让游戏更难：** 增加 `colors` 和 `targetScore`
- **给更多时间：** 增加 `timeLimit`

### 记住

- 配置文件有详细注释和预设模板
- 所有参数都有说明和建议范围
- 修改后立即生效（刷新页面）

现在去调整你的游戏难度吧！🚀
