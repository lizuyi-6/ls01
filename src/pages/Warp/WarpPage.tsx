/**
 * WarpPage - 跃迁过渡页
 * 虫洞守护者创建 - 重构应用架构
 */

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCosmicActions, endWarp } from '../../stores/cosmic';
import './WarpPage.css';

const WarpPage: React.FC = () => {
  const navigate = useNavigate();
  const { endWarp } = useCosmicActions();
  const [warpProgress, setWarpProgress] = useState(0);
  const [isWarping, setIsWarping] = useState(false);

  useEffect(() => {
    // 自动开始跃迁
    const timer = setTimeout(() => {
      setIsWarping(true);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isWarping && warpProgress < 100) {
      const interval = setInterval(() => {
        setWarpProgress((prev) => {
          const newProgress = prev + 2;
          if (newProgress >= 100) {
            endWarp();
            // 跃迁完成，跳转到探索页
            setTimeout(() => {
              navigate('/explore');
            }, 500);
          }
          return newProgress;
        });
      }, 50);

      return () => clearInterval(interval);
    }
  }, [isWarping, warpProgress, endWarp, navigate]);

  return (
    <div className="warp-page">
      <div className={`warp-effect ${isWarping ? 'active' : ''}`}>
        {/* 星星线条 */}
        <div className="warp-stars">
          {Array.from({ length: 100 }).map((_, i) => (
            <div
              key={i}
              className="warp-star"
              style={{
                '--angle': `${(i / 100) * 360}deg`,
                '--delay': `${(i % 10) * 0.1}s`,
              } as React.CSSProperties}
            />
          ))}
        </div>

        {/* 光环效果 */}
        <div className="warp-rings">
          <div className="warp-ring" style={{ '--delay': '0s' } as React.CSSProperties} />
          <div className="warp-ring" style={{ '--delay': '0.2s' } as React.CSSProperties} />
          <div className="warp-ring" style={{ '--delay': '0.4s' } as React.CSSProperties} />
          <div className="warp-ring" style={{ '--delay': '0.6s' } as React.CSSProperties} />
          <div className="warp-ring" style={{ '--delay': '0.8s' } as React.CSSProperties} />
        </div>
      </div>

      {/* 中央内容 */}
      <div className="warp-content">
        <div className="warp-core">
          <div className="warp-core__inner" />
        </div>

        <h1 className="warp-title">
          {warpProgress < 30 ? '启动跃迁引擎...' :
           warpProgress < 60 ? '进入超空间...' :
           warpProgress < 90 ? '接近目标...' : '跃迁完成'}
        </h1>

        <div className="warp-progress">
          <div className="warp-progress__bar">
            <div
              className="warp-progress__fill"
              style={{ width: `${warpProgress}%` } as React.CSSProperties}
            />
          </div>
          <div className="warp-progress__text">{warpProgress}%</div>
        </div>

        <p className="warp-status">
          当前速度: {(warpProgress * 10).toLocaleString()} 光速
        </p>
      </div>
    </div>
  );
};

export default WarpPage;
