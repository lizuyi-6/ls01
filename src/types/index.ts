/**
 * Cosmic Theme 类型定义
 * 虫洞守护者创建 - 重构应用架构
 */

// ============================================
// 星空主题相关类型
// ============================================

export type CosmicTheme = 'nebula' | 'blackhole' | 'supernova';

export interface StarfieldParams {
  /** 星星密度 */
  density: number;
  /** 移动速度 */
  speed: number;
  /** 视差层数 */
  parallaxLayers: number;
}

export interface CosmicState {
  /** 当前星空主题 */
  cosmicTheme: CosmicTheme;
  /** 星空场参数 */
  starfieldParams: StarfieldParams;
  /** 跃迁模式开关 */
  warpSpeed: boolean;
  /** 是否正在跃迁 */
  isWarping: boolean;
}

// ============================================
// 导航相关类型
// ============================================

export interface NavItem {
  /** 路由路径 */
  path: string;
  /** 显示名称 */
  label: string;
  /** 图标（emoji或组件名） */
  icon: string;
  /** 描述 */
  description?: string;
  /** 是否保留原页面（chat页面） */
  isPreserved?: boolean;
}

// ============================================
// 路由相关类型
// ============================================

export interface RouteConfig {
  /** 路由路径 */
  path: string;
  /** 页面组件 */
  component: React.ComponentType;
  /** 布局组件 */
  layout?: React.ComponentType<{ children: React.ReactNode }>;
  /** 页面标题 */
  title: string;
  /** 是否需要星空主题 */
  useCosmicTheme: boolean;
  /** 是否保留原页面（chat页面）⚠️ 重要 */
  isPreserved: boolean;
}

// ============================================
// 页面属性类型
// ============================================

export interface CosmicPageProps {
  /** 当前主题 */
  theme?: CosmicTheme;
  /** 是否处于跃迁状态 */
  isWarping?: boolean;
}

// ============================================
// 布局属性类型
// ============================================

export interface CosmicLayoutProps {
  children: React.ReactNode;
  /** 是否显示星空背景 */
  showStarfield?: boolean;
  /** 是否显示导航 */
  showNavigation?: boolean;
  /** 自定义导航项 */
  customNavItems?: NavItem[];
}

// ============================================
// 动画类型
// ============================================

export type AnimationType = 'fade' | 'slide' | 'warp' | 'none';

export interface TransitionConfig {
  type: AnimationType;
  duration: number;
  easing: string;
}

// ============================================
// ⚠️ Chat页面相关类型（完全保留不变）
// ============================================

// 注意：以下类型仅为引用，实际chat状态完全保留在 stores/chat.ts 中
// 重构过程中绝不修改这些类型

export interface ChatState {
  // 此接口仅为占位，实际chat状态完全保留
  // 详见 stores/chat.ts（⚠️ 保留文件 - 勿修改）
  _preserved: true;
}
