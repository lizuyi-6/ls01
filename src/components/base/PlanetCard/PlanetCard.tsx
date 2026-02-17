import React, { useMemo } from 'react';
import './PlanetCard.css';

export interface PlanetCardProps {
  title: string;
  description?: string;
  imageUrl?: string;
  planetColor?: string;
  ringColor?: string;
  size?: 'small' | 'medium' | 'large';
  tiltAmount?: number;
  children?: React.ReactNode;
  onClick?: () => void;
  className?: string;
}

export const PlanetCard: React.FC<PlanetCardProps> = ({
  title,
  description,
  imageUrl,
  planetColor = '#4ecdc4',
  ringColor = 'rgba(255, 255, 255, 0.3)',
  size = 'medium',
  tiltAmount = 15,
  children,
  onClick,
  className = '',
}) => {
  const sizeClasses = useMemo(() => {
    switch (size) {
      case 'small':
        return 'planet-card--small';
      case 'large':
        return 'planet-card--large';
      default:
        return 'planet-card--medium';
    }
  }, [size]);

  const planetStyle: React.CSSProperties = {
    background: `radial-gradient(circle at 30% 30%, ${planetColor}, ${adjustColor(planetColor, -40)})`,
    boxShadow: `inset -20px -20px 40px rgba(0,0,0,0.5), 0 0 30px ${planetColor}40`,
  };

  const ringStyle: React.CSSProperties = {
    borderColor: ringColor,
    boxShadow: `0 0 10px ${ringColor}`,
  };

  return (
    <div
      className={`planet-card ${sizeClasses} ${className}`}
      onClick={onClick}
      style={{ '--tilt-amount': `${tiltAmount}deg` } as React.CSSProperties}
    >
      <div className="planet-card__orbit">
        <div className="planet-card__ring" style={ringStyle}></div>
        <div className="planet-card__planet" style={planetStyle}>
          {imageUrl ? (
            <img src={imageUrl} alt={title} className="planet-card__image" />
          ) : (
            <div className="planet-card__surface" />
          )}
        </div>
      </div>

      <div className="planet-card__content">
        <h3 className="planet-card__title">{title}</h3>
        {description && (
          <p className="planet-card__description">{description}</p>
        )}
        {children && (
          <div className="planet-card__custom">{children}</div>
        )}
      </div>
    </div>
  );
};

// 颜色调整辅助函数
function adjustColor(color: string, amount: number): string {
  const hex = color.replace('#', '');
  const r = Math.max(0, Math.min(255, parseInt(hex.substr(0, 2), 16) + amount));
  const g = Math.max(0, Math.min(255, parseInt(hex.substr(2, 2), 16) + amount));
  const b = Math.max(0, Math.min(255, parseInt(hex.substr(4, 2), 16) + amount));
  return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
}

export default PlanetCard;
