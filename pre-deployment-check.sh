#!/bin/bash

echo "╔══════════════════════════════════════════════════════════════╗"
echo "║           🔍 部署前检查清单                                   ║"
echo "╚══════════════════════════════════════════════════════════════╝"
echo ""

# 颜色定义
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# 检查计数
PASS=0
FAIL=0
WARN=0

# 检查函数
check_pass() {
  echo -e "${GREEN}✅ PASS${NC} - $1"
  ((PASS++))
}

check_fail() {
  echo -e "${RED}❌ FAIL${NC} - $1"
  ((FAIL++))
}

check_warn() {
  echo -e "${YELLOW}⚠️  WARN${NC} - $1"
  ((WARN++))
}

echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "📂 1. 检查文件结构"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

# 检查关键目录
if [ -d "frontend" ]; then
  check_pass "frontend 目录存在"
else
  check_fail "frontend 目录不存在"
fi

if [ -d "contracts" ]; then
  check_pass "contracts 目录存在"
else
  check_fail "contracts 目录不存在"
fi

# 检查关键文件
files=(
  "frontend/package.json"
  "frontend/app/layout.tsx"
  "frontend/app/page.tsx"
  "frontend/lib/contracts.ts"
  "frontend/lib/game-config.ts"
  "contracts/contracts/LuckyMatchGame.sol"
)

for file in "${files[@]}"; do
  if [ -f "$file" ]; then
    check_pass "文件存在: $file"
  else
    check_fail "文件缺失: $file"
  fi
done

echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "🔐 2. 检查环境变量"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

if [ -f "frontend/.env.local" ]; then
  check_pass "frontend/.env.local 文件存在"
  
  # 检查必需的环境变量
  if grep -q "NEXT_PUBLIC_CONTRACT_ADDRESS" frontend/.env.local; then
    check_pass "NEXT_PUBLIC_CONTRACT_ADDRESS 已设置"
  else
    check_fail "NEXT_PUBLIC_CONTRACT_ADDRESS 未设置"
  fi
  
  if grep -q "NEXT_PUBLIC_USDC_ADDRESS" frontend/.env.local; then
    check_pass "NEXT_PUBLIC_USDC_ADDRESS 已设置"
  else
    check_fail "NEXT_PUBLIC_USDC_ADDRESS 未设置"
  fi
  
  if grep -q "NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID" frontend/.env.local; then
    check_pass "NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID 已设置"
  else
    check_warn "NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID 未设置（钱包连接可能失败）"
  fi
  
  if grep -q "DEPLOYER_PRIVATE_KEY" frontend/.env.local; then
    check_pass "DEPLOYER_PRIVATE_KEY 已设置"
  else
    check_warn "DEPLOYER_PRIVATE_KEY 未设置（签名验证可能失败）"
  fi
else
  check_fail "frontend/.env.local 文件不存在"
fi

echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "📦 3. 检查依赖安装"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

if [ -d "frontend/node_modules" ]; then
  check_pass "frontend 依赖已安装"
else
  check_warn "frontend 依赖未安装（需要运行 npm install）"
fi

echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "🔨 4. 检查构建"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

cd frontend

# 尝试类型检查
if command -v tsc &> /dev/null; then
  echo "正在检查 TypeScript 类型..."
  if npx tsc --noEmit 2>/dev/null; then
    check_pass "TypeScript 类型检查通过"
  else
    check_warn "TypeScript 类型检查有警告"
  fi
else
  check_warn "未找到 TypeScript（跳过类型检查）"
fi

cd ..

echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "🚫 5. 检查 .gitignore"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

if [ -f ".gitignore" ]; then
  check_pass ".gitignore 文件存在"
  
  # 检查关键忽略项
  if grep -q ".env" .gitignore; then
    check_pass ".env 文件已忽略"
  else
    check_fail ".env 文件未忽略（安全风险！）"
  fi
  
  if grep -q "node_modules" .gitignore; then
    check_pass "node_modules 已忽略"
  else
    check_warn "node_modules 未忽略"
  fi
else
  check_fail ".gitignore 文件不存在"
fi

echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "🎨 6. 检查 Farcaster Frame 配置"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

if grep -q "fc:frame" frontend/app/layout.tsx; then
  check_pass "Farcaster Frame meta tags 已配置"
else
  check_warn "Farcaster Frame meta tags 未配置（Frame 功能可能无法使用）"
fi

echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "📊 检查结果汇总"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo -e "  ${GREEN}✅ 通过: $PASS${NC}"
echo -e "  ${YELLOW}⚠️  警告: $WARN${NC}"
echo -e "  ${RED}❌ 失败: $FAIL${NC}"
echo ""

if [ $FAIL -eq 0 ]; then
  if [ $WARN -eq 0 ]; then
    echo -e "${GREEN}╔══════════════════════════════════════════════════════════════╗${NC}"
    echo -e "${GREEN}║     🎉 完美！所有检查都通过了！可以开始部署！                ║${NC}"
    echo -e "${GREEN}╚══════════════════════════════════════════════════════════════╝${NC}"
  else
    echo -e "${YELLOW}╔══════════════════════════════════════════════════════════════╗${NC}"
    echo -e "${YELLOW}║     ⚠️  有一些警告，但可以继续部署                           ║${NC}"
    echo -e "${YELLOW}║     建议先解决警告项，以获得最佳体验                          ║${NC}"
    echo -e "${YELLOW}╚══════════════════════════════════════════════════════════════╝${NC}"
  fi
else
  echo -e "${RED}╔══════════════════════════════════════════════════════════════╗${NC}"
  echo -e "${RED}║     ❌ 有关键问题需要修复！                                  ║${NC}"
  echo -e "${RED}║     请解决上述失败项后再尝试部署                              ║${NC}"
  echo -e "${RED}╚══════════════════════════════════════════════════════════════╝${NC}"
  exit 1
fi

echo ""
echo "💡 下一步："
echo ""
echo "  1. 启动本地开发服务器测试："
echo "     cd frontend && npm run dev"
echo ""
echo "  2. 在浏览器中打开 http://localhost:3000 测试功能"
echo ""
echo "  3. 如果一切正常，按照 FARCASTER_DEPLOYMENT_GUIDE.md 部署"
echo ""
