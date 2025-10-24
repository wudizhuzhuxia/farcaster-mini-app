# 🚀 Lucky Match 生产环境部署指南

## 📋 部署流程概览

```
步骤 1: 准备工作 (10 分钟)
   ↓
步骤 2: 部署前端到 Vercel (5 分钟)
   ↓
步骤 3: 配置环境变量 (3 分钟)
   ↓
步骤 4: 更新清单文件 (5 分钟)
   ↓
步骤 5: 提交到 Farcaster (10 分钟)
   ↓
步骤 6: 测试和推广 (持续)
```

**总耗时：约 30-40 分钟**

---

## 📝 第 1 步：部署前准备（10 分钟）

### 1.1 检查代码状态

```bash
cd /Users/zhuzhuhaohan/Desktop/vibe-code/farcaster_mini_app

# 查看 Git 状态
git status

# 查看当前分支
git branch
```

### 1.2 提交所有修改到 Git

```bash
# 添加所有文件
git add .

# 提交
git commit -m "chore: 准备生产环境部署 - 移除调试工具，优化配置"

# 推送到远程（如果有）
git push origin main
```

如果还没有 Git 仓库：

```bash
git init
git add .
git commit -m "feat: Lucky Match - Farcaster Mini App 初始版本"
```

---

### 1.3 检查必要文件

确认以下文件存在且正确：

```bash
# 检查文件
ls -la frontend/package.json
ls -la frontend/next.config.js
ls -la frontend/.env.local
ls -la frontend/public/miniapp-manifest.json
```

---

### 1.4 本地最后测试

```bash
cd frontend

# 清除缓存
rm -rf .next

# 构建生产版本
npm run build

# 本地测试生产版本
npm run start
```

访问 http://localhost:3000 确认：
- ✅ 页面正常加载
- ✅ 钱包连接正常
- ✅ 游戏功能正常
- ✅ 无调试工具显示

测试通过后，按 `Ctrl+C` 停止。

---

## 🌐 第 2 步：部署到 Vercel（5 分钟）

### 2.1 访问 Vercel

1. 打开浏览器访问：https://vercel.com
2. 点击 "Sign Up" 或 "Log In"
3. 选择 "Continue with GitHub"（推荐）

---

### 2.2 导入项目

**方式 A：从 GitHub 导入（推荐）**

1. 将代码推送到 GitHub：

```bash
# 如果还没有 GitHub 仓库
# 1. 访问 github.com，创建新仓库 "farcaster_mini_app"
# 2. 不要初始化 README

# 添加远程仓库
git remote add origin https://github.com/你的用户名/farcaster_mini_app.git

# 推送代码
git branch -M main
git push -u origin main
```

2. 在 Vercel 点击 "Add New..." → "Project"
3. 选择 "Import Git Repository"
4. 选择你的 GitHub 仓库
5. 点击 "Import"

---

**方式 B：从本地部署（快速）**

如果不想用 GitHub，可以使用 Vercel CLI：

```bash
# 安装 Vercel CLI
npm install -g vercel

# 登录
vercel login

# 部署
cd /Users/zhuzhuhaohan/Desktop/vibe-code/farcaster_mini_app/frontend
vercel
```

按提示操作：
- Set up and deploy? → Yes
- Which scope? → 选择你的账号
- Link to existing project? → No
- What's your project's name? → lucky-match
- In which directory is your code located? → ./
- Want to override the settings? → No

---

### 2.3 配置项目设置

在 Vercel 项目页面：

1. **Framework Preset**: Next.js（自动检测）
2. **Root Directory**: `frontend`
3. **Build Command**: `npm run build`
4. **Output Directory**: `.next`（自动）
5. **Install Command**: `npm install`

点击 "Deploy" 开始部署。

---

### 2.4 等待部署完成

部署需要 2-5 分钟，你会看到：
```
Building...
Deploying...
✅ Deployment Complete!
```

你会获得一个 URL，类似：
```
https://lucky-match-xxxx.vercel.app
```

**⚠️ 重要：复制这个 URL，后面会用到！**

---

## 🔧 第 3 步：配置环境变量（3 分钟）

### 3.1 在 Vercel 添加环境变量

1. 在 Vercel 项目页面，点击 "Settings"
2. 点击左侧 "Environment Variables"
3. 添加以下变量：

**必需的环境变量：**

```bash
# 游戏合约地址
NEXT_PUBLIC_CONTRACT_ADDRESS=你的合约地址

# USDC 合约地址（Base 主网）
NEXT_PUBLIC_USDC_ADDRESS=0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913

# WalletConnect Project ID（如果有）
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=你的项目ID
```

**如何找到你的合约地址：**

```bash
# 查看部署记录
cd /Users/zhuzhuhaohan/Desktop/vibe-code/farcaster_mini_app/contracts

# 查看 .env 文件
cat .env

# 或查看部署脚本输出
# 合约地址格式：0x1234567890abcdef...
```

---

### 3.2 保存并重新部署

1. 添加完环境变量后，点击 "Save"
2. 点击 "Deployments" 标签
3. 点击最新部署右侧的 "..." → "Redeploy"
4. 等待重新部署完成

---

### 3.3 验证环境变量

部署完成后，访问你的 Vercel URL：

```bash
# 打开浏览器访问
https://your-app.vercel.app

# 按 F12 打开控制台
# 应该看到：
# 🔧 环境变量检查:
#   CONTRACT_ADDRESS: 0x1234...
#   USDC_ADDRESS: 0x8335...
```

如果看到 "❌ 未设置"，说明环境变量没生效，检查：
- 变量名是否以 `NEXT_PUBLIC_` 开头
- 是否点击了 "Save"
- 是否重新部署了

---

## 📄 第 4 步：更新清单文件（5 分钟）

### 4.1 更新 miniapp-manifest.json

编辑 `frontend/public/miniapp-manifest.json`：

```json
{
  "version": "1.0.0",
  "name": "Lucky Match - 幸运消消乐",
  "shortName": "Lucky Match",
  "description": "基于 Base 链的 Web3 连线消除游戏，玩游戏赚取 USDC",
  "icon": "https://your-app.vercel.app/icon.png",
  "splashImage": "https://your-app.vercel.app/splash.png",
  "homeUrl": "https://your-app.vercel.app",
  "imageUrl": "https://your-app.vercel.app/og-image.png",
  "buttonTitle": "开始游戏",
  "categories": ["games", "defi"],
  "author": {
    "name": "你的名字",
    "url": "https://warpcast.com/你的用户名"
  }
}
```

**替换以下内容：**
- `your-app.vercel.app` → 你的实际 Vercel URL
- `你的名字` → 你的实际名字
- `你的用户名` → 你的 Warpcast 用户名

---

### 4.2 创建图片资源

**需要的图片：**

1. **icon.png** (512×512)
   - 应用图标
   - 正方形
   - PNG 格式

2. **splash.png** (1080×1920)
   - 启动画面
   - 竖屏
   - PNG 格式

3. **og-image.png** (1200×630)
   - 社交分享图片
   - 横屏
   - PNG 格式

**快速创建方法：**

使用 `frontend/public/og-image.html` 模板：

```bash
# 1. 在浏览器打开
open frontend/public/og-image.html

# 2. 截图保存为 og-image.png
# 3. 使用在线工具调整尺寸（如 Figma, Canva）
```

将图片放到 `frontend/public/` 目录。

---

### 4.3 提交并重新部署

```bash
# 添加新文件
git add frontend/public/miniapp-manifest.json
git add frontend/public/icon.png
git add frontend/public/splash.png
git add frontend/public/og-image.png

# 提交
git commit -m "feat: 添加 Mini App 清单和图片资源"

# 推送（如果使用 GitHub）
git push origin main

# Vercel 会自动重新部署
# 或者手动触发：
cd frontend
vercel --prod
```

---

### 4.4 验证清单文件

访问：
```
https://your-app.vercel.app/miniapp-manifest.json
```

应该看到你的清单内容。

---

## 🎯 第 5 步：在 Farcaster 提交 Mini App（10 分钟）

### 5.1 访问 Farcaster 开发者工具

```
https://farcaster.xyz/~/settings/developer-tools
```

确保：
- ✅ 已登录 Farcaster 账号
- ✅ 开发者模式已开启

---

### 5.2 创建 Mini App 清单

1. 点击左侧 "Create Manifest"
2. 填写信息：

```
Name: Lucky Match - 幸运消消乐
Description: 基于 Base 链的 Web3 连线消除游戏，在 Base 链上玩游戏赚取 USDC

Manifest URL: https://your-app.vercel.app/miniapp-manifest.json

Categories: 
  - Games
  - DeFi

Launch URL: https://your-app.vercel.app
```

---

### 5.3 测试清单

1. 点击 "Preview"
2. 检查：
   - ✅ 图标显示正常
   - ✅ 名称和描述正确
   - ✅ 启动 URL 可以访问
   - ✅ 应用功能正常

---

### 5.4 提交审核

1. 确认所有信息无误
2. 点击 "Submit for Review"
3. 等待审核（通常 1-3 个工作日）

**审核要求：**
- ✅ 应用功能完整
- ✅ 无重大 bug
- ✅ 符合 Farcaster 社区准则
- ✅ 图片资源清晰
- ✅ 描述准确

---

## ✅ 第 6 步：测试和推广（持续）

### 6.1 最终测试清单

**功能测试：**
- [ ] 钱包连接（MetaMask, WalletConnect）
- [ ] USDC 授权
- [ ] 开始游戏（简单、一般、地狱）
- [ ] 游戏玩法（连线消除）
- [ ] 游戏结算（成功/失败）
- [ ] 资金退回（失败时 80%）
- [ ] 幸运奖励（幸运时段）
- [ ] 排行榜显示

**兼容性测试：**
- [ ] 桌面浏览器（Chrome, Firefox, Safari）
- [ ] 移动浏览器（Chrome, Safari）
- [ ] Farcaster 应用内浏览器
- [ ] 不同钱包（MetaMask, Trust, Rainbow）

**性能测试：**
- [ ] 页面加载速度（< 3 秒）
- [ ] 游戏流畅度（60 FPS）
- [ ] 交易确认速度（< 10 秒）
- [ ] 移动端体验

---

### 6.2 监控和维护

**设置监控：**

1. **Vercel Analytics**
   - 在 Vercel 项目页面开启 Analytics
   - 查看访问量和性能数据

2. **错误追踪**
   ```bash
   # 查看 Vercel 日志
   vercel logs https://your-app.vercel.app
   ```

3. **合约监控**
   ```bash
   # 在 BaseScan 添加合约到监控列表
   https://basescan.org/address/你的合约地址
   ```

---

### 6.3 推广策略

**在 Warpcast 发布：**

1. 创建发布帖：
```
🎮 Lucky Match - 幸运消消乐上线了！

一款在 Base 链上的 Web3 连线消除游戏
- 💰 玩游戏赚 USDC
- ⚡ 简单难度只需 0.1 USDC
- 🎰 每日幸运时段额外奖励
- 🛡️ 失败退回 80% 入场费

立即体验 👉 [你的 URL]

#games #base #web3 #gamefi
```

2. 分享到相关频道：
   - /base
   - /gamefi
   - /gaming
   - /crypto

3. 与社区互动：
   - 回复评论
   - 收集反馈
   - 持续改进

---

## 🐛 常见问题排查

### 问题 1：Vercel 部署失败

**检查：**
```bash
# 查看构建日志
vercel logs

# 本地测试构建
cd frontend
npm run build
```

**常见原因：**
- TypeScript 错误
- 缺少依赖
- 环境变量未设置

---

### 问题 2：环境变量不生效

**解决：**
1. 确认变量名以 `NEXT_PUBLIC_` 开头
2. 重新部署（不是只保存）
3. 清除浏览器缓存

---

### 问题 3：合约交互失败

**检查：**
1. 合约地址是否正确
2. 网络是否是 Base 主网
3. 奖励池是否有足够余额
4. 用户 USDC 余额是否足够

---

### 问题 4：Farcaster 审核被拒

**常见原因：**
- 功能不完整
- 图片质量差
- 描述不清晰
- 违反社区准则

**解决：**
1. 查看审核反馈
2. 修复问题
3. 重新提交

---

## 📊 部署清单总结

### 必须完成：

- [ ] Git 提交所有代码
- [ ] 本地构建测试通过
- [ ] 部署到 Vercel
- [ ] 配置环境变量
- [ ] 更新清单文件
- [ ] 创建图片资源
- [ ] 提交到 Farcaster
- [ ] 完成功能测试
- [ ] 在 Warpcast 发布

### 可选优化：

- [ ] 添加自定义域名
- [ ] 设置 Analytics
- [ ] 配置错误追踪
- [ ] 添加 SEO 优化
- [ ] 创建社交媒体账号

---

## 🎉 恭喜！

完成所有步骤后，你的 Lucky Match 游戏就正式上线了！

**下一步：**
- 👥 与用户互动
- 📊 收集数据和反馈
- 🔄 持续优化和更新
- 📈 增加新功能

祝你成功！🚀
