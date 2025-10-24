import hre from "hardhat";
import { formatUnits } from "viem";

async function main() {
  console.log("👀 实时监控游戏活动...\n");

  const GAME_CONTRACT = "0xd92bED5b0B6042d8417c58ce5330ddAE162233d6";
  const YOUR_ADDRESS = "0x18FD877896cA5ddc9DCA52B470Fb152C7A4bdA70";
  
  const game = await hre.ethers.getContractAt("LuckyMatchGame", GAME_CONTRACT);

  let lastGameId = Number(await game.gameIdCounter()) - 1;
  console.log("📊 当前最新游戏 ID:", lastGameId);
  console.log("🔄 每 5 秒检查一次新游戏...\n");

  setInterval(async () => {
    try {
      const currentGameId = Number(await game.gameIdCounter()) - 1;
      
      if (currentGameId > lastGameId) {
        // 发现新游戏
        for (let i = lastGameId + 1; i <= currentGameId; i++) {
          const gameData = await game.getGame(i);
          
          if (gameData.player.toLowerCase() === YOUR_ADDRESS.toLowerCase()) {
            console.log(`\n🎮 新游戏 #${i}:`);
            console.log(`   玩家: ${gameData.player}`);
            console.log(`   难度: ${gameData.difficulty} (0=简单, 1=一般, 2=地狱)`);
            console.log(`   入场费: $${formatUnits(gameData.entryFee, 6)} USDC`);
            console.log(`   开始时间: ${new Date(Number(gameData.startTime) * 1000).toLocaleString()}`);
            console.log(`   已完成: ${gameData.completed ? '✅ 是' : '❌ 否'}`);
            
            if (gameData.completed) {
              console.log(`   ✅ 游戏已完成并退款`);
            } else {
              console.log(`   ⏳ 游戏进行中...`);
            }
          }
        }
        
        lastGameId = currentGameId;
      }
    } catch (error) {
      console.error("❌ 检查失败:", error.message);
    }
  }, 5000);

  console.log("按 Ctrl+C 停止监控");
}

main().catch(console.error);
