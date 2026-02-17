import React, { useRef, useEffect, useState, useCallback } from 'react';
import './OrbitMenu.css';

export interface OrbitMenuItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  color?: string;
  onClick?: () => void;
  disabled?: boolean;
}

export interface OrbitMenuProps {
  items: OrbitMenuItem[];
  centralButton?: React.ReactNode;
  centralLabel?: string;
  orbitRadius?: number;
  orbitLevels?: number;
  orbitDirection?: 'clockwise' | 'counter-clockwise';
  rotationSpeed?: number;
  autoRotate?: boolean;
  defaultOpen?: boolean;
  animationDuration?: number;
  className?: string;
  onOpenChange?: (isOpen: boolean) => void;
  onItemClick?: (item: OrbitMenuItem) => void;
}

export const OrbitMenu: React.FC<OrbitMenuProps> = ({
  items,
  centralButton,
  centralLabel = 'Menu',
  orbitRadius = 150,
  orbitLevels = 1,
  orbitDirection = 'clockwise',
  rotationSpeed = 0.5,
  autoRotate = false,
  defaultOpen = false,
  animationDuration = 500,
  className = '',
  onOpenChange,
  onItemClick,
}) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const [rotation, setRotation] = useState(0);
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const animationRef = useRef<number>();
  const containerRef = useRef<HTMLDivElement>(null);

  const isClockwise = orbitDirection === 'clockwise';

  // 组织轨道层级
  const organizeOrbits = useCallback(() => {
    const orbits: OrbitMenuItem[][] = [];
    const itemsPerOrbit = Math.ceil(items.length / orbitLevels);

    for (let i = 0; i < orbitLevels; i++) {
      const startIndex = i * itemsPerOrbit;
      const endIndex = Math.min(startIndex + itemsPerOrbit, items.length);
      orbits.push(items.slice(startIndex, endIndex));
    }

    return orbits;
  }, [items, orbitLevels]);

  const orbits = organizeOrbits();

  // 自动旋转动画
  useEffect(() => {
    if (!autoRotate || !isOpen) return;

    const animate = () => {
      setRotation((prev) => {
        const newRotation = prev + (isClockwise ? rotationSpeed : -rotationSpeed);
        return newRotation >= 360 ? newRotation - 360 : newRotation;
      });
      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [autoRotate, isOpen, rotationSpeed, isClockwise]);

  // 切换菜单状态
  const toggleMenu = useCallback(() => {
    setIsOpen((prev) => {
      const newState = !prev;
      onOpenChange?.(newState);
      return newState;
    });
  }, [onOpenChange]);

  // 处理菜单项点击
  const handleItemClick = useCallback((item: OrbitMenuItem) => {
    if (item.disabled) return;

    item.onClick?.();
    onItemClick?.(item);

    // 点击后关闭菜单（可选）
    // setIsOpen(false);
    // onOpenChange?.(false);
  }, [onItemClick]);

  // 计算轨道项位置
  const getOrbitPosition = (
    orbitIndex: number,
    itemIndex: number,
    totalItemsInOrbit: number
  ) => {
    const currentRadius = orbitRadius * (1 + orbitIndex * 0.5);
    const angleStep = (2 * Math.PI) / totalItemsInOrbit;
    const baseAngle = itemIndex * angleStep;
    const rotationRad = (rotation * Math.PI) / 180;
    const finalAngle = isClockwise
      ? baseAngle + rotationRad
      : baseAngle - rotationRad;

    const x = Math.cos(finalAngle) * currentRadius;
    const y = Math.sin(finalAngle) * currentRadius;

    return { x, y, angle: finalAngle };
  };

  return (
    <div
      ref={containerRef}
      className={`orbit-menu ${isOpen ? 'orbit-menu--open' : ''} ${className}`}
      style={{
        '--orbit-radius': `${orbitRadius}px`,
        '--animation-duration': `${animationDuration}ms`,
      } as React.CSSProperties}
    >
      {/* 中央控制按钮 */}
      <button
        className="orbit-menu__central"
        onClick={toggleMenu}
        aria-expanded={isOpen}
        aria-label={isOpen ? '关闭菜单' : '打开菜单'}
      >
        {centralButton || (
          <>
            <span className="orbit-menu__central-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="3" />
                <ellipse cx="12" cy="12" rx="8" ry="3" transform="rotate(0 12 12)" />
                <ellipse cx="12" cy="12" rx="8" ry="3" transform="rotate(60 12 12)" />
                <ellipse cx="12" cy="12" rx="8" ry="3" transform="rotate(120 12 12)" />
              </svg>
            </span>
            <span className="orbit-menu__central-label">{centralLabel}</span>
          </>
        )}
      </button>

      {/* 轨道容器 */}
      <div className="orbit-menu__orbits">
        {orbits.map((orbitItems, orbitIndex) => (
          <div
            key={orbitIndex}
            className="orbit-menu__orbit-ring"
            style={{
              '--orbit-level': orbitIndex + 1,
              '--items-count': orbitItems.length,
            } as React.CSSProperties}
          >
            {/* 轨道光环 */}
            <div className="orbit-menu__orbit-visual" />

            {/* 轨道项 */}
            {orbitItems.map((item, itemIndex) => {
              const position = getOrbitPosition(
                orbitIndex,
                itemIndex,
                orbitItems.length
              );
              const isHovered = hoveredItem === item.id;

              return (
                <button
                  key={item.id}
                  className={`orbit-menu__item ${isHovered ? 'orbit-menu__item--hovered' : ''} ${item.disabled ? 'orbit-menu__item--disabled' : ''}`}
                  style={{
                    '--item-x': `${position.x}px`,
                    '--item-y': `${position.y}px`,
                    '--item-angle': `${position.angle}rad`,
                    '--item-color': item.color || 'var(--nebula-purple)',
                  } as React.CSSProperties}
                  onClick={() => handleItemClick(item)}
                  onMouseEnter={() => setHoveredItem(item.id)}
                  onMouseLeave={() => setHoveredItem(null)}
                  disabled={item.disabled}
                  aria-label={item.label}
                >
                  <span className="orbit-menu__item-planet">
                    {item.icon || (
                      <svg viewBox="0 0 24 24" fill="currentColor">
                        <circle cx="12" cy="12" r="8" />
                        <ellipse cx="12" cy="12" rx="12" ry="4" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.5" transform="rotate(-20 12 12)" />
                      </svg>
                    )}
                  </span>
                  <span className="orbit-menu__item-label">{item.label}</span>

                  {/* 行星环效果 */}
                  <span className="orbit-menu__item-ring" />
                </button>
              );
            })}
          </div>
        ))}
      </div>

      {/* 背景遮罩 */}
      <div
        className="orbit-menu__backdrop"
        onClick={() => {
          setIsOpen(false);
          onOpenChange?.(false);
        }}
        aria-hidden="true"
      />
    </div>
  );
};

export default OrbitMenu;
