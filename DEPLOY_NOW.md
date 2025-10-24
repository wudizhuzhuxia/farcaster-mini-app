# 🚀 立即开始部署 - 快速指南

## ⏱️ 现在开始（30 分钟完成）

---

## 第 1 步：本地构建测试（5 分钟）

```bash
cd /Users/zhuzhuhaohan/Desktop/vibe-code/farcaster_mini_app/frontend

# 清除缓存
rm -rf .next

# 构建生产版本
npm run build

# 测试
npm run start
```

**访问 http://localhost:3000 测试：**
- ✅ 页面加载
- ✅ 钱包连接  
- ✅ 游戏功能

**测试通过？** 按 Ctrl+C，继续下一步

---

## 第 2 步：注册 Vercel（2 分钟）

1. 访问：https://vercel.com
2. 点击 "Sign Up"
3. 选择 "Continue with GitHub"
4. 授权访问

---

## 第 3 步：安装 Vercel CLI（1 分钟）

```bash
npm install -g vercel
```

---

## 第 4 步：登录 Vercel（1 分钟）

```bash
vercel login
```

按提示完成登录

---

## 第 5 步：部署！（3 分钟）

```bash
cd /Users/zhuzhuhaohan/Desktop/vibe-code/farcaster_mini_app/frontend

vercel
```

**按提示回答：**
```
? Set up and deploy? → Yes
? Which scope? → 选择你的账号
? Link to existing project? → No  
? What's your project's name? → lucky-match
? In which directory is your code located? → ./
? Want to override the settings? → No
```

**等待部署...**

完成后会显示：
```
✅ Production: https://lucky-match-xxxx.vercel.app
```

**⚠️ 重要：复制这个 URL！**

---

## 第 6 步：添加环境变量（5 分钟）

### 6.1 找到你的合约地址

```bash
cd /Users/zhuzhuhaohan/Desktop/vibe-code/farcaster_mini_app/contracts
cat .env | grep CONTRACT_ADDRESS
```

复制 `0x...` 开头的地址

---

### 6.2 在 Vercel 添加变量

1. 访问：https://vercel.com/dashboard
2. 点击你的项目 "lucky-match"
3. 点击 "Settings"
4. 点击 "Environment Variables"

**添加以下变量：**

```
Name: NEXT_PUBLIC_CONTRACT_ADDRESS
Value: 你的合约地址（从上面复制）
Environment: Production, Preview, Development

点击 Save
```

```
Name: NEXT_PUBLIC_USDC_ADDRESS  
Value: 0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913
Environment: Production, Preview, Development

点击 Save
```

---

### 6.3 重新部署

```bash
cd frontend
vercel --prod
```

等待完成！

---

## 第 7 步：测试部署（3 分钟）

访问你的 Vercel URL：
```
https://lucky-match-xxxx.vercel.app
```

**测试：**
- [ ] 页面加载
- [ ] 钱包连接
- [ ] 开始游戏
- [ ] 游戏功能

**按 F12 查看控制台：**
```
🔧 环境变量检查:
  CONTRACT_ADDRESS: 0x1234...  ← 应该显示你的地址
  USDC_ADDRESS: 0x8335...
```

---

## 第 8 步：在 Farcaster 测试（5 分钟）

1. 访问：https://farcaster.xyz/~/settings/developer-tools
2. 确保开发者模式已开启
3. 点击 "Preview Mini App"
4. 输入你的 Vercel URL
5. 测试功能

---

## 第 9 步：更新清单文件（5 分钟）

### 9.1 编辑清单

```bash
cd /Users/zhuzhuhaohan/Desktop/vibe-code/farcaster_mini_app

# 编辑文件
code frontend/public/miniapp-manifest.json
# 或使用其他编辑器
```

**替换所有 `your-app.vercel.app` 为你的实际 URL**

例如：
```json
{
  "homeUrl": "https://lucky-match-xxxx.vercel.app",
  "icon": "https://lucky-match-xxxx.vercel.app/icon.png",
  ...
}
```

保存文件

---

### 9.2 重新部署

```bash
cd frontend
vercel --prod
```

---

### 9.3 验证清单

访问：
```
https://你的URL.vercel.app/miniapp-manifest.json
```

应该看到正确的清单内容

---

## 第 10 步：提交到 Farcaster（10 分钟）

1. 访问：https://farcaster.xyz/~/settings/developer-tools
2. 点击 "Create Manifest"
3. 填写信息：

```
Name: Lucky Match - 幸运消消乐

Description: 基于 Base 链的 Web3 连线消除游戏，玩游戏赚取 USDC

Manifest URL: https://你的URL.vercel.app/miniapp-manifest.json

Launch URL: https://你的URL.vercel.app

Categories: Games, DeFi
```

4. 点击 "Preview" 测试
5. 点击 "Submit for Review"

---

## ✅ 完成！

你的应用已经提交审核了！

**接下来：**
- 等待审核（1-3 个工作日）
- 审核通过后，在 Warpcast 分享你的应用
- 收集用户反馈
- 持续优化

---

## 📞 需要帮助？

参考详细文档：
- `PRODUCTION_DEPLOYMENT_GUIDE.md` - 完整部署指南
- `FARCASTER_DEPLOYMENT_GUIDE.md` - Farcaster 部署指南

---

## 🎉 恭喜你！

你的 Web3 游戏正式上线了！🚀
