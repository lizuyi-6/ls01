import React, { useRef, useEffect, useCallback, useMemo } from 'react';
import './StarField.css';

export interface Star {
  x: number;
  y: number;
  size: number;
  opacity: number;
  speed: number;
  layer: number;
  color: string;
}

export interface Meteor {
  x: number;
  y: number;
  length: number;
  speed: number;
  angle: number;
  opacity: number;
  life: number;
  maxLife: number;
}

export interface StarFieldProps {
  width?: number | string;
  height?: number | string;
  starCount?: number;
  meteorFrequency?: number;
  parallaxLayers?: number;
  colors?: string[];
  className?: string;
}

const DEFAULT_COLORS = ['#ffffff', '#a8d8ff', '#ffe9a8', '#ffd1e8'];

export const StarField: React.FC<StarFieldProps> = ({
  width = '100%',
  height = '100vh',
  starCount = 200,
  meteorFrequency = 0.02,
  parallaxLayers = 3,
  colors = DEFAULT_COLORS,
  className = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const starsRef = useRef<Star[]>([]);
  const meteorsRef = useRef<Meteor[]>([]);
  const animationRef = useRef<number>(0);
  const mouseRef = useRef({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  // 初始化星星
  const initStars = useCallback((canvasWidth: number, canvasHeight: number) => {
    const stars: Star[] = [];
    for (let i = 0; i < starCount; i++) {
      stars.push({
        x: Math.random() * canvasWidth,
        y: Math.random() * canvasHeight,
        size: Math.random() * 2 + 0.5,
        opacity: Math.random() * 0.8 + 0.2,
        speed: Math.random() * 0.02 + 0.01,
        layer: Math.floor(Math.random() * parallaxLayers),
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }
    starsRef.current = stars;
  }, [starCount, parallaxLayers, colors]);

  // 创建流星
  const createMeteor = useCallback((canvasWidth: number, canvasHeight: number) => {
    const angle = Math.PI / 4 + (Math.random() - 0.5) * 0.3;
    const length = 80 + Math.random() * 120;
    return {
      x: Math.random() * canvasWidth + 100,
      y: -length,
      length,
      speed: 8 + Math.random() * 7,
      angle,
      opacity: 1,
      life: 0,
      maxLife: 60 + Math.random() * 40,
    };
  }, []);

  // 绘制函数
  const draw = useCallback((ctx: CanvasRenderingContext2D, canvasWidth: number, canvasHeight: number) => {
    // 清空画布
    ctx.fillStyle = '#0a0a0f';
    ctx.fillRect(0, 0, canvasWidth, canvasHeight);

    // 绘制星云背景
    const gradient1 = ctx.createRadialGradient(
      canvasWidth * 0.2, canvasHeight * 0.8, 0,
      canvasWidth * 0.2, canvasHeight * 0.8, canvasWidth * 0.4
    );
    gradient1.addColorStop(0, 'rgba(107, 76, 154, 0.15)');
    gradient1.addColorStop(1, 'transparent');
    ctx.fillStyle = gradient1;
    ctx.fillRect(0, 0, canvasWidth, canvasHeight);

    const gradient2 = ctx.createRadialGradient(
      canvasWidth * 0.8, canvasHeight * 0.2, 0,
      canvasWidth * 0.8, canvasHeight * 0.2, canvasWidth * 0.4
    );
    gradient2.addColorStop(0, 'rgba(45, 90, 158, 0.15)');
    gradient2.addColorStop(1, 'transparent');
    ctx.fillStyle = gradient2;
    ctx.fillRect(0, 0, canvasWidth, canvasHeight);

    // 计算视差偏移
    const parallaxX = (mouseRef.current.x - canvasWidth / 2) / canvasWidth;
    const parallaxY = (mouseRef.current.y - canvasHeight / 2) / canvasHeight;

    // 绘制星星
    starsRef.current.forEach((star) => {
      const parallaxFactor = (star.layer + 1) * 0.3;
      const x = star.x - parallaxX * parallaxFactor * 50;
      const y = star.y - parallaxY * parallaxFactor * 50;

      // 闪烁效果
      const twinkle = Math.sin(Date.now() * star.speed * 0.5) * 0.3 + 0.7;
      const finalOpacity = star.opacity * twinkle;

      ctx.beginPath();
      ctx.arc(x, y, star.size, 0, Math.PI * 2);
      ctx.fillStyle = star.color;
      ctx.globalAlpha = finalOpacity;
      ctx.fill();
      ctx.globalAlpha = 1;

      // 大星星添加十字光芒
      if (star.size > 1.5) {
        ctx.strokeStyle = star.color;
        ctx.globalAlpha = finalOpacity * 0.5;
        ctx.beginPath();
        ctx.moveTo(x - star.size * 3, y);
        ctx.lineTo(x + star.size * 3, y);
        ctx.moveTo(x, y - star.size * 3);
        ctx.lineTo(x, y + star.size * 3);
        ctx.stroke();
        ctx.globalAlpha = 1;
      }
    });

    // 随机生成流星
    if (Math.random() < meteorFrequency && meteorsRef.current.length < 3) {
      meteorsRef.current.push(createMeteor(canvasWidth, canvasHeight));
    }

    // 绘制流星
    meteorsRef.current = meteorsRef.current.filter((meteor) => {
      meteor.x -= Math.cos(meteor.angle) * meteor.speed;
      meteor.y += Math.sin(meteor.angle) * meteor.speed;
      meteor.life++;

      const lifeRatio = meteor.life / meteor.maxLife;
      meteor.opacity = lifeRatio < 0.2 ? lifeRatio * 5 : 1 - lifeRatio;

      if (meteor.life >= meteor.maxLife || meteor.y > canvasHeight + meteor.length) {
        return false;
      }

      // 绘制流星轨迹
      const tailX = meteor.x + Math.cos(meteor.angle) * meteor.length;
      const tailY = meteor.y - Math.sin(meteor.angle) * meteor.length;

      const gradient = ctx.createLinearGradient(meteor.x, meteor.y, tailX, tailY);
      gradient.addColorStop(0, `rgba(255, 255, 255, ${meteor.opacity})`);
      gradient.addColorStop(0.3, `rgba(168, 216, 255, ${meteor.opacity * 0.8})`);
      gradient.addColorStop(1, 'transparent');

      ctx.strokeStyle = gradient;
      ctx.lineWidth = 2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(meteor.x, meteor.y);
      ctx.lineTo(tailX, tailY);
      ctx.stroke();

      // 流星头部发光
      ctx.beginPath();
      ctx.arc(meteor.x, meteor.y, 2, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${meteor.opacity})`;
      ctx.fill();

      return true;
    });
  }, [meteorFrequency, createMeteor]);

  // 动画循环
  const animate = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    draw(ctx, canvas.width, canvas.height);
    animationRef.current = requestAnimationFrame(animate);
  }, [draw]);

  // 处理鼠标移动
  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
    }
  }, []);

  // 初始化 Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const resizeCanvas = () => {
      const rect = container.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
      initStars(rect.width, rect.height);
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationRef.current);
    };
  }, [initStars]);

  // 启动动画
  useEffect(() => {
    animate();
    return () => cancelAnimationFrame(animationRef.current);
  }, [animate]);

  const containerStyle: React.CSSProperties = useMemo(() => ({
    width,
    height,
    position: 'relative' as const,
    overflow: 'hidden',
  }), [width, height]);

  return (
    <div
      ref={containerRef}
      className={`cosmic-star-field ${className}`}
      style={containerStyle}
      onMouseMove={handleMouseMove}
    >
      <canvas
        ref={canvasRef}
        className="star-field-canvas"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
        }}
      />
    </div>
  );
};

export default StarField;
