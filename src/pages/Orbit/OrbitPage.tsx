/**
 * OrbitPage - 行星轨道功能页
 * 虫洞守护者创建 - 重构应用架构
 */

import React, { useState, useEffect } from 'react';
import './OrbitPage.css';

interface Planet {
  id: string;
  name: string;
  color: string;
  size: number;
  orbitRadius: number;
  speed: number;
  angle: number;
  description: string;
}

const planets: Planet[] = [
  {
    id: '1',
    name: '水星',
    color: '#b5b5b5',
    size: 12,
    orbitRadius: 60,
    speed: 2,
    angle: 0,
    description: '离太阳最近的行星，表面温差极大',
  },
  {
    id: '2',
    name: '金星',
    color: '#e6c87a',
    size: 18,
    orbitRadius: 90,
    speed: 1.5,
    angle: 60,
    description: '最亮的行星，被称为"启明星"',
  },
  {
    id: '3',
    name: '地球',
    color: '#6b93d6',
    size: 20,
    orbitRadius: 130,
    speed: 1,
    angle: 120,
    description: '我们的家园，唯一的生命星球',
  },
  {
    id: '4',
    name: '火星',
    color: '#c1440e',
    size: 16,
    orbitRadius: 170,
    speed: 0.8,
    angle: 180,
    description: '红色星球，人类探索的目标',
  },
  {
    id: '5',
    name: '木星',
    color: '#d4a574',
    size: 35,
    orbitRadius: 230,
    speed: 0.4,
    angle: 240,
    description: '最大的行星，著名的大红斑',
  },
];

const OrbitPage: React.FC = () => {
  const [planetAngles, setPlanetAngles] = useState<Record<string, number>>(
    {}
  );
  const [selectedPlanet, setSelectedPlanet] = useState<Planet | null>(null);

  // 动画更新行星位置
  useEffect(() => {
    const interval = setInterval(() => {
      setPlanetAngles((angles) => {
        const newAngles: Record<string, number> = { ...angles };
        planets.forEach((planet) => {
          newAngles[planet.id] =
            (newAngles[planet.id] || planet.angle) + planet.speed * 0.5;
        });
        return newAngles;
      });
    }, 16);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="orbit-page">
      <header className="orbit-page__header">
        <h1 className="orbit-page__title">
          <span className="orbit-page__title-icon">🪐</span>
          Orbit
        </h1>
        <p className="orbit-page__subtitle">行星轨道系统</p>
      </header>

      <div className="orbit-page__content">
        <div className="solar-system">
          {/* 太阳 */}
          <div className="sun">
            <div className="sun__glow" />
            <div className="sun__core" />
          </div>

          {/* 轨道和行星 */}
          {planets.map((planet) => {
            const angle = planetAngles[planet.id] || planet.angle;
            const x = Math.cos((angle * Math.PI) / 180) * planet.orbitRadius;
            const y = Math.sin((angle * Math.PI) / 180) * planet.orbitRadius;

            return (
              <div
                key={planet.id}
                className="orbit"
                style={{
                  width: planet.orbitRadius * 2,
                  height: planet.orbitRadius * 2,
                } as React.CSSProperties}
              >
                <div
                  className="planet"
                  onClick={() => setSelectedPlanet(planet)}
                  style={{
                    '--planet-color': planet.color,
                    '--planet-size': `${planet.size}px`,
                    transform: `translate(${x}px, ${y}px)`,
                  } as React.CSSProperties}
                  role="button"
                  tabIndex={0}
                >
                  <div className="planet__body" />
                  <div className="planet__name">{planet.name}</div>
                </div>
              </div>
            );
          })}
        </div>

        {/* 信息面板 */}
        {selectedPlanet && (
          <div className="planet-info">
            <button
              className="planet-info__close"
              onClick={() => setSelectedPlanet(null)}
            >
              ×
            </button>

            <div
              className="planet-info__visual"
              style={{
                '--planet-color': selectedPlanet.color,
                '--planet-size': `${selectedPlanet.size * 2}px`,
              } as React.CSSProperties}
            >
              <div className="planet-info__body" />
            </div>

            <h2 className="planet-info__name">{selectedPlanet.name}</h2>
            <p className="planet-info__desc">{selectedPlanet.description}</p>

            <div className="planet-info__stats">
              <div className="planet-info__stat">
                <span className="planet-info__stat-label">直径</span>
                <span className="planet-info__stat-value">
                  {selectedPlanet.size * 1000} km
                </span>
              </div>
              <div className="planet-info__stat">
                <span className="planet-info__stat-label">轨道半径</span>
                <span className="planet-info__stat-value">
                  {selectedPlanet.orbitRadius} AU
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default OrbitPage;
