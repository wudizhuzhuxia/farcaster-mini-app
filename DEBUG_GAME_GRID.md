# 🐛 游戏网格不显示 - 调试指南

## 问题描述
从截图看到：
- ✅ 时间剩余正常显示
- ✅ 当前分数显示
- ✅ 目标分数显示（500）
- ❌ **游戏方块网格没有显示**

## 已添加的调试功能

### 1. 控制台日志
现在会在浏览器控制台输出以下信息：
- `🎮 初始化游戏引擎` - 显示难度和配置
- `📊 初始网格` - 显示网格数据和行数
- `🎨 渲染 GameBoard` - 每次渲染时的网格大小

### 2. 错误提示
如果网格未初始化（grid.length = 0），页面会显示红色警告。

### 3. 最小尺寸
为方块添加了最小尺寸（40px × 40px），确保即使样式有问题也能看到。

## 调试步骤

### 📱 移动端调试（你的情况）

#### 方法 1: 使用浏览器开发者工具（推荐）

1. **在电脑上打开相同的页面**
   ```
   http://localhost:3000
   ```

2. **打开开发者工具**
   - Chrome: F12 或 Cmd+Option+I (Mac)
   - 或右键 > 检查

3. **切换到移动设备模式**
   - 点击设备图标（Toggle device toolbar）
   - 或按 Cmd+Shift+M (Mac)

4. **选择你的设备**
   - 选择设备型号或自定义尺寸
   - 模拟移动端环境

5. **查看 Console 选项卡**
   查找以下日志：
   ```
   🎮 初始化游戏引擎, 难度: 0 config: {...}
   📊 初始网格: [...] 行数: 6
   🎨 渲染 GameBoard, grid.length: 6 grid[0]?.length: 6
   ```

6. **检查是否有错误**
   - 红色的错误信息
   - 警告信息（黄色）
   - 特别注意 GameEngine、React、或渲染相关错误

#### 方法 2: 使用 Chrome 远程调试（手机真机调试）

1. **手机端准备**
   - Android: 开启开发者选项 > USB 调试
   - iOS: Safari > 高级 > Web 检查器

2. **电脑端**
   ```
   # Android
   chrome://inspect#devices

   # iOS (Mac)
   Safari > 开发 > [你的设备名]
   ```

3. **查看控制台**
   选择你的页面，查看 Console

#### 方法 3: 使用 Eruda（移动端调试工具）

在 `frontend/app/layout.tsx` 中临时添加：

```typescript
export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN">
      <head>
        {/* 临时添加移动端调试工具 */}
        <script src="https://cdn.jsdelivr.net/npm/eruda"></script>
        <script>eruda.init();</script>
      </head>
      <body className={inter.className}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
```

刷新页面后，右下角会出现一个绿色按钮，点击后可以看到控制台。

**用完记得删除这段代码！**

### 🔍 检查清单

运行这些检查，把结果告诉我：

#### 1. 控制台日志检查
- [ ] 是否看到 `🎮 初始化游戏引擎` 日志？
- [ ] `grid.length` 是多少？（应该是 6）
- [ ] `grid[0]?.length` 是多少？（应该是 6）
- [ ] 是否有任何红色错误？

#### 2. 页面检查
- [ ] 是否看到红色警告 "⚠️ 游戏网格未初始化"？
- [ ] 白色的游戏网格容器是否显示？
- [ ] 容器是否有尺寸（至少 300px × 300px）？

#### 3. Elements 检查（开发者工具）
```html
<!-- 应该能找到这样的结构 -->
<div class="bg-white rounded-2xl shadow-2xl p-4">
  <div class="grid gap-1" style="grid-template-columns: repeat(6, minmax(0, 1fr)); min-height: 300px; min-width: 300px;">
    <!-- 这里应该有 36 个子元素（6×6 网格） -->
    <div style="background-color: rgb(255, 107, 107); ...">
    <div style="background-color: rgb(78, 205, 196); ...">
    <!-- ... 更多方块 -->
  </div>
</div>
```

检查：
- [ ] 外层容器存在？
- [ ] grid 容器存在？
- [ ] grid 容器有子元素吗？多少个？
- [ ] 子元素有背景色吗？
- [ ] 子元素的尺寸是多少？

## 可能的问题和解决方案

### 问题 1: grid.length = 0
**原因**: GameEngine 初始化失败

**解决方案**: 
检查 `frontend/lib/game-engine.ts` 是否有语法错误

### 问题 2: 方块尺寸为 0
**原因**: CSS 样式问题或 aspect-square 不生效

**解决方案**: 
已添加 minWidth 和 minHeight，应该解决了

### 问题 3: 时间立即用尽
**原因**: timeLeft 初始化错误或立即触发 onTimeUp

**解决方案**: 
检查 Console 是否有 "时间用尽" 相关日志

### 问题 4: 游戏状态错误
**原因**: 游戏已经结束或进入 completing 状态

**解决方案**: 
检查 `frontend/app/game/[difficulty]/page.tsx` 的状态

## 快速测试

### 测试 1: 检查 GameEngine
在浏览器控制台运行：

```javascript
import { GameEngine } from '@/lib/game-engine';
const engine = new GameEngine(0);
console.log('Grid:', engine.getGrid());
console.log('Grid length:', engine.getGrid().length);
```

### 测试 2: 强制渲染
临时修改 `GameBoard.tsx`，硬编码一个测试网格：

```typescript
useEffect(() => {
  // 测试用假数据
  const testGrid = Array(6).fill(null).map((_, row) =>
    Array(6).fill(null).map((_, col) => ({
      id: `${row}-${col}`,
      color: ['#FF6B6B', '#4ECDC4', '#95E1D3', '#FFE66D'][Math.floor(Math.random() * 4)],
      row,
      col,
    }))
  );
  
  console.log('📊 测试网格:', testGrid);
  setGrid(testGrid);
}, []);
```

如果测试网格能显示，说明问题在 GameEngine。

## 获取帮助

完成以上检查后，请告诉我：

1. **控制台日志截图** - 特别是初始化和渲染相关的日志
2. **是否有错误** - 完整的错误信息
3. **grid.length 和 grid[0]?.length 的值**
4. **Elements 中是否能看到方块元素**
5. **是否看到红色警告文字**

有了这些信息，我就能精确定位问题了！🎯

