import { useState } from 'react';
import { Message, Platform, Settings, MessageCategory } from '../types';
import { getMessagesForContext, getMessageText, loadLastUsed } from '../utils/storage';

interface Props {
  messages: Message[];
  settings: Settings;
  onCopy: (text: string, messageId?: string) => void;
}

const CATEGORIES: { id: MessageCategory; label: string }[] = [
  { id: 'next_stream', label: 'Next Stream' },
];

export default function BeforeStreamPanel({ messages, settings, onCopy }: Props) {
  const [platform, setPlatform] = useState<Platform>(settings.currentPlatform);
  const [selectedCategory, setSelectedCategory] = useState<MessageCategory>('next_stream');

  const lastUsed = loadLastUsed();
  const categoryMessages = getMessagesForContext(messages, selectedCategory, platform, 'before_stream', lastUsed);

  return (
    <div>
      <div style={{
        background: 'var(--color-surface)',
        border: '1px solid var(--color-border)',
        borderRadius: '10px',
        padding: '20px',
      }}>
        <div style={{ fontSize: '18px', fontWeight: 600, marginBottom: '16px' }}>
          ⏰ Before Stream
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
