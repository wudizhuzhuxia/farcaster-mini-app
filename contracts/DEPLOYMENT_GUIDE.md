# 🚀 智能合约部署指南

## 准备工作

### 1. 获取 Base 主网 ETH

你需要一些 ETH 用于支付 gas 费用（约 0.005-0.01 ETH）。

**获取方式**：
- 从交易所提现到 Base 主网
- 使用官方桥接：https://bridge.base.org
- 从其他 L2 跨链

### 2. 准备钱包私钥

⚠️ **安全警告**：
- 不要使用存有大量资产的钱包
- 建议创建专门用于部署的新钱包
- 私钥永远不要分享或提交到 Git

导出私钥（以 MetaMask 为例）：
1. 打开 MetaMask
2. 点击账户详情
3. 导出私钥
4. 复制私钥（不包含 0x 前缀）

### 3. 获取 BaseScan API Key

用于在 BaseScan 上验证合约代码：

1. 访问 https://basescan.org/
2. 注册账号
3. 进入 API Keys: https://basescan.org/myapikey
4. 创建新的 API Key

## 配置环境变量

在 `contracts` 目录下创建 `.env` 文件：

```bash
cd contracts
cp .env.example .env
```

编辑 `.env` 文件：

```env
# 你的钱包私钥（不要包含 0x 前缀）
DEPLOYER_PRIVATE_KEY=你的私钥

# BaseScan API Key
BASESCAN_API_KEY=你的API密钥

# Base 主网 USDC 地址（已预配置，无需修改）
USDC_ADDRESS=0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913
```

## 部署步骤

### 1. 测试编译

```bash
cd contracts
npx hardhat compile
```

应该看到：`Compiled 16 Solidity files successfully`

### 2. 部署到 Base 主网

⚠️ **最后检查**：
- ✅ 钱包有足够的 ETH
- ✅ 私钥配置正确
- ✅ 已备份私钥

执行部署：

```bash
npx hardhat run scripts/deploy.js --network base
```

### 3. 部署输出

成功部署后，你会看到类似输出：

```
🚀 开始部署 LuckyMatchGame 合约到 Base 主网...

📝 部署者地址: 0x...
💰 部署者余额: 0.01 ETH

🔐 验证者地址: 0x...
📍 USDC 地址: 0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913

⏳ 正在部署合约...
✅ 合约部署成功!
📍 合约地址: 0xYourContractAddress

📊 合约配置:
  - 简单难度费用: 0.1 USDC
  - 一般难度费用: 0.5 USDC
  - 地狱难度费用: 1 USDC
  - 当前奖励池: 0 USDC

⏳ 等待区块确认以验证合约...
🔍 验证合约中...
✅ 合约验证成功!

🎉 部署完成!

📝 请将以下信息保存到 .env 文件:
NEXT_PUBLIC_CONTRACT_ADDRESS=0xYourContractAddress
NEXT_PUBLIC_USDC_ADDRESS=0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913
VERIFIER_ADDRESS=0x...

🔗 在 BaseScan 查看合约:
https://basescan.org/address/0xYourContractAddress
```

### 4. 保存重要信息

⚠️ **务必保存以下信息**：

1. **合约地址**：用于前端连接
2. **部署者地址**：具有管理员权限
3. **验证者地址**：用于后端签名验证

将这些信息添加到项目根目录的 `.env` 文件中。

## 部署后配置

### 1. 验证合约（如果自动验证失败）

```bash
npx hardhat verify --network base <合约地址> 0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913 <验证者地址>
```

### 2. 测试合约

在 BaseScan 上测试合约功能：

1. 访问 https://basescan.org/address/<你的合约地址>
2. 点击 "Contract" 标签
3. 点击 "Read Contract" 查看合约状态
4. 点击 "Write Contract" 执行管理员操作

### 3. 初始配置

#### 3.1 注入初始奖励池

建议注入一定金额的 USDC 作为奖励池：

```javascript
// 在 Hardhat Console 中
npx hardhat console --network base

const game = await ethers.getContractAt("LuckyMatchGame", "合约地址");
const usdc = await ethers.getContractAt("IERC20", "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913");

// 授权 100 USDC 给合约
await usdc.approve(await game.getAddress(), ethers.parseUnits("100", 6));

// 注入奖励池
await game.fundRewardPool(ethers.parseUnits("100", 6));

// 查看奖励池余额
const pool = await game.rewardPool();
console.log("奖励池:", ethers.formatUnits(pool, 6), "USDC");
```

#### 3.2 设置幸运时段（可选）

你可以手动设置一些幸运时段进行测试：

```javascript
// 获取当前时间槽
const currentSlot = await game.getCurrentTimeSlot();
console.log("当前时间槽:", currentSlot.toString());

// 设置当前时间槽为幸运时段
await game.setLuckyTimeSlot(currentSlot, true);

// 验证
const isLucky = await game.isLuckyTimeSlot(currentSlot);
console.log("是否幸运时段:", isLucky);
```

## 常见问题

### Q1: 部署时显示 "insufficient funds"

**A**: 钱包中 ETH 不足。确保有至少 0.01 ETH。

### Q2: 部署成功但验证失败

**A**: 手动验证：
```bash
npx hardhat verify --network base <合约地址> <USDC地址> <验证者地址>
```

### Q3: 如何更改验证者地址？

**A**: 部署后可以通过管理员权限更改：
```javascript
await game.updateVerifier("新验证者地址");
```

### Q4: 如何提取合约中的收益？

**A**: 
```javascript
// 查看可提取余额（不包含奖励池）
const withdrawable = await game.getWithdrawableBalance();
console.log("可提取:", ethers.formatUnits(withdrawable, 6), "USDC");

// 提取
await game.withdraw(withdrawable);
```

### Q5: 如何更新游戏费用？

**A**:
```javascript
// 更新费用 [简单, 一般, 地狱]
// 单位是 USDC 的最小单位（6 decimals）
await game.updateEntryFees([
  ethers.parseUnits("0.2", 6),  // 简单 $0.2
  ethers.parseUnits("0.8", 6),  // 一般 $0.8
  ethers.parseUnits("1.5", 6)   // 地狱 $1.5
]);
```

## 安全建议

1. ✅ 部署完成后立即备份合约地址和部署信息
2. ✅ 将部署者私钥妥善保管（建议使用硬件钱包）
3. ✅ 定期检查合约余额和奖励池
4. ✅ 监控异常交易
5. ✅ 考虑转移 Owner 权限到多签钱包

## 紧急情况处理

### 暂停合约（如果需要）

目前合约没有 pause 功能，但可以通过以下方式应对紧急情况：

1. **提取所有可用余额**：
```javascript
const withdrawable = await game.getWithdrawableBalance();
await game.withdraw(withdrawable);
```

2. **更改验证者地址为临时地址**，暂停新游戏：
```javascript
await game.updateVerifier("0x0000000000000000000000000000000000000000");
```

3. **部署新版本合约**并引导用户迁移

## 下一步

合约部署成功后：

1. ✅ 将合约地址添加到前端 `.env`
2. ✅ 配置后端签名服务
3. ✅ 设置自动化幸运时段生成
4. ✅ 测试完整游戏流程

---

需要帮助？检查：
- Base 文档：https://docs.base.org
- Hardhat 文档：https://hardhat.org
- OpenZeppelin 文档：https://docs.openzeppelin.com

