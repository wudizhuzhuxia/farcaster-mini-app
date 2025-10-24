import hre from "hardhat";
import { keccak256, encodePacked } from "viem";
import { formatUnits } from "ethers";

async function main() {
  console.log("🔄 批量完成未完成的游戏...\n");

  const GAME_CONTRACT = "0xd92bED5b0B6042d8417c58ce5330ddAE162233d6";
  const [deployer] = await hre.ethers.getSigners();
  const game = await hre.ethers.getContractAt("LuckyMatchGame", GAME_CONTRACT);

  console.log("📝 使用账户:", deployer.address);
  console.log("💰 账户余额:", hre.ethers.formatEther(await deployer.provider.getBalance(deployer.address)), "ETH\n");

  // 获取游戏总数
  const gameIdCounter = await game.gameIdCounter();
  console.log("📊 游戏总数:", gameIdCounter.toString());

  // 找出所有未完成的游戏
  console.log("🔍 查找未完成的游戏...\n");
  const pendingGames = [];

  for (let i = 7; i <= 11; i++) {
    try {
      const gameData = await game.getGame(i);
      
      console.log(`游戏 #${i}:`);
      console.log(`  玩家: ${gameData.player}`);
      console.log(`  你的地址: ${deployer.address}`);
      console.log(`  已完成: ${gameData.completed}`);
      
      if (!gameData.completed && gameData.player.toLowerCase() === deployer.address.toLowerCase()) {
        pendingGames.push({
          id: i,
          player: gameData.player,
          difficulty: gameData.difficulty,
          entryFee: gameData.entryFee,
        });
        console.log(`  ✅ 需要完成`);
      } else if (gameData.completed) {
        console.log(`  ⏭️  已完成，跳过`);
      } else {
        console.log(`  ❌ 不是你的游戏`);
      }
      console.log("");
    } catch (error) {
      console.log(`游戏 #${i}: 无法读取 - ${error.message}\n`);
    }
  }

  if (pendingGames.length === 0) {
    console.log("✅ 没有待完成的游戏！");
    return;
  }

  console.log(`\n找到 ${pendingGames.length} 个未完成的游戏\n`);
  console.log("=" .repeat(60));

  // 逐个完成
  let successCount = 0;
  let failCount = 0;
  let totalRefund = 0n;

  for (const pg of pendingGames) {
    console.log(`\n🎮 处理游戏 #${pg.id}`);
    console.log(`   入场费: $${hre.ethers.formatUnits(pg.entryFee, 6)} USDC`);
    console.log(`   将退回: $${hre.ethers.formatUnits(pg.entryFee * 80n / 100n, 6)} USDC (80%)`);

    try {
      // 生成签名
      const messageHash = keccak256(
        encodePacked(
          ["uint256", "address", "bool", "uint256"],
          [BigInt(pg.id), pg.player, false, 100n]
        )
      );

      const signature = await deployer.signMessage(hre.ethers.getBytes(messageHash));
      console.log("   🔐 签名生成完成");

      // 调用合约
      console.log("   📝 提交交易...");
      const tx = await game.completeGame(pg.id, false, 100, signature, {
        gasLimit: 500000,
      });

      console.log("   ⏳ 等待确认...");
      const receipt = await tx.wait();

      console.log(`   ✅ 交易成功！`);
      console.log(`   📍 交易哈希: ${receipt.hash}`);
      console.log(`   ⛽ Gas 使用: ${receipt.gasUsed.toString()}`);

      const refund = (pg.entryFee * 80n) / 100n;
      totalRefund += refund;
      successCount++;
    } catch (error) {
      console.error(`   ❌ 失败: ${error.message}`);
      failCount++;

      // 如果是 "Already completed" 错误，可以继续
      if (error.message.includes("Already completed")) {
        console.log("   💡 游戏已经完成过了");
      } else if (error.message.includes("Not your game")) {
        console.log("   💡 这不是你的游戏");
      } else {
        console.log("   💡 可能需要手动处理");
      }
    }
  }

  // 总结
  console.log("\n" + "=".repeat(60));
  console.log("\n📊 完成统计:");
  console.log(`   ✅ 成功: ${successCount} 个`);
  console.log(`   ❌ 失败: ${failCount} 个`);
  console.log(`   💰 总退款: $${hre.ethers.formatUnits(totalRefund, 6)} USDC`);

  if (successCount > 0) {
    console.log("\n🎉 完成！请检查你的钱包余额。");
    console.log("💡 查看交易: https://basescan.org/address/" + deployer.address);
  }

  if (failCount > 0) {
    console.log("\n⚠️  有些游戏完成失败，可能需要检查。");
  }

  console.log("");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("\n❌ 脚本执行失败:", error);
    process.exit(1);
  });

