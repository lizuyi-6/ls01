/**
 * ExplorePage - Nebula 星云探索页
 * 虫洞守护者创建 - 重构应用架构
 */

import React from 'react';
import './ExplorePage.css';

export const ExplorePage: React.FC = () => {
  return (
    <div className="explore-page">
      <header className="page-header">
        <h1 className="page-title">✨ Nebula</h1>
        <p className="page-subtitle">探索神秘星云，发现隐藏的天体奥秘</p>
      </header>

      <div className="nebula-grid">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div key={i} className="nebula-card">
            <div className="nebula-visual">
              <div className={`nebula-swatch nebula-${i}`} />
            </div>
            <div className="nebula-info">
              <h3>星云 NGC-{1000 + i}</h3>
              <p>距离地球 {i * 2.5} 光年</p>
              <span className="nebula-tag">探索中</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExplorePage;
