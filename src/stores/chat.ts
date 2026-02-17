/**
 * @fileoverview Chat State Store - ⚠️ 保留原状态管理
 *
 * ⚠️ 重要警告：
 * 此文件为chat页面保留原状态管理，重构过程中绝不修改
 * 任何修改此文件的行为都可能导致chat功能失效
 *
 * 用途：Wormhole (chat页面) 状态管理
 *
 * 虫洞守护者 - 重构应用架构
 */

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// ============================================
// ⚠️ 保留文件标记
// ============================================

export const PRESERVED_MARKER = {
  file: 'chat.ts',
  status: '⚠️ 保留文件 - 请勿修改',
  modifiedBy: 'original',
  preserveDate: '2026-02-17',
  warning: '修改此文件可能导致chat功能失效',
};

// ============================================
// 类型定义（保留原有类型）
// ============================================

export interface Message {
  id: string;
  content: string;
  sender: 'user' | 'system' | 'other';
  timestamp: number;
  type?: 'text' | 'image' | 'file';
  metadata?: Record<string, unknown>;
}

export interface Conversation {
  id: string;
  title: string;
  participants: string[];
  messages: Message[];
  lastActivity: number;
  unreadCount: number;
  isPinned?: boolean;
}

export interface User {
  id: string;
  name: string;
  avatar?: string;
  status: 'online' | 'offline' | 'away' | 'busy';
  lastSeen?: number;
}

export interface ChatSettings {
  theme: 'light' | 'dark' | 'system';
  fontSize: 'small' | 'medium' | 'large';
  notifications: boolean;
  soundEnabled: boolean;
  enterToSend: boolean;
}

export interface ChatState {
  // 会话数据
  conversations: Conversation[];
  currentConversationId: string | null;

  // 用户数据
  currentUser: User | null;
  onlineUsers: User[];

  // 设置
  settings: ChatSettings;

  // UI状态
  isLoading: boolean;
  error: string | null;
  sidebarOpen: boolean;

  // Actions
  setCurrentConversation: (id: string | null) => void;
  addMessage: (conversationId: string, message: Message) => void;
  updateMessage: (conversationId: string, messageId: string, updates: Partial<Message>) => void;
  deleteMessage: (conversationId: string, messageId: string) => void;
  createConversation: (conversation: Omit<Conversation, 'id' | 'messages'>) => string;
  deleteConversation: (id: string) => void;
  pinConversation: (id: string, pinned: boolean) => void;
  markAsRead: (conversationId: string) => void;
  updateSettings: (settings: Partial<ChatSettings>) => void;
  setOnlineUsers: (users: User[]) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  toggleSidebar: () => void;
}

// ============================================
// 默认设置（保留原有默认值）
// ============================================

const DEFAULT_SETTINGS: ChatSettings = {
  theme: 'system',
  fontSize: 'medium',
  notifications: true,
  soundEnabled: true,
  enterToSend: true,
};

const DEFAULT_STATE: Omit<ChatState, keyof ChatState> = {
  conversations: [],
  currentConversationId: null,
  currentUser: null,
  onlineUsers: [],
  settings: DEFAULT_SETTINGS,
  isLoading: false,
  error: null,
  sidebarOpen: true,
};

// ============================================
// Chat Store（保留原有实现）
// ============================================

export const useChatStore = create<ChatState>()(
  persist(
    (set, get) => ({
      ...DEFAULT_STATE,

      // 设置当前会话
      setCurrentConversation: (id) => {
        set({ currentConversationId: id });
      },

      // 添加消息
      addMessage: (conversationId, message) => {
        set((state) => ({
          conversations: state.conversations.map((conv) =>
            conv.id === conversationId
              ? {
                  ...conv,
                  messages: [...conv.messages, message],
                  lastActivity: Date.now(),
                }
              : conv
          ),
        }));
      },

      // 更新消息
      updateMessage: (conversationId, messageId, updates) => {
        set((state) => ({
          conversations: state.conversations.map((conv) =>
            conv.id === conversationId
              ? {
                  ...conv,
                  messages: conv.messages.map((msg) =>
                    msg.id === messageId ? { ...msg, ...updates } : msg
                  ),
                }
              : conv
          ),
        }));
      },

      // 删除消息
      deleteMessage: (conversationId, messageId) => {
        set((state) => ({
          conversations: state.conversations.map((conv) =>
            conv.id === conversationId
              ? {
                  ...conv,
                  messages: conv.messages.filter((msg) => msg.id !== messageId),
                }
              : conv
          ),
        }));
      },

      // 创建会话
      createConversation: (conversation) => {
        const id = `conv_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
        const newConversation: Conversation = {
          id,
          ...conversation,
          messages: [],
          lastActivity: Date.now(),
          unreadCount: 0,
        };
        set((state) => ({
          conversations: [...state.conversations, newConversation],
        }));
        return id;
      },

      // 删除会话
      deleteConversation: (id) => {
        set((state) => ({
          conversations: state.conversations.filter((conv) => conv.id !== id),
          currentConversationId:
            state.currentConversationId === id ? null : state.currentConversationId,
        }));
      },

      // 置顶会话
      pinConversation: (id, pinned) => {
        set((state) => ({
          conversations: state.conversations.map((conv) =>
            conv.id === id ? { ...conv, isPinned: pinned } : conv
          ),
        }));
      },

      // 标记为已读
      markAsRead: (conversationId) => {
        set((state) => ({
          conversations: state.conversations.map((conv) =>
            conv.id === conversationId ? { ...conv, unreadCount: 0 } : conv
          ),
        }));
      },

      // 更新设置
      updateSettings: (settings) => {
        set((state) => ({
          settings: { ...state.settings, ...settings },
        }));
      },

      // 设置在线用户
      setOnlineUsers: (users) => {
        set({ onlineUsers: users });
      },

      // 设置加载状态
      setLoading: (loading) => {
        set({ isLoading: loading });
      },

      // 设置错误
      setError: (error) => {
        set({ error });
      },

      // 切换侧边栏
      toggleSidebar: () => {
        set((state) => ({ sidebarOpen: !state.sidebarOpen }));
      },
    }),
    {
      name: 'chat-store', // localStorage key
      partialize: (state) => ({
        conversations: state.conversations,
        currentConversationId: state.currentConversationId,
        settings: state.settings,
        sidebarOpen: state.sidebarOpen,
      }),
    }
  )
);

// ============================================
// 便捷 Hook 导出（保留原有导出）
// ============================================

/**
 * 获取当前会话
 */
export const useCurrentConversation = () =>
  useChatStore((state) =>
    state.conversations.find((conv) => conv.id === state.currentConversationId)
  );

/**
 * 获取未读消息数
 */
export const useUnreadCount = () =>
  useChatStore((state) =>
    state.conversations.reduce((sum, conv) => sum + (conv.unreadCount || 0), 0)
  );

/**
 * 获取Chat Actions
 */
export const useChatActions = () =>
  useChatStore((state) => ({
    setCurrentConversation: state.setCurrentConversation,
    addMessage: state.addMessage,
    updateMessage: state.updateMessage,
    deleteMessage: state.deleteMessage,
    createConversation: state.createConversation,
    deleteConversation: state.deleteConversation,
    pinConversation: state.pinConversation,
    markAsRead: state.markAsRead,
    updateSettings: state.updateSettings,
    setOnlineUsers: state.setOnlineUsers,
    setLoading: state.setLoading,
    setError: state.setError,
    toggleSidebar: state.toggleSidebar,
  }));

export { PRESERVED_MARKER };
export default useChatStore;
