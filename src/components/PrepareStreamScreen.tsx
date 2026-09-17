import { useState, useEffect } from 'react';
import { Message, Platform, StreamPack, PlatformPack, Settings } from '../types';
import { 
  buildStreamPack, 
  getPackProgress, 
  regenerateSection, 
  togglePinItem, 
  markItemCopied,
  toggleChecklistItem,
  PackSection 
} from '../utils/streamPackBuilder';
import { 
  saveStreamPack, 
  loadStreamPacks, 
  getActiveDraft,
  markAsUsedOnPlatform,
  addToHistory 
} from '../utils/storage';
import { copyToClipboard } from '../utils/clipboard';

interface Props {
  messages: Message[];
  settings: Settings;
  onCopy: (text: string, messageId?: string) => void;
  onStartStream: () => void;
}

const SECTION_LABELS: Record<PackSection, string> = {
  roomTopics: 'Room Topics',
  preStreamMessages: 'Pre-stream Messages',
  pmMessages: 'Private Messages',
  goingOnlineMessages: 'Going Online / I\'m Back',
  conversationStarters: 'Conversation Starters',
  checklist: 'Checklist',
};

export default function PrepareStreamScreen({ messages, settings, onCopy, onStartStream }: Props) {
  const [pack, setPack] = useState<StreamPack | null>(() => getActiveDraft());
  const [activePlatform, setActivePlatform] = useState<Platform>(settings.currentPlatform);
  const [toast, setToast] = useState('');

  // Load or create pack
  useEffect(() => {
    if (!pack) {
      const newPack = buildStreamPack(messages);
      setPack(newPack);
      saveStreamPack(newPack);
    }
  }, []);

  // Save pack on changes
  useEffect(() => {
    if (pack) {
      saveStreamPack(pack);
    }
  }, [pack]);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2000);
  };

  const handleRegenerateSection = (section: PackSection) => {
    if (!pack) return;
    const platformPack = pack.platforms[activePlatform];
    const updated = regenerateSection(platformPack, section, messages);
    const newPack = {
      ...pack,
      platforms: {
        ...pack.platforms,
        [activePlatform]: updated,
      },
    };
    setPack(newPack);
    showToast('✓ Regenerated');
  };

  const handleRegeneratePack = () => {
    if (!pack) return;
    const newPack = buildStreamPack(messages);
    // Preserve pinned items from current pack
    const platforms = Object.keys(newPack.platforms) as Platform[];
    platforms.forEach(platform => {
      const currentPlatformPack = pack.platforms[platform];
      const newPlatformPack = newPack.platforms[platform];
      
      // Restore pinned items
      Object.keys(SECTION_LABELS).forEach(sectionKey => {
        const section = sectionKey as PackSection;
        const currentItems = currentPlatformPack[section] as any[];
        const pinnedItems = currentItems.filter(i => i.pinned);
        
        if (pinnedItems.length > 0) {
          const newItems = newPlatformPack[section] as any[];
          const nonPinnedCount = newItems.length;
          newPlatformPack[section] = [...pinnedItems, ...newItems.slice(0, nonPinnedCount - pinnedItems.length)] as any;
        }
      });
    });
    
    setPack(newPack);
    showToast('✓ Pack regenerated');
  };

  const handleCopy = async (text: string, itemId: string, section: PackSection, sourceMessageId?: string) => {
    const success = await copyToClipboard(text);
    if (success) {
      showToast('✓ Copied');
      
      // Mark as used
      markAsUsedOnPlatform(sourceMessageId || itemId, activePlatform);
      
      // Add to history
      if (sourceMessageId) {
        const message = messages.find(m => m.id === sourceMessageId);
        if (message) {
          addToHistory(sourceMessageId, message.category, activePlatform);
        }
      }
      
      // Update pack
      if (pack) {
        const platformPack = pack.platforms[activePlatform];
        const updated = markItemCopied(platformPack, section, itemId);
        const newPack = {
          ...pack,
          platforms: {
            ...pack.platforms,
            [activePlatform]: updated,
          },
        };
        setPack(newPack);
      }
      
      if (onCopy) {
        onCopy(text, sourceMessageId);
      }
    } else {
      showToast('✗ Failed to copy');
    }
  };

  const handlePin = (itemId: string, section: PackSection) => {
    if (!pack) return;
    const platformPack = pack.platforms[activePlatform];
    const updated = togglePinItem(platformPack, section, itemId);
    const newPack = {
      ...pack,
      platforms: {
        ...pack.platforms,
        [activePlatform]: updated,
      },
    };
    setPack(newPack);
  };

  const handleChecklistToggle = (itemId: string) => {
    if (!pack) return;
    const platformPack = pack.platforms[activePlatform];
    const updated = toggleChecklistItem(platformPack, itemId);
    const newPack = {
      ...pack,
      platforms: {
        ...pack.platforms,
        [activePlatform]: updated,
      },
    };
    setPack(newPack);
  };

  const handleStartStream = () => {
    if (!pack) return;
    const newPack = { ...pack, status: 'active' as const };
    setPack(newPack);
    saveStreamPack(newPack);
    onStartStream();
  };

  if (!pack) {
    return <div>Loading...</div>;
  }

  const currentPlatformPack = pack.platforms[activePlatform];
  const progress = getPackProgress(currentPlatformPack);

  return (
    <div style={{ padding: '20px' }}>
      {/* Header */}
      <div style={{ marginBottom: '24px' }}>
        <h2 style={{ fontSize: '24px', fontWeight: 600, marginBottom: '8px' }}>
          Prepare Stream
        </h2>
        <div style={{ fontSize: '14px', color: 'var(--color-fg-muted)' }}>
          {new Date(pack.createdAt).toLocaleDateString()} · Status: {pack.status}
        </div>
      </div>

      {/* Platform Tabs */}
      <div style={{ 
        display: 'flex', 
        gap: '8px', 
        marginBottom: '24px',
        borderBottom: '1px solid var(--color-border)',
        paddingBottom: '12px',
      }}>
        {(['myfreecams', 'chaturbate', 'stripchat', 'custom'] as Platform[]).map(platform => {
          const platformProgress = getPackProgress(pack.platforms[platform]);
          const isActive = activePlatform === platform;
          return (
            <button
              key={platform}
              onClick={() => setActivePlatform(platform)}
              style={{
                padding: '10px 16px',
                borderRadius: '8px',
                border: isActive ? '2px solid var(--color-accent)' : '1px solid var(--color-border)',
                background: isActive ? 'rgba(199,87,123,0.1)' : 'var(--color-surface)',
                color: isActive ? 'var(--color-fg)' : 'var(--color-fg-muted)',
                cursor: 'pointer',
                fontWeight: isActive ? 600 : 400,
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              {platform === 'myfreecams' && 'MFC'}
              {platform === 'chaturbate' && 'Chaturbate'}
              {platform === 'stripchat' && 'Stripchat'}
              {platform === 'custom' && 'Custom'}
              <span style={{ fontSize: '12px', opacity: 0.7 }}>
                {platformProgress.copied}/{platformProgress.total}
              </span>
            </button>
          );
        })}
      </div>

      {/* Regenerate Pack Button */}
      <button
        onClick={handleRegeneratePack}
        style={{
          marginBottom: '24px',
          padding: '10px 20px',
          borderRadius: '8px',
          border: '1px solid var(--color-border)',
          background: 'var(--color-surface)',
          color: 'var(--color-fg)',
          cursor: 'pointer',
          fontWeight: 500,
        }}
      >
        🔄 Regenerate Pack
      </button>

      {/* Sections */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        {(Object.keys(SECTION_LABELS) as PackSection[]).map(section => {
          if (section === 'checklist') {
            // Checklist section
            const items = currentPlatformPack.checklist;
            return (
              <div key={section} style={{
                background: 'var(--color-surface)',
                border: '1px solid var(--color-border)',
                borderRadius: '10px',
                padding: '16px',
              }}>
                <div style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center',
                  marginBottom: '12px',
                }}>
                  <h3 style={{ fontSize: '16px', fontWeight: 600, margin: 0 }}>
                    {SECTION_LABELS[section]}
                  </h3>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {items.map(item => (
                    <label
                      key={item.id}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        padding: '8px',
                        borderRadius: '6px',
                        cursor: 'pointer',
                        background: item.copied ? 'rgba(199,87,123,0.05)' : 'transparent',
                      }}
                    >
                      <input
                        type="checkbox"
                        checked={item.copied}
                        onChange={() => handleChecklistToggle(item.id)}
                        style={{ cursor: 'pointer' }}
                      />
                      <span style={{ 
                        fontSize: '14px',
                        textDecoration: item.copied ? 'line-through' : 'none',
                        opacity: item.copied ? 0.6 : 1,
                      }}>
                        {item.text}
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            );
          }

          // Regular sections
          const items = currentPlatformPack[section] as any[];
          return (
            <div key={section} style={{
              background: 'var(--color-surface)',
              border: '1px solid var(--color-border)',
              borderRadius: '10px',
              padding: '16px',
            }}>
              <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center',
                marginBottom: '12px',
              }}>
                <h3 style={{ fontSize: '16px', fontWeight: 600, margin: 0 }}>
                  {SECTION_LABELS[section]}
                </h3>
                <button
                  onClick={() => handleRegenerateSection(section)}
                  style={{
                    padding: '6px 12px',
                    borderRadius: '6px',
                    border: '1px solid var(--color-border)',
                    background: 'var(--color-surface2)',
                    color: 'var(--color-fg)',
                    cursor: 'pointer',
                    fontSize: '12px',
                  }}
                >
                  🔄 Generate alternatives
                </button>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {items.map(item => (
                  <div
                    key={item.id}
                    style={{
                      background: item.copied ? 'rgba(199,87,123,0.05)' : 'var(--color-surface2)',
                      border: `1px solid ${item.pinned ? 'var(--color-gold)' : 'var(--color-border)'}`,
                      borderRadius: '8px',
                      padding: '12px',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '12px',
                    }}
                  >
                    <div style={{ flex: 1, fontSize: '14px' }}>
                      {item.pinned && <span style={{ marginRight: '8px' }}>📌</span>}
                      {item.text}
                    </div>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button
                        onClick={() => handlePin(item.id, section)}
                        style={{
                          padding: '6px 12px',
                          borderRadius: '6px',
                          border: '1px solid var(--color-border)',
                          background: item.pinned ? 'var(--color-gold)' : 'var(--color-surface)',
                          color: item.pinned ? '#fff' : 'var(--color-fg)',
                          cursor: 'pointer',
                          fontSize: '12px',
                        }}
                      >
                        {item.pinned ? '📌 Pinned' : 'Pin'}
                      </button>
                      <button
                        onClick={() => handleCopy(item.text, item.id, section, item.sourceMessageId)}
                        style={{
                          padding: '6px 12px',
                          borderRadius: '6px',
                          border: 'none',
                          background: 'var(--color-accent)',
                          color: '#fff',
                          cursor: 'pointer',
                          fontSize: '12px',
                          fontWeight: 600,
                        }}
                      >
                        📋 Copy
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Start Stream Button */}
      <button
        onClick={handleStartStream}
        style={{
          marginTop: '32px',
          width: '100%',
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
        🚀 Start Stream
      </button>

      {/* Toast */}
      {toast && (
        <div style={{
          position: 'fixed',
          bottom: '24px',
          left: '50%',
          transform: 'translateX(-50%)',
          background: 'var(--color-surface2)',
          border: '2px solid var(--color-accent)',
          color: 'var(--color-fg)',
          padding: '12px 24px',
          borderRadius: '10px',
          fontSize: '14px',
          fontWeight: 600,
          zIndex: 1000,
          boxShadow: '0 8px 24px rgba(0, 0, 0, 0.3)',
        }}>
          {toast}
        </div>
      )}
    </div>
  );
}
