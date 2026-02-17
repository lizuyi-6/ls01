import React, { useCallback, useRef, useState, useEffect } from 'react';
import './StarButton.css';

export interface Particle {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
  type: 'burst' | 'trail' | 'hover';
}

export interface StarButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
  loading?: boolean;
  particleIntensity?: 'low' | 'medium' | 'high';
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  className?: string;
  style?: React.CSSProperties;
}

let particleId = 0;

export const StarButton: React.FC<StarButtonProps> = ({
  children,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  loading = false,
  particleIntensity = 'medium',
  onClick,
  className = '',
  style = {},
}) => {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const animationRef = useRef<number>(0);
  const mouseRef = useRef({ x: 0, y: 0, isOver: false });
  const lastTrailTime = useRef(0);

  const intensityMultiplier = useMemo(() => {
    switch (particleIntensity) {
      case 'low':
        return 0.5;
      case 'high':
        return 1.5;
      default:
        return 1;
    }
  }, [particleIntensity]);

  // 创建爆发粒子
  const createBurstParticles = useCallback(
    (x: number, y: number, count: number) => {
      const colors = ['#ffffff', '#ffe9a8', '#a8d8ff', '#ffd1e8'];
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + Math.random() * 0.5;
        const speed = 2 + Math.random() * 4;
        particlesRef.current.push({
          id: particleId++,
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 0,
          maxLife: 30 + Math.random() * 20,
          size: 1 + Math.random() * 3,
          color: colors[Math.floor(Math.random() * colors.length)],
          type: 'burst',
        });
      }
    },
    []
  );

  // 创建拖尾粒子
  const createTrailParticle = useCallback((x: number, y: number) => {
    const colors = ['#a8d8ff', '#ffe9a8', '#ffffff'];
    particlesRef.current.push({
      id: particleId++,
      x: x + (Math.random() - 0.5) * 20,
      y: y + (Math.random() - 0.5) * 20,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      life: 0,
      maxLife: 20 + Math.random() * 15,
      size: 1 + Math.random() * 2,
      color: colors[Math.floor(Math.random() * colors.length)],
      type: 'trail',
    });
  }, []);

  // 创建悬停粒子
  const createHoverParticle = useCallback((x: number, y: number) => {
    if (Math.random() > 0.3) return;
    particlesRef.current.push({
      id: particleId++,
      x,
      y,
      vx: (Math.random() - 0.5) * 2,
      vy: -1 - Math.random() * 2,
      life: 0,
      maxLife: 30 + Math.random() * 20,
      size: 1 + Math.random() * 2,
      color: '#ffe9a8',
      type: 'hover',
    });
  }, []);

  // 动画循环
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const now = Date.now();

      // 悬停时生成拖尾粒子
      if (mouseRef.current.isOver) {
        if (now - lastTrailTime.current > 50 / intensityMultiplier) {
          createTrailParticle(mouseRef.current.x, mouseRef.current.y);
          lastTrailTime.current = now;
        }
        createHoverParticle(
          mouseRef.current.x + (Math.random() - 0.5) * 100,
          mouseRef.current.y + (Math.random() - 0.5) * 40
        );
      }

      // 更新和绘制粒子
      particlesRef.current = particlesRef.current.filter((particle) => {
        particle.life++;
        particle.x += particle.vx;
        particle.y += particle.vy;

        // 阻力
        particle.vx *= 0.98;
        particle.vy *= 0.98;

        // 重力效果（向黑洞中心吸引）
        if (particle.type === 'burst') {
          const dx = canvas.width / 2 - particle.x;
          const dy = canvas.height / 2 - particle.y;
          particle.vx += dx * 0.001;
          particle.vy += dy * 0.001;
        }

        if (particle.life >= particle.maxLife) {
          return false;
        }

        const lifeRatio = particle.life / particle.maxLife;
        const opacity = 1 - lifeRatio;
        const size = particle.size * (1 - lifeRatio * 0.5);

        ctx.beginPath();
        ctx.arc(particle.x, particle.y, size, 0, Math.PI * 2);
        ctx.fillStyle = particle.color;
        ctx.globalAlpha = opacity;
        ctx.fill();
        ctx.globalAlpha = 1;

        return true;
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => cancelAnimationFrame(animationRef.current);
  }, [createTrailParticle, createHoverParticle, intensityMultiplier]);

  // 处理鼠标事件
  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseRef.current = {
      x: (e.clientX - rect.left) * window.devicePixelRatio,
      y: (e.clientY - rect.top) * window.devicePixelRatio,
      isOver: true,
    };
  };

  const handleMouseLeave = () => {
    mouseRef.current.isOver = false;
  };

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) * window.devicePixelRatio;
    const y = (e.clientY - rect.top) * window.devicePixelRatio;

    createBurstParticles(x, y, Math.floor(15 * intensityMultiplier));
    onClick?.(e);
  };

  const sizeClasses = {
    small: 'star-button--small',
    medium: 'star-button--medium',
    large: 'star-button--large',
  };

  const variantClasses = {
    primary: 'star-button--primary',
    secondary: 'star-button--secondary',
    ghost: 'star-button--ghost',
  };

  return (
    <button
      ref={buttonRef}
      className={`star-button ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      disabled={disabled || loading}
      onClick={handleClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={style}
    >
      <canvas
        ref={canvasRef}
        className="star-button__particle-canvas"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
        }}
      />
      <span className={`star-button__content ${loading ? 'star-button__content--loading' : ''}`}>
        {loading && (
          <span className="star-button__spinner">
            <svg viewBox="0 0 24 24" fill="none">
              <circle
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="2"
                strokeDasharray="31.42"
                strokeDashoffset="31.42"
              >
                <animate
                  attributeName="stroke-dashoffset"
                  from="31.42"
                  to="0"
                  dur="1.5s"
                  repeatCount="indefinite"
                />
                <animateTransform
                  attributeName="transform"
                  type="rotate"
                  from="0 12 12"
                  to="360 12 12"
                  dur="1.5s"
                  repeatCount="indefinite"
                />
              </circle>
            </svg>
          </span>
        )}
        {children}
      </span>
    </button>
  );
};

export default StarButton;
