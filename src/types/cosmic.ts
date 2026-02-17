/**
 * 宇宙主题类型定义
 * @module types/cosmic
 */

/** 宇宙主题类型 */
export type CosmicTheme = 'nebula' | 'blackhole' | 'supernova';

/** 星空参数 */
export interface StarfieldParams {
  /** 星星密度 */
  density: number;
  /** 移动速度 */
  speed: number;
  /** 视差层数 */
  parallaxLayers: number;
}

/** 宇宙状态 */
export interface CosmicState {
  /** 当前主题 */
  cosmicTheme: CosmicTheme;
  /** 星空参数 */
  starfieldParams: StarfieldParams;
  /** 跃迁模式开关 */
  warpSpeed: boolean;
  /** 导航状态 */
  navigation: NavigationState;
}

/** 导航状态 */
export interface NavigationState {
  /** 当前激活的路由 */
  currentRoute: string;
  /** 是否展开 */
  isExpanded: boolean;
  /** 悬停的菜单项 */
  hoveredItem: string | null;
}

/** 路由配置 */
export interface RouteConfig {
  /** 路径 */
  path: string;
  /** 页面组件 */
  component: React.ComponentType;
  /** 页面标题 */
  title: string;
  /** 图标 */
  icon?: string;
  /** 是否在导航中显示 */
  showInNav?: boolean;
  /** 布局类型 */
  layout: 'cosmic' | 'chat';
}

/** 行星数据 */
export interface Planet {
  /** 唯一ID */
  id: string;
  /** 名称 */
  name: string;
  /** 描述 */
  description: string;
  /** 颜色 */
  color: string;
  /** 大小 */
  size: number;
  /** 轨道半径 */
  orbitRadius: number;
  /** 公转速度 */
  orbitSpeed: number;
  /** 是否有环 */
  hasRings?: boolean;
}

/** 星云数据 */
export interface Nebula {
  /** 唯一ID */
  id: string;
  /** 名称 */
  name: string;
  /** 描述 */
  description: string;
  /** 颜色主题 */
  colorTheme: string;
  /** 亮度 */
  brightness: number;
  /** 大小 */
  size: 'small' | 'medium' | 'large';
}

/** 跃迁状态 */
export interface WarpState {
  /** 是否激活 */
  isActive: boolean;
  /** 目标路径 */
  targetPath: string;
  /** 进度 0-100 */
  progress: number;
  /** 速度级别 */
  speedLevel: 1 | 2 | 3 | 4 | 5;
}

/** 设置项 */
export interface CosmicSettings {
  /** 主题 */
  theme: CosmicTheme;
  /** 星空密度 */
  starDensity: 'low' | 'medium' | 'high';
  /** 动画质量 */
  animationQuality: 'low' | 'medium' | 'high';
  /** 音效开关 */
  soundEnabled: boolean;
  /** 减少动画 */
  reducedMotion: boolean;
}
