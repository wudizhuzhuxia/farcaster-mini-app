# 🐛 "Not your game" 错误修复

## 错误信息

```
execution reverted
Fail with error 'Not your game'
```

## 🔍 问题分析

从链上数据看到：
- ✅ 玩家地址匹配：`0x18FD877896cA5ddc9DCA52B470Fb152C7A4bdA70`
- ❌ 有 5 个游戏（#7-#11）全部未完成
- ❌ `completeGame` 调用失败

### 可能的原因

#### 1. GameId 不正确 ⚠️ 最可能

前端传递的 `gameId` 与实际的游戏 ID 不匹配。

**场景**：
```
第1次: 开始游戏 → gameId = 7
第2次: 刷新页面
第3次: 再次开始 → gameId = 8，但前端还记着 gameId = 7
第4次: 游戏结束 → 尝试完成 gameId = 7 ❌ (实际应该是 8)
```

#### 2. 页面刷新导致状态丢失

如果在游戏中途刷新页面：
- ❌ `gameId` 状态丢失
- ❌ 无法正确完成游戏

#### 3. 多个标签页同时玩

如果打开多个游戏标签页：
- ❌ gameId 可能混乱
- ❌ 可能尝试完成别人的游戏

---

## ✅ 修复方案

### 修复 1: 添加详细日志

已添加到 `frontend/app/game/[difficulty]/page.tsx`：

```typescript
useEffect(() => {
  if (isStartGameSuccess && startGameReceipt) {
    console.log('🎮 游戏开始成功，提取 gameId');
    console.log('📜 交易回执:', startGameReceipt);
    console.log('📋 Logs:', logs);
    console.log('🎯 从日志提取的 gameId:', gameIdFromLog);
    console.log('✅ 设置 gameId:', extractedGameId.toString());
    
    setGameId(extractedGameId);
    setGameState('playing');
  }
}, [isStartGameSuccess, startGameReceipt]);
```

### 修复 2: 在完成游戏时验证 gameId

添加到 `handleGameComplete` 函数：

```typescript
const handleGameComplete = useCallback(async (success: boolean, score: number) => {
  if (!gameId || !address) {
    console.error('❌ gameId 或 address 为空');
    console.log('  gameId:', gameId);
    console.log('  address:', address);
    return;
  }

  console.log('📝 准备完成游戏:', {
    gameId: gameId.toString(),
    address,
    success,
    score,
  });
  
  // ... 其余代码
}, [gameId, address, ...]);
```

### 修复 3: 防止状态混乱

在开始新游戏时清除旧状态：

```typescript
const handleStartGame = () => {
  try {
    // 清除旧的游戏状态
    setGameId(null);
    setFinalScore(0);
    setGameSuccess(false);
    setErrorMessage('');
    
    setGameState('starting');
    
    console.log('🎮 开始新游戏, 难度:', difficulty);
    
    startGame({
      address: CONTRACT_ADDRESS,
      abi: GAME_ABI,
      functionName: 'startGame',
      args: [difficulty],
      gas: BigInt(300000),
    });
  } catch (error: any) {
    console.error('Error:', error);
    setErrorMessage(error.message || '开始游戏失败');
    setGameState('idle');
  }
};
```

---

## 🧪 测试步骤

### 1. 完全刷新页面

在 TP 钱包浏览器中：
```
下拉刷新页面
```

### 2. 开始新游戏

- 选择简单难度
- 支付 $0.1 USDC
- **注意观察 Console 日志**

### 3. 应该看到的日志

```
🎮 开始新游戏, 难度: 0

🎮 游戏开始成功，提取 gameId
📜 交易回执: {...}
📋 Logs: [...]
🎯 从日志提取的 gameId: 0x000000000000000000000000000000000000000000000000000000000000000c
✅ 设置 gameId: 12  ← 确认这个 ID

🎮 初始化游戏引擎, 难度: 0
📊 初始网格: [...] 行数: 6
```

### 4. 玩游戏直到结束

- 等待时间用尽
- 或达到目标分数

### 5. 完成游戏时的日志

```
📝 准备完成游戏: {
  gameId: "12",  ← 确认这个 ID 与开始时一致
  address: "0x18FD877896cA5ddc9DCA52B470Fb152C7A4bdA70",
  success: false,
  score: 150
}

📝 调用 completeGame: {
  gameId: 12n,  ← 再次确认
  success: false,
  score: 150,
  signature: "0x..."
}
```

### 6. 检查交易结果

- ✅ 交易应该成功
- ✅ Gas Used 应该是 ~128k (不是只有 31k)
- ✅ 钱包余额增加 $0.08 USDC

---

## 🔍 调试技巧

### 如果还是出现 "Not your game"

1. **记录关键信息**
   ```
   开始游戏时的 gameId: ___
   完成游戏时的 gameId: ___
   你的钱包地址: ___
   ```

2. **检查链上数据**
   ```bash
   cd contracts
   npx hardhat run scripts/debug-game.js --network base
   ```

3. **手动完成游戏**
   ```bash
   # 编辑 scripts/complete-game.js
   # 设置正确的 gameId
   const gameId = 12n;  // 使用你记录的 gameId
   
   # 运行脚本
   npx hardhat run scripts/complete-game.js --network base
   ```

---

## 💡 预防措施

### 1. 不要刷新页面

在游戏进行中**不要刷新页面**！
- ❌ 会丢失 gameId
- ❌ 无法完成游戏
- ❌ 入场费锁在合约中

### 2. 不要打开多个标签页

- ❌ 会造成 gameId 混乱
- ✅ 只在一个标签页玩

### 3. 如果页面卡住

- ❌ 不要刷新
- ✅ 等待或联系管理员手动完成

---

## 🔧 紧急恢复方案

如果钱被锁在未完成的游戏中：

### 方案 1: 手动完成游戏

```bash
cd contracts

# 编辑 complete-game.js，设置：
# - gameId: 未完成的游戏 ID
# - success: false
# - score: 任意值

npx hardhat run scripts/complete-game.js --network base
```

### 方案 2: 联系管理员

提供：
- 你的钱包地址
- 游戏 ID（如果知道）
- 交易哈希

管理员可以帮你手动完成游戏。

---

## 📊 统计信息

当前状态：
```
总游戏数: 12
未完成游戏: 5 (#7, #8, #9, #10, #11)
锁定金额: 5 × $0.1 = $0.5 USDC
```

建议：
1. ✅ 先完成未完成的游戏
2. ✅ 然后开始新游戏测试
3. ✅ 确保新游戏能正常完成

---

## 🎯 下一步

1. **刷新页面**
2. **检查 Console 日志是否正常**
3. **开始新游戏**
4. **记录所有 gameId**
5. **报告测试结果**

如果还有问题，把 Console 的完整日志发给我！

