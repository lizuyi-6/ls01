/**
 * Router Configuration - 路由配置
 * 虫洞守护者创建 - 重构应用架构
 *
 * ⚠️ 重要提示：
 * - /chat 路由及其组件完全保留，不做任何修改
 * - 所有新路由使用 CosmicLayout
 * - Chat 页面使用 ChatLayout（保留原布局）
 */

import React, { lazy, Suspense } from 'react';
import type { RouteConfig, NavItem } from '../types';

// ============================================
// 布局组件
// ============================================

// CosmicLayout - 新星空主题布局（用于新页面）
const CosmicLayout = lazy(() => import('../layouts/CosmicLayout/CosmicLayout'));

// ChatLayout - ⚠️ 保留原布局（用于chat页面）
// 注意：此布局完全保留，不做任何修改
const ChatLayout = lazy(() => import('../layouts/ChatLayout/ChatLayout'));

// ============================================
// 页面组件 - 新重构页面
// ============================================

// Big Bang - 新首页
const HomePage = lazy(() => import('../pages/Home/HomePage'));

// Nebula - 星云探索页
const ExplorePage = lazy(() => import('../pages/Explore/ExplorePage'));

// Orbit - 行星轨道功能页
const OrbitPage = lazy(() => import('../pages/Orbit/OrbitPage'));

// Warp - 跃迁过渡页
const WarpPage = lazy(() => import('../pages/Warp/WarpPage'));

// Event Horizon - 设置页
const SettingsPage = lazy(() => import('../pages/Settings/SettingsPage'));

// ============================================
// ⚠️ Chat页面 - 完全保留不变
// ============================================

// Wormhole - 保留原聊天页面 ⚠️ 完全不变
// 注意：此页面完全保留，不做任何修改
const ChatPage = lazy(() => import('../pages/Chat/ChatPage'));

// ============================================
// Loading 组件
// ============================================

const PageLoading: React.FC = () => (
  <div style={{
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100vh',
    background: '#0a0a0f',
    color: '#a8d8ff',
  }}>
    <div>
      <div style={{ fontSize: '2rem', textAlign: 'center', marginBottom: '1rem' }}>🌌</div>
      <div>正在加载宇宙...</div>
    </div>
  </div>
);

// ============================================
// 路由配置
// ============================================

export const routes: RouteConfig[] = [
  // Big Bang - 新首页
  {
    path: '/',
    component: HomePage,
    layout: CosmicLayout,
    title: 'Big Bang - 宇宙起源',
    useCosmicTheme: true,
    isPreserved: false,
  },

  // Nebula - 星云探索页
  {
    path: '/explore',
    component: ExplorePage,
    layout: CosmicLayout,
    title: 'Nebula - 星云探索',
    useCosmicTheme: true,
    isPreserved: false,
  },

  // Orbit - 行星轨道功能页
  {
    path: '/orbit',
    component: OrbitPage,
    layout: CosmicLayout,
    title: 'Orbit - 行星轨道',
    useCosmicTheme: true,
    isPreserved: false,
  },

  // Warp - 跃迁过渡页
  {
    path: '/warp',
    component: WarpPage,
    layout: CosmicLayout,
    title: 'Warp - 跃迁空间',
    useCosmicTheme: true,
    isPreserved: false,
  },

  // ⚠️ Wormhole - 保留原聊天页面 - 完全不变
  {
    path: '/chat',
    component: ChatPage,
    layout: ChatLayout,
    title: 'Wormhole - 虫洞通讯',
    useCosmicTheme: false,  // Chat页面不使用星空主题
    isPreserved: true,      // ⚠️ 标记为保留页面
  },

  // Event Horizon - 设置页
  {
    path: '/settings',
    component: SettingsPage,
    layout: CosmicLayout,
    title: 'Event Horizon - 事件视界',
    useCosmicTheme: true,
    isPreserved: false,
  },
];

// ============================================
// 导航配置
// ============================================

export const navItems: NavItem[] = [
  {
    path: '/',
    label: 'Big Bang',
    icon: '🌌',
    description: '宇宙起源 - 首页',
  },
  {
    path: '/explore',
    label: 'Nebula',
    icon: '✨',
    description: '星云探索',
  },
  {
    path: '/orbit',
    label: 'Orbit',
    icon: '🪐',
    description: '行星轨道',
  },
  {
    path: '/warp',
    label: 'Warp',
    icon: '🚀',
    description: '跃迁空间',
  },
  {
    path: '/chat',
    label: 'Wormhole',
    icon: '💬',
    description: '虫洞通讯',
    isPreserved: true, // ⚠️ 标记为保留页面
  },
  {
    path: '/settings',
    label: 'Event Horizon',
    icon: '⚙️',
    description: '事件视界设置',
  },
];

// ============================================
// 路由工具函数
// ============================================

/**
 * 根据路径获取路由配置
 */
export const getRouteByPath = (path: string): RouteConfig | undefined => {
  return routes.find((route) => route.path === path);
};

/**
 * 检查是否为保留页面（chat页面）
 */
export const isPreservedPage = (path: string): boolean => {
  const route = getRouteByPath(path);
  return route?.isPreserved ?? false;
};

/**
 * 获取页面标题
 */
export const getPageTitle = (path: string): string => {
  const route = getRouteByPath(path);
  return route?.title ?? 'Cosmic UI';
};

export default routes;
