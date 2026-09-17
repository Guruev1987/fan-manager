// Core types for Fan Manager

export type Mode = 'before_stream' | 'live' | 'offline';
export type Platform = 'myfreecams' | 'chaturbate' | 'stripchat' | 'custom';
export type MessageCategory = 
  | 'greeting'
  | 'returning_user'
  | 'regular_viewer'
  | 'compliment_response'
  | 'teasing_flirty'
  | 'conversation_continuation'
  | 'tip_reaction'
  | 'private_message'
  | 'public_chat'
  | 'goodbye'
  | 'be_right_back'
  | 'stream_ending'
  | 'next_stream'
  | 'missed_you'
  | 'after_stream'
  | 're_engagement';

export type Tone = 'friendly' | 'playful' | 'flirty' | 'warm' | 'casual';
export type Length = 'short' | 'medium';

export interface Message {
  id: string;
  category: MessageCategory;
  subcategory?: string;
  platform: Platform | 'all';
  mode: Mode | 'all';
  text: string;
  tags: string[];
  favorite: boolean;
  enabled: boolean;
  createdAt: number;
  updatedAt: number;
}

export interface MessageOverride {
  messageId: string;
  platform: Platform;
  text: string;
}

export interface Fan {
  id: string;
  username: string;
  platform: Platform;
  tags: string[];
  lastInteraction: number;
  notes: string;
  favorite: boolean;
  platforms: {
    platform: Platform;
    username: string;
  }[];
}

export interface StreamSession {
  id: string;
  startTime: number;
  endTime?: number;
  date: string;
  platforms: Platform[];
  topicsUsed: string[];
  messagesUsed: string[];
}

export interface Schedule {
  dayOfWeek: number; // 0 = Sunday, 1 = Monday, etc.
  startTime: string; // HH:MM
  endTime: string; // HH:MM
  enabled: boolean;
}

export interface Settings {
  timezone: string;
  schedule: Schedule[];
  currentPlatform: Platform;
  customPlatformName?: string;
}

export interface UsageHistory {
  messageId: string;
  category: MessageCategory;
  platform: Platform;
  timestamp: number;
  username?: string;
  sessionId?: string;
}

export interface AppState {
  mode: Mode;
  settings: Settings;
  messages: Message[];
  overrides: MessageOverride[];
  fans: Fan[];
  sessions: StreamSession[];
  currentSession?: StreamSession;
  history: UsageHistory[];
  lastUsedMessages: string[];
}

// Prepare Stream types
export type StreamPackItemType = 
  | 'room_topic'
  | 'pre_stream_message'
  | 'pm_message'
  | 'going_online'
  | 'conversation_starter'
  | 'checklist_item';

export interface StreamPackItem {
  id: string;
  type: StreamPackItemType;
  text: string;
  category?: MessageCategory;
  pinned: boolean;
  copied: boolean;
  sourceMessageId?: string; // ID из основной библиотеки
}

export interface PlatformPack {
  platform: Platform;
  roomTopics: StreamPackItem[];
  preStreamMessages: StreamPackItem[];
  pmMessages: StreamPackItem[];
  goingOnlineMessages: StreamPackItem[];
  conversationStarters: StreamPackItem[];
  checklist: StreamPackItem[];
}

export interface StreamPack {
  id: string;
  createdAt: number;
  status: 'draft' | 'active' | 'completed';
  platforms: {
    [key in Platform]: PlatformPack;
  };
}

export interface StreamPackHistoryEntry {
  id: string;
  packId: string;
  date: string;
  platform: Platform;
  itemsUsed: string[];
  timestamp: number;
}
