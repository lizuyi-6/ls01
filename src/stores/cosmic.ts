/**
 * Cosmic State Store - 星空主题状态管理
 * 虫洞守护者创建 - 重构应用架构
 *
 * ⚠️ 注意：此文件仅管理星空主题相关状态
 * Chat相关状态完全保留在 chat.ts 中，绝不修改
 */

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type {
  CosmicState,
  CosmicTheme,
  StarfieldParams,
} from '../types';

// ============================================
// 默认状态配置
// ============================================

const DEFAULT_STARFIELd_PARAMS: StarfieldParams = {
  density: 200,        // 星星数量
  speed: 0.5,         // 移动速度
  parallaxLayers: 3,  // 视差层数
};

const DEFAULT_STATE: Omit<CosmicState, 'setCosmicTheme' | 'setStarfieldParams' | 'setWarpSpeed' | 'toggleWarp'> = {
  cosmicTheme: 'nebula',
  starfieldParams: DEFAULT_STARFIELd_PARAMS,
  warpSpeed: false,
  isWarping: false,
};

// ============================================
// Cosmic Store 创建
// ============================================

interface CosmicStore extends CosmicState {
  // Actions
  setCosmicTheme: (theme: CosmicTheme) => void;
  setStarfieldParams: (params: Partial<StarfieldParams>) => void;
  setWarpSpeed: (enabled: boolean) => void;
  toggleWarp: () => void;
  startWarp: () => void;
  endWarp: () => void;
  resetToDefaults: () => void;
}

export const useCosmicStore = create<CosmicStore>()(
  persist(
    (set, get) => ({
      ...DEFAULT_STATE,

      // 设置星空主题
      setCosmicTheme: (theme) => {
        set({ cosmicTheme: theme });
        // 触发自定义事件，供非React代码监听
        if (typeof window !== 'undefined') {
          window.dispatchEvent(
            new CustomEvent('cosmic-theme-change', { detail: { theme } })
          );
        }
      },

      // 设置星空场参数
      setStarfieldParams: (params) => {
        set((state) => ({
          starfieldParams: { ...state.starfieldParams, ...params },
        }));
      },

      // 设置跃迁速度模式
      setWarpSpeed: (enabled) => {
        set({ warpSpeed: enabled });
      },

      // 切换跃迁模式
      toggleWarp: () => {
        set((state) => ({ warpSpeed: !state.warpSpeed }));
      },

      // 开始跃迁动画
      startWarp: () => {
        set({ isWarping: true, warpSpeed: true });
      },

      // 结束跃迁动画
      endWarp: () => {
        set({ isWarping: false, warpSpeed: false });
      },

      // 重置为默认设置
      resetToDefaults: () => {
        set(DEFAULT_STATE);
      },
    }),
    {
      name: 'cosmic-store', // localStorage key
      partialize: (state) => ({
        cosmicTheme: state.cosmicTheme,
        starfieldParams: state.starfieldParams,
        warpSpeed: state.warpSpeed,
      }),
    }
  )
);

// ============================================
// 便捷 Hook 导出
// ============================================

/**
 * 获取当前主题
 */
export const useCosmicTheme = () => useCosmicStore((state) => state.cosmicTheme);

/**
 * 获取星空参数
 */
export const useStarfieldParams = () => useCosmicStore((state) => state.starfieldParams);

/**
 * 获取跃迁状态
 */
export const useWarpState = () =>
  useCosmicStore((state) => ({
    warpSpeed: state.warpSpeed,
    isWarping: state.isWarping,
  }));

/**
 * 获取主题变更动作
 */
export const useCosmicActions = () =>
  useCosmicStore((state) => ({
    setCosmicTheme: state.setCosmicTheme,
    setStarfieldParams: state.setStarfieldParams,
    setWarpSpeed: state.setWarpSpeed,
    toggleWarp: state.toggleWarp,
    startWarp: state.startWarp,
    endWarp: state.endWarp,
    resetToDefaults: state.resetToDefaults,
  }));

// ============================================
// 主题工具函数
// ============================================

/**
 * 获取主题CSS变量
 */
export const getThemeCSSVariables = (theme: CosmicTheme): Record<string, string> => {
  const themes: Record<CosmicTheme, Record<string, string>> = {
    nebula: {
      '--cosmic-primary': '#6b4c9a',
      '--cosmic-secondary': '#2d5a9e',
      '--cosmic-accent': '#e879f9',
      '--cosmic-bg-gradient': 'radial-gradient(ellipse at 30% 20%, rgba(107, 76, 154, 0.4) 0%, transparent 50%)',
    },
    blackhole: {
      '--cosmic-primary': '#1a1a1a',
      '--cosmic-secondary': '#0a0a0a',
      '--cosmic-accent': '#ff6464',
      '--cosmic-bg-gradient': 'radial-gradient(circle at center, rgba(0,0,0,0.9) 0%, rgba(20,20,20,1) 100%)',
    },
    supernova: {
      '--cosmic-primary': '#ff9500',
      '--cosmic-secondary': '#ff5e3a',
      '--cosmic-accent': '#ffeb3b',
      '--cosmic-bg-gradient': 'radial-gradient(ellipse at 50% 50%, rgba(255, 149, 0, 0.3) 0%, transparent 70%)',
    },
  };

  return themes[theme] || themes.nebula;
};

/**
 * 应用主题到DOM
 */
export const applyThemeToDOM = (theme: CosmicTheme): void => {
  if (typeof document === 'undefined') return;

  const variables = getThemeCSSVariables(theme);
  const root = document.documentElement;

  Object.entries(variables).forEach(([key, value]) => {
    root.style.setProperty(key, value);
  });

  root.setAttribute('data-cosmic-theme', theme);
};
