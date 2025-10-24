import hre from "hardhat";
import { formatUnits } from "viem";

async function main() {
  console.log("🔍 调试游戏记录...\n");

  const GAME_CONTRACT = "0xd92bED5b0B6042d8417c58ce5330ddAE162233d6";
  const YOUR_ADDRESS = "0x18FD877896cA5ddc9DCA52B470Fb152C7A4bdA70";
  
  const game = await hre.ethers.getContractAt("LuckyMatchGame", GAME_CONTRACT);

  // 获取游戏总数
  const gameIdCounter = await game.gameIdCounter();
  console.log("📊 游戏总数:", gameIdCounter.toString());

  // 检查最近的游戏
  console.log("\n最近的游戏记录:\n");
  
  for (let i = Number(gameIdCounter) - 1; i >= Math.max(0, Number(gameIdCounter) - 5); i--) {
    try {
      const gameData = await game.getGame(i);
      
      console.log(`游戏 #${i}:`);
      console.log(`  玩家: ${gameData.player}`);
      console.log(`  你的地址: ${YOUR_ADDRESS}`);
      console.log(`  是否匹配: ${gameData.player.toLowerCase() === YOUR_ADDRESS.toLowerCase() ? '✅ 是' : '❌ 否'}`);
      console.log(`  难度: ${gameData.difficulty}`);
      console.log(`  入场费: $${formatUnits(gameData.entryFee, 6)} USDC`);
      console.log(`  已完成: ${gameData.completed}`);
      console.log(`  已领取: ${gameData.claimed}`);
      console.log("");
    } catch (error) {
      console.log(`游戏 #${i}: 无法读取\n`);
    }
  }
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("❌ 错误:", error);
    process.exit(1);
  });
