# 🎮 Lucky Match - 幸运消消乐

基于 Farcaster 的 Web3 连线消除游戏，部署在 Base 链上，使用 USDC 作为游戏代币。

## 📋 项目概述

Lucky Match 是一个创新的区块链游戏，结合了传统消除游戏的乐趣和 Web3 的激励机制：

- 🎯 三个难度等级（简单、一般、地狱）
- 💰 使用 USDC 支付入场费
- ⭐ 每日幸运时段额外奖励
- 🏆 全球排行榜
- 🔐 链上验证，公平透明
- 📱 移动端优先设计

## 🏗️ 技术栈

### 智能合约
- Solidity 0.8.20
- Hardhat
- OpenZeppelin Contracts
- Base 主网

### 前端
- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- Wagmi + Viem (Web3)
- RainbowKit (钱包连接)
- Framer Motion (动画)
- Farcaster Auth Kit

### 后端 API
- Next.js API Routes
- Viem (签名验证)

## 📁 项目结构

```
farcaster_mini_app/
├── contracts/                 # 智能合约
│   ├── contracts/
│   │   ├── LuckyMatchGame.sol    # 主合约
│   │   └── MockERC20.sol         # 测试用 ERC20
│   ├── scripts/
│   │   └── deploy.js             # 部署脚本
│   ├── test/                     # 合约测试
│   ├── hardhat.config.js
│   ├── DEPLOYMENT_GUIDE.md       # 部署指南
│   └── README.md
│
└── frontend/                  # 前端应用
    ├── app/
    │   ├── api/
    │   │   └── verify-score/     # 分数验证 API
    │   ├── game/[difficulty]/    # 游戏页面
    │   ├── leaderboard/          # 排行榜页面
    │   ├── layout.tsx
    │   ├── page.tsx              # 首页
    │   └── providers.tsx
    ├── components/
    │   └── GameBoard.tsx         # 游戏组件
    ├── lib/
    │   ├── contracts.ts          # 合约配置
    │   ├── game-engine.ts        # 游戏引擎
    │   └── wagmi.ts              # Web3 配置
    └── ...
```

## 🚀 快速开始

### 1. 克隆项目

```bash
cd farcaster_mini_app
```

### 2. 部署智能合约

详细步骤请查看 [contracts/DEPLOYMENT_GUIDE.md](./contracts/DEPLOYMENT_GUIDE.md)

```bash
cd contracts
npm install
cp .env.example .env
# 编辑 .env 填入你的私钥和 API Key
npx hardhat compile
npx hardhat run scripts/deploy.js --network base
```

保存部署后的合约地址。

### 3. 配置前端

```bash
cd ../frontend
npm install
cp .env.local.example .env.local
```

编辑 `.env.local`：

```env
# 从合约部署输出中复制
NEXT_PUBLIC_CONTRACT_ADDRESS=0xYourContractAddress
NEXT_PUBLIC_USDC_ADDRESS=0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913

# 从 https://cloud.walletconnect.com 获取
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=your_project_id

# 后端签名私钥（与合约部署者相同或指定的验证者）
SIGNER_PRIVATE_KEY=your_private_key
```

### 4. 启动开发服务器

```bash
npm run dev
```

访问 http://localhost:3000

### 5. 初始化奖励池（推荐）

为了让玩家能获得幸运时段奖励，建议注入一些 USDC 到奖励池：

```bash
cd contracts
npx hardhat console --network base
```

```javascript
const game = await ethers.getContractAt("LuckyMatchGame", "合约地址");
const usdc = await ethers.getContractAt("IERC20", "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913");

// 授权并注入 100 USDC
await usdc.approve(await game.getAddress(), ethers.parseUnits("100", 6));
await game.fundRewardPool(ethers.parseUnits("100", 6));
```

## 🎮 游戏玩法

### 基本规则

1. **连接钱包**：使用支持 Base 链的钱包（如 Coinbase Wallet）
2. **选择难度**：根据自己的水平选择难度
3. **支付入场费**：使用 USDC 支付（0.1 / 0.5 / 1 USDC）
4. **开始游戏**：
   - 触摸并拖动连接 3 个或更多相同颜色的方块
   - 连接越多，分数越高
   - 在时间限制内达到目标分数
5. **获得奖励**：
   - 成功：退回全部入场费
   - 失败：退回 80% 入场费
   - 幸运时段：额外奖励（$0.05 / $0.2 / $0.5）

### 难度配置

| 难度 | 网格 | 目标分数 | 时间 | 费用 |
|------|------|---------|------|------|
| 简单 | 6×6  | 500     | 1分钟 | $0.1 |
| 一般 | 8×8  | 1500    | 3分钟 | $0.5 |
| 地狱 | 10×10| 3500    | 5分钟 | $1.0 |

### 评分系统

- 3 个方块 = 10 分
- 4 个方块 = 25 分
- 5 个方块 = 50 分
- 6 个方块 = 80 分
- 7 个方块 = 120 分
- 8+ 个方块 = 120 + (n-7)×30 分

## 🌟 幸运时段系统

每天随机 3-5 个小时为幸运时段，在幸运时段内完成游戏可获得额外奖励：

- 简单难度：+$0.05 USDC
- 一般难度：+$0.2 USDC
- 地狱难度：+$0.5 USDC

### 设置幸运时段

管理员可以通过合约设置幸运时段：

```javascript
// 获取当前时间槽
const currentSlot = await game.getCurrentTimeSlot();

// 设置为幸运时段
await game.setLuckyTimeSlot(currentSlot, true);

// 批量设置
await game.setLuckyTimeSlots([slotId1, slotId2], [true, true]);
```

## 📊 管理员功能

### 更新入场费

```javascript
await game.updateEntryFees([
  ethers.parseUnits("0.2", 6),  // 简单
  ethers.parseUnits("0.8", 6),  // 一般
  ethers.parseUnits("1.5", 6)   // 地狱
]);
```

### 更新验证者

```javascript
await game.updateVerifier("新验证者地址");
```

### 提取收益

```javascript
// 查看可提取金额（不包括奖励池）
const withdrawable = await game.getWithdrawableBalance();

// 提取
await game.withdraw(withdrawable);
```

## 🔒 安全性

- ✅ 使用 OpenZeppelin 标准库
- ✅ ReentrancyGuard 防重入攻击
- ✅ 签名验证防止前端作弊
- ✅ 时间戳检查防止重放攻击
- ✅ 余额检查保护奖励池

## 🚢 部署到生产环境

### Vercel 部署（推荐）

```bash
cd frontend

# 安装 Vercel CLI
npm i -g vercel

# 部署
vercel --prod

# 配置环境变量
vercel env add NEXT_PUBLIC_CONTRACT_ADDRESS
vercel env add NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID
vercel env add SIGNER_PRIVATE_KEY
```

### 自定义域名

在 Vercel 项目设置中添加自定义域名，并更新 Farcaster Frame metadata。

## 📈 后续优化

### 待实现功能

- [ ] Farcaster 登录集成
- [ ] 数据库集成（Supabase / PostgreSQL）
- [ ] 真实排行榜系统
- [ ] 用户游戏历史
- [ ] 自动化幸运时段生成
- [ ] NFT 成就系统
- [ ] 多人对战模式
- [ ] 赛季排行榜

### 性能优化

- [ ] 图片优化
- [ ] 代码分割
- [ ] CDN 加速
- [ ] 缓存策略

## 🐛 故障排除

### 常见问题

**Q: 交易失败 "insufficient funds"**
A: 确保钱包有足够的 ETH 支付 gas 费和 USDC 支付入场费

**Q: 无法连接钱包**
A: 确保使用支持 Base 链的钱包，并添加 Base 网络

**Q: 合约调用失败**
A: 检查合约地址是否正确，网络是否为 Base 主网

**Q: 签名验证失败**
A: 确保后端 `SIGNER_PRIVATE_KEY` 与合约的 `verifier` 地址匹配

### Base 网络配置

```
Network Name: Base
RPC URL: https://mainnet.base.org
Chain ID: 8453
Currency Symbol: ETH
Block Explorer: https://basescan.org
```

## 📝 License

MIT

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📮 联系方式

- GitHub: [项目地址]
- Farcaster: [@your_username]
- Twitter: [@your_handle]

---

Built with ❤️ on Base • Powered by Farcaster

