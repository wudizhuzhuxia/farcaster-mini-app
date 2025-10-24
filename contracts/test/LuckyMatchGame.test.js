import { expect } from "chai";
import hre from "hardhat";
const { ethers } = hre;

describe("LuckyMatchGame", function () {
  let game;
  let usdc;
  let owner;
  let player;
  let verifier;

  beforeEach(async function () {
    [owner, player, verifier] = await ethers.getSigners();

    // 部署模拟 USDC 代币
    const MockERC20 = await ethers.getContractFactory("MockERC20");
    usdc = await MockERC20.deploy("USD Coin", "USDC", 6);
    await usdc.waitForDeployment();

    // 给玩家一些 USDC
    await usdc.mint(player.address, ethers.parseUnits("1000", 6));

    // 部署游戏合约
    const LuckyMatchGame = await ethers.getContractFactory("LuckyMatchGame");
    game = await LuckyMatchGame.deploy(await usdc.getAddress(), verifier.address);
    await game.waitForDeployment();
  });

  describe("部署", function () {
    it("应该正确设置初始参数", async function () {
      expect(await game.usdc()).to.equal(await usdc.getAddress());
      expect(await game.verifier()).to.equal(verifier.address);
      expect(await game.entryFees(0)).to.equal(100000); // 0.1 USDC
      expect(await game.entryFees(1)).to.equal(500000); // 0.5 USDC
      expect(await game.entryFees(2)).to.equal(1000000); // 1 USDC
    });
  });

  describe("开始游戏", function () {
    it("应该能够开始游戏", async function () {
      const fee = await game.entryFees(0);
      
      // 授权合约使用 USDC
      await usdc.connect(player).approve(await game.getAddress(), fee);
      
      // 开始游戏
      const tx = await game.connect(player).startGame(0);
      const receipt = await tx.wait();
      
      // 检查事件
      const event = receipt.logs.find(log => {
        try {
          return game.interface.parseLog(log).name === "GameStarted";
        } catch {
          return false;
        }
      });
      
      expect(event).to.not.be.undefined;
      
      // 检查奖励池
      const expectedPool = (fee * 20n) / 100n;
      expect(await game.rewardPool()).to.equal(expectedPool);
    });

    it("难度参数无效时应该失败", async function () {
      await expect(
        game.connect(player).startGame(3)
      ).to.be.revertedWith("Invalid difficulty");
    });
  });

  describe("幸运时段", function () {
    it("所有者应该能够设置幸运时段", async function () {
      const slotId = Math.floor(Date.now() / 1000 / 3600);
      
      await game.setLuckyTimeSlot(slotId, true);
      expect(await game.isLuckyTimeSlot(slotId)).to.be.true;
      
      await game.setLuckyTimeSlot(slotId, false);
      expect(await game.isLuckyTimeSlot(slotId)).to.be.false;
    });

    it("非所有者不能设置幸运时段", async function () {
      const slotId = Math.floor(Date.now() / 1000 / 3600);
      
      await expect(
        game.connect(player).setLuckyTimeSlot(slotId, true)
      ).to.be.reverted;
    });
  });

  describe("注入奖励池", function () {
    it("任何人都可以注入奖励池", async function () {
      const amount = ethers.parseUnits("100", 6);
      
      await usdc.connect(player).approve(await game.getAddress(), amount);
      await game.connect(player).fundRewardPool(amount);
      
      expect(await game.rewardPool()).to.equal(amount);
    });
  });

  describe("更新配置", function () {
    it("所有者可以更新验证者地址", async function () {
      const newVerifier = player.address;
      await game.updateVerifier(newVerifier);
      expect(await game.verifier()).to.equal(newVerifier);
    });

    it("所有者可以更新入场费用", async function () {
      const newFees = [200000, 600000, 1200000];
      await game.updateEntryFees(newFees);
      
      expect(await game.entryFees(0)).to.equal(newFees[0]);
      expect(await game.entryFees(1)).to.equal(newFees[1]);
      expect(await game.entryFees(2)).to.equal(newFees[2]);
    });
  });
});

