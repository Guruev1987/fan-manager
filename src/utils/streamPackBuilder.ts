import { Message, Platform, StreamPack, StreamPackItem, PlatformPack, StreamPackItemType } from '../types';
import { generateId, getMessagesForContext, loadPlatformLastUsed, loadLastUsed } from './storage';

export type PackSection = 'roomTopics' | 'preStreamMessages' | 'pmMessages' | 'goingOnlineMessages' | 'conversationStarters' | 'checklist';

// Categories mapping for stream pack sections
const SECTION_CATEGORIES: Record<string, string[]> = {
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
    'Your place or mine? 😏',
    'Lazy night in 🌙',
    'Come keep me company 💋',
  ],
  chaturbate: [
    'Come say hi 💋',
    'Good vibes only ✨',
    'Let\'s have some fun 😈',
    'Your favorite distraction 💜',
    'Just for you tonight 💋',
  ],
  stripchat: [
    'Hey babe 💋',
    'Let\'s play 😏',
    'Good energy only ✨',
    'Come hang out 💜',
    'Your turn to entertain me 💋',
  ],
  custom: [
    'Welcome to my stream 💜',
    'Let\'s have fun ✨',
    'Good vibes only 💋',
    'Come say hi 😏',
    'Ready for you 💋',
  ],
};

// Default checklist items
const DEFAULT_CHECKLIST_TEXTS = [
  'Room topic selected',
  'Pre-stream message sent',
  'Regulars contacted',
  'Platforms ready',
  'Lighting & camera checked',
];

function pickRandom<T>(arr: T[], count: number, exclude: string[] = []): T[] {
  const filtered = arr.filter((_, i) => !exclude.includes(String(i)));
  const shuffled = [...(filtered.length > 0 ? filtered : arr)].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

function messageToPackItem(msg: Message, type: StreamPackItemType): StreamPackItem {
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

// Get candidates with anti-repeat logic
function getCandidatesWithAntiRepeat(
  messages: Message[],
  category: string,
  platform: Platform,
  mode: 'before_stream' | 'live',
  platformLastUsed: string[],
  globalLastUsed: string[]
): Message[] {
  // Hard anti-repeat: exclude recently copied on this platform
  const candidates = messages.filter(msg => {
    if (!msg.enabled) return false;
    if (msg.category !== category) return false;
    if (msg.platform !== 'all' && msg.platform !== platform) return false;
    if (msg.mode !== 'all' && msg.mode !== mode) return false;
    // Hard anti-repeat: exclude recently copied on this platform
    if (platformLastUsed.includes(msg.id)) return false;
    return true;
  });

  // Sort: fresh first, then previously generated but unused, then older used
  return candidates.sort(() => Math.random() - 0.5);
}

export function buildPlatformPack(
  platform: Platform,
  messages: Message[]
): PlatformPack {
  const platformLastUsed = loadPlatformLastUsed(platform);
  const globalLastUsed = loadLastUsed();
  
  // Room topics - pick 3 random from defaults
  const roomTopics: StreamPackItem[] = pickRandom(DEFAULT_ROOM_TOPICS[platform], 3).map(text => ({
    id: generateId(),
    type: 'room_topic' as const,
    text,
    pinned: false,
    copied: false,
  }));
  
  // Pre-stream messages
  const preStreamCandidates = getCandidatesWithAntiRepeat(
    messages, 'next_stream', platform, 'before_stream', platformLastUsed, globalLastUsed
  );
  const preStreamMessages = pickRandom(preStreamCandidates, 3).map(m => messageToPackItem(m, 'pre_stream_message'));
  
  // PM messages
  const pmCandidates = getCandidatesWithAntiRepeat(
    messages, 'private_message', platform, 'live', platformLastUsed, globalLastUsed
  );
  const pmMessages = pickRandom(pmCandidates, 3).map(m => messageToPackItem(m, 'pm_message'));
  
  // Going online messages (greeting)
  const greetingCandidates = getCandidatesWithAntiRepeat(
    messages, 'greeting', platform, 'live', platformLastUsed, globalLastUsed
  );
  const goingOnlineMessages = pickRandom(greetingCandidates, 3).map(m => messageToPackItem(m, 'going_online'));
  
  // Conversation starters
  const convCandidates = [
    ...getCandidatesWithAntiRepeat(messages, 'conversation_continuation', platform, 'live', platformLastUsed, globalLastUsed),
    ...getCandidatesWithAntiRepeat(messages, 'public_chat', platform, 'live', platformLastUsed, globalLastUsed),
  ];
  const conversationStarters = pickRandom(convCandidates, 3).map(m => messageToPackItem(m, 'conversation_starter'));
  
  // Checklist
  const checklist: StreamPackItem[] = DEFAULT_CHECKLIST_TEXTS.map(text => ({
    id: generateId(),
    type: 'checklist_item' as const,
    text,
    pinned: false,
    copied: false,
  }));
  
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
  const platformPacks = {} as { [key in Platform]: PlatformPack };
  
  platforms.forEach(platform => {
    platformPacks[platform] = buildPlatformPack(platform, messages);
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
  section: PackSection,
  messages: Message[]
): PlatformPack {
  const newPack = { ...pack };
  const currentItems = newPack[section] as StreamPackItem[];
  
  // Keep pinned items
  const pinnedItems = currentItems.filter(i => i.pinned);
  const slotsNeeded = currentItems.length - pinnedItems.length;
  
  if (slotsNeeded <= 0) {
    return newPack;
  }
  
  let newItems: StreamPackItem[] = [];
  const platformLastUsed = loadPlatformLastUsed(pack.platform);
  const globalLastUsed = loadLastUsed();
  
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
      const candidates = getCandidatesWithAntiRepeat(messages, 'next_stream', pack.platform, 'before_stream', platformLastUsed, globalLastUsed);
      newItems = [...pinnedItems, ...pickRandom(candidates, slotsNeeded).map(m => messageToPackItem(m, 'pre_stream_message'))];
      break;
    }
    case 'pmMessages': {
      const candidates = getCandidatesWithAntiRepeat(messages, 'private_message', pack.platform, 'live', platformLastUsed, globalLastUsed);
      newItems = [...pinnedItems, ...pickRandom(candidates, slotsNeeded).map(m => messageToPackItem(m, 'pm_message'))];
      break;
    }
    case 'goingOnlineMessages': {
      const candidates = getCandidatesWithAntiRepeat(messages, 'greeting', pack.platform, 'live', platformLastUsed, globalLastUsed);
      newItems = [...pinnedItems, ...pickRandom(candidates, slotsNeeded).map(m => messageToPackItem(m, 'going_online'))];
      break;
    }
    case 'conversationStarters': {
      const candidates = [
        ...getCandidatesWithAntiRepeat(messages, 'conversation_continuation', pack.platform, 'live', platformLastUsed, globalLastUsed),
        ...getCandidatesWithAntiRepeat(messages, 'public_chat', pack.platform, 'live', platformLastUsed, globalLastUsed),
      ];
      newItems = [...pinnedItems, ...pickRandom(candidates, slotsNeeded).map(m => messageToPackItem(m, 'conversation_starter'))];
      break;
    }
    case 'checklist': {
      newItems = DEFAULT_CHECKLIST_TEXTS.map(text => ({
        id: generateId(),
        type: 'checklist_item' as const,
        text,
        pinned: false,
        copied: false,
      }));
      break;
    }
  }
  
  (newPack as any)[section] = newItems;
  return newPack;
}

export function togglePinItem(pack: PlatformPack, section: PackSection, itemId: string): PlatformPack {
  const newPack = { ...pack };
  const items = [...(newPack[section] as StreamPackItem[])];
  const idx = items.findIndex(i => i.id === itemId);
  if (idx >= 0) {
    items[idx] = { ...items[idx], pinned: !items[idx].pinned };
  }
  (newPack as any)[section] = items;
  return newPack;
}

export function markItemCopied(pack: PlatformPack, section: PackSection, itemId: string): PlatformPack {
  const newPack = { ...pack };
  const items = [...(newPack[section] as StreamPackItem[])];
  const idx = items.findIndex(i => i.id === itemId);
  if (idx >= 0) {
    items[idx] = { ...items[idx], copied: true };
  }
  (newPack as any)[section] = items;
  return newPack;
}

export function toggleChecklistItem(pack: PlatformPack, itemId: string): PlatformPack {
  const newPack = { ...pack };
  const items = [...newPack.checklist];
  const idx = items.findIndex(i => i.id === itemId);
  if (idx >= 0) {
    items[idx] = { ...items[idx], copied: !items[idx].copied };
  }
  newPack.checklist = items;
  return newPack;
}
