import React, { useEffect, useRef } from 'react';
import './BlackHoleLoader.css';

export interface BlackHoleLoaderProps {
  size?: number;
  color?: string;
  ringColor?: string;
  particleCount?: number;
  rotationSpeed?: number;
  className?: string;
  text?: string;
}

export const BlackHoleLoader: React.FC<BlackHoleLoaderProps> = ({
  size = 200,
  color = '#000000',
  ringColor = '#ff6b6b',
  particleCount = 30,
  rotationSpeed = 1,
  className = '',
  text = 'Loading...',
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>(0);
  const particlesRef = useRef<Array<{
    angle: number;
    distance: number;
    size: number;
    speed: number;
    color: string;
    life: number;
    maxLife: number;
  }>>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    canvas.style.width = `${size}px`;
    canvas.style.height = `${size}px`;
    ctx.scale(dpr, dpr);

    const centerX = size / 2;
    const centerY = size / 2;
    const eventHorizon = size * 0.15;
    const accretionDisk = size * 0.35;

    // 初始化粒子
    for (let i = 0; i < particleCount; i++) {
      particlesRef.current.push(createParticle(accretionDisk, eventHorizon));
    }

    let rotation = 0;

    const animate = () => {
      ctx.fillStyle = 'rgba(10, 10, 15, 0.3)';
      ctx.fillRect(0, 0, size, size);

      rotation += 0.02 * rotationSpeed;

      // 绘制吸积盘（多层）
      drawAccretionDisk(ctx, centerX, centerY, accretionDisk, rotation, ringColor);

      // 绘制事件视界（黑洞）
      drawEventHorizon(ctx, centerX, centerY, eventHorizon, color);

      // 绘制霍金辐射光环
      drawRadiationRing(ctx, centerX, centerY, eventHorizon, rotation * 2);

      // 更新和绘制粒子
      particlesRef.current = particlesRef.current.filter((particle) => {
        updateParticle(particle, rotationSpeed);

        if (particle.distance <= eventHorizon + 5) {
          Object.assign(particle, createParticle(accretionDisk, eventHorizon));
          return true;
        }

        drawParticle(ctx, particle, centerX, centerY, ringColor);
        return true;
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => cancelAnimationFrame(animationRef.current);
  }, [size, color, ringColor, particleCount, rotationSpeed]);

  return (
    <div className={`black-hole-loader ${className}`}>
      <canvas ref={canvasRef} className="black-hole-loader__canvas" />
      {text && (
        <p className="black-hole-loader__text">{text}</p>
      )}
    </div>
  );
};

// 辅助函数
function createParticle(accretionDisk: number, eventHorizon: number) {
  return {
    angle: Math.random() * Math.PI * 2,
    distance: accretionDisk + Math.random() * 50,
    size: Math.random() * 2 + 1,
    speed: Math.random() * 0.03 + 0.02,
    color: `hsl(${Math.random() * 60 + 320}, 80%, 70%)`,
    life: 0,
    maxLife: 100 + Math.random() * 100,
  };
}

function updateParticle(particle: ReturnType<typeof createParticle>, speedMultiplier: number) {
  particle.angle += particle.speed * speedMultiplier;
  particle.distance -= 0.3;
  particle.life++;
}

function drawParticle(
  ctx: CanvasRenderingContext2D,
  particle: ReturnType<typeof createParticle>,
  centerX: number,
  centerY: number,
  baseColor: string
) {
  const x = centerX + Math.cos(particle.angle) * particle.distance;
  const y = centerY + Math.sin(particle.angle) * particle.distance;

  ctx.beginPath();
  ctx.arc(x, y, particle.size, 0, Math.PI * 2);
  ctx.fillStyle = particle.color;
  ctx.shadowBlur = 8;
  ctx.shadowColor = particle.color;
  ctx.fill();
  ctx.shadowBlur = 0;
}

function drawAccretionDisk(
  ctx: CanvasRenderingContext2D,
  centerX: number,
  centerY: number,
  radius: number,
  rotation: number,
  color: string
) {
  // 外层光盘
  const gradient1 = ctx.createRadialGradient(
    centerX, centerY, radius * 0.5,
    centerX, centerY, radius
  );
  gradient1.addColorStop(0, 'transparent');
  gradient1.addColorStop(0.5, color + '40');
  gradient1.addColorStop(1, 'transparent');

  ctx.fillStyle = gradient1;
  ctx.beginPath();
  ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
  ctx.fill();

  // 内层热盘
  const gradient2 = ctx.createRadialGradient(
    centerX, centerY, radius * 0.3,
    centerX, centerY, radius * 0.7
  );
  gradient2.addColorStop(0, color + '60');
  gradient2.addColorStop(1, 'transparent');

  ctx.fillStyle = gradient2;
  ctx.beginPath();
  ctx.arc(centerX, centerY, radius * 0.7, rotation, rotation + Math.PI * 2);
  ctx.fill();
}

function drawEventHorizon(
  ctx: CanvasRenderingContext2D,
  centerX: number,
  centerY: number,
  radius: number,
  color: string
) {
  // 事件视界（完美黑洞）
  const gradient = ctx.createRadialGradient(
    centerX, centerY, 0,
    centerX, centerY, radius
  );
  gradient.addColorStop(0, '#000000');
  gradient.addColorStop(0.8, '#000000');
  gradient.addColorStop(0.95, color + '20');
  gradient.addColorStop(1, 'transparent');

  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
  ctx.fill();

  // 光子球（微光晕）
  ctx.strokeStyle = color + '10';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(centerX, centerY, radius * 1.5, 0, Math.PI * 2);
  ctx.stroke();
}

function drawRadiationRing(
  ctx: CanvasRenderingContext2D,
  centerX: number,
  centerY: number,
  eventHorizonRadius: number,
  rotation: number
) {
  // 霍金辐射（X射线光环）
  const segments = 12;
  for (let i = 0; i < segments; i++) {
    const angle = (i / segments) * Math.PI * 2 + rotation;
    const radius = eventHorizonRadius * (2 + Math.sin(rotation + i) * 0.3);

    const x = centerX + Math.cos(angle) * radius;
    const y = centerY + Math.sin(angle) * radius;

    ctx.fillStyle = `hsla(${200 + i * 10}, 80%, 70%, ${0.3 + Math.sin(rotation * 2 + i) * 0.2})`;
    ctx.beginPath();
    ctx.arc(x, y, 3, 0, Math.PI * 2);
    ctx.fill();
  }
}
