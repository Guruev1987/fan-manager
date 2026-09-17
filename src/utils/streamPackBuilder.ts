import { Message, Platform, StreamPack, StreamPackItem, PlatformPack } from '../types';
import { generateId, getMessagesForContext, loadLastUsed } from './storage';

// Categories mapping for stream pack sections
const SECTION_CATEGORIES = {
  preStreamMessages: ['next_stream'],
  pmMessages: ['private_message'],
  goingOnlineMessages: ['greeting'],
  conversationStarters: ['conversation_continuation', 'public_chat'],
};

// Default room topics per platform
const DEFAULT_ROOM_TOPICS: Record<Platform, string[]> = {
  myfreecams: [
    'Chill vibes & good chat 💜',
    'Getting to know you ✨',
    'Lazy sunday vibes 🌙',
    'Your place or mine? 😏',
  ],
  chaturbate: [
    'Come say hi 💋',
    'Good vibes only ✨',
    'Let\'s have some fun 😈',
    'Your favorite distraction 💜',
  ],
  stripchat: [
    'Hey babe 💋',
    'Let\'s play 😏',
    'Good energy only ✨',
    'Come hang out 💜',
  ],
  custom: [
    'Welcome to my stream 💜',
    'Let\'s have fun ✨',
    'Good vibes only 💋',
    'Come say hi 😏',
  ],
};

// Default checklist items
const DEFAULT_CHECKLIST = [
  { id: 'chk_1', type: 'checklist_item' as const, text: 'Check lighting & camera', pinned: false, copied: false },
  { id: 'chk_2', type: 'checklist_item' as const, text: 'Test microphone', pinned: false, copied: false },
  { id: 'chk_3', type: 'checklist_item' as const, text: 'Set up background', pinned: false, copied: false },
  { id: 'chk_4', type: 'checklist_item' as const, text: 'Prepare drinks/snacks', pinned: false, copied: false },
  { id: 'chk_5', type: 'checklist_item' as const, text: 'Check internet connection', pinned: false, copied: false },
];

function pickRandom<T>(arr: T[], count: number): T[] {
  const shuffled = [...arr].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

function messageToPackItem(msg: Message, type: StreamPackItem['type']): StreamPackItem {
  return {
    id: generateId(),
    type,
    text: msg.text,
    category: msg.category,
    pinned: false,
    copied: false,
    sourceMessageId: msg.id,
  };
}

export function buildPlatformPack(
  platform: Platform,
  messages: Message[],
  lastCopied: string[] = []
): PlatformPack {
  const mode = 'before_stream';
  
  // Room topics - pick 3 random from defaults
  const roomTopics: StreamPackItem[] = pickRandom(DEFAULT_ROOM_TOPICS[platform], 3).map(text => ({
    id: generateId(),
    type: 'room_topic' as const,
    text,
    pinned: false,
    copied: false,
  }));
  
  // Pre-stream messages
  const preStreamMsgs = getMessagesForContext(messages, 'next_stream', platform, mode, lastCopied);
  const preStreamMessages = pickRandom(preStreamMsgs, 3).map(m => messageToPackItem(m, 'pre_stream_message'));
  
  // PM messages
  const pmMsgs = getMessagesForContext(messages, 'private_message', platform, 'live', lastCopied);
  const pmMessages = pickRandom(pmMsgs, 3).map(m => messageToPackItem(m, 'pm_message'));
  
  // Going online messages (greeting)
  const greetingMsgs = getMessagesForContext(messages, 'greeting', platform, 'live', lastCopied);
  const goingOnlineMessages = pickRandom(greetingMsgs, 3).map(m => messageToPackItem(m, 'going_online'));
  
  // Conversation starters
  const convMsgs = [
    ...getMessagesForContext(messages, 'conversation_continuation', platform, 'live', lastCopied),
    ...getMessagesForContext(messages, 'public_chat', platform, 'live', lastCopied),
  ];
  const conversationStarters = pickRandom(convMsgs, 3).map(m => messageToPackItem(m, 'conversation_starter'));
  
  // Checklist
  const checklist = DEFAULT_CHECKLIST.map(item => ({ ...item, id: generateId() }));
  
  return {
    platform,
    roomTopics,
    preStreamMessages,
    pmMessages,
    goingOnlineMessages,
    conversationStarters,
    checklist,
  };
}

export function buildStreamPack(
  messages: Message[],
  platforms: Platform[] = ['myfreecams', 'chaturbate', 'stripchat', 'custom']
): StreamPack {
  const lastCopied = loadLastUsed();
  
  const platformPacks = {} as { [key in Platform]: PlatformPack };
  
  platforms.forEach(platform => {
    platformPacks[platform] = buildPlatformPack(platform, messages, lastCopied);
  });
  
  return {
    id: generateId(),
    createdAt: Date.now(),
    status: 'draft',
    platforms: platformPacks,
  };
}

export function getPackProgress(pack: PlatformPack): { copied: number; total: number } {
  const allItems = [
    ...pack.roomTopics,
    ...pack.preStreamMessages,
    ...pack.pmMessages,
    ...pack.goingOnlineMessages,
    ...pack.conversationStarters,
    ...pack.checklist,
  ];
  
  const copied = allItems.filter(i => i.copied).length;
  return { copied, total: allItems.length };
}

export function regenerateSection(
  pack: PlatformPack,
  section: keyof Omit<PlatformPack, 'platform'>,
  messages: Message[],
  lastCopied: string[] = []
): PlatformPack {
  const newPack = { ...pack };
  const currentItems = newPack[section] as StreamPackItem[];
  
  // Keep pinned items
  const pinnedItems = currentItems.filter(i => i.pinned);
  
  // Generate new items for non-pinned slots
  const slotsNeeded = currentItems.length - pinnedItems.length;
  
  let newItems: StreamPackItem[] = [];
  
  switch (section) {
    case 'roomTopics': {
      const topics = pickRandom(DEFAULT_ROOM_TOPICS[pack.platform], slotsNeeded).map(text => ({
        id: generateId(),
        type: 'room_topic' as const,
        text,
        pinned: false,
        copied: false,
      }));
      newItems = [...pinnedItems, ...topics];
      break;
    }
    case 'preStreamMessages': {
      const msgs = getMessagesForContext(messages, 'next_stream', pack.platform, 'before_stream', lastCopied);
      newItems = [...pinnedItems, ...pickRandom(msgs, slotsNeeded).map(m => messageToPackItem(m, 'pre_stream_message'))];
      break;
    }
    case 'pmMessages': {
      const msgs = getMessagesForContext(messages, 'private_message', pack.platform, 'live', lastCopied);
      newItems = [...pinnedItems, ...pickRandom(msgs, slotsNeeded).map(m => messageToPackItem(m, 'pm_message'))];
      break;
    }
    case 'goingOnlineMessages': {
      const msgs = getMessagesForContext(messages, 'greeting', pack.platform, 'live', lastCopied);
      newItems = [...pinnedItems, ...pickRandom(msgs, slotsNeeded).map(m => messageToPackItem(m, 'going_online'))];
      break;
    }
    case 'conversationStarters': {
      const msgs = [
        ...getMessagesForContext(messages, 'conversation_continuation', pack.platform, 'live', lastCopied),
        ...getMessagesForContext(messages, 'public_chat', pack.platform, 'live', lastCopied),
      ];
      newItems = [...pinnedItems, ...pickRandom(msgs, slotsNeeded).map(m => messageToPackItem(m, 'conversation_starter'))];
      break;
    }
    case 'checklist': {
      newItems = DEFAULT_CHECKLIST.map(item => ({ ...item, id: generateId() }));
      break;
    }
  }
  
  (newPack as any)[section] = newItems;
  return newPack;
}

export function togglePinItem(pack: PlatformPack, section: keyof Omit<PlatformPack, 'platform'>, itemId: string): PlatformPack {
  const newPack = { ...pack };
  const items = [...(newPack[section] as StreamPackItem[])];
  const idx = items.findIndex(i => i.id === itemId);
  if (idx >= 0) {
    items[idx] = { ...items[idx], pinned: !items[idx].pinned };
  }
  (newPack as any)[section] = items;
  return newPack;
}

export function markItemCopied(pack: PlatformPack, section: keyof Omit<PlatformPack, 'platform'>, itemId: string): PlatformPack {
  const newPack = { ...pack };
  const items = [...(newPack[section] as StreamPackItem[])];
  const idx = items.findIndex(i => i.id === itemId);
  if (idx >= 0) {
    items[idx] = { ...items[idx], copied: true };
  }
  (newPack as any)[section] = items;
  return newPack;
}
