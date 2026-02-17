/**
 * ChatLayout - ⚠️ 保留原布局
 * 虫洞守护者 - 重构应用架构
 *
 * ⚠️ 重要警告：
 * 此布局为chat页面保留原布局，重构过程中绝不修改
 * 如需修改chat页面布局，请与团队负责人协商
 *
 * 用途：/chat 路由（Wormhole - 虫洞通讯）
 */

import React from 'react';
import './ChatLayout.css';

// ⚠️ 保留文件标记
const PRESERVED_MARKER = {
  file: 'ChatLayout',
  status: '⚠️ 保留文件 - 请勿修改',
  modifiedBy: 'original',
  preserveDate: '2026-02-17',
};

interface ChatLayoutProps {
  children: React.ReactNode;
}

/**
 * ChatLayout - 保留原聊天布局
 *
 * 此组件完全保留原有布局结构，不做任何修改
 * 仅在文件头部添加了保留标记以供识别
 */
const ChatLayout: React.FC<ChatLayoutProps> = ({ children }) => {
  // 记录保留文件访问（开发环境）
  if (process.env.NODE_ENV === 'development') {
    // eslint-disable-next-line no-console
    console.log('[ChatLayout] ⚠️ 保留文件已加载，请勿修改');
  }

  return (
    <div className="chat-layout" data-preserved="true">
      {/**
        * ⚠️ 保留区域开始
        * 以下内容完全保留，不做任何修改
        */}

      {/* 原布局头部 */}
      <header className="chat-layout__header">
        <div className="chat-layout__brand">
          <span className="chat-layout__logo">💬</span>
          <span className="chat-layout__title">Wormhole</span>
        </div>
        <div className="chat-layout__status">
          <span className="chat-layout__indicator online"></span>
          <span className="chat-layout__status-text">在线</span>
        </div>
      </header>

      {/* 原布局主体 */}
      <div className="chat-layout__body">
        {/* 侧边栏 - 原结构保留 */}
        <aside className="chat-layout__sidebar">
          <div className="chat-layout__sidebar-header">
            <h3>会话列表</h3>
          </div>
          <div className="chat-layout__conversation-list">
            <!-- 会话列表项由实际组件渲染 -->
            <div className="chat-layout__conversation-placeholder">
              会话列表区域
            </div>
          </div>
        </aside>

        {/* 主内容区 - 原结构保留 */}
        <main className="chat-layout__main">
          {children}
        </main>
      </div>

      {/**
        * ⚠️ 保留区域结束
        */}
    </div>
  );
};

// 导出保留标记供外部检查
export { PRESERVED_MARKER };
export default ChatLayout;
