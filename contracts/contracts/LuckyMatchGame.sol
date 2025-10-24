// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";
import "@openzeppelin/contracts/utils/cryptography/ECDSA.sol";
import "@openzeppelin/contracts/utils/cryptography/MessageHashUtils.sol";

/**
 * @title LuckyMatchGame
 * @dev 连线消除游戏智能合约
 * @notice 支持三个难度等级，每日幸运时段奖励机制
 */
contract LuckyMatchGame is Ownable, ReentrancyGuard {
    using ECDSA for bytes32;
    using MessageHashUtils for bytes32;

    // USDC 代币合约
    IERC20 public immutable usdc;
    
    // 用于验证游戏结果的服务器地址
    address public verifier;
    
    // 难度对应的费用 (USDC has 6 decimals)
    uint256[3] public entryFees;
    
    // 奖励池
    uint256 public rewardPool;
    
    // 进入奖励池的比例 (20%)
    uint256 public constant POOL_PERCENTAGE = 20;
    
    // 失败退款比例 (80%)
    uint256 public constant REFUND_PERCENTAGE = 80;
    
    // 游戏记录
    struct Game {
        address player;
        uint8 difficulty;
        uint256 entryFee;
        uint256 startTime;
        bool completed;
        bool claimed;
    }
    
    // 游戏 ID => 游戏数据
    mapping(uint256 => Game) public games;
    
    // 幸运时段 (时间槽 ID => 是否幸运)
    mapping(uint256 => bool) public luckyTimeSlots;
    
    // 游戏 ID 计数器
    uint256 public gameIdCounter;
    
    // 已使用的签名（防止重放攻击）
    mapping(bytes => bool) public usedSignatures;
    
    // 事件
    event GameStarted(uint256 indexed gameId, address indexed player, uint8 difficulty, uint256 fee);
    event GameCompleted(uint256 indexed gameId, address indexed player, bool success, uint256 reward, bool luckySlot);
    event LuckyTimeSlotSet(uint256 indexed slotId, bool isLucky);
    event RewardPoolFunded(address indexed funder, uint256 amount);
    event VerifierUpdated(address indexed oldVerifier, address indexed newVerifier);
    event EntryFeesUpdated(uint256[3] newFees);
    
    /**
     * @dev 构造函数
     * @param _usdc USDC 代币地址
     * @param _verifier 验证服务器地址
     */
    constructor(address _usdc, address _verifier) Ownable(msg.sender) {
        require(_usdc != address(0), "Invalid USDC address");
        require(_verifier != address(0), "Invalid verifier address");
        
        usdc = IERC20(_usdc);
        verifier = _verifier;
        
        // 设置默认费用: 0.1, 0.5, 1 USDC
        entryFees[0] = 100000; // 0.1 USDC (6 decimals)
        entryFees[1] = 500000; // 0.5 USDC
        entryFees[2] = 1000000; // 1 USDC
    }
    
    /**
     * @dev 开始游戏
     * @param difficulty 难度等级 (0=简单, 1=一般, 2=地狱)
     * @return gameId 游戏ID
     */
    function startGame(uint8 difficulty) external nonReentrant returns (uint256) {
        require(difficulty < 3, "Invalid difficulty");
        
        uint256 fee = entryFees[difficulty];
        
        // 转账 USDC 到合约
        require(
            usdc.transferFrom(msg.sender, address(this), fee),
            "USDC transfer failed"
        );
        
        // 20% 进入奖励池
        uint256 toPool = (fee * POOL_PERCENTAGE) / 100;
        rewardPool += toPool;
        
        // 创建游戏记录
        uint256 gameId = gameIdCounter++;
        games[gameId] = Game({
            player: msg.sender,
            difficulty: difficulty,
            entryFee: fee,
            startTime: block.timestamp,
            completed: false,
            claimed: false
        });
        
        emit GameStarted(gameId, msg.sender, difficulty, fee);
        return gameId;
    }
    
    /**
     * @dev 完成游戏并领取奖励
     * @param gameId 游戏ID
     * @param success 是否成功
     * @param score 分数
     * @param signature 服务器签名
     */
    function completeGame(
        uint256 gameId,
        bool success,
        uint256 score,
        bytes memory signature
    ) external nonReentrant {
        Game storage game = games[gameId];
        
        require(game.player == msg.sender, "Not your game");
        require(!game.completed, "Already completed");
        require(!usedSignatures[signature], "Signature already used");
        
        // 验证签名
        require(
            _verifySignature(gameId, msg.sender, success, score, signature),
            "Invalid signature"
        );
        
        // 标记签名已使用
        usedSignatures[signature] = true;
        game.completed = true;
        game.claimed = true;
        
        uint256 reward = 0;
        bool isLuckySlot = false;
        
        if (success) {
            // 成功 - 退回本金
            reward = game.entryFee;
            
            // 检查是否在幸运时段 (按小时计算)
            uint256 currentSlot = block.timestamp / 3600;
            if (luckyTimeSlots[currentSlot]) {
                isLuckySlot = true;
                uint256 bonus = _calculateLuckyBonus(game.difficulty);
                
                // 确保奖励池有足够的余额
                if (rewardPool >= bonus) {
                    reward += bonus;
                    rewardPool -= bonus;
                }
            }
        } else {
            // 失败 - 退回 80%
            reward = (game.entryFee * REFUND_PERCENTAGE) / 100;
        }
        
        // 转账奖励
        require(usdc.transfer(msg.sender, reward), "Reward transfer failed");
        
        emit GameCompleted(gameId, msg.sender, success, reward, isLuckySlot);
    }
    
    /**
     * @dev 批量设置幸运时段
     * @param slotIds 时间槽 ID 数组
     * @param isLucky 是否幸运数组
     */
    function setLuckyTimeSlots(
        uint256[] calldata slotIds,
        bool[] calldata isLucky
    ) external onlyOwner {
        require(slotIds.length == isLucky.length, "Array length mismatch");
        
        for (uint256 i = 0; i < slotIds.length; i++) {
            luckyTimeSlots[slotIds[i]] = isLucky[i];
            emit LuckyTimeSlotSet(slotIds[i], isLucky[i]);
        }
    }
    
    /**
     * @dev 设置单个幸运时段
     * @param slotId 时间槽 ID
     * @param isLucky 是否幸运
     */
    function setLuckyTimeSlot(uint256 slotId, bool isLucky) external onlyOwner {
        luckyTimeSlots[slotId] = isLucky;
        emit LuckyTimeSlotSet(slotId, isLucky);
    }
    
    /**
     * @dev 注入奖励池
     * @param amount 金额
     */
    function fundRewardPool(uint256 amount) external {
        require(
            usdc.transferFrom(msg.sender, address(this), amount),
            "USDC transfer failed"
        );
        rewardPool += amount;
        emit RewardPoolFunded(msg.sender, amount);
    }
    
    /**
     * @dev 更新验证者地址
     * @param newVerifier 新验证者地址
     */
    function updateVerifier(address newVerifier) external onlyOwner {
        require(newVerifier != address(0), "Invalid verifier address");
        address oldVerifier = verifier;
        verifier = newVerifier;
        emit VerifierUpdated(oldVerifier, newVerifier);
    }
    
    /**
     * @dev 更新入场费用
     * @param newFees 新费用数组 [简单, 一般, 地狱]
     */
    function updateEntryFees(uint256[3] calldata newFees) external onlyOwner {
        require(newFees[0] > 0 && newFees[1] > 0 && newFees[2] > 0, "Fees must be positive");
        entryFees = newFees;
        emit EntryFeesUpdated(newFees);
    }
    
    /**
     * @dev 提取合约余额（保留奖励池）
     * @param amount 提取金额
     */
    function withdraw(uint256 amount) external onlyOwner {
        uint256 balance = usdc.balanceOf(address(this));
        require(balance >= rewardPool + amount, "Insufficient balance");
        require(usdc.transfer(owner(), amount), "Transfer failed");
    }
    
    /**
     * @dev 紧急提取（仅在紧急情况使用）
     * @param amount 提取金额
     */
    function emergencyWithdraw(uint256 amount) external onlyOwner {
        require(usdc.transfer(owner(), amount), "Transfer failed");
    }
    
    /**
     * @dev 计算幸运奖励
     * @param difficulty 难度
     * @return 奖励金额
     */
    function _calculateLuckyBonus(uint8 difficulty) internal pure returns (uint256) {
        if (difficulty == 0) return 50000; // $0.05
        if (difficulty == 1) return 200000; // $0.2
        return 500000; // $0.5
    }
    
    /**
     * @dev 验证签名
     * @param gameId 游戏ID
     * @param player 玩家地址
     * @param success 是否成功
     * @param score 分数
     * @param signature 签名
     * @return 是否有效
     */
    function _verifySignature(
        uint256 gameId,
        address player,
        bool success,
        uint256 score,
        bytes memory signature
    ) internal view returns (bool) {
        // 构建消息哈希
        bytes32 messageHash = keccak256(
            abi.encodePacked(gameId, player, success, score)
        );
        
        // 转换为以太坊签名消息哈希
        bytes32 ethSignedMessageHash = messageHash.toEthSignedMessageHash();
        
        // 恢复签名者地址
        address signer = ethSignedMessageHash.recover(signature);
        
        return signer == verifier;
    }
    
    /**
     * @dev 获取当前时间槽
     * @return 当前时间槽ID
     */
    function getCurrentTimeSlot() external view returns (uint256) {
        return block.timestamp / 3600;
    }
    
    /**
     * @dev 检查时间槽是否幸运
     * @param slotId 时间槽ID
     * @return 是否幸运
     */
    function isLuckyTimeSlot(uint256 slotId) external view returns (bool) {
        return luckyTimeSlots[slotId];
    }
    
    /**
     * @dev 获取游戏信息
     * @param gameId 游戏ID
     * @return 游戏信息
     */
    function getGame(uint256 gameId) external view returns (Game memory) {
        return games[gameId];
    }
    
    /**
     * @dev 获取合约可提取余额
     * @return 可提取金额
     */
    function getWithdrawableBalance() external view returns (uint256) {
        uint256 balance = usdc.balanceOf(address(this));
        if (balance <= rewardPool) return 0;
        return balance - rewardPool;
    }
}

