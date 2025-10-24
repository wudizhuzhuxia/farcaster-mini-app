import hre from "hardhat";
import { formatUnits, parseUnits } from "viem";

async function main() {
  console.log("💰 开始注入奖励池...\n");

  // 合约地址
  const GAME_CONTRACT = "0xd92bED5b0B6042d8417c58ce5330ddAE162233d6";
  const USDC_ADDRESS = "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913";

  // 获取部署者账户
  const [deployer] = await hre.ethers.getSigners();
  console.log("📝 账户地址:", deployer.address);

  // 获取合约实例
  const game = await hre.ethers.getContractAt("LuckyMatchGame", GAME_CONTRACT);
  const usdc = await hre.ethers.getContractAt("IERC20", USDC_ADDRESS);

  // 检查 USDC 余额
  console.log("\n📊 检查余额...");
  const balance = await usdc.balanceOf(deployer.address);
  console.log("💵 你的 USDC 余额:", formatUnits(balance, 6), "USDC");

  if (balance === 0n) {
    console.log("\n❌ 余额不足！");
    console.log("💡 你需要先获取一些 USDC：");
    console.log("   1. 从交易所提现到 Base 主网");
    console.log("   2. 使用官方桥接: https://bridge.base.org");
    console.log("   3. 在 Base 链上的 DEX 兑换");
    return;
  }

  // 检查当前奖励池
  const currentPool = await game.rewardPool();
  console.log("🎁 当前奖励池:", formatUnits(currentPool, 6), "USDC");

  // 询问注入金额（这里设置为 100 USDC，你可以修改）
  const amountToFund = parseUnits("100", 6); // 100 USDC

  console.log("\n💰 准备注入金额:", formatUnits(amountToFund, 6), "USDC");

  if (balance < amountToFund) {
    console.log("\n⚠️  余额不足以注入 100 USDC");
    console.log("💡 将注入全部可用余额:", formatUnits(balance, 6), "USDC");
    
    // 询问是否继续
    console.log("\n如果你想修改金额，请编辑 scripts/fund-pool.js 文件");
    console.log("修改这一行: const amountToFund = parseUnits(\"100\", 6);");
  }

  const finalAmount = balance < amountToFund ? balance : amountToFund;

  console.log("\n⏳ 步骤 1/2: 授权 USDC...");
  const approveTx = await usdc.approve(GAME_CONTRACT, finalAmount);
  await approveTx.wait();
  console.log("✅ 授权成功!");

  console.log("\n⏳ 步骤 2/2: 注入奖励池...");
  const fundTx = await game.fundRewardPool(finalAmount);
  await fundTx.wait();
  console.log("✅ 注入成功!");

  // 验证结果
  console.log("\n📊 验证结果...");
  const newPool = await game.rewardPool();
  const newBalance = await usdc.balanceOf(deployer.address);

  console.log("🎁 新的奖励池余额:", formatUnits(newPool, 6), "USDC");
  console.log("💵 你的剩余 USDC:", formatUnits(newBalance, 6), "USDC");
  console.log("➕ 增加了:", formatUnits(newPool - currentPool, 6), "USDC");

  console.log("\n🎉 奖励池注入完成！");
  console.log("\n💡 提示：");
  console.log("   - 奖励池用于幸运时段的额外奖励");
  console.log("   - 每局游戏的 20% 入场费也会自动进入奖励池");
  console.log("   - 建议保持奖励池有充足余额以支付幸运奖励");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("\n❌ 错误:", error);
    process.exit(1);
  });

