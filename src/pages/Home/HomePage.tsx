/**
 * HomePage - Big Bang 首页
 * 虫洞守护者创建 - 重构应用架构
 */

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCosmicTheme, useCosmicActions } from '../../stores/cosmic';
import './HomePage.css';

const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const currentTheme = useCosmicTheme();
  const { startWarp } = useCosmicActions();
  const [isExploding, setIsExploding] = useState(false);

  const handleExplore = () => {
    setIsExploding(true);
    startWarp();

    setTimeout(() => {
      navigate('/explore');
    }, 800);
  };

  return (
    <div className={`home-page home-page--${currentTheme}`}>
      <div className="home-page__center">
        {/* 大爆炸核心 */}
        <div
          className={`big-bang-core ${isExploding ? 'exploding' : ''}`}
          onClick={handleExplore}
          role="button"
          tabIndex={0}
        >
          <div className="big-bang-core__rings">
            <div className="big-bang-core__ring" />
            <div className="big-bang-core__ring" />
            <div className="big-bang-core__ring" />
          </div>
          <div className="big-bang-core__inner" />
        </div>

        {/* 标题区域 */}
        <div className="home-page__title-section">
          <h1 className="home-page__title">
            Big Bang
            <span className="home-page__title-accent">宇宙起源</span>
          </h1>
          <p className="home-page__subtitle">
            探索无限宇宙，发现星空之美
          </p>
        </div>

        {/* 操作按钮 */}
        <div className="home-page__actions">
          <button
            className="cosmic-btn cosmic-btn--primary"
            onClick={handleExplore}
          >
            <span className="cosmic-btn__icon">🚀</span>
            <span>开始探索</span>
          </button>

          <button
            className="cosmic-btn cosmic-btn--secondary"
            onClick={() => navigate('/orbit')}
          >
            <span className="cosmic-btn__icon">🪐</span>
            <span>查看轨道</span>
          </button>

          <button
            className="cosmic-btn cosmic-btn--secondary"
            onClick={() => navigate('/chat')}
          >
            <span className="cosmic-btn__icon">💬</span>
            <span>虫洞通讯</span>
          </button>
        </div>
      </div>

      {/* 装饰行星 */}
      <div className="home-page__decorations">
        <div
          className="floating-planet"
          style={{
            '--planet-size': '80px',
            '--orbit-duration': '30s',
            '--orbit-delay': '0s',
            top: '20%',
            left: '10%',
          } as React.CSSProperties}
        />
        <div
          className="floating-planet"
          style={{
            '--planet-size': '60px',
            '--orbit-duration': '25s',
            '--orbit-delay': '-10s',
            top: '60%',
            right: '15%',
          } as React.CSSProperties}
        />
        <div
          className="floating-planet"
          style={{
            '--planet-size': '40px',
            '--orbit-duration': '20s',
            '--orbit-delay': '-5s',
            bottom: '20%',
            left: '20%',
          } as React.CSSProperties}
        />
      </div>
    </div>
  );
};

export default HomePage;
