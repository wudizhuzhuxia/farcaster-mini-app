# 🎯 Farcaster 开发者工具预览完整指南

## 📋 前置准备

在预览之前，确保：
- ✅ 你有 Farcaster 账号
- ✅ 已在桌面浏览器登录 Warpcast 或 Farcaster 客户端
- ✅ 你的应用在本地运行或有公网 URL

---

## 🚀 步骤 1：启动你的应用

### 方案 A：使用 Cloudflare Tunnel（推荐，无需注册）

**在项目目录打开两个终端窗口：**

**终端 1：启动开发服务器**
```bash
cd frontend
npm run dev
```

你会看到：
```
  ▲ Next.js 14.x.x
  - Local:        http://localhost:3000
  - Ready in 2.3s
```

**终端 2：启动 Cloudflare Tunnel**
```bash
# 如果还没安装 cloudflared
brew install cloudflare/cloudflare/cloudflared

# 启动 tunnel
cloudflared tunnel --url http://localhost:3000
```

你会看到类似这样的输出：
```
2024-10-24T12:00:00Z INF 
  Your quick Tunnel has been created! Visit it at (it may take some time):
  https://abcd-1234-efgh-5678.trycloudflare.com
```

**✅ 复制这个 URL！** 例如：`https://abcd-1234-efgh-5678.trycloudflare.com`

---

### 方案 B：使用 ngrok（需要注册）

**终端 1：启动开发服务器**
```bash
cd frontend
npm run dev
```

**终端 2：启动 ngrok**
```bash
# 如果已配置 authtoken
ngrok http 3000
```

你会看到：
```
Forwarding  https://xxxx-xx-xx.ngrok-free.app -> http://localhost:3000
```

**✅ 复制这个 HTTPS URL！**

---

## 🎯 步骤 2：访问 Farcaster 开发者工具

### 2.1 打开开发者设置

在浏览器中访问以下任一链接：

**方式 1：直接链接**
```
https://farcaster.xyz/~/settings/developer-tools
```

**方式 2：通过 Warpcast 导航**
1. 访问 https://warpcast.com
2. 登录你的账号
3. 点击左下角头像
4. 选择 "Settings"（设置）
5. 在左侧菜单找到 "Developer Tools"（开发者工具）

---

### 2.2 启用开发者模式

在开发者工具页面：

1. **找到 "Developer Mode" 开关**
   - 通常在页面顶部
   - 显示为一个切换按钮

2. **开启开发者模式**
   - 点击切换按钮
   - 状态变为 "ON" 或显示绿色

3. **查看工具栏**
   - 刷新页面后，左侧会出现开发者工具栏
   - 包含以下选项：
     - 📝 Create Manifest（创建清单）
     - 👁️ Preview Mini App（预览 Mini App）
     - 📋 Review Manifests（审核清单）
     - 📊 Analytics（分析数据）

---

## 👁️ 步骤 3：预览你的 Mini App

### 3.1 点击 "Preview Mini App"

在左侧工具栏或页面中找到 **"Preview Mini App"** 按钮并点击。

---

### 3.2 输入你的应用 URL

会弹出一个输入框：

```
┌─────────────────────────────────────────┐
│  Enter Mini App URL                     │
│                                         │
│  https://abcd-1234.trycloudflare.com   │ ← 粘贴你的 URL
│                                         │
│  [Preview]                [Cancel]      │
└─────────────────────────────────────────┘
```

**输入你在步骤 1 复制的 URL**
- Cloudflare Tunnel: `https://xxxx.trycloudflare.com`
- ngrok: `https://xxxx.ngrok-free.app`

**点击 "Preview"**

---

### 3.3 查看预览

会打开一个新的预览窗口或标签页，显示：

```
┌─────────────────────────────────────────┐
│  Loading...                             │ ← 加载屏幕（1-2秒）
└─────────────────────────────────────────┘
```

然后你会看到：

```
┌─────────────────────────────────────────┐
│  👋 欢迎, your-username!                │ ← 如果集成正确
│  在 Farcaster Mini App 中玩游戏         │
├─────────────────────────────────────────┤
│                                         │
│  🎮 Lucky Match                         │
│                                         │
│  幸运消消乐                              │
│  连线消除游戏 • 玩游戏赚 USDC           │
│                                         │
│  ...（你的应用内容）                     │
│                                         │
└─────────────────────────────────────────┘
```

---

## ✅ 步骤 4：测试功能

### 4.1 检查加载

- ✅ **加载屏幕应该自动消失**
  - 如果一直显示 "Loading..."，说明 `ready()` 没有正确调用
  - 检查浏览器控制台（F12）查看错误

---

### 4.2 检查用户信息

- ✅ **应该显示你的 Farcaster 用户名**
  - 在页面顶部看到 "👋 欢迎, your-username!"
  - 如果没显示，检查控制台日志

---

### 4.3 测试钱包连接

- ✅ **点击 "Connect Wallet"**
  - 钱包选择弹窗应该正常显示
  - 可以成功连接钱包

---

### 4.4 测试游戏功能

- ✅ **选择难度并开始游戏**
  - 游戏正常加载
  - 触摸操作流畅（如果在移动设备上）
  - 交易可以提交

---

## 🔍 步骤 5：检查控制台日志

### 5.1 打开浏览器控制台

在预览窗口：
- **Chrome/Edge**: 按 `F12` 或 `Cmd+Option+I` (Mac) / `Ctrl+Shift+I` (Windows)
- **Safari**: `Cmd+Option+C`

---

### 5.2 查看预期日志

**✅ 正常情况下，你应该看到：**

```javascript
✅ 运行在 Farcaster Mini App 中
👤 Farcaster 用户: {
  fid: 12345,
  username: "your-username",
  displayName: "Your Display Name",
  pfp: "https://..."
}
✅ Farcaster Mini App 已准备就绪
```

**❌ 如果看到错误：**

```javascript
❌ Farcaster SDK ready() 调用失败: ...
```

说明 SDK 初始化有问题，需要检查集成代码。

---

## 📱 步骤 6：在移动设备上测试（可选）

### 6.1 在手机上打开 Warpcast

1. 在手机上打开 Warpcast 应用
2. 登录你的账号
3. 访问设置 → Developer Tools
4. 开启开发者模式

---

### 6.2 预览 Mini App

1. 点击 "Preview Mini App"
2. 输入你的 tunnel URL
3. 在手机上测试：
   - 触摸操作
   - 钱包连接
   - 游戏功能

---

## 🐛 常见问题和解决方案

### ❌ 问题 1：看到无限加载屏幕

**症状：**
```
Loading... （一直显示）
```

**原因：** 没有调用 `sdk.actions.ready()`

**解决方法：**
1. 检查 `frontend/components/FarcasterProvider.tsx`
2. 确认包含：
```typescript
await sdk.actions.ready()
```
3. 重启开发服务器
4. 清除浏览器缓存并刷新

---

### ❌ 问题 2：无法访问 tunnel URL

**症状：**
```
This site can't be reached
```

**原因：** Tunnel 未正确启动或 URL 错误

**解决方法：**
1. 确认开发服务器在运行
2. 确认 tunnel 在运行
3. 检查复制的 URL 是否完整
4. 尝试在新的无痕窗口打开

---

### ❌ 问题 3：没有显示用户信息

**症状：**
顶部没有 "欢迎, your-username!" 消息

**原因：** SDK 环境检测失败或用户信息获取失败

**解决方法：**
1. 打开控制台查看日志
2. 确认显示 "运行在 Farcaster Mini App 中"
3. 检查 `getFarcasterContext()` 是否成功
4. 查看是否有错误日志

---

### ❌ 问题 4：Cloudflare Tunnel 提示 "Please Wait"

**症状：**
```
Attention Required!
Please wait while we verify you are a human...
```

**原因：** Cloudflare 的安全检查（首次访问）

**解决方法：**
1. 等待 5-10 秒
2. 页面会自动跳转
3. 之后访问不会再出现

---

### ❌ 问题 5：ngrok 显示 "Visit Site" 页面

**症状：**
```
You are about to visit: your-app
This site is served for free through ngrok.com
[Visit Site]
```

**原因：** ngrok 免费版的中间页

**解决方法：**
1. 点击 "Visit Site" 按钮
2. 正常访问你的应用
3. 这是 ngrok 的正常行为

---

## 🎨 步骤 7：创建正式清单（可选）

如果预览测试通过，可以创建正式清单：

### 7.1 点击 "Create Manifest"

在开发者工具左侧点击 **"Create Manifest"**

---

### 7.2 填写信息

```
Name: Lucky Match - 幸运消消乐
Description: 基于 Base 链的 Web3 连线消除游戏，玩游戏赚取 USDC
URL: https://your-app.vercel.app （部署后的正式 URL）
Icon URL: https://your-app.vercel.app/og-image.png
Category: Games, DeFi
```

---

### 7.3 保存并提交

1. 点击 "Save"
2. 审核清单信息
3. 提交审核（需要先部署到生产环境）

---

## 📊 步骤 8：查看分析数据（可选）

### 8.1 点击 "Analytics"

在开发者工具查看：
- 📈 Mini App 访问量
- 👥 用户数据
- 📊 使用统计

---

## ✅ 成功标志

当你看到以下所有内容时，说明集成成功：

1. ✅ 加载屏幕自动消失（1-2秒内）
2. ✅ 显示 Farcaster 用户欢迎信息
3. ✅ 控制台显示 "Farcaster Mini App 已准备就绪"
4. ✅ 钱包可以正常连接
5. ✅ 游戏功能完全正常
6. ✅ 移动端触摸流畅（如果在手机测试）

---

## 🚀 下一步

### 如果测试成功：

1. **部署到 Vercel**
   - 参考 `FARCASTER_DEPLOYMENT_GUIDE.md`

2. **更新清单文件**
   - 将 `miniapp-manifest.json` 中的 URL 改为生产 URL

3. **提交到 Farcaster**
   - 在开发者工具创建正式清单
   - 提交审核

4. **推广你的 Mini App**
   - 在 Warpcast 分享
   - 在 /base 频道发布
   - 在 /gamefi 频道分享

---

## 🎯 快速命令参考

### 启动测试环境

```bash
# 终端 1：开发服务器
cd frontend && npm run dev

# 终端 2：Cloudflare Tunnel
cloudflared tunnel --url http://localhost:3000
```

### 访问开发者工具

```
https://farcaster.xyz/~/settings/developer-tools
```

### 测试清单

- [ ] 开启开发者模式
- [ ] 点击 "Preview Mini App"
- [ ] 输入 tunnel URL
- [ ] 查看预览
- [ ] 测试功能
- [ ] 检查控制台
- [ ] 确认用户信息显示
- [ ] 测试钱包和游戏

---

## 📚 相关文档

- `MINIAPP_INTEGRATION_COMPLETE.md` - 集成完成总结
- `FARCASTER_MINI_APP_INTEGRATION.md` - 详细集成指南
- `LOCAL_TEST_GUIDE.md` - 本地测试指南
- `NGROK_SETUP.md` - ngrok 设置指南

---

祝你测试顺利！🎉

如有问题，随时查看控制台日志或询问！
