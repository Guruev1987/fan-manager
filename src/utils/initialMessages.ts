import { Message } from '../types';
import { generateId } from './storage';

// Initial message templates
export function createInitialMessages(): Message[] {
  const now = Date.now();
  
  const templates: Omit<Message, 'id' | 'createdAt' | 'updatedAt'>[] = [
    // === LIVE MODE ===
    
    // Greeting (15 variants)
    { category: 'greeting', platform: 'all', mode: 'live', text: 'Hey babe! Welcome to the stream 💋', tags: ['friendly'], favorite: false, enabled: true },
    { category: 'greeting', platform: 'all', mode: 'live', text: 'Hey gorgeous! So glad you\'re here ✨', tags: ['warm'], favorite: false, enabled: true },
    { category: 'greeting', platform: 'all', mode: 'live', text: 'Hey {name}! Look who decided to show up 😏', tags: ['playful'], favorite: false, enabled: true },
    { category: 'greeting', platform: 'all', mode: 'live', text: 'Welcome in babe! Ready to have some fun? 💜', tags: ['friendly'], favorite: false, enabled: true },
    { category: 'greeting', platform: 'all', mode: 'live', text: 'Hey there! You made my night by showing up 💋', tags: ['warm'], favorite: false, enabled: true },
    { category: 'greeting', platform: 'all', mode: 'live', text: 'Hey sexy! Come closer, I want to see you better 😈', tags: ['flirty'], favorite: false, enabled: true },
    { category: 'greeting', platform: 'all', mode: 'live', text: 'Oh hey! I was just thinking about having some fun 💋', tags: ['playful'], favorite: false, enabled: true },
    { category: 'greeting', platform: 'all', mode: 'live', text: 'Welcome babe! You look like trouble... I like that 😏', tags: ['flirty'], favorite: false, enabled: true },
    { category: 'greeting', platform: 'all', mode: 'live', text: 'Hey handsome! What brings you to my room tonight? 💜', tags: ['friendly'], favorite: false, enabled: true },
    { category: 'greeting', platform: 'all', mode: 'live', text: 'Oh hi there! Stay a while, I\'m just getting started ✨', tags: ['warm'], favorite: false, enabled: true },
    { category: 'greeting', platform: 'all', mode: 'live', text: 'Hey babe! Perfect timing, I was just about to get naughty 😈', tags: ['flirty'], favorite: false, enabled: true },
    { category: 'greeting', platform: 'all', mode: 'live', text: 'Welcome to my little corner of paradise 💋', tags: ['warm'], favorite: false, enabled: true },
    { category: 'greeting', platform: 'all', mode: 'live', text: 'Hey you! Don\'t be shy, come say hi properly 😏', tags: ['playful'], favorite: false, enabled: true },
    { category: 'greeting', platform: 'all', mode: 'live', text: 'Oh hello gorgeous! I love your username 💜', tags: ['friendly'], favorite: false, enabled: true },
    { category: 'greeting', platform: 'all', mode: 'live', text: 'Hey babe! You just made my room 10x better 💋', tags: ['warm'], favorite: false, enabled: true },
    
    // Returning user (15 variants)
    { category: 'returning_user', platform: 'all', mode: 'live', text: 'Hey {name}! There you are 💜 Missed you', tags: ['warm'], favorite: false, enabled: true },
    { category: 'returning_user', platform: 'all', mode: 'live', text: 'Welcome back babe! Been thinking about you 😏', tags: ['flirty'], favorite: false, enabled: true },
    { category: 'returning_user', platform: 'all', mode: 'live', text: 'Hey {name}! Good to see you again ✨', tags: ['friendly'], favorite: false, enabled: true },
    { category: 'returning_user', platform: 'all', mode: 'live', text: 'Look who\'s back! I was wondering when you\'d show up 💋', tags: ['playful'], favorite: false, enabled: true },
    { category: 'returning_user', platform: 'all', mode: 'live', text: 'Hey babe! Perfect timing as always 💜', tags: ['warm'], favorite: false, enabled: true },
    { category: 'returning_user', platform: 'all', mode: 'live', text: 'Oh {name}! I knew you\'d come back 😈', tags: ['flirty'], favorite: false, enabled: true },
    { category: 'returning_user', platform: 'all', mode: 'live', text: 'Welcome back! I saved a special spot just for you 💋', tags: ['warm'], favorite: false, enabled: true },
    { category: 'returning_user', platform: 'all', mode: 'live', text: 'Hey {name}! You always know how to make me smile ✨', tags: ['friendly'], favorite: false, enabled: true },
    { category: 'returning_user', platform: 'all', mode: 'live', text: 'There\'s my favorite viewer! Been waiting for you 💜', tags: ['warm'], favorite: false, enabled: true },
    { category: 'returning_user', platform: 'all', mode: 'live', text: 'Oh hey {name}! Ready for round two? 😏', tags: ['playful'], favorite: false, enabled: true },
    { category: 'returning_user', platform: 'all', mode: 'live', text: 'Welcome back babe! I have something special for you 💋', tags: ['flirty'], favorite: false, enabled: true },
    { category: 'returning_user', platform: 'all', mode: 'live', text: 'Hey {name}! You just made my night ✨', tags: ['warm'], favorite: false, enabled: true },
    { category: 'returning_user', platform: 'all', mode: 'live', text: 'Look who decided to grace me with their presence 😈', tags: ['playful'], favorite: false, enabled: true },
    { category: 'returning_user', platform: 'all', mode: 'live', text: 'Hey babe! I was just talking about you 💋', tags: ['flirty'], favorite: false, enabled: true },
    { category: 'returning_user', platform: 'all', mode: 'live', text: 'Welcome back {name}! My room feels complete now 💜', tags: ['warm'], favorite: false, enabled: true },
    
    // Regular viewer (15 variants)
    { category: 'regular_viewer', platform: 'all', mode: 'live', text: 'Hey {name}! My favorite viewer 💋', tags: ['warm'], favorite: false, enabled: true },
    { category: 'regular_viewer', platform: 'all', mode: 'live', text: 'There\'s my regular! How\'s your day going? 💜', tags: ['friendly'], favorite: false, enabled: true },
    { category: 'regular_viewer', platform: 'all', mode: 'live', text: 'Hey babe! Always love seeing you here 😏', tags: ['flirty'], favorite: false, enabled: true },
    { category: 'regular_viewer', platform: 'all', mode: 'live', text: 'You always know how to make me smile {name} ✨', tags: ['warm'], favorite: false, enabled: true },
    { category: 'regular_viewer', platform: 'all', mode: 'live', text: 'Hey {name}! You make this stream better 💋', tags: ['warm'], favorite: false, enabled: true },
    { category: 'regular_viewer', platform: 'all', mode: 'live', text: 'There\'s my VIP! Ready for another show? 😈', tags: ['flirty'], favorite: false, enabled: true },
    { category: 'regular_viewer', platform: 'all', mode: 'live', text: 'Hey {name}! You\'re the reason I love doing this 💜', tags: ['warm'], favorite: false, enabled: true },
    { category: 'regular_viewer', platform: 'all', mode: 'live', text: 'Oh {name}! My room wouldn\'t be the same without you ✨', tags: ['friendly'], favorite: false, enabled: true },
    { category: 'regular_viewer', platform: 'all', mode: 'live', text: 'Hey babe! You always show up at the perfect time 💋', tags: ['warm'], favorite: false, enabled: true },
    { category: 'regular_viewer', platform: 'all', mode: 'live', text: 'There\'s my favorite! What mischief are we getting into today? 😏', tags: ['playful'], favorite: false, enabled: true },
    { category: 'regular_viewer', platform: 'all', mode: 'live', text: 'Hey {name}! I was hoping you\'d drop by 💜', tags: ['warm'], favorite: false, enabled: true },
    { category: 'regular_viewer', platform: 'all', mode: 'live', text: 'You know the way to my heart {name} 💋', tags: ['flirty'], favorite: false, enabled: true },
    { category: 'regular_viewer', platform: 'all', mode: 'live', text: 'Hey babe! You\'re like my good luck charm ✨', tags: ['friendly'], favorite: false, enabled: true },
    { category: 'regular_viewer', platform: 'all', mode: 'live', text: 'Oh {name}! My favorite distraction 😈', tags: ['playful'], favorite: false, enabled: true },
    { category: 'regular_viewer', platform: 'all', mode: 'live', text: 'Hey {name}! You always brighten my day 💜', tags: ['warm'], favorite: false, enabled: true },
    
    // Compliment response
    { category: 'compliment_response', platform: 'all', mode: 'live', text: 'Aww you\'re making me blush 🙈💋', tags: ['friendly'], favorite: false, enabled: true },
    { category: 'compliment_response', platform: 'all', mode: 'live', text: 'Stop it! You\'re too sweet 💜', tags: ['warm'], favorite: false, enabled: true },
    { category: 'compliment_response', platform: 'all', mode: 'live', text: 'Takes one to know one babe 😏', tags: ['flirty'], favorite: false, enabled: true },
    { category: 'compliment_response', platform: 'all', mode: 'live', text: 'You always know what to say ✨', tags: ['warm'], favorite: false, enabled: true },
    { category: 'compliment_response', platform: 'all', mode: 'live', text: 'Oh stop it... but thank you babe 💋', tags: ['friendly'], favorite: false, enabled: true },
    
    // Teasing/flirty
    { category: 'teasing_flirty', platform: 'all', mode: 'live', text: 'You\'re making it hard to focus babe 😏', tags: ['flirty'], favorite: false, enabled: true },
    { category: 'teasing_flirty', platform: 'all', mode: 'live', text: 'If you only knew what I\'m thinking right now... 💋', tags: ['flirty'], favorite: false, enabled: true },
    { category: 'teasing_flirty', platform: 'all', mode: 'live', text: 'Come a little closer... I have a secret 😏', tags: ['flirty'], favorite: false, enabled: true },
    { category: 'teasing_flirty', platform: 'all', mode: 'live', text: 'I\'m feeling dangerous tonight babe 💜', tags: ['flirty'], favorite: false, enabled: true },
    { category: 'teasing_flirty', platform: 'all', mode: 'live', text: 'You think you can handle me? 😏💋', tags: ['flirty'], favorite: false, enabled: true },
    
    // Conversation continuation
    { category: 'conversation_continuation', platform: 'all', mode: 'live', text: 'So what else is on your mind babe? 💜', tags: ['friendly'], favorite: false, enabled: true },
    { category: 'conversation_continuation', platform: 'all', mode: 'live', text: 'Tell me more... I\'m listening 💋', tags: ['warm'], favorite: false, enabled: true },
    { category: 'conversation_continuation', platform: 'all', mode: 'live', text: 'And then what happened? 😏', tags: ['friendly'], favorite: false, enabled: true },
    { category: 'conversation_continuation', platform: 'all', mode: 'live', text: 'I love hearing about your day babe ✨', tags: ['warm'], favorite: false, enabled: true },
    { category: 'conversation_continuation', platform: 'all', mode: 'live', text: 'Keep going... you have my full attention 💜', tags: ['warm'], favorite: false, enabled: true },
    
    // Tip reaction
    { category: 'tip_reaction', platform: 'all', mode: 'live', text: 'OMG thank you so much babe! 💋💜', tags: ['warm'], favorite: false, enabled: true },
    { category: 'tip_reaction', platform: 'all', mode: 'live', text: 'You just made my day! Thank you ✨', tags: ['warm'], favorite: false, enabled: true },
    { category: 'tip_reaction', platform: 'all', mode: 'live', text: 'Aww babe you\'re too generous 💜', tags: ['warm'], favorite: false, enabled: true },
    { category: 'tip_reaction', platform: 'all', mode: 'live', text: 'Thank you so much! You\'re amazing 💋', tags: ['warm'], favorite: false, enabled: true },
    { category: 'tip_reaction', platform: 'all', mode: 'live', text: 'Wow! Thank you babe, I appreciate it ✨', tags: ['warm'], favorite: false, enabled: true },
    
    // Public chat
    { category: 'public_chat', platform: 'all', mode: 'live', text: 'How\'s everyone doing tonight? 💜', tags: ['friendly'], favorite: false, enabled: true },
    { category: 'public_chat', platform: 'all', mode: 'live', text: 'What\'s on your minds tonight babe? ✨', tags: ['friendly'], favorite: false, enabled: true },
    { category: 'public_chat', platform: 'all', mode: 'live', text: 'Anyone have a good story to share? 💋', tags: ['friendly'], favorite: false, enabled: true },
    { category: 'public_chat', platform: 'all', mode: 'live', text: 'I love this chat! You guys are the best 💜', tags: ['warm'], favorite: false, enabled: true },
    { category: 'public_chat', platform: 'all', mode: 'live', text: 'Let\'s keep this energy going babe ✨', tags: ['friendly'], favorite: false, enabled: true },
    
    // Goodbye
    { category: 'goodbye', platform: 'all', mode: 'live', text: 'Bye babe! Come back soon 💋', tags: ['friendly'], favorite: false, enabled: true },
    { category: 'goodbye', platform: 'all', mode: 'live', text: 'See you next time babe! 💜', tags: ['warm'], favorite: false, enabled: true },
    { category: 'goodbye', platform: 'all', mode: 'live', text: 'Take care babe! Don\'t be a stranger ✨', tags: ['warm'], favorite: false, enabled: true },
    { category: 'goodbye', platform: 'all', mode: 'live', text: 'Bye for now! I\'ll miss you 💋', tags: ['warm'], favorite: false, enabled: true },
    { category: 'goodbye', platform: 'all', mode: 'live', text: 'Catch you later babe! 💜', tags: ['friendly'], favorite: false, enabled: true },
    
    // Be right back
    { category: 'be_right_back', platform: 'all', mode: 'live', text: 'Be right back babe! Don\'t go anywhere 💋', tags: ['friendly'], favorite: false, enabled: true },
    { category: 'be_right_back', platform: 'all', mode: 'live', text: 'Quick break! I\'ll be right back 💜', tags: ['friendly'], favorite: false, enabled: true },
    { category: 'be_right_back', platform: 'all', mode: 'live', text: 'Give me a sec babe ✨', tags: ['casual'], favorite: false, enabled: true },
    { category: 'be_right_back', platform: 'all', mode: 'live', text: 'BRB! Save me a seat 💋', tags: ['playful'], favorite: false, enabled: true },
    { category: 'be_right_back', platform: 'all', mode: 'live', text: 'One sec babe! 💜', tags: ['casual'], favorite: false, enabled: true },
    
    // Stream ending
    { category: 'stream_ending', platform: 'all', mode: 'live', text: 'Alright babe, I\'m wrapping up soon 💋', tags: ['friendly'], favorite: false, enabled: true },
    { category: 'stream_ending', platform: 'all', mode: 'live', text: 'Last few minutes with you babe 💜', tags: ['warm'], favorite: false, enabled: true },
    { category: 'stream_ending', platform: 'all', mode: 'live', text: 'Going to wrap up soon! Thanks for hanging out ✨', tags: ['friendly'], favorite: false, enabled: true },
    { category: 'stream_ending', platform: 'all', mode: 'live', text: 'Almost time to go babe 💋', tags: ['warm'], favorite: false, enabled: true },
    { category: 'stream_ending', platform: 'all', mode: 'live', text: 'Last call babe! 💜', tags: ['friendly'], favorite: false, enabled: true },
    
    // === BEFORE STREAM MODE ===
    
    // Next stream
    { category: 'next_stream', platform: 'all', mode: 'before_stream', text: 'Going live soon babe! 💋', tags: ['friendly'], favorite: false, enabled: true },
    { category: 'next_stream', platform: 'all', mode: 'before_stream', text: 'Starting in a few minutes! Don\'t miss it ✨', tags: ['friendly'], favorite: false, enabled: true },
    { category: 'next_stream', platform: 'all', mode: 'before_stream', text: 'About to go live babe 💜', tags: ['warm'], favorite: false, enabled: true },
    { category: 'next_stream', platform: 'all', mode: 'before_stream', text: 'Getting ready to stream! See you soon 💋', tags: ['friendly'], favorite: false, enabled: true },
    { category: 'next_stream', platform: 'all', mode: 'before_stream', text: 'Live in a few! Come hang out ✨', tags: ['friendly'], favorite: false, enabled: true },
    
    // === OFFLINE MODE ===
    
    // Missed you
    { category: 'missed_you', platform: 'all', mode: 'offline', text: 'Hey {name}! It\'s been a while 💜 Missed you', tags: ['warm'], favorite: false, enabled: true },
    { category: 'missed_you', platform: 'all', mode: 'offline', text: 'Hey babe! Haven\'t seen you in a bit ✨', tags: ['friendly'], favorite: false, enabled: true },
    { category: 'missed_you', platform: 'all', mode: 'offline', text: 'Where have you been {name}? 💋', tags: ['playful'], favorite: false, enabled: true },
    { category: 'missed_you', platform: 'all', mode: 'offline', text: 'Hey! Been thinking about you 💜', tags: ['warm'], favorite: false, enabled: true },
    { category: 'missed_you', platform: 'all', mode: 'offline', text: 'Long time no see babe ✨', tags: ['friendly'], favorite: false, enabled: true },
    
    // After stream
    { category: 'after_stream', platform: 'all', mode: 'offline', text: 'Thanks for hanging out babe! 💋', tags: ['warm'], favorite: false, enabled: true },
    { category: 'after_stream', platform: 'all', mode: 'offline', text: 'Had so much fun tonight! See you next time 💜', tags: ['warm'], favorite: false, enabled: true },
    { category: 'after_stream', platform: 'all', mode: 'offline', text: 'You made my night babe ✨', tags: ['warm'], favorite: false, enabled: true },
    { category: 'after_stream', platform: 'all', mode: 'offline', text: 'Thanks for coming babe! 💋', tags: ['friendly'], favorite: false, enabled: true },
    { category: 'after_stream', platform: 'all', mode: 'offline', text: 'Until next time babe 💜', tags: ['warm'], favorite: false, enabled: true },
    
    // Re-engagement
    { category: 're_engagement', platform: 'all', mode: 'offline', text: 'Hey {name}! I\'ll be online again {next_stream} 💋', tags: ['friendly'], favorite: false, enabled: true },
    { category: 're_engagement', platform: 'all', mode: 'offline', text: 'Missed you babe! Come see me {next_stream} 💜', tags: ['warm'], favorite: false, enabled: true },
    { category: 're_engagement', platform: 'all', mode: 'offline', text: 'Hey! Got something special for {next_stream} ✨', tags: ['playful'], favorite: false, enabled: true },
    { category: 're_engagement', platform: 'all', mode: 'offline', text: 'Haven\'t seen you in a while! Come back {next_stream} 💋', tags: ['warm'], favorite: false, enabled: true },
    { category: 're_engagement', platform: 'all', mode: 'offline', text: 'Hey babe! Would love to see you {next_stream} 💜', tags: ['warm'], favorite: false, enabled: true },
  ];
  
  return templates.map(t => ({
    ...t,
    id: generateId(),
    createdAt: now,
    updatedAt: now,
  }));
}
