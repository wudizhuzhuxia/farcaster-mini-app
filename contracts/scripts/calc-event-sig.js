import { keccak256, toHex } from "viem";

// GameStarted(uint256 indexed gameId, address indexed player, uint8 difficulty, uint256 fee)
const eventSignature = 'GameStarted(uint256,address,uint8,uint256)';
const hash = keccak256(toHex(eventSignature));

console.log('GameStarted 事件签名哈希:');
console.log(hash);
