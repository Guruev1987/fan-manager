import { Message, Platform } from '../types';
import { getMessageText } from '../utils/storage';

interface Props {
  messages: Message[];
  platform: Platform;
  onCopy: (text: string, messageId?: string) => void;
  onClose: () => void;
}

export default function FavoritesPanel({ messages, platform, onCopy, onClose }: Props) {
  const favorites = messages.filter(m => m.favorite && m.enabled);

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(0,0,0,0.8)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
      padding: '20px',
    }}>
      <div style={{
        background: 'var(--color-surface)',
        border: '1px solid var(--color-border)',
        borderRadius: '12px',
        padding: '24px',
        maxWidth: '600px',
        width: '100%',
        maxHeight: '80vh',
        overflow: 'auto',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2 style={{ margin: 0, fontSize: '20px' }}>⭐ Favorites</h2>
          <button
            onClick={onClose}
            style={{
              background: 'transparent',
              border: 'none',
              color: 'var(--color-fg-muted)',
              fontSize: '24px',
              cursor: 'pointer',
            }}
          >
            ×
          </button>
        </div>

        {favorites.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px', color: 'var(--color-fg-muted)' }}>
            No favorites yet
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {favorites.map(msg => {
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
        )}
      </div>
    </div>
  );
}
