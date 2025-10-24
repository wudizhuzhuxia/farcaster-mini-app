import hre from "hardhat";
import { formatUnits } from "viem";

async function main() {
  console.log("🔍 检查最近的游戏记录...\n");

  const GAME_CONTRACT = "0xd92bED5b0B6042d8417c58ce5330ddAE162233d6";
  const game = await hre.ethers.getContractAt("LuckyMatchGame", GAME_CONTRACT);

  // 获取当前游戏 ID
  const currentGameId = await game.gameIdCounter();
  console.log("📊 当前游戏 ID 计数:", currentGameId.toString());

  if (currentGameId === 0n) {
    console.log("\n❌ 还没有游戏记录");
    return;
  }

  console.log("\n最近的游戏记录:\n");

  // 检查最近 5 个游戏
  const gamesToCheck = Math.min(Number(currentGameId), 5);
  
  for (let i = Number(currentGameId) - 1; i >= Number(currentGameId) - gamesToCheck; i--) {
    try {
      const gameData = await game.getGame(i);
      
      console.log(`游戏 #${i}:`);
      console.log(`  玩家: ${gameData.player}`);
      console.log(`  难度: ${gameData.difficulty} (0=简单, 1=一般, 2=地狱)`);
      console.log(`  入场费: $${formatUnits(gameData.entryFee, 6)} USDC`);
      console.log(`  开始时间: ${new Date(Number(gameData.startTime) * 1000).toLocaleString()}`);
      console.log(`  已完成: ${gameData.completed}`);
      console.log(`  已领取: ${gameData.claimed}`);
      console.log("");
    } catch (error) {
      console.log(`游戏 #${i}: 数据读取失败`);
    }
  }

  // 检查合约余额变化
  const USDC_ADDRESS = "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913";
  const usdc = await hre.ethers.getContractAt("IERC20", USDC_ADDRESS);
  const balance = await usdc.balanceOf(GAME_CONTRACT);
  const rewardPool = await game.rewardPool();

  console.log("\n💰 当前合约状态:");
  console.log(`  总余额: $${formatUnits(balance, 6)} USDC`);
  console.log(`  奖励池: $${formatUnits(rewardPool, 6)} USDC`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("❌ 错误:", error);
    process.exit(1);
  });
