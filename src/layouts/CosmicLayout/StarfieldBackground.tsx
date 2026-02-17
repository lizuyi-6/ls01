/**
 * StarfieldBackground - 星空背景组件
 * 虫洞守护者创建 - 重构应用架构
 */

import React, { useRef, useEffect, useCallback } from 'react';
import './StarfieldBackground.css';

interface Star {
  x: number;
  y: number;
  size: number;
  opacity: number;
  speed: number;
  twinklePhase: number;
}

interface StarfieldBackgroundProps {
  className?: string;
  starCount?: number;
  warpMode?: boolean;
}

const StarfieldBackground: React.FC<StarfieldBackgroundProps> = ({
  className = '',
  starCount = 150,
  warpMode = false,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const starsRef = useRef<Star[]>([]);
  const animationRef = useRef<number>(0);
  const mouseRef = useRef({ x: 0, y: 0 });

  // 初始化星星
  const initStars = useCallback(
    (width: number, height: number) => {
      const stars: Star[] = [];
      for (let i = 0; i < starCount; i++) {
        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          size: Math.random() * 1.5 + 0.5,
          opacity: Math.random() * 0.5 + 0.3,
          speed: Math.random() * 0.5 + 0.1,
          twinklePhase: Math.random() * Math.PI * 2,
        });
      }
      starsRef.current = stars;
    },
    [starCount]
  );

  // 绘制帧
  const draw = useCallback(
    (ctx: CanvasRenderingContext2D, width: number, height: number, time: number) => {
      // 清除画布
      ctx.clearRect(0, 0, width, height);

      // 计算鼠标偏移（视差效果）
      const parallaxX = (mouseRef.current.x - width / 2) / width;
      const parallaxY = (mouseRef.current.y - height / 2) / height;

      // 绘制星星
      starsRef.current.forEach((star) => {
        // 跃迁模式下的拉伸效果
        let drawX = star.x;
        let drawY = star.y;
        let drawSize = star.size;

        if (warpMode) {
          // 向中心聚集的跃迁效果
          const centerX = width / 2;
          const centerY = height / 2;
          const dx = centerX - star.x;
          const dy = centerY - star.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          drawX = star.x + (dx / dist) * 50;
          drawY = star.y + (dy / dist) * 50;
          drawSize = star.size * 3;
        } else {
          // 正常视差效果
          drawX = star.x - parallaxX * star.speed * 30;
          drawY = star.y - parallaxY * star.speed * 30;
        }

        // 闪烁效果
        const twinkle = Math.sin(time * 0.001 + star.twinklePhase) * 0.3 + 0.7;
        const finalOpacity = star.opacity * twinkle;

        // 绘制星星
        ctx.beginPath();
        ctx.arc(drawX, drawY, drawSize, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${finalOpacity})`;
        ctx.fill();

        // 大星星添加光晕
        if (star.size > 1 && !warpMode) {
          ctx.beginPath();
          ctx.arc(drawX, drawY, drawSize * 2, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(168, 216, 255, ${finalOpacity * 0.3})`;
          ctx.fill();
        }
      });

      // 跃迁模式下的中心光效
      if (warpMode) {
        const gradient = ctx.createRadialGradient(
          width / 2,
          height / 2,
          0,
          width / 2,
          height / 2,
          Math.min(width, height) / 2
        );
        gradient.addColorStop(0, 'rgba(168, 216, 255, 0.2)');
        gradient.addColorStop(0.5, 'rgba(107, 76, 154, 0.1)');
        gradient.addColorStop(1, 'transparent');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, width, height);
      }
    },
    [warpMode]
  );

  // 动画循环
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let time = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initStars(canvas.width, canvas.height);
    };

    const animate = () => {
      time += 16;
      draw(ctx, canvas.width, canvas.height, time);
      animationRef.current = requestAnimationFrame(animate);
    };

    resize();
    window.addEventListener('resize', resize);
    animate();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationRef.current);
    };
  }, [draw, initStars]);

  // 鼠标移动事件
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={`starfield-background ${className} ${warpMode ? 'warp-mode' : ''}`}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    />
  );
};

export default StarfieldBackground;
