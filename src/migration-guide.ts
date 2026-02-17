/**
 * 迁移指南
 * 虫洞守护者创建 - 重构应用架构
 *
 * 本文件详细说明如何从旧架构迁移到新架构
 * 特别强调chat页面的保留策略
 */

import { routes, navItems } from './router/routes';
import { useCosmicStore, useCosmicTheme } from './stores/cosmic';

// ============================================
// 迁移指南概述
// ============================================

/**
 * ## 迁移步骤
 *
 * ### 阶段1: 准备 (已完成)
 * - ✅ 创建新目录结构
 * - ✅ 实现 CosmicLayout
 * - ✅ 保留 ChatLayout (⚠️ 不做任何修改)
 * - ✅ 配置路由
 * - ✅ 创建状态管理
 *
 * ### 阶段2: 页面迁移 (进行中)
 * - 🔄 Big Bang (首页) - 新页面
 * - 🔄 Nebula (探索页) - 新页面
 * - 🔄 Orbit (功能页) - 新页面
 * - 🔄 Warp (跃迁页) - 新页面
 * - 🔄 Event Horizon (设置页) - 新页面
 * - ⏸️ Wormhole (chat页) - ⚠️ 完全保留，不做任何修改
 *
 * ### 阶段3: 整合测试
 * - 全功能测试
 * - Chat页面专项验证
 * - 性能优化
 */

// ============================================
// Chat页面保护策略
// ============================================

/**
 * ## ⚠️ Chat页面保护策略 (最重要)
 *
 * ### 1. 物理隔离
 * - ChatLayout 位于 `src/layouts/ChatLayout/`
 * - ChatPage 位于 `src/pages/Chat/`
 * - 标记为 ⚠️ 保留文件
 *
 * ### 2. 状态隔离
 * - Chat状态存储于 `src/stores/chat.ts`
 * - 完全独立，不与 CosmicStore 交互
 * - 原有状态管理逻辑完全保留
 *
 * ### 3. 路由保护
 * - `/chat` 路由使用 ChatLayout
 * - useCosmicTheme = false
 * - isPreserved = true
 *
 * ### 4. 代码审查检查点
 * - 每次提交前检查是否意外修改了 Chat 相关文件
 * - 使用以下命令检查：
 *   ```bash
 *   git diff --name-only | grep -E "(ChatLayout|ChatPage|chat\.ts)"
 *   ```
 */

// ============================================
// 新路由使用示例
// ============================================

/**
 * ## 路由使用示例
 *
 * ### 新页面（使用 CosmicLayout）
 * ```tsx
 * // 新页面自动使用 CosmicLayout
 * import { routes } from './router/routes';
 *
 * function App() {
 *   return (
 *     <Router>
 *       <Routes>
 *         {routes.map(route => (
 *           <Route
 *             key={route.path}
 *             path={route.path}
 *             element={
 *               <route.layout>
 *                 <route.component />
 *               </route.layout>
 *             }
 *           />
 *         ))}
 *       </Routes>
 *     </Router>
 *   );
 * }
 * ```
 *
 * ### Chat页面（保留 ChatLayout）
 * ```tsx
 * // Chat 页面继续使用 ChatLayout
 * // 完全保留原有结构，不做任何修改
 * ```
 */

// ============================================
// 状态管理使用示例
// ============================================

/**
 * ## 状态管理使用示例
 *
 * ### Cosmic 状态（新）
 * ```tsx
 * import {
 *   useCosmicTheme,
 *   useCosmicActions,
 *   useStarfieldParams,
 *   useWarpState,
 * } from './stores/cosmic';
 *
 * function MyComponent() {
 *   const theme = useCosmicTheme();
 *   const { setCosmicTheme, toggleWarp } = useCosmicActions();
 *   const params = useStarfieldParams();
 *   const { isWarping } = useWarpState();
 *
 *   return (...);
 * }
 * ```
 *
 * ### Chat 状态（保留）
 * ```tsx
 * // Chat 状态完全保留，使用原有 hooks
 * import { useChatState, useChatActions } from './stores/chat';
 *
 * function ChatComponent() {
 *   // 原有逻辑完全保留
 *   const chatState = useChatState();
 *   const actions = useChatActions();
 *
 *   return (...);
 * }
 * ```
 */

// ============================================
// 导出
// ============================================

export {
  routes,
  navItems,
  useCosmicStore,
  useCosmicTheme,
};

// 默认导出
export default {
  routes,
  navItems,
  useCosmicStore,
};
