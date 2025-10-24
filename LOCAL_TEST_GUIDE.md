# 🧪 本地测试指南 - 快速开始

## 📋 测试步骤

### 步骤 1：确认当前状态

```bash
# 检查你当前在哪个目录
pwd

# 应该显示：/Users/zhuzhuhaohan/Desktop/vibe-code/farcaster_mini_app
```

### 步骤 2：启动本地开发服务器

```bash
# 进入 frontend 目录
cd frontend

# 启动开发服务器
npm run dev
```

你应该看到：

```
   ▲ Next.js 14.x.x
   - Local:        http://localhost:3000
   - Ready in xx.x s
```

### 步骤 3：在浏览器中测试

1. **打开浏览器**
   ```
   http://localhost:3000
   ```

2. **测试功能清单**

   - [ ] 页面正常加载
   - [ ] 可以看到三个难度选项
   - [ ] 显示当前奖励池
   - [ ] 点击"连接钱包"能弹出钱包选择
   - [ ] 连接钱包后，地址显示正常
   - [ ] 点击难度卡片能进入游戏页
   - [ ] 游戏页面显示支付信息
   - [ ] 可以正常开始游戏
   - [ ] 游戏网格正常显示
   - [ ] 可以拖动连接方块
   - [ ] 分数正常累加
   - [ ] 倒计时正常
   - [ ] 游戏结束后显示结果

### 步骤 4：手机浏览器测试

1. **获取本机 IP 地址**

   ```bash
   # macOS/Linux
   ifconfig | grep "inet " | grep -v 127.0.0.1
   
   # 找到类似 192.168.x.x 的地址
   ```

2. **在手机上访问**

   ```
   http://192.168.x.x:3000
   ```

3. **测试移动端功能**

   - [ ] 触摸操作流畅
   - [ ] 页面不会意外滚动
   - [ ] 按钮足够大，容易点击
   - [ ] 钱包可以正常连接
   - [ ] 游戏可以正常进行

---

## 📱 模拟 Farcaster 环境测试

### 方法 1：使用手机钱包的 dApp 浏览器

1. **打开 TokenPocket / MetaMask / Trust Wallet**

2. **找到 dApp 浏览器**
   - TokenPocket: 点击"发现"
   - MetaMask: 点击左上角菜单 → Browser
   - Trust Wallet: 点击底部"浏览器"

3. **输入 URL**
   ```
   http://你的IP:3000
   ```

4. **测试**
   - [ ] 页面正常加载
   - [ ] 钱包自动连接
   - [ ] 游戏功能正常

### 方法 2：使用 ngrok（推荐）

#### 安装 ngrok

```bash
# macOS
brew install ngrok

# 或者从官网下载
# https://ngrok.com/download
```

#### 启动 ngrok

```bash
# 在新的终端窗口
ngrok http 3000
```

你会看到：

```
Forwarding  https://xxxx-xx-xx-xx-xx.ngrok-free.app -> http://localhost:3000
```

#### 在手机上测试

1. 复制 `https://xxxx.ngrok-free.app` URL
2. 在手机浏览器或钱包 dApp 浏览器中打开
3. 测试所有功能

**优点：**
- ✅ 真实的 HTTPS 环境
- ✅ 可以从任何地方访问
- ✅ 完全模拟生产环境
- ✅ 可以在 Warpcast 中测试

---

## 🎯 Farcaster 本地测试流程

### 使用 ngrok 在 Warpcast 中测试

1. **启动本地服务器**
   ```bash
   cd frontend
   npm run dev
   ```

2. **启动 ngrok**
   ```bash
   # 在新终端
   ngrok http 3000
   ```

3. **获取公网 URL**
   ```
   例如：https://abcd-1234.ngrok-free.app
   ```

4. **在 Warpcast 中测试**
   
   a. 打开 Warpcast 应用
   
   b. 发一条 Cast（私密测试）
   ```
   测试我的游戏
   https://abcd-1234.ngrok-free.app
   ```
   
   c. 点击链接
   
   d. 应该能在 Warpcast 内置浏览器中打开你的应用

5. **测试功能**
   - [ ] 页面正常加载
   - [ ] 可以连接钱包
   - [ ] 游戏功能正常
   - [ ] 交易可以提交

---

## 🔍 常见问题

### Q: 本地可以访问，但手机访问不了

**原因：** 防火墙阻止或 IP 地址错误

**解决：**
1. 确认手机和电脑在同一 WiFi 网络
2. 关闭防火墙（临时测试）
3. 使用 ngrok 代替

---

### Q: ngrok 显示"访问被拒绝"

**原因：** ngrok 免费版有限制

**解决：**
1. 注册 ngrok 账号
2. 运行：`ngrok authtoken YOUR_TOKEN`
3. 重新启动 ngrok

---

### Q: 钱包在 dApp 浏览器中无法连接

**原因：** 某些钱包的 dApp 浏览器会自动注入 provider

**解决：**
- 刷新页面，应该会自动连接
- 检查控制台是否有错误
- 尝试不同的钱包

---

### Q: Warpcast 中链接无法打开

**原因：** 可能是 HTTPS 问题或 Frame 配置

**解决：**
1. 确保使用 ngrok 的 https URL
2. 检查 Frame meta tags 配置
3. 使用 Warpcast 的 Frame 验证器测试

---

## 💡 开发技巧

### 1. 实时查看手机控制台

使用 Eruda（已集成）：

1. 在手机上打开应用
2. 点击右下角的"浮标"图标
3. 可以看到 Console、Network、Elements 等

### 2. 快速重启开发服务器

```bash
# Ctrl+C 停止
# 然后
npm run dev
```

### 3. 清除缓存

如果修改了代码但没生效：

```bash
# 删除 .next 目录
rm -rf .next

# 重新启动
npm run dev
```

### 4. 查看实时日志

在浏览器控制台（F12），可以看到：
- 🔗 钱包连接状态
- 📝 交易日志
- 🎮 游戏状态
- ❌ 错误信息

---

## 🚀 准备部署？

当本地测试一切正常后，按照以下步骤部署：

### 快速部署检查清单

- [ ] 本地测试通过
- [ ] 手机测试通过
- [ ] 钱包连接正常
- [ ] 游戏逻辑正确
- [ ] 移动端适配良好
- [ ] 已创建 .gitignore
- [ ] 已检查环境变量
- [ ] 已移除 console.log
- [ ] 代码已提交到 Git

### 开始部署

参考 `FARCASTER_DEPLOYMENT_GUIDE.md` 进行部署：

1. 推送代码到 GitHub
2. 连接 Vercel
3. 配置环境变量
4. 部署
5. 在 Farcaster 中测试

---

## 📞 需要帮助？

如果遇到问题：

1. 检查控制台错误
2. 查看 Eruda 日志（手机端）
3. 参考 `MOBILE_WALLET_GUIDE.md`
4. 参考 `MOBILE_TOUCH_FIX.md`
5. 询问我！

---

祝测试顺利！🎉
