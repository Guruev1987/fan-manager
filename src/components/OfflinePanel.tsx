import { useState } from 'react';
import { Message, Platform, Settings, MessageCategory } from '../types';
import { getMessagesForContext, getMessageText, loadLastUsed } from '../utils/storage';

interface Props {
  messages: Message[];
  settings: Settings;
  onCopy: (text: string, messageId?: string) => void;
}

const CATEGORIES: { id: MessageCategory; label: string }[] = [
  { id: 'missed_you', label: 'Missed You' },
  { id: 'after_stream', label: 'After Stream' },
  { id: 're_engagement', label: 'Re-engagement' },
];

export default function OfflinePanel({ messages, settings, onCopy }: Props) {
  const [platform, setPlatform] = useState<Platform>(settings.currentPlatform);
  const [selectedCategory, setSelectedCategory] = useState<MessageCategory>('missed_you');

  const lastUsed = loadLastUsed();
  const categoryMessages = getMessagesForContext(messages, selectedCategory, platform, 'offline', lastUsed);

  return (
    <div>
      <div style={{
        background: 'var(--color-surface)',
        border: '1px solid var(--color-border)',
        borderRadius: '10px',
        padding: '20px',
      }}>
        <div style={{ fontSize: '18px', fontWeight: 600, marginBottom: '16px' }}>
          💤 Offline Mode
        </div>
        
        <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
          {CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              style={{
                flex: 1,
                padding: '10px',
                borderRadius: '8px',
                border: selectedCategory === cat.id ? '2px solid var(--color-accent)' : '1px solid var(--color-border)',
                background: selectedCategory === cat.id ? 'rgba(199,87,123,0.1)' : 'var(--color-surface2)',
                color: selectedCategory === cat.id ? 'var(--color-fg)' : 'var(--color-fg-muted)',
                cursor: 'pointer',
                fontWeight: selectedCategory === cat.id ? 600 : 400,
              }}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {categoryMessages.map(msg => {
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
                <div style={{ flex: 1, fontSize: '14px' }}>{text}</div>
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
                  }}
                >
                  📋 Copy
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
