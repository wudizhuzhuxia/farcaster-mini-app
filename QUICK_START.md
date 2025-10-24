# 🚀 快速启动指南

恭喜！你的 Lucky Match 游戏项目已经创建完成。按照以下步骤完成配置并启动项目。

## ✅ 已完成的工作

- ✅ 智能合约开发完成（LuckyMatchGame.sol）
- ✅ 前端应用搭建完成（Next.js + React）
- ✅ 游戏引擎核心逻辑实现
- ✅ Web3 集成（Wagmi + Viem）
- ✅ 钱包连接（RainbowKit）
- ✅ 游戏 UI 组件
- ✅ 后端 API（分数验证）
- ✅ 排行榜页面

## 📋 待完成的配置（需要你操作）

### 1. 部署智能合约到 Base 主网

```bash
cd contracts

# 配置环境变量
cp .env.example .env
nano .env  # 或使用你喜欢的编辑器
```

在 `.env` 中填入：
```env
DEPLOYER_PRIVATE_KEY=你的钱包私钥（不含0x）
BASESCAN_API_KEY=你的BaseScan_API密钥
```

**获取私钥：**
- MetaMask: 账户详情 → 导出私钥
- 确保钱包有 ~0.01 ETH（Base 主网）

**获取 BaseScan API Key：**
- 访问 https://basescan.org/myapikey
- 注册并创建 API Key

**部署合约：**
```bash
npm install
npx hardhat compile
npx hardhat run scripts/deploy.js --network base
```

**保存合约地址！** 部署成功后会显示合约地址，例如：
```
📍 合约地址: 0xABCD1234...
```

📖 详细指南：查看 [contracts/DEPLOYMENT_GUIDE.md](./contracts/DEPLOYMENT_GUIDE.md)

---

### 2. 配置前端环境变量

```bash
cd frontend

# 配置环境变量
cp .env.local.example .env.local
nano .env.local
```

在 `.env.local` 中填入：

```env
# 从步骤1部署输出中复制
NEXT_PUBLIC_CONTRACT_ADDRESS=0xABCD1234...

# Base 主网 USDC 地址（已配置好）
NEXT_PUBLIC_USDC_ADDRESS=0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913

# WalletConnect 项目 ID
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=你的项目ID

# 后端签名私钥（与部署合约的私钥相同）
SIGNER_PRIVATE_KEY=0x你的私钥
```

**获取 WalletConnect Project ID：**
1. 访问 https://cloud.walletconnect.com
2. 注册/登录
3. 创建新项目
4. 复制 Project ID

**安装依赖并启动：**
```bash
npm install
npm run dev
```

访问 http://localhost:3000 🎉

---

### 3. 初始化奖励池（推荐）

为了让玩家能获得幸运时段奖励，建议注入一些 USDC：

```bash
cd contracts
npx hardhat console --network base
```

在控制台中执行：
```javascript
const game = await ethers.getContractAt("LuckyMatchGame", "你的合约地址");
const usdc = await ethers.getContractAt("IERC20", "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913");

// 授权 100 USDC
await usdc.approve(await game.getAddress(), ethers.parseUnits("100", 6));

// 注入奖励池
await game.fundRewardPool(ethers.parseUnits("100", 6));

// 验证
const pool = await game.rewardPool();
console.log("奖励池:", ethers.formatUnits(pool, 6), "USDC");
```

---

### 4. 设置幸运时段（可选）

手动设置当前时间为幸运时段进行测试：

```javascript
// 在 Hardhat console 中
const currentSlot = await game.getCurrentTimeSlot();
console.log("当前时间槽:", currentSlot.toString());

await game.setLuckyTimeSlot(currentSlot, true);

const isLucky = await game.isLuckyTimeSlot(currentSlot);
console.log("是否幸运时段:", isLucky);
```

---

## 🎮 测试游戏

1. **连接钱包**
   - 确保钱包连接到 Base 主网
   - 确保有一些 USDC（至少 $1）
   - 确保有少量 ETH 支付 gas

2. **开始游戏**
   - 选择难度
   - 支付入场费
   - 开始游戏！

3. **游戏玩法**
   - 触摸拖动连接 3+ 个相同颜色方块
   - 达到目标分数即可获胜
   - 时间到或退出则失败

---

## 📊 管理功能

### 查看合约状态

```javascript
// 在 Hardhat console 中
const game = await ethers.getContractAt("LuckyMatchGame", "合约地址");

// 查看奖励池
const pool = await game.rewardPool();
console.log("奖励池:", ethers.formatUnits(pool, 6), "USDC");

// 查看费用配置
const fee0 = await game.entryFees(0);
const fee1 = await game.entryFees(1);
const fee2 = await game.entryFees(2);
console.log("费用:", 
  ethers.formatUnits(fee0, 6),
  ethers.formatUnits(fee1, 6),
  ethers.formatUnits(fee2, 6)
);

// 查看可提取余额
const withdrawable = await game.getWithdrawableBalance();
console.log("可提取:", ethers.formatUnits(withdrawable, 6), "USDC");
```

### 更新配置

```javascript
// 更新费用
await game.updateEntryFees([
  ethers.parseUnits("0.2", 6),
  ethers.parseUnits("0.8", 6),
  ethers.parseUnits("1.5", 6)
]);

// 更新验证者
await game.updateVerifier("新地址");

// 提取收益
const withdrawable = await game.getWithdrawableBalance();
await game.withdraw(withdrawable);
```

---

## 🚢 部署到生产环境

### Vercel 部署

```bash
cd frontend

# 安装 Vercel CLI
npm i -g vercel

# 登录
vercel login

# 部署
vercel --prod

# 配置环境变量
vercel env add NEXT_PUBLIC_CONTRACT_ADDRESS
vercel env add NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID
vercel env add SIGNER_PRIVATE_KEY
```

### 自定义域名

在 Vercel 项目设置中添加你的域名。

---

## 🔍 验证合约（在 BaseScan）

如果部署时自动验证失败，手动验证：

```bash
npx hardhat verify --network base \
  <合约地址> \
  0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913 \
  <验证者地址>
```

成功后可在 BaseScan 上查看和交互合约代码。

---

## 📚 下一步优化

### 集成 Farcaster 认证

1. 访问 https://docs.farcaster.xyz/auth-kit/
2. 获取 Farcaster Auth API 密钥
3. 集成登录功能

### 设置数据库（Supabase）

1. 访问 https://supabase.com
2. 创建新项目
3. 创建表结构（users, game_records, leaderboard）
4. 获取 DATABASE_URL
5. 更新前端 `.env.local`

### 自动化幸运时段

创建 Vercel Cron Job：

```json
// vercel.json
{
  "crons": [{
    "path": "/api/lucky-slots",
    "schedule": "0 0 * * *"
  }]
}
```

创建 API 路由生成每日幸运时段。

---

## ❓ 常见问题

**Q: 部署合约时显示 insufficient funds**
A: 钱包需要有 Base 主网的 ETH（约 0.01 ETH）

**Q: 前端无法读取合约数据**
A: 检查 `NEXT_PUBLIC_CONTRACT_ADDRESS` 是否正确

**Q: 交易一直 pending**
A: Base 主网可能拥堵，等待几分钟或提高 gas price

**Q: 签名验证失败**
A: 确保后端 `SIGNER_PRIVATE_KEY` 与合约的 verifier 地址匹配

**Q: 如何获取 Base 主网的 USDC**
A: 可以从交易所提现到 Base，或使用桥接从以太坊主网桥接

---

## 📞 需要帮助？

查看完整文档：
- 📖 [README.md](./README.md) - 项目总览
- 🚀 [DEPLOYMENT_GUIDE.md](./contracts/DEPLOYMENT_GUIDE.md) - 合约部署详细指南
- 📝 合约代码：`contracts/contracts/LuckyMatchGame.sol`
- 🎮 游戏代码：`frontend/app/game/[difficulty]/page.tsx`

---

## 🎉 完成检查清单

部署前确保：

- [ ] 合约已部署到 Base 主网
- [ ] 合约已在 BaseScan 验证
- [ ] 前端环境变量已配置
- [ ] WalletConnect 已配置
- [ ] 奖励池已注入初始资金
- [ ] 在本地测试过完整游戏流程
- [ ] 钱包有足够 USDC 和 ETH

全部完成后，你的游戏就可以上线了！🚀

---

Built with ❤️ on Base • Powered by Farcaster

