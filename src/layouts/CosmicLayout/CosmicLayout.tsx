/**
 * CosmicLayout - 星空主题布局
 * 虫洞守护者创建 - 重构应用架构
 *
 * 此布局用于所有新重构的页面（除chat页面外）
 * 包含星空导航、星云背景、视差效果
 */

import React, { useEffect, useState, useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import type { CosmicLayoutProps } from '../../types';
import { useCosmicTheme, applyThemeToDOM, navItems } from '../../stores/cosmic';
import StarfieldBackground from './StarfieldBackground';
import './CosmicLayout.css';

const CosmicLayout: React.FC<CosmicLayoutProps> = ({
  children,
  showStarfield = true,
  showNavigation = true,
  customNavItems,
}) => {
  const location = useLocation();
  const navigate = useNavigate();
  const currentTheme = useCosmicTheme();
  const [isNavExpanded, setIsNavExpanded] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const navigationItems = customNavItems || navItems;
  const currentPath = location.pathname;

  // 应用主题到DOM
  useEffect(() => {
    applyThemeToDOM(currentTheme);
  }, [currentTheme]);

  // 处理导航跳转
  const handleNavigation = useCallback((path: string) => {
    if (path === currentPath) return;

    setIsTransitioning(true);

    // 添加跃迁效果延迟
    setTimeout(() => {
      navigate(path);
      setIsTransitioning(false);
      setIsNavExpanded(false);
    }, 300);
  }, [currentPath, navigate]);

  // 判断导航项是否激活
  const isActive = useCallback((path: string) => {
    if (path === '/') {
      return currentPath === '/';
    }
    return currentPath.startsWith(path);
  }, [currentPath]);

  return (
    <div className={`cosmic-layout cosmic-layout--${currentTheme}`}>
      {/* 星空背景 */}
      {showStarfield && (
        <StarfieldBackground
          className={isTransitioning ? 'warp-active' : ''}
        />
      )}

      {/* 星云覆盖层 */}
      <div className="cosmic-nebula-overlay" />

      {/* 侧边导航 */}
      {showNavigation && (
        <nav
          className={`cosmic-nav ${isNavExpanded ? 'expanded' : ''}`}
          onMouseEnter={() => setIsNavExpanded(true)}
          onMouseLeave={() => setIsNavExpanded(false)}
        >
          {/* 导航头部 */}
          <div className="cosmic-nav__header">
            <div className="cosmic-nav__logo">🌌</div>
            {isNavExpanded && (
              <div className="cosmic-nav__title">Cosmic</div>
            )}
          </div>

          {/* 导航项 */}
          <ul className="cosmic-nav__items">
            {navigationItems.map((item) => (
              <li
                key={item.path}
                className={`cosmic-nav__item ${
                  isActive(item.path) ? 'active' : ''
                } ${item.isPreserved ? 'preserved' : ''}`}
                onClick={() => handleNavigation(item.path)}
              >
                <span className="cosmic-nav__icon">{item.icon}</span>
                {isNavExpanded && (
                  <div className="cosmic-nav__content">
                    <div className="cosmic-nav__label">{item.label}</div>
                    {item.description && (
                      <div className="cosmic-nav__desc">{item.description}</div>
                    )}
                  </div>
                )}
                {/* 保留页面标识 */}
                {item.isPreserved && isNavExpanded && (
                  <span className="cosmic-nav__badge">保留</span>
                )}
              </li>
            ))}
          </ul>

          {/* 主题切换器 */}
          {isNavExpanded && (
            <div className="cosmic-nav__footer">
              <ThemeSwitcher />
            </div>
          )}
        </nav>
      )}

      {/* 主内容区域 */}
      <main className={`cosmic-main ${isTransitioning ? 'warping' : ''}`}>
        {children}
      </main>

      {/* 跃迁过渡效果 */}
      <WarpTransition active={isTransitioning} />
    </div>
  );
};

// ============================================
// 子组件
// ============================================

/**
 * 主题切换器
 */
const ThemeSwitcher: React.FC = () => {
  const { setCosmicTheme } = useCosmicActions();
  const currentTheme = useCosmicTheme();

  const themes: { value: 'nebula' | 'blackhole' | 'supernova'; label: string; icon: string }[] = [
    { value: 'nebula', label: '星云', icon: '✨' },
    { value: 'blackhole', label: '黑洞', icon: '🕳️' },
    { value: 'supernova', label: '超新星', icon: '💥' },
  ];

  return (
    <div className="theme-switcher">
      <div className="theme-switcher__label">当前主题</div>
      <div className="theme-switcher__options">
        {themes.map((theme) => (
          <button
            key={theme.value}
            className={`theme-switcher__btn ${currentTheme === theme.value ? 'active' : ''}`}
            onClick={() => setCosmicTheme(theme.value)}
          >
            <span>{theme.icon}</span>
            <span>{theme.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

/**
 * 跃迁过渡效果
 */
interface WarpTransitionProps {
  active: boolean;
}

const WarpTransition: React.FC<WarpTransitionProps> = ({ active }) => {
  return (
    <div className={`warp-transition ${active ? 'active' : ''}`}>
      <div className="warp-transition__effect">
        <div className="warp-lines">
          {Array.from({ length: 20 }).map((_, i) => (
            <div
              key={i}
              className="warp-line"
              style={{
                animationDelay: `${i * 0.05}s`,
                transform: `rotate(${i * 18}deg)`,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default CosmicLayout;
