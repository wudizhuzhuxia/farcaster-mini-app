import hre from "hardhat";

async function main() {
  console.log("🚀 开始部署 LuckyMatchGame 合约到 Base 主网...\n");

  // Base 主网 USDC 地址
  const USDC_ADDRESS = process.env.USDC_ADDRESS || "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913";
  
  // 获取部署者地址
  const [deployer] = await hre.ethers.getSigners();
  console.log("📝 部署者地址:", deployer.address);
  
  // 检查余额
  const balance = await hre.ethers.provider.getBalance(deployer.address);
  console.log("💰 部署者余额:", hre.ethers.formatEther(balance), "ETH\n");

  // 验证者地址（暂时使用部署者地址，后续可以更改）
  const verifierAddress = deployer.address;
  console.log("🔐 验证者地址:", verifierAddress);
  console.log("📍 USDC 地址:", USDC_ADDRESS, "\n");

  // 部署合约
  console.log("⏳ 正在部署合约...");
  const LuckyMatchGame = await hre.ethers.getContractFactory("LuckyMatchGame");
  const game = await LuckyMatchGame.deploy(USDC_ADDRESS, verifierAddress);

  await game.waitForDeployment();
  
  const contractAddress = await game.getAddress();
  console.log("✅ 合约部署成功!");
  console.log("📍 合约地址:", contractAddress, "\n");

  // 显示合约配置信息
  console.log("📊 合约配置:");
  const fees = await Promise.all([
    game.entryFees(0),
    game.entryFees(1),
    game.entryFees(2)
  ]);
  
  console.log("  - 简单难度费用:", hre.ethers.formatUnits(fees[0], 6), "USDC");
  console.log("  - 一般难度费用:", hre.ethers.formatUnits(fees[1], 6), "USDC");
  console.log("  - 地狱难度费用:", hre.ethers.formatUnits(fees[2], 6), "USDC");
  
  const rewardPool = await game.rewardPool();
  console.log("  - 当前奖励池:", hre.ethers.formatUnits(rewardPool, 6), "USDC\n");

  // 保存部署信息
  const deploymentInfo = {
    network: hre.network.name,
    contractAddress: contractAddress,
    usdcAddress: USDC_ADDRESS,
    verifierAddress: verifierAddress,
    deployerAddress: deployer.address,
    blockNumber: await hre.ethers.provider.getBlockNumber(),
    timestamp: new Date().toISOString(),
    fees: {
      easy: hre.ethers.formatUnits(fees[0], 6),
      medium: hre.ethers.formatUnits(fees[1], 6),
      hard: hre.ethers.formatUnits(fees[2], 6)
    }
  };

  console.log("💾 部署信息:");
  console.log(JSON.stringify(deploymentInfo, null, 2));
  console.log("\n");

  // 等待几个区块确认后验证合约
  if (hre.network.name !== "hardhat" && hre.network.name !== "localhost") {
    console.log("⏳ 等待区块确认以验证合约...");
    await game.deploymentTransaction().wait(5);
    
    console.log("🔍 验证合约中...");
    try {
      await hre.run("verify:verify", {
        address: contractAddress,
        constructorArguments: [USDC_ADDRESS, verifierAddress],
      });
      console.log("✅ 合约验证成功!\n");
    } catch (error) {
      console.log("❌ 合约验证失败:", error.message);
      console.log("💡 你可以稍后手动验证合约:\n");
      console.log(`npx hardhat verify --network ${hre.network.name} ${contractAddress} ${USDC_ADDRESS} ${verifierAddress}\n`);
    }
  }

  console.log("🎉 部署完成!\n");
  console.log("📝 请将以下信息保存到 .env 文件:");
  console.log(`NEXT_PUBLIC_CONTRACT_ADDRESS=${contractAddress}`);
  console.log(`NEXT_PUBLIC_USDC_ADDRESS=${USDC_ADDRESS}`);
  console.log(`VERIFIER_ADDRESS=${verifierAddress}\n`);
  
  console.log("🔗 在 BaseScan 查看合约:");
  console.log(`https://basescan.org/address/${contractAddress}\n`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("❌ 部署失败:", error);
    process.exit(1);
  });

