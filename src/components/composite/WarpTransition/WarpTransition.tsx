import React, { useState, useEffect, useCallback } from 'react';
import './WarpTransition.css';

export type WarpPhase = 'idle' | 'accelerate' | 'stretch' | 'jump' | 'decelerate' | 'complete';

export interface WarpTransitionProps {
  children: React.ReactNode;
  isActive?: boolean;
  duration?: number;
  starCount?: number;
  intensity?: 'light' | 'medium' | 'heavy';
  colorScheme?: 'blue' | 'purple' | 'rainbow';
  onPhaseChange?: (phase: WarpPhase) => void;
  onComplete?: () => void;
  className?: string;
}

interface Star {
  id: number;
  x: number;
  y: number;
  z: number;
  size: number;
  color: string;
}

export const WarpTransition: React.FC<WarpTransitionProps> = ({
  children,
  isActive = false,
  duration = 2000,
  starCount = 200,
  intensity = 'medium',
  colorScheme = 'blue',
  onPhaseChange,
  onComplete,
  className = '',
}) => {
  const [phase, setPhase] = useState<WarpPhase>('idle');
  const [progress, setProgress] = useState(0);
  const [stars, setStars] = useState<Star[]>([]);
  const [showContent, setShowContent] = useState(true);

  // 生成星空
  useEffect(() => {
    const colors = {
      blue: ['#a8d8ff', '#6bb6ff', '#3a9bff', '#ffffff'],
      purple: ['#d4a5ff', '#b47cff', '#9553ff', '#ffffff'],
      rainbow: ['#ff6b6b', '#ffd93d', '#6bcb77', '#4d96ff', '#ffffff'],
    };

    const newStars: Star[] = Array.from({ length: starCount }, (_, i) => ({
      id: i,
      x: (Math.random() - 0.5) * 2000,
      y: (Math.random() - 0.5) * 2000,
      z: Math.random() * 2000,
      size: Math.random() * 2 + 0.5,
      color: colors[colorScheme][Math.floor(Math.random() * colors[colorScheme].length)],
    }));

    setStars(newStars);
  }, [starCount, colorScheme]);

  // 跃迁动画控制
  useEffect(() => {
    if (!isActive) {
      setPhase('idle');
      setProgress(0);
      setShowContent(true);
      return;
    }

    const phases: WarpPhase[] = ['accelerate', 'stretch', 'jump', 'decelerate', 'complete'];
    const phaseDuration = duration / phases.length;
    let currentPhaseIndex = 0;

    const runPhase = () => {
      if (currentPhaseIndex >= phases.length) {
        onComplete?.();
        return;
      }

      const currentPhase = phases[currentPhaseIndex];
      setPhase(currentPhase);
      onPhaseChange?.(currentPhase);

      // 阶段进度动画
      const startTime = Date.now();
      const animateProgress = () => {
        const elapsed = Date.now() - startTime;
        const phaseProgress = Math.min(elapsed / phaseDuration, 1);
        setProgress(phaseProgress);

        // 在 jump 阶段隐藏旧内容
        if (currentPhase === 'jump' && phaseProgress > 0.5) {
          setShowContent(false);
        }

        if (phaseProgress < 1) {
          requestAnimationFrame(animateProgress);
        } else {
          currentPhaseIndex++;
          runPhase();
        }
      };

      requestAnimationFrame(animateProgress);
    };

    runPhase();

    return () => {
      currentPhaseIndex = phases.length; // 停止动画
    };
  }, [isActive, duration, onPhaseChange, onComplete]);

  // 计算星星变换
  const getStarTransform = (star: Star) => {
    const intensityMultiplier = {
      light: 0.5,
      medium: 1,
      heavy: 2,
    }[intensity];

    let z = star.z;
    let scale = 1;
    let stretchX = 1;
    let stretchY = 1;
    let opacity = 1;

    switch (phase) {
      case 'accelerate':
        z -= progress * 500 * intensityMultiplier;
        scale = 1 + progress * 0.5;
        opacity = 1 - progress * 0.3;
        break;

      case 'stretch':
        z -= 500 * intensityMultiplier;
        const stretchFactor = progress * 10 * intensityMultiplier;
        stretchX = 1 + stretchFactor;
        stretchY = Math.max(0.1, 1 - progress * 0.8);
        opacity = 0.7 - progress * 0.4;
        break;

      case 'jump':
        const jumpProgress = progress < 0.5 ? progress * 2 : (progress - 0.5) * 2;
        z = progress < 0.5 ? -1000 : 2000;
        stretchX = progress < 0.5 ? 20 : 1;
        stretchY = progress < 0.5 ? 0.05 : 1;
        opacity = progress < 0.5 ? 0.2 : jumpProgress;
        break;

      case 'decelerate':
        z = 2000 - progress * 1800;
        scale = 0.3 + progress * 0.7;
        opacity = progress;
        break;

      case 'complete':
        z = 200;
        scale = 1;
        opacity = 1;
        break;

      default:
        break;
    }

    const perspective = 500;
    const depth = perspective / (perspective + z / 100);

    return {
      transform: `
        translate(-50%, -50%)
        translate3d(${star.x * depth}px, ${star.y * depth}px, ${z}px)
        scale(${scale * depth})
        scaleX(${stretchX})
        scaleY(${stretchY})
      `,
      opacity: Math.max(0, Math.min(1, opacity)),
    };
  };

  return (
    <div className={`warp-transition ${phase !== 'idle' ? 'warp-transition--active' : ''} ${className}`}>
      {/* 星空层 */}
      <div className="warp-transition__stars">
        {stars.map((star) => {
          const { transform, opacity } = getStarTransform(star);
          return (
            <div
              key={star.id}
              className="warp-transition__star"
              style={{
                width: star.size,
                height: star.size,
                background: star.color,
                transform,
                opacity,
                borderRadius: '50%',
                boxShadow: `0 0 ${star.size * 2}px ${star.color}`,
              }}
            />
          );
        })}
      </div>

      {/* 跃迁光效 */}
      {phase !== 'idle' && phase !== 'complete' && (
        <div className={`warp-transition__effect warp-transition__effect--${phase}`}>
          <div className="warp-transition__vortex" />
          <div className="warp-transition__flash" />
        </div>
      )}

      {/* 内容层 */}
      <div
        className={`warp-transition__content ${showContent ? 'warp-transition__content--visible' : 'warp-transition__content--hidden'}`}
        style={{
          filter: phase === 'stretch' || phase === 'jump' ? `blur(${progress * 10}px)` : 'none',
          transform: phase === 'accelerate' ? `scale(${1 - progress * 0.1})` : 'none',
          opacity: phase === 'decelerate' ? progress : (showContent ? 1 : 0),
        }}
      >
        {children}
      </div>

      {/* 进度指示器 */}
      {phase !== 'idle' && phase !== 'complete' && (
        <div className="warp-transition__progress">
          <div
            className="warp-transition__progress-bar"
            style={{
              width: `${(() => {
                const phases = ['accelerate', 'stretch', 'jump', 'decelerate'];
                const currentIndex = phases.indexOf(phase);
                return ((currentIndex + progress) / phases.length) * 100;
              })()}%`
            }}
          />
          <span className="warp-transition__phase-label">{phase}</span>
        </div>
      )}
    </div>
  );
};

export default WarpTransition;
