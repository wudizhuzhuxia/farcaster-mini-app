import hre from "hardhat";

async function main() {
  console.log("🔍 分析失败的交易...\n");

  // 从截图中的交易数据
  const txData = "0xe0b7ab9400000000000000000000000000000018fd877896ca5ddc9dca52b470fb152c7a4bda70000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000280000000000000000000000000000000000000000000000000000000000000080";
  
  const GAME_CONTRACT = "0xd92bED5b0B6042d8417c58ce5330ddAE162233d6";
  const game = await hre.ethers.getContractAt("LuckyMatchGame", GAME_CONTRACT);
  
  // 解码交易数据
  try {
    const decoded = game.interface.decodeFunctionData("completeGame", txData);
    
    console.log("📋 解码的参数:");
    console.log("  gameId:", decoded.gameId.toString());
    console.log("  success:", decoded.success);
    console.log("  score:", decoded.score.toString());
    console.log("  signature 长度:", decoded.signature.length);
    
    // 检查这个游戏
    console.log("\n🎮 检查游戏 #" + decoded.gameId.toString() + ":");
    try {
      const gameData = await game.getGame(decoded.gameId);
      console.log("  玩家:", gameData.player);
      console.log("  已完成:", gameData.completed);
      console.log("  已领取:", gameData.claimed);
      
      // 检查是否匹配
      const caller = "0x18FD877896cA5ddc9DCA52B470Fb152C7A4bdA70";
      console.log("\n✅ 调用者:", caller);
      console.log("💡 地址匹配:", gameData.player.toLowerCase() === caller.toLowerCase() ? "是" : "否");
      
    } catch (error) {
      console.log("❌ 无法读取游戏数据:", error.message);
    }
    
  } catch (error) {
    console.error("❌ 解码失败:", error.message);
  }
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
