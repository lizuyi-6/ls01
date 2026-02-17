/**
 * SettingsPage - Event Horizon 设置页
 * 虫洞守护者创建 - 重构应用架构
 */

import React from 'react';
import { useCosmicTheme, useCosmicActions, useStarfieldParams } from '../../stores/cosmic';
import './SettingsPage.css';

const SettingsPage: React.FC = () => {
  const currentTheme = useCosmicTheme();
  const { setCosmicTheme, setStarfieldParams, resetToDefaults } = useCosmicActions();
  const starfieldParams = useStarfieldParams();

  const themes: { value: 'nebula' | 'blackhole' | 'supernova'; label: string; icon: string; desc: string }[] = [
    {
      value: 'nebula',
      label: '星云主题',
      icon: '✨',
      desc: '柔和的紫色调，适合日常使用',
    },
    {
      value: 'blackhole',
      label: '黑洞主题',
      icon: '🕳️',
      desc: '深色沉浸体验，适合夜间',
    },
    {
      value: 'supernova',
      label: '超新星主题',
      icon: '💥',
      desc: '活力橙色系，高对比度',
    },
  ];

  return (
    <div className="settings-page">
      <header className="settings-page__header">
        <h1 className="settings-page__title">
          <span className="settings-page__title-icon">⚙️</span>
          Event Horizon
        </h1>
        <p className="settings-page__subtitle">事件视界 - 系统设置</p>
      </header>

      <div className="settings-page__content">
        {/* 主题设置 */}
        <section className="settings-section">
          <h2 className="settings-section__title">
            <span>🎨</span>
            <span>视觉主题</span>
          </h2>

          <div className="theme-cards">
            {themes.map((theme) => (
              <div
                key={theme.value}
                className={`theme-card ${currentTheme === theme.value ? 'active' : ''}`}
                onClick={() => setCosmicTheme(theme.value)}
                role="button"
                tabIndex={0}
              >
                <div className="theme-card__visual">
                  <span className="theme-card__icon">{theme.icon}</span>
                  <div className={`theme-card__preview theme-card__preview--${theme.value}`} />
                </div>
                <div className="theme-card__content">
                  <h3 className="theme-card__label">{theme.label}</h3>
                  <p className="theme-card__desc">{theme.desc}</p>
                </div>
                {currentTheme === theme.value && (
                  <div className="theme-card__check">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" />
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* 星空设置 */}
        <section className="settings-section">
          <h2 className="settings-section__title">
            <span>🌌</span>
            <span>星空场设置</span>
          </h2>

          <div className="settings-controls">
            <div className="settings-control">
              <label className="settings-control__label">
                <span>星星密度</span>
                <span className="settings-control__value">{starfieldParams.density}</span>
              </label>
              <input
                type="range"
                min="50"
                max="500"
                value={starfieldParams.density}
                onChange={(e) => setStarfieldParams({ density: Number(e.target.value) })}
                className="settings-control__range"
              />
            </div>

            <div className="settings-control">
              <label className="settings-control__label">
                <span>移动速度</span>
                <span className="settings-control__value">{starfieldParams.speed.toFixed(1)}x</span>
              </label>
              <input
                type="range"
                min="0.1"
                max="2"
                step="0.1"
                value={starfieldParams.speed}
                onChange={(e) => setStarfieldParams({ speed: Number(e.target.value) })}
                className="settings-control__range"
              />
            </div>

            <div className="settings-control">
              <label className="settings-control__label">
                <span>视差层数</span>
                <span className="settings-control__value">{starfieldParams.parallaxLayers}</span>
              </label>
              <input
                type="range"
                min="1"
                max="5"
                value={starfieldParams.parallaxLayers}
                onChange={(e) => setStarfieldParams({ parallaxLayers: Number(e.target.value) })}
                className="settings-control__range"
              />
            </div>
          </div>
        </section>

        {/* 重置设置 */}
        <section className="settings-section">
          <h2 className="settings-section__title">
            <span>🔄</span>
            <span>重置选项</span>
          </h2>

          <button
            className="settings-reset-btn"
            onClick={() => {
              if (window.confirm('确定要重置所有设置吗？')) {
                resetToDefaults();
              }
            }}
          >
            <span>恢复默认设置</span>
          </button>
        </section>
      </div>
    </div>
  );
};

export default SettingsPage;
