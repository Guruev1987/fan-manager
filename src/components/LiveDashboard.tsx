import { useState } from 'react';
import { Message, Platform, Settings, MessageCategory } from '../types';
import { getMessagesForContext, getMessageText, loadLastUsed, loadHistory } from '../utils/storage';

interface Props {
  messages: Message[];
  settings: Settings;
  onCopy: (text: string, messageId?: string) => void;
}

const LIVE_CATEGORIES: { id: MessageCategory; label: string; icon: string }[] = [
  { id: 'greeting', label: 'Greeting', icon: '👋' },
  { id: 'returning_user', label: 'Returning', icon: '🔄' },
  { id: 'regular_viewer', label: 'Regular', icon: '⭐' },
  { id: 'compliment_response', label: 'Compliment', icon: '💕' },
  { id: 'teasing_flirty', label: 'Flirty', icon: '😏' },
  { id: 'tip_reaction', label: 'Tip', icon: '💰' },
  { id: 'conversation_continuation', label: 'Continue', icon: '💭' },
  { id: 'public_chat', label: 'Public', icon: '💬' },
  { id: 'private_message', label: 'PM', icon: '🔒' },
  { id: 'goodbye', label: 'Goodbye', icon: '👋' },
  { id: 'be_right_back', label: 'BRB', icon: '⏸️' },
  { id: 'stream_ending', label: 'Ending', icon: '🏁' },
];

export default function LiveDashboard({ messages, settings, onCopy }: Props) {
  const [platform, setPlatform] = useState<Platform>(settings.currentPlatform);
  const [selectedCategory, setSelectedCategory] = useState<MessageCategory>('greeting');
  const [roomTopic, setRoomTopic] = useState('');

  const lastUsed = loadLastUsed();
  const history = loadHistory();

  // Get messages for selected category
  const categoryMessages = getMessagesForContext(
    messages,
    selectedCategory,
    platform,
    'live',
    lastUsed
  );

  // Get recent messages
  const recentMessages = history
    .filter(h => h.platform === platform)
    .slice(0, 5)
    .map(h => {
      const msg = messages.find(m => m.id === h.messageId);
      return msg ? getMessageText(msg, platform, []) : null;
    })
    .filter(Boolean);

  const platforms: { id: Platform; label: string }[] = [
    { id: 'myfreecams', label: 'MFC' },
    { id: 'chaturbate', label: 'CB' },
    { id: 'stripchat', label: 'Stripchat' },
    { id: 'custom', label: settings.customPlatformName || 'Custom' },
  ];

  return (
    <div>
      {/* Platform Selector */}
      <div style={{
        display: 'flex',
        gap: '8px',
        marginBottom: '20px',
      }}>
        {platforms.map(p => (
          <button
            key={p.id}
            onClick={() => setPlatform(p.id)}
            style={{
              flex: 1,
              padding: '10px',
              borderRadius: '8px',
              border: platform === p.id ? '2px solid var(--color-accent)' : '1px solid var(--color-border)',
              background: platform === p.id ? 'rgba(199,87,123,0.1)' : 'var(--color-surface)',
              color: platform === p.id ? 'var(--color-fg)' : 'var(--color-fg-muted)',
              cursor: 'pointer',
              fontWeight: platform === p.id ? 600 : 400,
              fontSize: '13px',
            }}
          >
            {p.label}
          </button>
        ))}
      </div>

      {/* Room Topic */}
      <div style={{
        background: 'var(--color-surface)',
        border: '1px solid var(--color-border)',
        borderRadius: '10px',
        padding: '16px',
        marginBottom: '20px',
      }}>
        <div style={{ fontSize: '12px', color: 'var(--color-fg-muted)', marginBottom: '8px', textTransform: 'uppercase' }}>
          Room Topic
        </div>
        <input
          type="text"
          value={roomTopic}
          onChange={e => setRoomTopic(e.target.value)}
          placeholder="Enter room topic..."
          style={{
            width: '100%',
            background: 'var(--color-surface2)',
            border: '1px solid var(--color-border)',
            color: 'var(--color-fg)',
            padding: '10px',
            borderRadius: '8px',
            fontSize: '14px',
          }}
        />
        {roomTopic && (
          <button
            onClick={() => onCopy(roomTopic)}
            style={{
              marginTop: '8px',
              background: 'var(--color-accent)',
              color: '#fff',
              border: 'none',
              padding: '8px 16px',
              borderRadius: '8px',
              fontSize: '13px',
              cursor: 'pointer',
              fontWeight: 600,
            }}
          >
            📋 Copy Topic
          </button>
        )}
      </div>

      {/* Category Selector */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))',
        gap: '8px',
        marginBottom: '20px',
      }}>
        {LIVE_CATEGORIES.map(cat => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            style={{
              padding: '12px 8px',
              borderRadius: '8px',
              border: selectedCategory === cat.id ? '2px solid var(--color-accent)' : '1px solid var(--color-border)',
              background: selectedCategory === cat.id ? 'rgba(199,87,123,0.1)' : 'var(--color-surface)',
              color: selectedCategory === cat.id ? 'var(--color-fg)' : 'var(--color-fg-muted)',
              cursor: 'pointer',
              fontWeight: selectedCategory === cat.id ? 600 : 400,
              fontSize: '12px',
              textAlign: 'center',
            }}
          >
            <div style={{ fontSize: '20px', marginBottom: '4px' }}>{cat.icon}</div>
            {cat.label}
          </button>
        ))}
      </div>

      {/* Messages */}
      <div style={{
        background: 'var(--color-surface)',
        border: '1px solid var(--color-border)',
        borderRadius: '10px',
        padding: '16px',
        marginBottom: '20px',
      }}>
        <div style={{ fontSize: '14px', fontWeight: 600, marginBottom: '12px' }}>
          {LIVE_CATEGORIES.find(c => c.id === selectedCategory)?.label} Messages
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {categoryMessages.slice(0, 5).map(msg => {
            const text = getMessageText(msg, platform, []);
            return (
              <div
                key={msg.id}
                style={{
                  background: 'var(--color-surface2)',
                  border: '1px solid var(--color-border)',
                  borderRadius: '8px',
                  padding: '12px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '12px',
                }}
              >
                <div style={{ flex: 1, fontSize: '14px', lineHeight: 1.5 }}>
                  {text}
                </div>
                <button
                  onClick={() => onCopy(text, msg.id)}
                  style={{
                    background: 'var(--color-accent)',
                    color: '#fff',
                    border: 'none',
                    padding: '8px 16px',
                    borderRadius: '8px',
                    fontSize: '13px',
                    cursor: 'pointer',
                    fontWeight: 600,
                    flexShrink: 0,
                  }}
                >
                  📋 Copy
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Recent Messages */}
      {recentMessages.length > 0 && (
        <div style={{
          background: 'var(--color-surface)',
          border: '1px solid var(--color-border)',
          borderRadius: '10px',
          padding: '16px',
        }}>
          <div style={{ fontSize: '14px', fontWeight: 600, marginBottom: '12px' }}>
            🕐 Recently Used
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {recentMessages.map((text, i) => (
              <div
                key={i}
                style={{
                  background: 'var(--color-surface2)',
                  border: '1px solid var(--color-border)',
                  borderRadius: '8px',
                  padding: '12px',
                  fontSize: '13px',
                  color: 'var(--color-fg-muted)',
                }}
              >
                {text}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
