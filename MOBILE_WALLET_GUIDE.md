# 📱 移动端钱包连接指南

## 🐛 遇到的错误

```
网页无法打开
位于 metamask://connect?...
net::ERR_UNKNOWN_URL_SCHEME
```

**原因**：
- Safari/Chrome 等普通浏览器不支持 `metamask://` 协议
- 移动端需要使用**钱包内置浏览器**

---

## ✅ 解决方案（3种方法）

### 方案 1: MetaMask 内置浏览器 ⭐ 推荐

这是**最简单、体验最好**的方式！

#### 步骤：

1. **打开 MetaMask App**
   - 如果没有，去 App Store 下载

2. **找到浏览器功能**
   - iOS: 点击底部 "浏览器" 图标
   - Android: 点击左上角菜单 > 浏览器

3. **输入网址**
   ```
   http://localhost:3000
   ```
   或者你的部署地址（如果已部署）

4. **自动连接**
   - ✅ 不需要点击 "连接钱包"
   - ✅ 自动检测到 MetaMask
   - ✅ 直接开始玩游戏

#### 优点：
- ✅ 无需手动连接
- ✅ 交易确认最快
- ✅ 体验最流畅
- ✅ 不会有协议错误

---

### 方案 2: WalletConnect 扫码连接

如果想在 Safari/Chrome 中玩：

#### 步骤：

1. **在电脑上打开游戏**
   ```
   http://localhost:3000
   ```

2. **点击 "连接钱包"**
   - 选择 "WalletConnect"
   - 会显示二维码

3. **手机扫码**
   - 打开 MetaMask App
   - 点击扫描图标
   - 扫描二维码

4. **授权连接**
   - 在手机上确认
   - 回到电脑玩游戏

#### 优点：
- ✅ 可以在大屏幕玩
- ✅ 手机只用于签名
- ✅ 更安全（手机保管私钥）

#### 缺点：
- ❌ 需要电脑
- ❌ 每次交易都要手机确认

---

### 方案 3: 部署到公网 + 移动端访问

如果想在手机浏览器直接玩：

#### 需要做的：

1. **部署到 Vercel**
   ```bash
   cd frontend
   vercel --prod
   ```

2. **获得公网地址**
   ```
   https://your-app.vercel.app
   ```

3. **在手机浏览器打开**
   - Safari 或 Chrome
   - 输入公网地址

4. **点击连接钱包**
   - 选择 WalletConnect
   - 会自动跳转到 MetaMask App
   - 授权后返回浏览器

#### 优点：
- ✅ 可以分享给朋友
- ✅ 在普通浏览器玩
- ✅ 支持多种钱包

#### 缺点：
- ⚠️ 需要部署
- ⚠️ 跳转体验略差

---

## 🎯 我的推荐

### 开发测试阶段：
**使用方案 1 - MetaMask 浏览器**
- 最简单
- 最快
- 体验最好

### 正式发布后：
**使用方案 3 - 部署到公网**
- 用户可以直接访问
- 支持所有钱包
- 更专业

---

## 📱 具体操作：MetaMask 浏览器

### iOS MetaMask

1. 打开 MetaMask App
   
2. 底部导航栏找到 "**浏览器**" 图标
   - 如果没有，点击 "设置" > "实验性功能" > 启用浏览器

3. 在地址栏输入：
   ```
   http://localhost:3000
   ```

4. 页面加载后：
   - ✅ 右上角会显示已连接
   - ✅ 可以看到你的钱包地址
   - ✅ 直接开始玩游戏

### Android MetaMask

1. 打开 MetaMask App

2. 点击左上角 **☰** 菜单

3. 选择 "**浏览器**"

4. 在地址栏输入：
   ```
   http://localhost:3000
   ```

5. 页面加载后自动连接

---

## 🔧 localhost 无法访问？

如果在 MetaMask 浏览器中无法访问 `localhost:3000`：

### 解决方案 A: 使用本地 IP

1. **找到你的电脑 IP**
   ```bash
   # Mac/Linux
   ifconfig | grep "inet " | grep -v 127.0.0.1
   
   # Windows
   ipconfig
   ```

2. **找到类似这样的 IP**
   ```
   192.168.1.xxx
   ```

3. **在 MetaMask 浏览器输入**
   ```
   http://192.168.1.xxx:3000
   ```

**注意**：手机和电脑必须在**同一个 WiFi**！

### 解决方案 B: 临时部署

快速部署到 Vercel：

```bash
cd /Users/zhuzhuhaohan/Desktop/vibe-code/farcaster_mini_app/frontend
npx vercel --prod
```

然后在手机访问生成的 URL。

---

## 🎮 完整测试流程

### 1. 在 MetaMask 浏览器打开

```
http://localhost:3000
```

或

```
http://你的电脑IP:3000
```

### 2. 检查连接状态

- 右上角应该显示 "0x18FD..." （你的钱包地址）
- 如果没有，刷新页面

### 3. 选择难度

- 点击 "简单" ($0.1 USDC)

### 4. 开始游戏

- 点击 "支付并开始游戏"
- MetaMask 会弹出确认
- 确认授权和支付

### 5. 玩游戏

- 拖动方块消除
- 或等待时间用尽

### 6. 检查退款

- 游戏结束后会弹出确认
- 确认交易
- 检查钱包余额
- ✅ 应该收到 $0.08 USDC

---

## ❓ 常见问题

### Q1: MetaMask 没有浏览器？

**A**: 
- iOS: 设置 > 实验性功能 > 启用浏览器
- 或更新到最新版 MetaMask

### Q2: 连接后立即断开？

**A**: 
- 刷新页面
- 确保在 Base 网络（不是 Ethereum 主网）

### Q3: localhost 无法访问？

**A**: 
- 使用电脑的局域网 IP
- 或临时部署到 Vercel

### Q4: 交易一直 pending？

**A**: 
- 检查钱包 ETH 余额（需要 gas 费）
- 确认在 Base Mainnet
- 刷新页面重试

### Q5: 能用其他钱包吗？

**A**: 
可以！支持：
- MetaMask ✅
- Rainbow Wallet ✅
- Coinbase Wallet ✅
- WalletConnect ✅

---

## 🚀 快速开始

### 最简单的方式：

1. **打开 MetaMask App**

2. **点击底部"浏览器"**

3. **输入你的电脑 IP**
   ```
   http://192.168.1.xxx:3000
   ```
   (手机和电脑同一 WiFi)

4. **开始玩！**

---

## 📞 还是不行？

如果还是连接不上，告诉我：

1. 使用的是什么浏览器？
   - Safari / Chrome / MetaMask 浏览器？

2. 是在哪里打开的？
   - localhost / IP 地址 / 公网地址？

3. 完整的错误信息
   - 截图或复制错误文字

4. MetaMask 版本
   - 设置 > 关于

我会帮你精确诊断！🔍

