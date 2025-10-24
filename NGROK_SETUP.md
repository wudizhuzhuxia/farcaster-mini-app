# 🔧 ngrok 快速设置指南

## ❌ 遇到认证错误？

如果你看到：
```
ERROR: authentication failed: Usage of ngrok requires a verified account and authtoken.
```

别担心！按照以下步骤设置即可。

---

## 🚀 快速设置（3 分钟）

### 步骤 1：注册 ngrok 账号

访问：https://dashboard.ngrok.com/signup

- 可以用 Google/GitHub 账号快速登录
- 完全免费

### 步骤 2：获取 authtoken

登录后，访问：https://dashboard.ngrok.com/get-started/your-authtoken

你会看到类似这样的 token：
```
2abc123XYZ_456def789GHI
```

### 步骤 3：配置 authtoken

复制 token 后，在终端运行：

```bash
ngrok authtoken 你的_authtoken
```

例如：
```bash
ngrok authtoken 2abc123XYZ_456def789GHI
```

你会看到：
```
Authtoken saved to configuration file: /Users/你的用户名/.ngrok2/ngrok.yml
```

### 步骤 4：启动 ngrok

```bash
ngrok http 3000
```

成功！你会看到：
```
Forwarding  https://xxxx-xx-xx.ngrok-free.app -> http://localhost:3000
```

---

## 📱 使用 ngrok URL 测试

1. **复制 URL**
   ```
   https://xxxx-xx-xx.ngrok-free.app
   ```

2. **在浏览器中测试**
   - 直接在桌面浏览器打开
   - 或在手机浏览器打开

3. **在 Warpcast 中测试**
   - 打开 Warpcast 应用
   - 发一条 Cast
   - 粘贴 URL
   - 点击链接测试

---

## 💡 ngrok 免费版说明

### 免费版功能
✅ HTTPS 支持
✅ 随机子域名
✅ 基本流量（足够测试使用）
✅ 可以从任何地方访问

### 免费版限制
⚠️ 每次启动 URL 会变化
⚠️ 连接数限制（40个/分钟）
⚠️ 需要点击"Visit Site"才能访问（首次）

### 首次访问提示

当别人首次点击你的 ngrok URL 时，会看到：
```
You are about to visit: your-app-name
This site is served for free through ngrok.com
[Visit Site]
```

点击 "Visit Site" 即可访问。

---

## 🔄 替代方案

### 方案 1：使用本机 IP（局域网内）

如果只是在本地网络测试（手机和电脑同一 WiFi）：

```bash
# 获取本机 IP
ifconfig | grep "inet " | grep -v 127.0.0.1

# 在手机浏览器输入
http://你的IP:3000
```

**优点：** 无需注册，速度快
**缺点：** 只能在同一 WiFi 下访问

---

### 方案 2：使用 Cloudflare Tunnel

```bash
# 安装 cloudflared
brew install cloudflare/cloudflare/cloudflared

# 启动 tunnel
cloudflared tunnel --url http://localhost:3000
```

**优点：** 无需注册，免费，稳定
**缺点：** 需要额外安装工具

---

### 方案 3：直接部署到 Vercel

如果 ngrok 设置麻烦，可以直接部署到 Vercel：

1. 推送代码到 GitHub
2. 在 Vercel 导入项目
3. 配置环境变量
4. 部署

这样就有一个永久的 URL 可以测试了。

参考：`FARCASTER_DEPLOYMENT_GUIDE.md`

---

## 🆘 常见问题

### Q: authtoken 保存在哪里？

**A:** 保存在 `~/.ngrok2/ngrok.yml`

可以查看：
```bash
cat ~/.ngrok2/ngrok.yml
```

---

### Q: 每次启动 URL 都变怎么办？

**A:** 免费版的 URL 每次会变。如果需要固定 URL，有两个选择：
1. 升级到 ngrok 付费版（$8/月）
2. 直接部署到 Vercel（免费且永久）

---

### Q: 忘记 authtoken 了怎么办？

**A:** 重新访问 https://dashboard.ngrok.com/get-started/your-authtoken
可以看到你的 token，或者生成新的。

---

### Q: ngrok 启动后如何停止？

**A:** 按 `Ctrl+C` 即可停止。

---

## 🎯 推荐测试流程

### 临时测试 → 使用 ngrok

```bash
# 1. 配置 authtoken（只需一次）
ngrok authtoken 你的_token

# 2. 启动开发服务器
cd frontend
npm run dev

# 3. 新开终端，启动 ngrok
ngrok http 3000

# 4. 复制 URL 测试
```

### 长期使用 → 部署到 Vercel

参考 `FARCASTER_DEPLOYMENT_GUIDE.md` 部署到 Vercel，
获得永久 URL，无需每次重启 ngrok。

---

## ✅ 快速检查清单

设置 ngrok：
- [ ] 注册 ngrok 账号
- [ ] 获取 authtoken
- [ ] 运行 `ngrok authtoken YOUR_TOKEN`
- [ ] 运行 `ngrok http 3000`
- [ ] 看到 Forwarding URL
- [ ] 在浏览器中测试 URL
- [ ] 在 Warpcast 中测试

---

现在去设置 ngrok 吧！

1. 访问：https://dashboard.ngrok.com/signup
2. 注册/登录
3. 获取 authtoken
4. 运行：`ngrok authtoken YOUR_TOKEN`
5. 运行：`ngrok http 3000`

3 分钟搞定！🚀
