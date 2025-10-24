import hre from "hardhat";
import { formatUnits } from "viem";

async function main() {
  console.log("📊 检查合约余额...\n");

  const GAME_CONTRACT = "0xd92bED5b0B6042d8417c58ce5330ddAE162233d6";
  const USDC_ADDRESS = "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913";

  const [deployer] = await hre.ethers.getSigners();
  const game = await hre.ethers.getContractAt("LuckyMatchGame", GAME_CONTRACT);
  const usdc = await hre.ethers.getContractAt("IERC20", USDC_ADDRESS);

  // 获取各项余额
  const totalBalance = await usdc.balanceOf(GAME_CONTRACT);
  const rewardPool = await game.rewardPool();
  const withdrawable = await game.getWithdrawableBalance();

  console.log("💼 合约地址:", GAME_CONTRACT);
  console.log("👤 所有者:", await game.owner());
  console.log("\n" + "=".repeat(50));
  
  console.log("\n💵 合约总余额:", formatUnits(totalBalance, 6), "USDC");
  console.log("🎁 奖励池余额:", formatUnits(rewardPool, 6), "USDC");
  console.log("✅ 可提取余额:", formatUnits(withdrawable, 6), "USDC");
  
  console.log("\n" + "=".repeat(50));
  console.log("\n📝 说明:");
  console.log("   • 合约总余额 = 奖励池 + 可提取余额");
  console.log("   • 奖励池用于幸运时段奖励，不能提取");
  console.log("   • 可提取余额是扣除奖励池后的收益");
  
  if (withdrawable > 0n) {
    console.log("\n💡 如果要提取收益，运行:");
    console.log("   npx hardhat run scripts/withdraw.js --network base");
  } else {
    console.log("\n💡 当前没有可提取的收益");
    console.log("   玩家游戏后会有收益累积");
  }

  // 显示游戏统计
  console.log("\n" + "=".repeat(50));
  console.log("\n🎮 游戏配置:");
  const fees = await Promise.all([
    game.entryFees(0),
    game.entryFees(1),
    game.entryFees(2)
  ]);
  console.log("   简单难度: $" + formatUnits(fees[0], 6) + " USDC");
  console.log("   一般难度: $" + formatUnits(fees[1], 6) + " USDC");
  console.log("   地狱难度: $" + formatUnits(fees[2], 6) + " USDC");
  
  console.log("\n💡 收益来源:");
  console.log("   • 每局游戏的 20% 进入奖励池");
  console.log("   • 剩余 80% 锁定在合约中");
  console.log("   • 玩家失败时损失 20% 成为收益");
  console.log("   • 成功时退回全部入场费");
  console.log("   • 幸运时段额外奖励从奖励池扣除");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("❌ 错误:", error);
    process.exit(1);
  });

