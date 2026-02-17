import React, { useRef, useEffect, useState, useCallback } from 'react';
import './CosmicLayout.css';

export interface ParallaxLayer {
  speed: number;
  children: React.ReactNode;
  className?: string;
}

export interface CosmicLayoutProps {
  children: React.ReactNode;
  starField?: boolean;
  parallaxLayers?: ParallaxLayer[];
  nebulaBackground?: boolean;
  shootingStars?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

export const CosmicLayout: React.FC<CosmicLayoutProps> = ({
  children,
  starField = true,
  parallaxLayers = [],
  nebulaBackground = true,
  shootingStars = true,
  className = '',
  style = {},
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollY, setScrollY] = useState(0);
  const rafRef = useRef<number>(0);
  const lastScrollRef = useRef(0);

  // 使用 RAF 节流滚动处理
  const handleScroll = useCallback(() => {
    if (rafRef.current) return;
    rafRef.current = requestAnimationFrame(() => {
      const currentScroll = window.scrollY;
      // 只有滚动变化超过 1px 才更新
      if (Math.abs(currentScroll - lastScrollRef.current) > 1) {
        setScrollY(currentScroll);
        lastScrollRef.current = currentScroll;
      }
      rafRef.current = 0;
    });
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [handleScroll]);

  return (
    <div
      ref={containerRef}
      className={`cosmic-layout ${className}`}
      style={style}
    >
      {/* 星云背景 */}
      {nebulaBackground && (
        <div className="cosmic-layout__nebula">
          <div className="cosmic-layout__nebula-layer cosmic-layout__nebula-layer--1" />
          <div className="cosmic-layout__nebula-layer cosmic-layout__nebula-layer--2" />
          <div className="cosmic-layout__nebula-layer cosmic-layout__nebula-layer--3" />
        </div>
      )}

      {/* 星空背景 */}
      {starField && (
        <StarFieldBackground shootingStars={shootingStars} />
      )}

      {/* 视差层 */}
      {parallaxLayers.map((layer, index) => (
        <div
          key={index}
          className={`cosmic-layout__parallax-layer ${layer.className || ''}`}
          style={{
            transform: `translateY(${scrollY * layer.speed}px)`,
            willChange: 'transform',
          }}
        >
          {layer.children}
        </div>
      ))}

      {/* 主内容 */}
      <main className="cosmic-layout__content">
        {children}
      </main>
    </div>
  );
};

// 星空背景组件
interface StarFieldBackgroundProps {
  shootingStars: boolean;
}

const StarFieldBackground: React.FC<StarFieldBackgroundProps> = ({
  shootingStars,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>(0);
  const starsRef = useRef<Array<{
    x: number;
    y: number;
    size: number;
    opacity: number;
    twinkleSpeed: number;
    phase: number;
  }>>([]);
  const meteorsRef = useRef<Array<{
    x: number;
    y: number;
    vx: number;
    vy: number;
    length: number;
    life: number;
    maxLife: number;
  }>>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;

      // 初始化星星
      const starCount = Math.floor((canvas.width * canvas.height) / 8000);
      starsRef.current = Array.from({ length: starCount }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 1.5 + 0.5,
        opacity: Math.random() * 0.6 + 0.4,
        twinkleSpeed: Math.random() * 0.02 + 0.01,
        phase: Math.random() * Math.PI * 2,
      }));
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const animate = () => {
      ctx.fillStyle = 'transparent';
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const time = Date.now() * 0.001;

      // 绘制星星
      starsRef.current.forEach((star) => {
        const twinkle =
          Math.sin(time * star.twinkleSpeed * 10 + star.phase) * 0.3 + 0.7;
        const opacity = star.opacity * twinkle;

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${opacity})`;
        ctx.fill();

        // 大星星光芒
        if (star.size > 1.2) {
          ctx.strokeStyle = `rgba(255, 255, 255, ${opacity * 0.5})`;
          ctx.lineWidth = 0.5;
          ctx.beginPath();
          ctx.moveTo(star.x - star.size * 3, star.y);
          ctx.lineTo(star.x + star.size * 3, star.y);
          ctx.moveTo(star.x, star.y - star.size * 3);
          ctx.lineTo(star.x, star.y + star.size * 3);
          ctx.stroke();
        }
      });

      // 流星
      if (shootingStars && Math.random() < 0.005) {
        const startY = Math.random() * (canvas.height * 0.5);
        meteorsRef.current.push({
          x: 0,
          y: startY,
          vx: 8 + Math.random() * 4,
          vy: 2 + Math.random() * 2,
          length: 80 + Math.random() * 60,
          life: 0,
          maxLife: 40 + Math.random() * 20,
        });
      }

      meteorsRef.current = meteorsRef.current.filter((meteor) => {
        meteor.x += meteor.vx;
        meteor.y += meteor.vy;
        meteor.life++;

        if (meteor.life >= meteor.maxLife || meteor.x > canvas.width + meteor.length) {
          return false;
        }

        const lifeRatio = meteor.life / meteor.maxLife;
        const opacity = lifeRatio < 0.2 ? lifeRatio * 5 : 1 - lifeRatio;

        const tailX = meteor.x - meteor.vx * (meteor.length / Math.sqrt(meteor.vx ** 2 + meteor.vy ** 2));
        const tailY = meteor.y - meteor.vy * (meteor.length / Math.sqrt(meteor.vx ** 2 + meteor.vy ** 2));

        const gradient = ctx.createLinearGradient(meteor.x, meteor.y, tailX, tailY);
        gradient.addColorStop(0, `rgba(255, 255, 255, ${opacity})`);
        gradient.addColorStop(0.3, `rgba(168, 216, 255, ${opacity * 0.8})`);
        gradient.addColorStop(1, 'transparent');

        ctx.strokeStyle = gradient;
        ctx.lineWidth = 2;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(meteor.x, meteor.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(meteor.x, meteor.y, 2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${opacity})`;
        ctx.fill();

        return true;
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationRef.current);
    };
  }, [shootingStars]);

  return (
    <canvas
      ref={canvasRef}
      className="star-field-background"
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

export default CosmicLayout;
