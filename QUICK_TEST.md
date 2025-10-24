# ⚡ 超快速测试指南

## 🚀 5 分钟快速开始

### 1️⃣ 启动本地服务器

```bash
cd frontend
npm run dev
```

### 2️⃣ 打开浏览器测试

```
http://localhost:3000
```

**测试内容：**
- ✅ 页面加载
- ✅ 连接钱包
- ✅ 选择难度
- ✅ 开始游戏
- ✅ 玩游戏

---

## 📱 在 Farcaster 中测试（推荐 ngrok）

### 步骤 1：启动 ngrok

```bash
# 新开一个终端窗口
ngrok http 3000
```

### 步骤 2：复制 URL

```
复制显示的 https://xxxx.ngrok-free.app
```

### 步骤 3：在 Warpcast 中测试

1. 打开 Warpcast 应用
2. 发一条 Cast
3. 粘贴刚才复制的 URL
4. 点击链接打开
5. 测试游戏功能

---

## ✅ 测试通过 → 准备部署

参考 `FARCASTER_DEPLOYMENT_GUIDE.md` 部署到生产环境

---

## 🆘 遇到问题？

- 本地测试：查看 `LOCAL_TEST_GUIDE.md`
- 部署问题：查看 `FARCASTER_DEPLOYMENT_GUIDE.md`
- 其他问题：问我！

---

简单吧？开始测试吧！🎉
