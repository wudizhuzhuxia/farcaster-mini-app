# 🔧 Eruda 调试工具管理指南

## ✅ 已完成：隐藏 Eruda 按钮

Eruda 调试按钮现在默认隐藏，但功能仍然可用。

---

## 🎯 当前配置

**位置：** `frontend/app/layout.tsx`

```typescript
<script dangerouslySetInnerHTML={{ __html: `
  eruda.init();
  // 隐藏 Eruda 入口按钮
  eruda.hide();
  // 如果需要调试，在控制台输入: eruda.show()
` }} />
```

---

## 🔍 如何使用 Eruda（当需要调试时）

### 方法 1：通过控制台显示

1. 按 `F12` 或 `Cmd+Option+I` (Mac) 打开控制台
2. 在控制台输入：
```javascript
eruda.show()
```
3. Eruda 调试按钮会出现在右下角
4. 点击按钮打开调试面板

---

### 方法 2：通过控制台直接调用

不显示按钮，直接使用 Eruda 功能：

```javascript
// 查看元素
eruda.get('elements').show()

// 查看控制台
eruda.get('console').show()

// 查看网络请求
eruda.get('network').show()

// 查看资源
eruda.get('resources').show()

// 查看信息
eruda.get('info').show()
```

---

## 🚀 不同环境的配置建议

### 开发环境（当前配置）

```typescript
eruda.init();
eruda.hide();  // 隐藏按钮，但功能可用
```

**优点：**
- 界面干净
- 需要时可以调用
- 不影响用户体验

---

### 生产环境（推荐）

如果要完全移除 Eruda，修改 `layout.tsx`：

```typescript
<head>
  {/* 生产环境不加载 Eruda */}
  {process.env.NODE_ENV === 'development' && (
    <>
      <script src="https://cdn.jsdelivr.net/npm/eruda"></script>
      <script dangerouslySetInnerHTML={{ __html: `
        eruda.init();
        eruda.hide();
      ` }} />
    </>
  )}
</head>
```

**优点：**
- 生产环境不加载 Eruda
- 减少包大小
- 提升性能

---

### 仅测试环境显示按钮

如果只想在特定环境显示按钮：

```typescript
eruda.init();

// 仅在测试环境显示按钮
if (window.location.hostname !== 'your-production-domain.com') {
  eruda.show();
} else {
  eruda.hide();
}
```

---

## 🎨 自定义 Eruda 位置和样式

### 改变按钮位置

```javascript
eruda.init({
  position: { x: 20, y: 20 }  // 距离右下角的位置
});
```

### 完全自定义样式

```javascript
eruda.init({
  tool: ['console', 'elements', 'network'],  // 只加载需要的工具
  useShadowDom: true,  // 使用 Shadow DOM
  autoScale: true,  // 自动缩放
});
```

---

## 📊 Eruda 功能说明

| 功能 | 说明 | 用途 |
|------|------|------|
| Console | 控制台 | 查看日志、错误 |
| Elements | 元素检查器 | 查看和修改 DOM |
| Network | 网络 | 监控 HTTP 请求 |
| Resources | 资源 | 查看 LocalStorage、Cookie 等 |
| Info | 信息 | 查看设备和浏览器信息 |
| Sources | 源代码 | 查看加载的脚本 |
| Snippets | 代码片段 | 运行自定义代码 |

---

## 🔄 快速切换配置

### 完全隐藏（当前）

```typescript
eruda.init();
eruda.hide();
```

### 显示按钮

```typescript
eruda.init();
// 不调用 hide()
```

### 完全移除

```typescript
// 删除整个 Eruda 相关代码
```

---

## 🧪 测试配置

### 测试隐藏是否生效

1. 启动开发服务器：
```bash
cd frontend
npm run dev
```

2. 访问 http://localhost:3000

3. 检查：
   - ✅ 页面右下角没有 Eruda 按钮
   - ✅ 打开控制台，输入 `eruda.show()`
   - ✅ 按钮出现

4. 隐藏按钮：
```javascript
eruda.hide()
```

---

## 💡 最佳实践

### 推荐配置（分环境）

**开发环境：**
```typescript
eruda.init();
eruda.hide();  // 隐藏按钮，需要时手动显示
```

**测试环境（Farcaster 预览）：**
```typescript
eruda.init();
eruda.hide();  // 用户看不到，但你可以调试
```

**生产环境：**
```typescript
// 完全不加载 Eruda
if (process.env.NODE_ENV === 'development') {
  // 只在开发环境加载
}
```

---

## 🚀 部署到 Vercel 时的配置

### 使用环境变量控制

1. 在 `layout.tsx` 中：
```typescript
{process.env.NEXT_PUBLIC_ENABLE_ERUDA === 'true' && (
  <>
    <script src="https://cdn.jsdelivr.net/npm/eruda"></script>
    <script dangerouslySetInnerHTML={{ __html: `
      eruda.init();
      eruda.hide();
    ` }} />
  </>
)}
```

2. 在 Vercel 环境变量设置：
   - 开发环境：`NEXT_PUBLIC_ENABLE_ERUDA=true`
   - 生产环境：`NEXT_PUBLIC_ENABLE_ERUDA=false`

---

## 📱 移动端调试技巧

### 在 Farcaster Mini App 中使用

1. 打开 Farcaster 预览
2. 按住屏幕 3 秒（某些设备）
3. 或在 URL 后添加 `?debug=true`
4. 在控制台输入：
```javascript
eruda.show()
```

### 使用 vConsole 替代（可选）

如果 Eruda 不满足需求，可以使用 vConsole：

```bash
npm install vconsole
```

```typescript
import VConsole from 'vconsole';

if (process.env.NODE_ENV === 'development') {
  new VConsole();
}
```

---

## ✅ 当前状态总结

**已完成：**
- ✅ Eruda 已加载
- ✅ 按钮已隐藏
- ✅ 功能可通过控制台调用
- ✅ 不影响用户体验

**如需调试：**
1. 打开控制台（F12）
2. 输入 `eruda.show()`
3. 开始调试

**如需永久移除：**
删除 `layout.tsx` 中的 Eruda 相关代码

---

## 🎯 快速命令参考

```javascript
// 显示 Eruda
eruda.show()

// 隐藏 Eruda
eruda.hide()

// 销毁 Eruda
eruda.destroy()

// 获取特定工具
eruda.get('console')
eruda.get('elements')
eruda.get('network')

// 直接打开某个工具
eruda.get('console').show()
```

---

完成！Eruda 按钮现在已隐藏，但功能仍可用于调试。🎉
