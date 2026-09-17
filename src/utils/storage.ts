import { Message, Platform, MessageCategory, Mode } from '../types';

// Local storage keys
const STORAGE_KEYS = {
  MESSAGES: 'fm_messages',
  OVERRIDES: 'fm_overrides',
  FANS: 'fm_fans',
  SETTINGS: 'fm_settings',
  SESSIONS: 'fm_sessions',
  CURRENT_SESSION: 'fm_current_session',
  HISTORY: 'fm_history',
  LAST_USED: 'fm_last_used',
  MODE: 'fm_mode',
  STREAM_PACKS: 'fm_stream_packs',
  STREAM_PACK_HISTORY: 'fm_stream_pack_history',
};

// Generate unique ID
export function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

// Messages
export function saveMessages(messages: Message[]): void {
  localStorage.setItem(STORAGE_KEYS.MESSAGES, JSON.stringify(messages));
}

export function loadMessages(): Message[] {
  const data = localStorage.getItem(STORAGE_KEYS.MESSAGES);
  return data ? JSON.parse(data) : [];
}

// Get messages for current context
export function getMessagesForContext(
  messages: Message[],
  category: MessageCategory,
  platform: Platform,
  mode: Mode,
  lastUsed: string[] = []
): Message[] {
  return messages
    .filter(msg => {
      // Check if enabled
      if (!msg.enabled) return false;
      
      // Check category
      if (msg.category !== category) return false;
      
      // Check platform (all or specific)
      if (msg.platform !== 'all' && msg.platform !== platform) return false;
      
      // Check mode (all or specific)
      if (msg.mode !== 'all' && msg.mode !== mode) return false;
      
      // Anti-repeat: exclude recently used
      if (lastUsed.includes(msg.id)) return false;
      
      return true;
    })
    .sort(() => Math.random() - 0.5); // Randomize order
}

// Get message with platform override
export function getMessageText(
  message: Message,
  platform: Platform,
  overrides: { messageId: string; platform: Platform; text: string }[]
): string {
  const override = overrides.find(
    o => o.messageId === message.id && o.platform === platform
  );
  return override ? override.text : message.text;
}

// Replace variables in text
export function replaceVariables(
  text: string,
  variables: Record<string, string>
): string {
  let result = text;
  Object.entries(variables).forEach(([key, value]) => {
    // Fix: Use \\{ and \\} to match literal { and }
    result = result.replace(new RegExp(`\\{${key}\\}`, 'g'), value);
  });
  return result;
}

// Usage history
export function saveHistory(history: any[]): void {
  localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(history));
}

export function loadHistory(): any[] {
  const data = localStorage.getItem(STORAGE_KEYS.HISTORY);
  return data ? JSON.parse(data) : [];
}

export function addToHistory(
  messageId: string,
  category: MessageCategory,
  platform: Platform,
  username?: string,
  sessionId?: string
): void {
  const history = loadHistory();
  history.unshift({
    messageId,
    category,
    platform,
    timestamp: Date.now(),
    username,
    sessionId,
  });
  // Keep only last 100 items
  if (history.length > 100) history.pop();
  saveHistory(history);
}

// Last used messages (for anti-repeat)
export function saveLastUsed(messages: string[]): void {
  localStorage.setItem(STORAGE_KEYS.LAST_USED, JSON.stringify(messages));
}

export function loadLastUsed(): string[] {
  const data = localStorage.getItem(STORAGE_KEYS.LAST_USED);
  return data ? JSON.parse(data) : [];
}

export function markAsUsed(messageId: string): void {
  const lastUsed = loadLastUsed();
  // Add to beginning
  lastUsed.unshift(messageId);
  // Keep only last 5
  if (lastUsed.length > 5) lastUsed.pop();
  saveLastUsed(lastUsed);
}

// Mode
export function saveMode(mode: string): void {
  localStorage.setItem(STORAGE_KEYS.MODE, mode);
}

export function loadMode(): string {
  return localStorage.getItem(STORAGE_KEYS.MODE) || 'offline';
}

// Stream Packs
import { StreamPack, StreamPackHistoryEntry } from '../types';

export function saveStreamPacks(packs: StreamPack[]): void {
  localStorage.setItem(STORAGE_KEYS.STREAM_PACKS, JSON.stringify(packs));
}

export function loadStreamPacks(): StreamPack[] {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.STREAM_PACKS);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function saveStreamPack(pack: StreamPack): void {
  const packs = loadStreamPacks();
  const idx = packs.findIndex(p => p.id === pack.id);
  if (idx >= 0) {
    packs[idx] = pack;
  } else {
    packs.push(pack);
  }
  saveStreamPacks(packs);
}

export function getActiveDraft(): StreamPack | null {
  const packs = loadStreamPacks();
  return packs.find(p => p.status === 'draft') || null;
}

export function saveStreamPackHistory(entries: StreamPackHistoryEntry[]): void {
  localStorage.setItem(STORAGE_KEYS.STREAM_PACK_HISTORY, JSON.stringify(entries));
}

export function loadStreamPackHistory(): StreamPackHistoryEntry[] {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.STREAM_PACK_HISTORY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function addStreamPackHistoryEntry(entry: StreamPackHistoryEntry): void {
  const entries = loadStreamPackHistory();
  entries.unshift(entry);
  if (entries.length > 100) entries.pop();
  saveStreamPackHistory(entries);
}

// Platform-specific last used (for per-platform anti-repeat)
export function savePlatformLastUsed(platform: string, messageIds: string[]): void {
  localStorage.setItem(`fm_last_used_${platform}`, JSON.stringify(messageIds));
}

export function loadPlatformLastUsed(platform: string): string[] {
  try {
    const data = localStorage.getItem(`fm_last_used_${platform}`);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function markAsUsedOnPlatform(messageId: string, platform: string): void {
  const lastUsed = loadPlatformLastUsed(platform);
  lastUsed.unshift(messageId);
  if (lastUsed.length > 10) lastUsed.pop();
  savePlatformLastUsed(platform, lastUsed);
}
