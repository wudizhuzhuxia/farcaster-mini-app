# LuckyMatchGame 智能合约

连线消除游戏的智能合约，部署在 Base 主网。

## 功能特性

- ✅ 三个难度等级（简单、一般、地狱）
- ✅ USDC 支付系统
- ✅ 每日幸运时段奖励机制
- ✅ 防重放攻击
- ✅ 服务器签名验证
- ✅ 奖励池管理

## 安装依赖

```bash
npm install
```

## 配置环境变量

复制 `.env.example` 为 `.env` 并填入你的信息：

```bash
cp .env.example .env
```

编辑 `.env`：

```env
# 你的钱包私钥（需要有 Base 主网的 ETH 用于 gas）
DEPLOYER_PRIVATE_KEY=your_private_key_here

# BaseScan API Key（从 https://basescan.org/myapikey 获取）
BASESCAN_API_KEY=your_basescan_api_key

# Base 主网 USDC 地址（默认已配置）
USDC_ADDRESS=0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913
```

## 编译合约

```bash
npx hardhat compile
```

## 运行测试

```bash
npx hardhat test
```

## 部署到 Base 主网

⚠️ **重要提示**：
- 确保你的钱包有足够的 ETH（约 0.01 ETH）用于 gas
- 部署前请仔细检查所有配置

```bash
npx hardhat run scripts/deploy.js --network base
```

部署成功后，你会看到：
- 合约地址
- USDC 地址
- 验证者地址
- BaseScan 链接

## 验证合约

如果自动验证失败，可以手动验证：

```bash
npx hardhat verify --network base <合约地址> <USDC地址> <验证者地址>
```

## 合约交互

### 查看合约信息

```bash
npx hardhat console --network base
```

```javascript
const game = await ethers.getContractAt("LuckyMatchGame", "合约地址");

// 查看费用
await game.entryFees(0); // 简单
await game.entryFees(1); // 一般
await game.entryFees(2); // 地狱

// 查看奖励池
await game.rewardPool();

// 查看当前时间槽
await game.getCurrentTimeSlot();
```

### 管理员功能

```javascript
// 设置幸运时段
await game.setLuckyTimeSlot(slotId, true);

// 更新费用
await game.updateEntryFees([100000, 500000, 1000000]);

// 注入奖励池
await usdc.approve(gameAddress, amount);
await game.fundRewardPool(amount);

// 提取余额
await game.withdraw(amount);
```

## 合约地址（Base 主网）

部署后请在这里记录你的合约地址：

```
LuckyMatchGame: 待部署
USDC: 0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913
```

## 安全注意事项

- ✅ 使用 OpenZeppelin 标准库
- ✅ ReentrancyGuard 防重入攻击
- ✅ 签名验证防止作弊
- ✅ 只有 owner 可以修改关键参数
- ⚠️ 建议在主网部署前进行完整的安全审计

## 支持

如有问题，请检查：
- Base 主网 RPC 是否正常
- 钱包余额是否足够
- 私钥格式是否正确（不要包含 0x 前缀）

## License

MIT

