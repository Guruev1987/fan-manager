import { useState } from 'react';
import { Message, Platform, Settings, MessageCategory } from '../types';
import { getMessagesForContext, getMessageText, loadLastUsed } from '../utils/storage';
import PrepareStreamScreen from './PrepareStreamScreen';

interface Props {
  messages: Message[];
  settings: Settings;
  onCopy: (text: string, messageId?: string) => void;
  onStartStream: () => void;
}

const CATEGORIES: { id: MessageCategory; label: string }[] = [
  { id: 'next_stream', label: 'Next Stream' },
];

export default function BeforeStreamPanel({ messages, settings, onCopy, onStartStream }: Props) {
  const [showPrepareStream, setShowPrepareStream] = useState(false);
  const [platform, setPlatform] = useState<Platform>(settings.currentPlatform);
  const [selectedCategory, setSelectedCategory] = useState<MessageCategory>('next_stream');

  const lastUsed = loadLastUsed();
  const categoryMessages = getMessagesForContext(messages, selectedCategory, platform, 'before_stream', lastUsed);

  if (showPrepareStream) {
    return (
      <PrepareStreamScreen
        messages={messages}
        settings={settings}
        onCopy={onCopy}
        onStartStream={onStartStream}
      />
    );
  }

  return (
    <div>
      {/* Prepare Stream Button */}
      <button
        onClick={() => setShowPrepareStream(true)}
        style={{
          width: '100%',
          marginBottom: '20px',
          padding: '16px',
          borderRadius: '10px',
          border: 'none',
          background: 'linear-gradient(135deg, var(--color-accent) 0%, var(--color-accent-dim) 100%)',
          color: '#fff',
          cursor: 'pointer',
          fontSize: '16px',
          fontWeight: 600,
          boxShadow: '0 4px 12px rgba(199, 87, 123, 0.3)',
        }}
      >
        🎬 Prepare Stream
      </button>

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
