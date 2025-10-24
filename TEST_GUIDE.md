# 🧪 游戏测试指南

## 修复的问题

### ❌ 原问题
- 玩家游戏失败后，没有收到 80% 的退款
- 游戏状态没有正确完成

### ✅ 修复内容
1. **修复了 `handleTimeUp` 函数的分数传递问题**
   - 之前: `handleTimeUp` 使用了过时的 `finalScore` (总是 0)
   - 现在: `handleTimeUp` 接收并使用当前实时分数

2. **修复了 React 依赖问题**
   - 使用 `useCallback` 避免函数每次渲染都重新创建
   - 正确设置依赖项，避免闭包陷阱

3. **优化了游戏结束逻辑**
   - 时间用尽时自动调用完成游戏流程
   - 正确传递当前分数到后端验证

## 🎮 测试步骤

### 1. 测试游戏失败退款

#### 方法 A: 等待时间用尽
```bash
# 1. 启动前端 (如果还没启动)
cd frontend
npm run dev

# 2. 打开浏览器访问
http://localhost:3000

# 3. 操作步骤:
#    a. 连接钱包
#    b. 选择简单难度 ($0.1 USDC)
#    c. 支付并开始游戏
#    d. 等待 1 分钟时间用尽（或只玩一点点）
#    e. 应该自动触发完成游戏流程
#    f. 检查钱包，应该收到 $0.08 USDC 退款

# 4. 验证退款
# 在合约目录查看游戏记录:
cd ../contracts
npx hardhat run scripts/check-game.js --network base
```

#### 方法 B: 缩短测试时间（修改配置）

临时修改 `frontend/lib/contracts.ts` 中的时间限制为 30 秒:

```typescript
export const DIFFICULTY_CONFIG = {
  0: {
    name: '简单',
    gridSize: 6,
    colorCount: 4,
    targetScore: 1000,
    timeLimit: 30,  // 从 60 改为 30 秒
    fee: '0.1',
  },
  // ...
}
```

**测试完记得改回去！**

### 2. 测试游戏成功（100% 退款）

```bash
# 1. 玩游戏并达到目标分数
#    简单难度: 1000 分
#    需要消除大量方块

# 2. 成功后应该收到全部入场费退还
#    简单: $0.1 USDC
#    一般: $0.5 USDC
#    地狱: $1.0 USDC

# 3. 如果在幸运时段，还会额外获得奖励
```

### 3. 检查合约状态

```bash
cd contracts

# 查看游戏记录
npx hardhat run scripts/check-game.js --network base

# 查看余额
npx hardhat run scripts/check-balance.js --network base

# 输出示例:
# 💵 合约总余额: 10.43814 USDC
# 🎁 奖励池余额: 10.35814 USDC
# ✅ 可提取余额: 0.08 USDC  <-- 这是玩家失败损失的 20%
```

## 📊 资金流向验证

### 场景 1: 玩家失败
```
入场费: $0.1 USDC
├─ 进入奖励池: $0.02 (20%)
├─ 退还玩家: $0.08 (80%)
└─ 收益累积: $0.02
```

### 场景 2: 玩家成功（非幸运时段）
```
入场费: $0.1 USDC
├─ 进入奖励池: $0.02 (20%)
├─ 退还玩家: $0.1 (100%)
└─ 收益变化: 0 (合约承担了 $0.02)
```

### 场景 3: 玩家成功（幸运时段）
```
入场费: $0.1 USDC
├─ 进入奖励池: $0.02 (20%)
├─ 退还玩家: $0.1 (100%)
├─ 额外奖励: $0.05 (从奖励池扣除)
└─ 玩家总收益: $0.05
```

## 🐛 调试工具

### 查看浏览器控制台
```bash
# 打开浏览器开发者工具 (F12)
# 查看 Console 选项卡

# 应该看到:
# - "游戏完成" 相关日志
# - 后端 API 调用 (/api/verify-score)
# - 合约交易哈希
```

### 手动完成游戏（开发工具）
```bash
cd contracts

# 编辑 complete-game.js 修改参数:
# - gameId: 你的游戏 ID
# - success: true/false
# - score: 你的分数

npx hardhat run scripts/complete-game.js --network base
```

### 查看链上交易
```bash
# 复制交易哈希
# 访问 BaseScan:
https://basescan.org/tx/<你的交易哈希>

# 查看:
# - 状态 (Success/Failed)
# - Gas 使用
# - 事件日志 (GameCompleted)
# - USDC 转账记录
```

## ✅ 预期结果

### 游戏失败后
- ✅ 钱包余额增加 $0.08 USDC
- ✅ 游戏状态显示"游戏失败"
- ✅ 合约可提取余额增加 $0.02 USDC
- ✅ 奖励池增加 $0.02 USDC

### 游戏成功后
- ✅ 钱包余额增加 $0.1 USDC
- ✅ 游戏状态显示"恭喜！游戏成功！"
- ✅ 如果是幸运时段，还会显示额外奖励

## 📱 前端优化建议

### 添加更明显的反馈
你可以在 `frontend/app/game/[difficulty]/page.tsx` 中添加 Toast 通知:

```typescript
// 安装 sonner (推荐的 Toast 库)
npm install sonner

// 在完成游戏后显示通知
import { toast } from 'sonner';

// 在 handleGameComplete 中:
if (!response.ok) {
  toast.error('验证失败，请重试');
  throw new Error('验证失败');
}

// 在 isCompleteSuccess 的 useEffect 中:
useEffect(() => {
  if (isCompleteSuccess) {
    setGameState('completed');
    toast.success(gameSuccess ? '🎉 恭喜成功！' : '💪 已退回 80%');
  }
}, [isCompleteSuccess]);
```

## 🔧 故障排除

### 问题: 游戏完成后没有反应

**检查清单:**
1. 浏览器控制台是否有错误？
2. 后端 API 是否正常运行？（检查 `http://localhost:3000/api/verify-score`）
3. 钱包是否有足够的 ETH 支付 gas？
4. 是否在正确的网络（Base Mainnet）？

### 问题: 签名验证失败

**可能原因:**
1. 后端使用的私钥与合约的 `verifier` 地址不匹配
2. 检查 `.env` 文件的 `DEPLOYER_PRIVATE_KEY`

```bash
# 验证 verifier 地址
cd contracts
npx hardhat console --network base
# > const game = await ethers.getContractAt("LuckyMatchGame", "0xd92bED5b0B6042d8417c58ce5330ddAE162233d6")
# > await game.verifier()
```

### 问题: 交易 gas 估算失败

**可能原因:**
1. 游戏已经完成（不能重复完成）
2. 签名不正确
3. 游戏 ID 错误

```bash
# 查看游戏状态
npx hardhat run scripts/check-game.js --network base
```

## 🎯 下一步

测试完成后，可以考虑:

1. **设置幸运时段** - 测试额外奖励
2. **添加更多游戏记录** - 测试排行榜
3. **部署到 Vercel** - 让其他人也能玩
4. **配置 Farcaster Frame** - 在 Farcaster 中分享

需要我帮你做什么吗？

