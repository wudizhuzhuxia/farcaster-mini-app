# ✅ Farcaster Mini App 部署清单

## 📋 使用方法

复制这个清单到你的笔记应用，测试和部署时逐项打勾。

---

## 🧪 阶段 1：本地桌面端测试

### 启动开发服务器
- [ ] 进入 frontend 目录
- [ ] 运行 `npm run dev`
- [ ] 服务器在 http://localhost:3000 启动成功

### 基础功能测试
- [ ] 页面正常加载，没有白屏
- [ ] 可以看到三个难度选项（简单/一般/地狱）
- [ ] 显示当前奖励池余额
- [ ] 点击"连接钱包"弹出钱包选择
- [ ] 成功连接钱包（MetaMask/TokenPocket/其他）
- [ ] 钱包地址正确显示（缩略显示）

### 游戏流程测试 - 简单难度
- [ ] 点击"简单"难度卡片
- [ ] 进入游戏页面
- [ ] 显示游戏配置（网格大小、目标分数、时间等）
- [ ] 显示 USDC 余额
- [ ] 显示入场费（0.1 USDC）
- [ ] 点击"支付并开始游戏"
- [ ] 如果未授权，弹出授权请求
- [ ] 授权成功后自动进入游戏
- [ ] 游戏网格正确显示（6×6）
- [ ] 方块颜色正确（3种颜色）
- [ ] 可以拖动连接方块
- [ ] 连接 3 个或以上同色方块会消除
- [ ] 分数正确增加（3个=10分，4个=25分，5个=50分）
- [ ] 倒计时正常显示
- [ ] 倒计时归零时游戏结束
- [ ] 显示游戏结果（成功/失败）
- [ ] 显示最终分数
- [ ] 显示退款信息

### 游戏流程测试 - 退出功能
- [ ] 开始一局新游戏
- [ ] 点击"退出（退80%）"按钮
- [ ] 触发游戏结算
- [ ] 显示失败结果
- [ ] 显示 80% 退款

### 控制台检查
- [ ] F12 打开控制台
- [ ] 没有红色错误（除了预期的警告）
- [ ] 钱包连接日志正常
- [ ] 交易日志正常
- [ ] 游戏状态日志正常

---

## 📱 阶段 2：本地移动端测试（可选）

### 获取本机 IP
- [ ] 运行 `ifconfig | grep "inet " | grep -v 127.0.0.1`
- [ ] 记录 IP 地址（例如：192.168.1.100）

### 手机浏览器测试
- [ ] 确保手机和电脑在同一 WiFi
- [ ] 在手机浏览器输入 `http://你的IP:3000`
- [ ] 页面正常加载
- [ ] 触摸操作流畅
- [ ] 页面不会意外滚动
- [ ] 按钮足够大，容易点击
- [ ] 可以连接钱包
- [ ] 游戏功能正常

### 手机钱包 dApp 浏览器测试
- [ ] 打开 TokenPocket/MetaMask/Trust Wallet
- [ ] 找到 dApp 浏览器功能
- [ ] 输入 `http://你的IP:3000`
- [ ] 页面正常加载
- [ ] 钱包自动连接
- [ ] 游戏可以正常进行
- [ ] 交易可以提交

---

## 🌐 阶段 3：ngrok 测试（推荐！）

### 安装和启动 ngrok
- [ ] 安装 ngrok（`brew install ngrok` 或从官网下载）
- [ ] 在新终端运行 `ngrok http 3000`
- [ ] 复制显示的 https URL（例如：https://abcd-1234.ngrok-free.app）

### 桌面浏览器测试
- [ ] 在桌面浏览器打开 ngrok URL
- [ ] 页面正常加载
- [ ] 所有功能正常
- [ ] 钱包连接正常

### 手机浏览器测试
- [ ] 在手机浏览器打开 ngrok URL
- [ ] 页面正常加载
- [ ] 触摸操作流畅
- [ ] 钱包连接正常
- [ ] 游戏功能正常

### Warpcast 测试
- [ ] 打开 Warpcast 应用
- [ ] 发一条 Cast（可以设置为私密）
- [ ] 粘贴 ngrok URL
- [ ] URL 显示 Frame 预览（如果配置了）
- [ ] 点击链接
- [ ] 在 Warpcast 内置浏览器中打开
- [ ] 页面正常加载
- [ ] 钱包可以连接
- [ ] 游戏功能正常
- [ ] 交易可以提交
- [ ] 退款正常到账

---

## 🔐 阶段 4：部署前准备

### 代码清理
- [ ] 移除不必要的 console.log
- [ ] 移除 TODO 注释
- [ ] 移除测试代码
- [ ] 代码格式化

### 环境变量检查
- [ ] 创建 `frontend/.env.local`
- [ ] 设置 `NEXT_PUBLIC_CONTRACT_ADDRESS`
- [ ] 设置 `NEXT_PUBLIC_USDC_ADDRESS`
- [ ] 设置 `NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID`
- [ ] 设置 `DEPLOYER_PRIVATE_KEY`
- [ ] 确认所有值正确

### Git 准备
- [ ] 创建 `.gitignore` 文件
- [ ] 确保 `.env` 和 `.env.local` 在 .gitignore 中
- [ ] 确保 `node_modules` 在 .gitignore 中
- [ ] 运行 `git init`（如果还没有）
- [ ] 运行 `git add .`
- [ ] 运行 `git commit -m "Initial commit"`

### GitHub 准备
- [ ] 在 GitHub 创建新仓库
- [ ] 复制仓库 URL
- [ ] 运行 `git remote add origin <仓库URL>`
- [ ] 运行 `git push -u origin main`
- [ ] 确认代码已上传到 GitHub

---

## 🚀 阶段 5：Vercel 部署

### Vercel 账号设置
- [ ] 访问 https://vercel.com
- [ ] 使用 GitHub 账号登录
- [ ] 授权 Vercel 访问 GitHub

### 导入项目
- [ ] 点击 "Add New Project"
- [ ] 选择你的 GitHub 仓库
- [ ] 点击 "Import"

### 项目配置
- [ ] Framework Preset: Next.js
- [ ] Root Directory: `frontend`
- [ ] Build Command: `npm run build`（默认）
- [ ] Output Directory: `.next`（默认）
- [ ] Install Command: `npm install`（默认）

### 环境变量设置
- [ ] 点击 "Environment Variables"
- [ ] 添加 `NEXT_PUBLIC_CONTRACT_ADDRESS`
- [ ] 添加 `NEXT_PUBLIC_USDC_ADDRESS`
- [ ] 添加 `NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID`
- [ ] 添加 `DEPLOYER_PRIVATE_KEY`
- [ ] 确认所有变量都设置为 "Production"

### 部署
- [ ] 点击 "Deploy"
- [ ] 等待构建完成（2-5 分钟）
- [ ] 查看是否有错误
- [ ] 部署成功！

### 获取 URL
- [ ] 复制 Vercel 提供的 URL（例如：your-app.vercel.app）
- [ ] 在浏览器打开测试
- [ ] 页面正常加载

---

## 🎨 阶段 6：Farcaster Frame 配置（可选）

### 更新 Meta Tags
- [ ] 编辑 `frontend/app/layout.tsx`
- [ ] 更新 `fc:frame:image` URL
- [ ] 更新 `fc:frame:button:1:target` URL
- [ ] 替换为你的 Vercel URL

### 创建 OG 图片
- [ ] 打开 `frontend/public/og-image.html`
- [ ] 在浏览器中打开
- [ ] 截图保存为 `og-image.png`（1200×630 像素）
- [ ] 放到 `frontend/public/` 目录
- [ ] 提交并推送到 GitHub
- [ ] Vercel 自动重新部署

### 验证 Frame
- [ ] 访问 https://warpcast.com/~/developers/frames
- [ ] 输入你的 Vercel URL
- [ ] 点击 "Validate"
- [ ] 确认 Frame 配置正确

---

## ✅ 阶段 7：生产环境测试

### 桌面浏览器测试
- [ ] 打开你的 Vercel URL
- [ ] 测试所有基础功能
- [ ] 测试游戏流程
- [ ] 测试钱包连接
- [ ] 测试交易提交

### 手机浏览器测试
- [ ] 在手机浏览器打开 Vercel URL
- [ ] 测试移动端适配
- [ ] 测试触摸操作
- [ ] 测试钱包连接
- [ ] 测试游戏功能

### Warpcast 测试
- [ ] 在 Warpcast 发 Cast
- [ ] 粘贴你的 Vercel URL
- [ ] 测试 Frame 预览
- [ ] 点击链接打开
- [ ] 在 Warpcast 中完整测试游戏

### 多钱包测试
- [ ] MetaMask 测试通过
- [ ] TokenPocket 测试通过
- [ ] Trust Wallet 测试通过
- [ ] Coinbase Wallet 测试通过

---

## 🎉 阶段 8：发布

### 社交媒体宣传
- [ ] 在 Warpcast 发布正式 Cast
- [ ] 在 Twitter 发布推文
- [ ] 在 /base 频道分享
- [ ] 在 /gamefi 频道分享

### 监控
- [ ] 设置 Vercel Analytics
- [ ] 监控 BaseScan 合约活动
- [ ] 收集用户反馈

### 持续优化
- [ ] 根据用户反馈调整难度
- [ ] 修复发现的 bug
- [ ] 优化用户体验
- [ ] 添加新功能

---

## 🆘 遇到问题？

### 本地测试问题
→ 查看 `LOCAL_TEST_GUIDE.md`

### 部署问题
→ 查看 `FARCASTER_DEPLOYMENT_GUIDE.md`

### 移动端问题
→ 查看 `MOBILE_WALLET_GUIDE.md`

### 其他问题
→ 随时问我！

---

## 📊 完成统计

- 阶段 1：本地桌面端测试 ( /30)
- 阶段 2：本地移动端测试 ( /13)
- 阶段 3：ngrok 测试 ( /15)
- 阶段 4：部署前准备 ( /17)
- 阶段 5：Vercel 部署 ( /16)
- 阶段 6：Frame 配置 ( /9)
- 阶段 7：生产环境测试 ( /17)
- 阶段 8：发布 ( /9)

**总计：126 项检查**

---

祝部署顺利！🎉

