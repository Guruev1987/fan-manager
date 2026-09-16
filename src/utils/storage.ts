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
