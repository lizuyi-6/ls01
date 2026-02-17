/**
 * ChatPage - ⚠️ 保留原聊天页面
 * 虫洞守护者 - 重构应用架构
 *
 * ⚠️ 重要警告：
 * 此页面为chat页面保留原实现，重构过程中绝不修改
 * 如需修改chat页面功能，请与团队负责人协商
 *
 * 用途：/chat 路由（Wormhole - 虫洞通讯）
 */

import React, { useState } from 'react';
import './ChatPage.css';

// ⚠️ 保留文件标记
const PRESERVED_MARKER = {
  file: 'ChatPage',
  status: '⚠️ 保留文件 - 请勿修改',
  modifiedBy: 'original',
  preserveDate: '2026-02-17',
};

interface Message {
  id: string;
  sender: string;
  content: string;
  timestamp: Date;
  isOwn: boolean;
}

/**
 * ChatPage - 保留原聊天页面
 *
 * 此组件完全保留原有功能实现，不做任何修改
 * 仅在文件头部添加了保留标记以供识别
 */
const ChatPage: React.FC = () => {
  // 保留原状态
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      sender: '系统',
      content: '欢迎来到虫洞通讯！',
      timestamp: new Date(),
      isOwn: false,
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [selectedChat, setSelectedChat] = useState<string | null>('general');

  // 记录保留文件访问（开发环境）
  if (process.env.NODE_ENV === 'development') {
    // eslint-disable-next-line no-console
    console.log('[ChatPage] ⚠️ 保留文件已加载，请勿修改');
  }

  // 保留原功能：发送消息
  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      sender: '我',
      content: inputValue,
      timestamp: new Date(),
      isOwn: true,
    };

    setMessages((prev) => [...prev, newMessage]);
    setInputValue('');

    // 模拟回复
    setTimeout(() => {
      const reply: Message = {
        id: (Date.now() + 1).toString(),
        sender: '系统',
        content: `你说："${inputValue}" - 这是保留功能的示例回复`,
        timestamp: new Date(),
        isOwn: false,
      };
      setMessages((prev) => [...prev, reply]);
    }, 1000);
  };

  return (
    <div className="chat-page" data-preserved="true">
      {/**
        * ⚠️ 保留区域开始
        * 以下内容完全保留，不做任何修改
        */}

      {/* 聊天头部 */}
      <div className="chat-page__header">
        <div className="chat-page__chat-info">
          <h2 className="chat-page__chat-title">综合聊天</h2>
          <span className="chat-page__chat-members">128 人在线</span>
        </div>
        <div className="chat-page__chat-actions">
          <button className="chat-page__btn-icon">📎</button>
          <button className="chat-page__btn-icon">⋯</button>
        </div>
      </div>

      {/* 消息列表 */}
      <div className="chat-page__messages">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`chat-message ${message.isOwn ? 'chat-message--own' : ''}`}
          >
            <div className="chat-message__avatar">
              {message.isOwn ? '👤' : '🤖'}
            </div>
            <div className="chat-message__content">
              <div className="chat-message__header">
                <span className="chat-message__sender">{message.sender}</span>
                <span className="chat-message__time">
                  {message.timestamp.toLocaleTimeString()}
                </span>
              </div>
              <div className="chat-message__text">{message.content}</div>
            </div>
          </div>
        ))}
      </div>

      {/* 输入区域 */}
      <div className="chat-page__input-area">
        <button className="chat-page__btn-icon">😊</button>
        <input
          type="text"
          className="chat-page__input"
          placeholder="输入消息..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
        />
        <button className="chat-page__btn-send" onClick={handleSendMessage}>
          发送
        </button>
      </div>

      {/**
        * ⚠️ 保留区域结束
        */}
    </div>
  );
};

// 导出保留标记供外部检查
export { PRESERVED_MARKER };
export default ChatPage;
