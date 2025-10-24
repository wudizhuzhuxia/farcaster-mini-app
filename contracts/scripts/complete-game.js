import hre from "hardhat";
import { keccak256, encodePacked, toHex } from "viem";

async function main() {
  console.log("🎮 手动完成游戏并领取退款...\n");

  const GAME_CONTRACT = "0xd92bED5b0B6042d8417c58ce5330ddAE162233d6";
  const [deployer] = await hre.ethers.getSigners();
  const game = await hre.ethers.getContractAt("LuckyMatchGame", GAME_CONTRACT);

  // 游戏参数
  const gameId = 0n;
  const player = deployer.address;
  const success = false; // 失败
  const score = 100n;

  console.log("📋 游戏信息:");
  console.log(`  游戏 ID: ${gameId}`);
  console.log(`  玩家: ${player}`);
  console.log(`  成功: ${success}`);
  console.log(`  分数: ${score}`);

  // 生成签名（模拟后端）
  console.log("\n🔐 生成签名...");
  
  // 构建消息哈希（与合约一致）
  const messageHash = keccak256(
    encodePacked(
      ['uint256', 'address', 'bool', 'uint256'],
      [gameId, player, success, score]
    )
  );

  // 转换为 ethers 格式并签名
  const messageHashBytes = hre.ethers.getBytes(messageHash);
  const signature = await deployer.signMessage(messageHashBytes);
  
  console.log("✅ 签名生成成功");

  // 调用合约完成游戏
  console.log("\n⏳ 调用合约完成游戏...");
  
  try {
    const tx = await game.completeGame(gameId, success, score, signature);
    console.log("📝 交易哈希:", tx.hash);
    
    console.log("⏳ 等待确认...");
    const receipt = await tx.wait();
    
    console.log("✅ 交易确认成功!");
    console.log(`   Gas 使用: ${receipt.gasUsed.toString()}`);

    // 检查事件
    const completedEvent = receipt.logs.find(log => {
      try {
        const parsed = game.interface.parseLog({
          topics: [...log.topics],
          data: log.data
        });
        return parsed.name === 'GameCompleted';
      } catch {
        return false;
      }
    });

    if (completedEvent) {
      const parsed = game.interface.parseLog({
        topics: [...completedEvent.topics],
        data: completedEvent.data
      });
      
      const reward = parsed.args.reward;
      const isLucky = parsed.args.luckySlot;
      
      console.log("\n🎁 退款信息:");
      console.log(`   奖励金额: $${hre.ethers.formatUnits(reward, 6)} USDC`);
      console.log(`   幸运时段: ${isLucky ? '是 ⭐' : '否'}`);
      console.log(`   退款比例: 80%`);
    }

    // 验证游戏状态
    console.log("\n📊 验证游戏状态...");
    const gameData = await game.getGame(gameId);
    console.log(`   已完成: ${gameData.completed}`);
    console.log(`   已领取: ${gameData.claimed}`);

  } catch (error) {
    console.error("\n❌ 完成游戏失败:", error.message);
    
    if (error.message.includes("Already completed")) {
      console.log("\n💡 游戏已经完成，无需重复操作");
    } else if (error.message.includes("Invalid signature")) {
      console.log("\n💡 签名验证失败，请检查签名逻辑");
    } else {
      console.log("\n💡 详细错误:", error);
    }
  }

  console.log("\n🎉 完成!");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("❌ 脚本错误:", error);
    process.exit(1);
  });

