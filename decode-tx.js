// 从交易数据中解析参数
const txData = "0xe0b7ab9400000000000000000000000000000018fd877896ca5ddc9dca52b470fb152c7a4bda70000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000280000000000000000000000000000000000000000000000000000000000000080";

// 移除 0x 和函数选择器（前 8 个字符）
const params = txData.slice(10);

// 解析参数（每个参数 64 个字符）
const param1 = params.slice(0, 64);  // gameId
const param2 = params.slice(64, 128); // player address
const param3 = params.slice(128, 192); // success (bool)
const param4 = params.slice(192, 256); // score

console.log("解析交易数据:");
console.log("gameId (hex):", "0x" + param1);
console.log("gameId (dec):", parseInt(param1, 16));
console.log("player:", "0x" + param2.slice(24)); // 去掉前面的 0
console.log("success:", parseInt(param3, 16) === 1);
console.log("score:", parseInt(param4, 16));
