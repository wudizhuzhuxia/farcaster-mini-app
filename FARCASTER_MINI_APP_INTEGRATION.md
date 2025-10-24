# 🎮 将 Lucky Match 集成到 Farcaster Mini App

根据 Farcaster Mini App 官方文档，将你的应用部署为 Mini App 需要以下步骤。

---

## 📋 前置要求

### 系统要求
- ✅ Node.js 22.11.0 或更高版本（LTS）
- ✅ npm/pnpm/yarn 包管理器
- ✅ 已部署的 Web 应用（或本地开发环境）

### 检查 Node.js 版本

```bash
node --version
# 应该显示 v22.11.0 或更高
```

如果版本过低，访问 https://nodejs.org/ 下载最新 LTS 版本。

---

## 🚀 集成步骤

### 步骤 1：安装 Farcaster MiniApp SDK

在你的 `frontend` 目录下安装 SDK：

```bash
cd frontend

# 使用 npm
npm install @farcaster/miniapp-sdk

# 或使用 pnpm
pnpm add @farcaster/miniapp-sdk

# 或使用 yarn
yarn add @farcaster/miniapp-sdk
```

---

### 步骤 2：集成 SDK 到应用

#### 2.1 创建 SDK 初始化文件

创建 `frontend/lib/farcaster-sdk.ts`：

```typescript
import { sdk } from '@farcaster/miniapp-sdk'

// 初始化 Farcaster SDK
export const farcasterSdk = sdk

// 检查是否在 Farcaster Mini App 环境中运行
export function isInFarcasterMiniApp(): boolean {
  if (typeof window === 'undefined') return false
  
  // 检查是否在 Farcaster 客户端中
  return window.location.ancestorOrigins?.length > 0 || 
         (window.parent !== window)
}

// 通知 Farcaster 应用已准备好显示
export async function notifyFarcasterReady() {
  try {
    if (isInFarcasterMiniApp()) {
      await sdk.actions.ready()
      console.log('✅ Farcaster Mini App 已准备就绪')
    }
  } catch (error) {
    console.error('❌ Farcaster SDK ready() 调用失败:', error)
  }
}

// 获取 Farcaster 用户信息
export async function getFarcasterContext() {
  try {
    if (isInFarcasterMiniApp()) {
      const context = await sdk.context
      return {
        user: context.user,
        location: context.location,
      }
    }
    return null
  } catch (error) {
    console.error('❌ 获取 Farcaster 上下文失败:', error)
    return null
  }
}
```

---

#### 2.2 更新 `frontend/app/layout.tsx`

在根布局中集成 SDK：

```typescript
'use client';

import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import { useEffect } from 'react';
import { notifyFarcasterReady } from '@/lib/farcaster-sdk';

const inter = Inter({ subsets: ["latin"] });

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // 在应用加载完成后通知 Farcaster
  useEffect(() => {
    // 等待应用完全加载
    const timer = setTimeout(() => {
      notifyFarcasterReady();
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <html lang="zh-CN">
      <head>
        {/* Eruda 移动端调试工具 */}
        <script src="https://cdn.jsdelivr.net/npm/eruda"></script>
        <script dangerouslySetInnerHTML={{ __html: 'eruda.init();' }} />
      </head>
      <body className={inter.className}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
```

**⚠️ 重要**：必须在应用完全加载后调用 `sdk.actions.ready()`，否则用户会看到无限加载屏幕！

---

#### 2.3 可选：在首页显示 Farcaster 用户信息

更新 `frontend/app/page.tsx`，可以显示 Farcaster 用户信息：

```typescript
'use client';

import { useEffect, useState } from 'react';
import { getFarcasterContext, isInFarcasterMiniApp } from '@/lib/farcaster-sdk';

export default function Home() {
  const [farcasterUser, setFarcasterUser] = useState<any>(null);
  const [isInMiniApp, setIsInMiniApp] = useState(false);

  useEffect(() => {
    // 检查是否在 Farcaster Mini App 中
    setIsInMiniApp(isInFarcasterMiniApp());

    // 获取 Farcaster 用户信息
    if (isInFarcasterMiniApp()) {
      getFarcasterContext().then(context => {
        if (context?.user) {
          setFarcasterUser(context.user);
          console.log('👤 Farcaster 用户:', context.user);
        }
      });
    }
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400">
      {/* 如果在 Mini App 中，显示欢迎信息 */}
      {isInMiniApp && farcasterUser && (
        <div className="bg-blue-500 text-white text-center py-3 px-4">
          👋 欢迎, {farcasterUser.displayName || farcasterUser.username}!
        </div>
      )}

      {/* 你现有的页面内容 */}
      {/* ... */}
    </div>
  );
}
```

---

### 步骤 3：启用 Farcaster 开发者模式

1. **在 Farcaster 客户端登录**
   - 使用 Warpcast 或其他 Farcaster 客户端

2. **启用开发者模式**
   - 访问：https://farcaster.xyz/~/settings/developer-tools
   - 或在 Warpcast 设置中找到"开发者工具"
   - 开启"开发者模式"

3. **查看开发者工具栏**
   - 桌面客户端左侧会出现开发者工具栏
   - 提供以下功能：
     - 创建清单（Manifest）
     - 预览 Mini App
     - 审核清单
     - 查看分析数据

---

### 步骤 4：创建 Mini App 清单（Manifest）

清单文件包含你的 Mini App 的元数据。

#### 4.1 创建清单文件

在 `frontend/public/` 目录下创建 `miniapp-manifest.json`：

```json
{
  "version": "1.0.0",
  "name": "Lucky Match - 幸运消消乐",
  "shortName": "Lucky Match",
  "description": "基于 Base 链的 Web3 连线消除游戏，玩游戏赚取 USDC",
  "icon": "https://your-app.vercel.app/og-image.png",
  "splashImage": "https://your-app.vercel.app/splash.png",
  "homeUrl": "https://your-app.vercel.app",
  "imageUrl": "https://your-app.vercel.app/og-image.png",
  "buttonTitle": "开始游戏",
  "categories": ["games", "defi"],
  "author": {
    "name": "你的名字",
    "url": "https://warpcast.com/你的用户名"
  }
}
```

**注意**：将所有 URL 替换为你的实际 Vercel 部署 URL。

---

#### 4.2 在开发者工具中创建清单

1. 打开 Farcaster 客户端的开发者工具
2. 点击"创建清单"
3. 填写以下信息：
   - **名称**：Lucky Match - 幸运消消乐
   - **描述**：基于 Base 链的 Web3 连线消除游戏
   - **图标 URL**：`https://your-app.vercel.app/og-image.png`
   - **应用 URL**：`https://your-app.vercel.app`
   - **类别**：Games, DeFi
4. 保存清单

---

### 步骤 5：本地测试 Mini App

#### 5.1 使用 ngrok 或 Cloudflare Tunnel

```bash
# 启动开发服务器
cd frontend
npm run dev

# 新开终端，启动 tunnel
# 方案 1: ngrok
ngrok http 3000

# 方案 2: Cloudflare Tunnel
cloudflared tunnel --url http://localhost:3000
```

#### 5.2 在 Farcaster 中预览

1. 复制 tunnel 提供的公网 URL
2. 在 Farcaster 开发者工具中点击"预览 Mini App"
3. 输入你的应用 URL
4. 测试 Mini App 功能：
   - ✅ 加载屏幕是否正确消失
   - ✅ 钱包连接是否正常
   - ✅ 游戏功能是否正常
   - ✅ Farcaster 用户信息是否正确显示

---

### 步骤 6：部署到生产环境

#### 6.1 部署到 Vercel

参考 `FARCASTER_DEPLOYMENT_GUIDE.md` 完成 Vercel 部署。

#### 6.2 更新清单文件

将 `miniapp-manifest.json` 中的所有 URL 更新为你的 Vercel URL。

#### 6.3 创建 OG 图片和 Splash 图片

```bash
# OG 图片（社交分享）
# 尺寸：1200×630 像素
frontend/public/og-image.png

# Splash 图片（启动画面）
# 尺寸：1080×1920 像素（建议）
frontend/public/splash.png
```

你可以使用 `frontend/public/og-image.html` 作为模板制作这些图片。

---

### 步骤 7：提交 Mini App

#### 7.1 在开发者工具中审核

1. 在 Farcaster 开发者工具中点击"审核清单"
2. 确认所有信息正确
3. 测试所有功能

#### 7.2 发布 Mini App

1. 确认一切正常后，点击"发布"
2. 你的 Mini App 将在 Farcaster 平台上线
3. 用户可以通过搜索或分享链接访问

---

## 🎯 关键注意事项

### ⚠️ 必须调用 `ready()`

```typescript
// ❌ 错误：忘记调用 ready()
// 用户会看到无限加载屏幕

// ✅ 正确：在应用完全加载后调用
await sdk.actions.ready()
```

这是最常见的问题！确保在应用完全加载并准备显示后调用 `ready()`。

---

### 🔍 调试技巧

#### 检查是否在 Mini App 中运行

```typescript
import { isInFarcasterMiniApp } from '@/lib/farcaster-sdk'

if (isInFarcasterMiniApp()) {
  console.log('✅ 运行在 Farcaster Mini App 中')
} else {
  console.log('❌ 不在 Farcaster Mini App 中（可能是浏览器）')
}
```

#### 查看 SDK 日志

在浏览器控制台（F12）中查看 Farcaster SDK 的日志输出。

---

### 📱 移动端适配

Mini App 主要在移动设备上使用，确保：

- ✅ 触摸操作流畅
- ✅ 页面不会意外滚动
- ✅ 按钮足够大，容易点击
- ✅ 字体大小合适
- ✅ 布局响应式

你的应用已经做了这些优化，应该没问题！

---

### 🔐 安全考虑

- ✅ 环境变量不要暴露给客户端
- ✅ 私钥保存在服务器端
- ✅ 使用 HTTPS
- ✅ 验证 Farcaster 用户身份（如需要）

---

## 🧪 测试清单

### 本地测试
- [ ] 安装 `@farcaster/miniapp-sdk`
- [ ] 集成 SDK 到应用
- [ ] 调用 `sdk.actions.ready()`
- [ ] 使用 ngrok/Cloudflare Tunnel 获取公网 URL
- [ ] 在 Farcaster 开发者工具预览

### 功能测试
- [ ] 加载屏幕正确消失
- [ ] 钱包连接正常
- [ ] 游戏功能正常
- [ ] Farcaster 用户信息显示正确
- [ ] 移动端适配良好

### 部署测试
- [ ] 部署到 Vercel
- [ ] 更新清单文件 URL
- [ ] 创建 OG 图片和 Splash 图片
- [ ] 在生产环境测试
- [ ] 提交到 Farcaster

---

## 🚀 快速开始命令

```bash
# 1. 安装 SDK
cd frontend
npm install @farcaster/miniapp-sdk

# 2. 启动开发服务器
npm run dev

# 3. 新开终端，启动 tunnel
cloudflared tunnel --url http://localhost:3000

# 4. 在 Farcaster 开发者工具中预览
# 访问：https://farcaster.xyz/~/settings/developer-tools
```

---

## 📚 相关资源

- **Farcaster Mini App 文档**: https://miniapps.farcaster.xyz/
- **开发者工具**: https://farcaster.xyz/~/settings/developer-tools
- **Warpcast**: https://warpcast.com
- **本项目部署指南**: FARCASTER_DEPLOYMENT_GUIDE.md

---

## 🆘 常见问题

### Q: 为什么看到无限加载屏幕？

**A:** 最常见的原因是忘记调用 `sdk.actions.ready()`。确保在应用完全加载后调用。

---

### Q: 如何获取 Farcaster 用户信息？

**A:** 使用 `sdk.context` 获取用户信息：

```typescript
const context = await sdk.context
console.log('用户:', context.user)
```

---

### Q: Mini App 和 Frame 有什么区别？

**A:** 
- **Frame**: 静态卡片，显示在 Cast 中
- **Mini App**: 完整的交互式应用，可以嵌入 Farcaster 客户端

你的应用可以同时支持两者！

---

### Q: 如何在非 Farcaster 环境中测试？

**A:** 使用 `isInFarcasterMiniApp()` 检测环境，在普通浏览器中也能正常工作。

---

祝你成功将 Lucky Match 部署为 Farcaster Mini App！🎉

如有问题，随时问我！
