import React, { useRef, useEffect, useState, useCallback } from 'react';
import './StarMapNavigation.css';

export interface StarMapNode {
  id: string;
  label: string;
  x: number;
  y: number;
  icon?: React.ReactNode;
  color?: string;
  size?: number;
  disabled?: boolean;
  children?: string[];
  onClick?: () => void;
}

export interface StarMapNavigationProps {
  nodes: StarMapNode[];
  activeNodeId?: string;
  width?: number;
  height?: number;
  className?: string;
  onNodeClick?: (node: StarMapNode) => void;
}

export const StarMapNavigation: React.FC<StarMapNavigationProps> = ({
  nodes,
  activeNodeId,
  width = 800,
  height = 600,
  className = '',
  onNodeClick,
}) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  const [animatedPaths, setAnimatedPaths] = useState<Set<string>>(new Set());

  // 查找节点之间的连接
  const connections = useCallback(() => {
    const links: { from: StarMapNode; to: StarMapNode }[] = [];

    nodes.forEach((node) => {
      if (node.children) {
        node.children.forEach((childId) => {
          const child = nodes.find((n) => n.id === childId);
          if (child) {
            links.push({ from: node, to: child });
          }
        });
      }
    });

    return links;
  }, [nodes]);

  const links = connections();

  // 路径动画
  useEffect(() => {
    links.forEach((link, index) => {
      const pathId = `${link.from.id}-${link.to.id}`;
      setTimeout(() => {
        setAnimatedPaths((prev) => new Set(prev).add(pathId));
      }, index * 200);
    });
  }, [links]);

  // 计算连线路径
  const getPathD = (from: StarMapNode, to: StarMapNode) => {
    const dx = to.x - from.x;
    const dy = to.y - from.y;
    const midX = (from.x + to.x) / 2;
    const midY = (from.y + to.y) / 2;
    const curvature = 0.2;

    return `M ${from.x} ${from.y} Q ${midX - dy * curvature} ${midY + dx * curvature} ${to.x} ${to.y}`;
  };

  // 处理节点点击
  const handleNodeClick = (node: StarMapNode) => {
    if (node.disabled) return;
    node.onClick?.();
    onNodeClick?.(node);
  };

  return (
    <div
      className={`star-map-navigation ${className}`}
      style={{ width, height }}
    >
      <svg
        ref={svgRef}
        className="star-map-navigation__svg"
        viewBox={`0 0 ${width} ${height}`}
        preserveAspectRatio="xMidYMid meet"
      >
        {<!-- 定义渐变和滤镜 -->}
        <defs>
          <filter id="star-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <linearGradient id="line-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="var(--nebula-purple)" stopOpacity="0.8" />
            <stop offset="50%" stopColor="var(--star-blue)" stopOpacity="1" />
            <stop offset="100%" stopColor="var(--nebula-purple)" stopOpacity="0.8" />
          </linearGradient>
        </defs>

        {<!-- 连线层 -->}
        <g className="star-map-navigation__connections">
          {links.map((link) => {
            const pathId = `${link.from.id}-${link.to.id}`;
            const isAnimated = animatedPaths.has(pathId);
            const isActive = activeNodeId === link.from.id || activeNodeId === link.to.id;

            return (
              <g key={pathId} className={`star-map-navigation__connection ${isActive ? 'star-map-navigation__connection--active' : ''}`}>
                <path
                  d={getPathD(link.from, link.to)}
                  fill="none"
                  stroke="url(#line-gradient)"
                  strokeWidth={isActive ? 3 : 2}
                  strokeLinecap="round"
                  opacity={isAnimated ? (isActive ? 1 : 0.6) : 0}
                  className="star-map-navigation__path"
                >
                  {isAnimated && (
                    <animate
                      attributeName="stroke-dasharray"
                      from="0, 1000"
                      to="1000, 0"
                      dur="1s"
                      fill="freeze"
                    />
                  )}
                </path>

                {<!-- 活跃时的流光效果 -->}
                {isActive && (
                  <>
                    <circle r="4" fill="var(--star-blue)" filter="url(#star-glow)">
                      <animateMotion
                        dur="2s"
                        repeatCount="indefinite"
                        path={getPathD(link.from, link.to)}
                      />
                    </circle>
                  </>
                )}
              </g>
            );
          })}
        </g>

        {<!-- 节点层 -->}
        <g className="star-map-navigation__nodes">
          {nodes.map((node) => {
            const isActive = activeNodeId === node.id;
            const isHovered = hoveredNode === node.id;
            const size = node.size || (isActive ? 30 : 24);
            const color = node.color || (isActive ? 'var(--star-blue)' : 'var(--nebula-purple)');

            return (
              <g
                key={node.id}
                className={`star-map-navigation__node ${isActive ? 'star-map-navigation__node--active' : ''} ${node.disabled ? 'star-map-navigation__node--disabled' : ''}`}
                transform={`translate(${node.x}, ${node.y})`}
                onClick={() => handleNodeClick(node)}
                onMouseEnter={() => setHoveredNode(node.id)}
                onMouseLeave={() => setHoveredNode(null)}
                style={{ cursor: node.disabled ? 'not-allowed' : 'pointer' }}
              >
                {<!-- 发光效果 -->}
                <circle
                  r={size + 8}
                  fill={color}
                  opacity={isActive || isHovered ? 0.3 : 0}
                  className="star-map-navigation__glow"
                >
                  {isActive && (
                    <animate
                      attributeName="r"
                      values={`${size + 8};${size + 16};${size + 8}`}
                      dur="2s"
                      repeatCount="indefinite"
                    />
                  )}
                </circle>

                {<!-- 节点本体 -->}
                <circle
                  r={size}
                  fill={`url(#node-gradient-${node.id})`}
                  stroke={color}
                  strokeWidth={isActive ? 3 : 2}
                  filter={isActive ? 'url(#star-glow)' : undefined}
                  className="star-map-navigation__body"
                >
                  {isActive && (
                    <animateTransform
                      attributeName="transform"
                      type="rotate"
                      from="0 0 0"
                      to="360 0 0"
                      dur="10s"
                      repeatCount="indefinite"
                    />
                  )}
                </circle>

                {<!-- 节点渐变定义 -->}
                <defs>
                  <radialGradient id={`node-gradient-${node.id}`} cx="30%" cy="30%" r="70%">
                    <stop offset="0%" stopColor={color} stopOpacity="1" />
                    <stop offset="50%" stopColor={color} stopOpacity="0.6" />
                    <stop offset="100%" stopColor="#000000" stopOpacity="0.8" />
                  </radialGradient>
                </defs>

                {<!-- 图标 -->}
                {node.icon && (
                  <g
                    transform={`translate(-${size * 0.3}, -${size * 0.3})`}
                    className="star-map-navigation__icon"
                  >
                    {node.icon}
                  </g>
                )}

                {<!-- 标签 -->}
                <text
                  y={size + 20}
                  textAnchor="middle"
                  fill="white"
                  fontSize="12"
                  fontWeight="500"
                  opacity={isActive || isHovered ? 1 : 0.7}
                  className="star-map-navigation__label"
                >
                  {node.label}
                </text>
              </g>
            );
          })}
        </g>
      </svg>
    </div>
  );
};

export default StarMapNavigation;
