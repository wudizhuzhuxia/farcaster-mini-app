# 🎮 Farcaster Mini App 部署完整指南

## 📋 目录

1. [前置准备](#前置准备)
2. [本地测试](#本地测试)
3. [部署到 Vercel](#部署到-vercel)
4. [配置 Farcaster Frame](#配置-farcaster-frame)
5. [在 Farcaster 中测试](#在-farcaster-中测试)
6. [常见问题](#常见问题)

---

## 🎯 前置准备

### 1. 确保项目已完成

- [x] 智能合约已部署到 Base 主网
- [x] 前端代码已完成
- [x] 游戏可以在浏览器中正常运行
- [x] 钱包连接正常

### 2. 需要的账号

- [x] GitHub 账号（用于代码托管）
- [x] Vercel 账号（用于部署）
- [x] Farcaster 账号（用于测试）

### 3. 已安装的工具

- [x] Git
- [x] Node.js (v18+)
- [x] npm/yarn

---

## 🧪 本地测试

### 步骤 1：确认本地运行正常

```bash
# 进入前端目录
cd frontend

# 安装依赖（如果还没安装）
npm install

# 启动开发服务器
npm run dev
```

### 步骤 2：测试基本功能

访问 `http://localhost:3000`，测试：

- [ ] 页面正常加载
- [ ] 可以连接钱包
- [ ] 可以选择难度
- [ ] 可以开始游戏
- [ ] 游戏逻辑正常
- [ ] 退款机制正常

### 步骤 3：检查环境变量

确认 `frontend/.env.local` 包含：

```env
NEXT_PUBLIC_CONTRACT_ADDRESS=0xd92bED5b0B6042d8417c58ce5330ddAE162233d6
NEXT_PUBLIC_USDC_ADDRESS=0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=你的WalletConnect项目ID
DEPLOYER_PRIVATE_KEY=你的私钥（仅用于后端API签名）
```

---

## 🚀 部署到 Vercel

### 步骤 1：推送代码到 GitHub

```bash
# 如果还没初始化 git
git init

# 添加所有文件
git add .

# 提交
git commit -m "Initial commit - Lucky Match Game"

# 创建 GitHub 仓库后，关联远程仓库
git remote add origin https://github.com/你的用户名/farcaster_mini_app.git

# 推送
git push -u origin main
```

### 步骤 2：连接 Vercel

1. **访问 Vercel**
   - 打开 https://vercel.com
   - 使用 GitHub 账号登录

2. **导入项目**
   - 点击 "Add New Project"
   - 选择你的 GitHub 仓库 `farcaster_mini_app`
   - 点击 "Import"

3. **配置项目**
   ```
   Framework Preset: Next.js
   Root Directory: frontend
   Build Command: npm run build
   Output Directory: .next
   Install Command: npm install
   ```

4. **配置环境变量**
   
   在 Vercel 项目设置中，添加环境变量：
   
   ```
   NEXT_PUBLIC_CONTRACT_ADDRESS=0xd92bED5b0B6042d8417c58ce5330ddAE162233d6
   NEXT_PUBLIC_USDC_ADDRESS=0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913
   NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=你的项目ID
   DEPLOYER_PRIVATE_KEY=你的私钥
   ```

5. **部署**
   - 点击 "Deploy"
   - 等待部署完成（约 2-3 分钟）

6. **获取部署 URL**
   - 部署完成后，会得到一个 URL
   - 例如：`https://your-app.vercel.app`

### 步骤 3：测试部署的应用

访问你的 Vercel URL，确认：

- [ ] 页面正常加载
- [ ] 钱包可以连接
- [ ] 游戏功能正常
- [ ] 在手机上也能正常访问

---

## 🎨 配置 Farcaster Frame

### 步骤 1：更新 Meta Tags

编辑 `frontend/app/layout.tsx`，确保包含正确的 Frame meta tags：

```typescript
export const metadata: Metadata = {
  title: "Lucky Match - 幸运消消乐",
  description: "基于 Farcaster 的 Web3 连线消除游戏，在 Base 链上玩游戏赚取 USDC",
  
  // 🎯 关键：Farcaster Frame 配置
  other: {
    'fc:frame': 'vNext',
    'fc:frame:image': 'https://your-app.vercel.app/og-image.png',
    'fc:frame:button:1': '🎮 开始游戏',
    'fc:frame:button:1:action': 'link',
    'fc:frame:button:1:target': 'https://your-app.vercel.app',
  },
};
```

**注意：** 将 `https://your-app.vercel.app` 替换为你的实际 Vercel URL！

### 步骤 2：创建 OG 图片（可选但推荐）

创建一个吸引人的预览图 `frontend/public/og-image.png`：

- 尺寸：1200×630 像素
- 内容：游戏 Logo、标题、简短描述
- 格式：PNG 或 JPG

### 步骤 3：重新部署

```bash
# 提交更改
git add .
git commit -m "Add Farcaster Frame metadata"
git push

# Vercel 会自动重新部署
```

---

## 📱 在 Farcaster 中测试

### 方法 1：通过 Warpcast 分享

1. **打开 Warpcast 应用**
   - iOS: https://apps.apple.com/app/warpcast/id1600555445
   - Android: https://play.google.com/store/apps/details?id=com.farcaster.mobile

2. **发布一条 Cast**
   ```
   🎮 Lucky Match - 幸运消消乐

   在 Base 链上玩消消乐游戏，赢取 USDC！

   https://your-app.vercel.app

   #Web3Gaming #Base #Farcaster
   ```

3. **查看 Frame 预览**
   - 粘贴 URL 后，应该会显示 Frame 预览
   - 点击"开始游戏"按钮
   - 应该会打开你的应用

### 方法 2：使用 Frame 开发工具

1. **访问 Frame 验证器**
   - https://warpcast.com/~/developers/frames

2. **输入你的 URL**
   - 粘贴你的 Vercel URL
   - 点击 "Validate"

3. **检查结果**
   - 查看 Frame 是否正确配置
   - 测试按钮是否工作

### 方法 3：在 Farcaster 频道分享

1. **找到相关频道**
   - /base - Base 链相关
   - /gamefi - 游戏相关
   - /dev - 开发者频道

2. **分享你的应用**
   ```
   Hey Base builders! 🎮

   I just launched Lucky Match on Base mainnet!
   
   - Play match-3 game
   - Pay with USDC
   - Win rewards
   - Built with Farcaster Frames

   Try it: https://your-app.vercel.app
   ```

---

## 🔍 在 Farcaster 中的用户流程

### 完整流程

```
1. 用户在 Warpcast 看到你的 Cast
   ↓
2. 看到 Frame 预览（OG 图片 + 按钮）
   ↓
3. 点击"开始游戏"按钮
   ↓
4. 在内置浏览器中打开你的应用
   ↓
5. 连接钱包（TP、MetaMask 等）
   ↓
6. 选择难度开始游戏
   ↓
7. 玩游戏
   ↓
8. 获得退款/奖励
   ↓
9. 返回 Warpcast 分享结果
```

---

## 🎯 优化建议

### 1. 移动端优化

确保在手机上测试：
- [x] 触摸操作流畅
- [x] 不会意外滚动页面
- [x] 按钮足够大，容易点击
- [x] 字体大小合适

### 2. 钱包兼容性

测试不同钱包：
- [x] MetaMask
- [x] TokenPocket
- [x] Trust Wallet
- [x] Coinbase Wallet
- [x] Rainbow

### 3. 性能优化

- [x] 启用 Next.js 图片优化
- [x] 懒加载组件
- [x] 减小包体积
- [x] 启用 CDN

### 4. 用户体验

- [x] 添加 Loading 状态
- [x] 友好的错误提示
- [x] 清晰的操作指引
- [x] 交易状态反馈

---

## 📊 监控和分析

### 1. Vercel Analytics

在 Vercel 项目设置中启用 Analytics：
- 访问量统计
- 性能监控
- 用户行为分析

### 2. 区块链浏览器

监控合约活动：
- https://basescan.org/address/0xd92bED5b0B6042d8417c58ce5330ddAE162233d6
- 查看交易记录
- 监控 gas 费用
- 追踪用户数量

### 3. 游戏数据

可以添加简单的统计：
- 每个难度的游戏次数
- 成功率
- 平均分数
- 热门时段

---

## ⚠️ 常见问题

### Q1: Frame 预览不显示

**可能原因：**
- Meta tags 配置错误
- OG 图片 URL 不正确
- 图片尺寸不符合要求

**解决方法：**
1. 检查 `layout.tsx` 中的 meta tags
2. 确保图片 URL 可访问
3. 使用 Frame 验证器测试

---

### Q2: 在 Farcaster 中打开应用，但钱包连接失败

**可能原因：**
- Farcaster 内置浏览器不支持某些钱包
- WalletConnect 配置问题

**解决方法：**
1. 确保 WalletConnect 项目 ID 正确
2. 测试不同钱包
3. 提供"在浏览器中打开"选项

---

### Q3: 部署后环境变量不生效

**可能原因：**
- 环境变量设置错误
- 忘记重新部署

**解决方法：**
1. 在 Vercel 项目设置检查环境变量
2. 确保变量名前缀正确（`NEXT_PUBLIC_`）
3. 重新部署项目

---

### Q4: 游戏在桌面端正常，但手机端有问题

**可能原因：**
- 触摸事件处理不当
- 视口配置问题
- 移动端钱包兼容性

**解决方法：**
1. 检查触摸事件处理
2. 确保 viewport meta tag 正确
3. 在真实移动设备上测试

---

### Q5: 用户反馈交易失败

**可能原因：**
- Gas 费不足
- USDC 余额不足
- 授权问题
- 网络拥堵

**解决方法：**
1. 检查用户余额
2. 确认授权状态
3. 增加 gas limit
4. 提供清晰的错误提示

---

## 🎉 发布清单

部署前最后检查：

### 代码质量
- [ ] 没有 console.log（除了必要的）
- [ ] 没有 TODO 注释
- [ ] 代码格式统一
- [ ] 无 TypeScript 错误

### 功能测试
- [ ] 所有难度都能玩
- [ ] 授权流程正常
- [ ] 退款机制正确
- [ ] 退出功能正常
- [ ] 移动端适配良好

### 安全检查
- [ ] 私钥不在代码中
- [ ] 环境变量正确配置
- [ ] 合约地址正确
- [ ] API 路由安全

### 性能优化
- [ ] 图片已优化
- [ ] 代码已压缩
- [ ] 启用缓存
- [ ] CDN 配置

### 文档完善
- [ ] README 更新
- [ ] 部署文档完整
- [ ] API 文档清晰
- [ ] 用户指南完善

---

## 🚀 下一步

部署成功后，你可以：

1. **推广应用**
   - 在 Farcaster 频道分享
   - 在 Twitter 宣传
   - 参与 Base 生态活动

2. **收集反馈**
   - 观察用户行为
   - 收集用户建议
   - 修复发现的问题

3. **持续优化**
   - 调整游戏难度
   - 优化用户体验
   - 添加新功能

4. **运营游戏**
   - 设置幸运时段
   - 调整奖励机制
   - 组织活动

---

## 📚 相关资源

- **Farcaster 文档**: https://docs.farcaster.xyz
- **Warpcast 开发者文档**: https://warpcast.com/~/developers
- **Vercel 文档**: https://vercel.com/docs
- **Base 文档**: https://docs.base.org
- **Next.js 文档**: https://nextjs.org/docs

---

祝你部署顺利！🎉

如有问题，随时回来问我！
