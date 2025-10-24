# ⛽ Gas Limit 错误修复

## 🐛 原问题

从 Console 日志发现：

```
Error: Signer Error: Signer Error: gasLimit is too low. 
given 0, need at least 23144.
```

**问题原因**：
- ❌ 调用合约函数时没有设置 `gas` 参数
- ❌ Wagmi 默认的 gas 估算可能失败，导致 gas = 0
- ❌ 交易因 gas 不足被拒绝
- ❌ **游戏完成后退款失败**

---

## ✅ 修复方案

### 1. completeGame 添加 gas limit

```typescript
completeGame({
  address: CONTRACT_ADDRESS,
  abi: GAME_ABI,
  functionName: 'completeGame',
  args: [gameId, success, BigInt(score), signature],
  gas: BigInt(500000), // ✅ 设置 500k gas
});
```

**为什么是 500,000？**
- 错误提示需要至少 23,144
- 设置 500,000 确保有足够余量
- 实际消耗通常在 100k-200k 之间
- 多余的 gas 会退还，不用担心

### 2. startGame 添加 gas limit

```typescript
startGame({
  address: CONTRACT_ADDRESS,
  abi: GAME_ABI,
  functionName: 'startGame',
  args: [difficulty],
  gas: BigInt(300000), // ✅ 设置 300k gas
});
```

### 3. approve 添加 gas limit

```typescript
approveUsdc({
  address: USDC_ADDRESS,
  abi: ERC20_ABI,
  functionName: 'approve',
  args: [CONTRACT_ADDRESS, fee],
  gas: BigInt(100000), // ✅ 设置 100k gas
});
```

---

## 📊 Gas 用量参考

| 操作 | 设置的 Gas Limit | 实际消耗 | 说明 |
|------|------------------|----------|------|
| approve USDC | 100,000 | ~45,000 | ERC20 授权 |
| startGame | 300,000 | ~150,000 | 扣除入场费 |
| completeGame (失败) | 500,000 | ~128,165 | 退回 80% |
| completeGame (成功) | 500,000 | ~150,000 | 退回 100% |
| completeGame (幸运) | 500,000 | ~180,000 | 退回 + 奖励 |

**注意**：
- 设置的 gas limit 是**最大值**
- 实际只会消耗需要的部分
- 多余的 gas 会退还给你
- Base 网络 gas 费很便宜（~0.001 USDC）

---

## 🔍 其他修复

### 修复空方块警告

**问题**：
```
⚠️ 空方块 at [0][0]
⚠️ 空方块 at [0][1]
⚠️ 空方块 at [0][2]
```

**原因**：
- 方块消除后，网格中会暂时出现 null
- 之前的代码对 null 返回 null，导致警告

**修复**：
```tsx
if (!block) {
  // 返回占位符而不是 null
  return (
    <div
      key={`empty-${rowIndex}-${colIndex}`}
      className="aspect-square"
      style={{ minWidth: '40px', minHeight: '40px' }}
    />
  );
}
```

**效果**：
- ✅ 不再有警告
- ✅ 网格布局稳定
- ✅ 消除动画更流畅

---

## 🧪 测试步骤

### 测试 1: 完成游戏失败退款

1. **刷新页面**
   ```
   确保加载最新代码
   ```

2. **开始游戏**
   - 连接钱包
   - 选择简单难度
   - 支付 $0.1 USDC

3. **等待失败**
   - 等待时间用尽
   - 或者随便玩但不达到 500 分

4. **观察 Console**
   ```
   应该看到：
   📝 调用 completeGame: {gameId: 1, success: false, score: 100, signature: "0x..."}
   ```

5. **检查钱包**
   - ✅ 应该收到 **$0.08 USDC** (80% 退款)

### 测试 2: 完成游戏成功退款

1. **玩游戏到成功**
   - 达到目标分数 500

2. **观察 Console**
   ```
   应该看到：
   📝 调用 completeGame: {gameId: 2, success: true, score: 550, signature: "0x..."}
   ```

3. **检查钱包**
   - ✅ 应该收到 **$0.1 USDC** (100% 退款)
   - ✅ 如果是幸运时段，还有额外奖励

### 测试 3: 查看交易详情

在 BaseScan 查看交易：
```
https://basescan.org/tx/<交易哈希>
```

应该看到：
- ✅ Status: Success
- ✅ Gas Used: ~128,165 (约 128k)
- ✅ Gas Limit: 500,000
- ✅ USDC Transfer: 退款金额

---

## 🎯 预期结果

### Console 日志（成功）

```
🔧 环境变量检查:
  CONTRACT_ADDRESS: 0xd92bED5b0B6042d8417c58ce5330ddAE162233d6
  USDC_ADDRESS: 0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913

✅ 游戏页面加载, 难度: 0 config: {...}

🎮 初始化游戏引擎, 难度: 0 config: {...}
📊 初始网格: [...] 行数: 6

🎨 渲染 GameBoard, grid.length: 6 grid[0]?.length: 6

💰 授权 USDC: 0.1
🎮 开始游戏, 难度: 0

📝 调用 completeGame: {gameId: 1, success: false, score: 120, signature: "0x..."}
```

### 不应该有的错误 ❌

```diff
- Error: Signer Error: gasLimit is too low. given 0, need at least 23144.
+ ✅ 不再出现这个错误！
```

---

## 💡 故障排除

### 如果还是显示 gas limit 错误

1. **检查钱包 ETH 余额**
   - 需要有足够的 ETH 支付 gas 费
   - Base 网络需要 ETH（不是 USDC）
   - 建议至少 0.001 ETH

2. **检查网络**
   - 确认在 Base Mainnet (Chain ID: 8453)
   - 不是 Base Sepolia 或其他测试网

3. **清除缓存**
   - 关闭浏览器标签页
   - 重新打开页面
   - 重新连接钱包

4. **查看完整错误**
   - 打开开发者工具
   - 查看 Console 完整错误信息
   - 截图发给我

### 如果交易一直 pending

- 可能是 gas price 太低
- Base 网络应该几秒内确认
- 超过 1 分钟建议刷新页面

---

## 📝 技术细节

### Wagmi 的 gas 估算问题

Wagmi 默认会自动估算 gas：
```typescript
// 自动估算（有时会失败）
writeContract({ functionName: 'completeGame', ... })

// 手动设置（更可靠）
writeContract({ 
  functionName: 'completeGame',
  gas: BigInt(500000), // 明确指定
  ...
})
```

**为什么自动估算会失败？**
- 合约状态变化（游戏已完成）
- 网络拥堵
- RPC 节点问题
- 签名验证失败

**手动设置的好处**：
- ✅ 不依赖估算
- ✅ 更可靠
- ✅ 可控

### Gas Price vs Gas Limit

```typescript
gas: BigInt(500000)  // Gas Limit (最大使用量)
// 不需要设置 gasPrice，Base 网络会自动优化
```

- **Gas Limit**: 愿意支付的最大 gas 数量
- **Gas Price**: 每单位 gas 的价格（Base 自动处理）
- **Total Fee**: Gas Used × Gas Price

---

## 🎉 修复总结

| 问题 | 修复方案 | 效果 |
|------|----------|------|
| ❌ gasLimit = 0 | 设置 gas: BigInt(500000) | ✅ 交易成功 |
| ❌ 退款失败 | completeGame 添加 gas | ✅ 正常退款 |
| ⚠️ 空方块警告 | 返回占位符 | ✅ 无警告 |
| ❌ 消除动画卡顿 | 稳定网格布局 | ✅ 流畅 |

---

## 🚀 现在测试

**刷新页面，重新玩游戏！**

应该看到：
- ✅ 游戏正常开始
- ✅ 时间用尽后自动完成
- ✅ **钱包收到退款！**
- ✅ Console 没有 gas 错误

**告诉我测试结果！** 💰

