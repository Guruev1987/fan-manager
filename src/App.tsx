import { useState, useEffect } from 'react';
import { Mode, Platform, Message, Settings } from './types';
import { loadMessages, saveMessages, loadMode, saveMode, loadLastUsed, markAsUsed, addToHistory } from './utils/storage';
import { loadSettings, saveSettings, determineMode, getNextStream, formatTimeUntil } from './utils/schedule';
import { createInitialMessages } from './utils/initialMessages';
import { copyToClipboard } from './utils/clipboard';
import LiveDashboard from './components/LiveDashboard';
import BeforeStreamPanel from './components/BeforeStreamPanel';
import OfflinePanel from './components/OfflinePanel';
import SettingsPanel from './components/SettingsPanel';
import FavoritesPanel from './components/FavoritesPanel';
import TemplatesPanel from './components/TemplatesPanel';

export default function App() {
  const [mode, setMode] = useState<Mode>(() => {
    const saved = loadMode() as Mode;
    return saved || 'offline';
  });
  const [messages, setMessages] = useState<Message[]>([]);
  const [settings, setSettings] = useState<Settings>(() => loadSettings());
  const [showSettings, setShowSettings] = useState(false);
  const [showFavorites, setShowFavorites] = useState(false);
  const [showTemplates, setShowTemplates] = useState(false);
  const [toast, setToast] = useState('');

  // Initialize messages
  useEffect(() => {
    const saved = loadMessages();
    if (saved.length === 0) {
      const initial = createInitialMessages();
      setMessages(initial);
      saveMessages(initial);
    } else {
      setMessages(saved);
    }
  }, []);

  // Auto-determine mode based on schedule
  useEffect(() => {
    const autoMode = determineMode(settings.schedule);
    setMode(autoMode);
    saveMode(autoMode);
  }, [settings.schedule]);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2000);
  };

  const handleCopy = async (text: string, messageId?: string) => {
    const success = await copyToClipboard(text);
    if (success) {
      showToast('✓ Copied');
      if (messageId) {
        markAsUsed(messageId);
        
        // Find message to get category and add to history
        const message = messages.find(m => m.id === messageId);
        if (message) {
          addToHistory(
            messageId,
            message.category,
            settings.currentPlatform
          );
        }
      }
    } else {
      showToast('✗ Failed to copy');
    }
  };

  const nextStream = getNextStream(settings.schedule);

  return (
    <div style={{ 
      maxWidth: '900px', 
      margin: '0 auto', 
      padding: '20px',
      minHeight: '100vh',
    }}>
      {/* Header */}
      <header style={{ 
        marginBottom: '24px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}>
        <div>
          <h1 className="font-display" style={{ 
            fontSize: '28px', 
            fontWeight: 600,
            margin: 0,
            background: 'linear-gradient(135deg, var(--color-accent) 0%, var(--color-gold) 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}>
            Fan Manager
          </h1>
          <div style={{ fontSize: '13px', color: 'var(--color-fg-muted)', marginTop: '4px' }}>
            {mode === 'live' && '🔴 LIVE'}
            {mode === 'before_stream' && '⏰ Before Stream'}
            {mode === 'offline' && '💤 Offline'}
          </div>
        </div>
        
        <div style={{ display: 'flex', gap: '8px' }}>
          <button
            onClick={() => setShowFavorites(true)}
            style={{
              background: 'var(--color-surface2)',
              border: '1px solid var(--color-border)',
              color: 'var(--color-fg)',
              padding: '8px 16px',
              borderRadius: '8px',
              fontSize: '14px',
              cursor: 'pointer',
            }}
          >
            ⭐ Favorites
          </button>
          <button
            onClick={() => setShowTemplates(true)}
            style={{
              background: 'var(--color-surface2)',
              border: '1px solid var(--color-border)',
              color: 'var(--color-fg)',
              padding: '8px 16px',
              borderRadius: '8px',
              fontSize: '14px',
              cursor: 'pointer',
            }}
          >
            📝 Templates
          </button>
          <button
            onClick={() => setShowSettings(true)}
            style={{
              background: 'var(--color-surface2)',
              border: '1px solid var(--color-border)',
              color: 'var(--color-fg)',
              padding: '8px 16px',
              borderRadius: '8px',
              fontSize: '14px',
              cursor: 'pointer',
            }}
          >
            ⚙️ Settings
          </button>
        </div>
      </header>

      {/* Next Stream Info */}
      {nextStream && mode !== 'live' && (
        <div style={{
          background: 'var(--color-surface)',
          border: '1px solid var(--color-border)',
          borderRadius: '10px',
          padding: '16px',
          marginBottom: '20px',
        }}>
          <div style={{ fontSize: '13px', color: 'var(--color-fg-muted)', marginBottom: '8px' }}>
            NEXT STREAM
          </div>
          <div style={{ fontSize: '18px', fontWeight: 600 }}>
            {nextStream.day} {nextStream.startTime} - {nextStream.endTime}
          </div>
          <div style={{ fontSize: '14px', color: 'var(--color-accent)', marginTop: '4px' }}>
            Starts in {formatTimeUntil(nextStream.minutesUntil)}
          </div>
        </div>
      )}

      {/* Mode Switcher */}
      <div style={{
        display: 'flex',
        gap: '8px',
        marginBottom: '24px',
      }}>
        <button
          onClick={() => { setMode('before_stream'); saveMode('before_stream'); }}
          style={{
            flex: 1,
            padding: '12px',
            borderRadius: '8px',
            border: mode === 'before_stream' ? '2px solid var(--color-accent)' : '1px solid var(--color-border)',
            background: mode === 'before_stream' ? 'rgba(199,87,123,0.1)' : 'var(--color-surface)',
            color: mode === 'before_stream' ? 'var(--color-fg)' : 'var(--color-fg-muted)',
            cursor: 'pointer',
            fontWeight: mode === 'before_stream' ? 600 : 400,
          }}
        >
          ⏰ Before Stream
        </button>
        <button
          onClick={() => { setMode('live'); saveMode('live'); }}
          style={{
            flex: 1,
            padding: '12px',
            borderRadius: '8px',
            border: mode === 'live' ? '2px solid var(--color-accent)' : '1px solid var(--color-border)',
            background: mode === 'live' ? 'rgba(199,87,123,0.1)' : 'var(--color-surface)',
            color: mode === 'live' ? 'var(--color-fg)' : 'var(--color-fg-muted)',
            cursor: 'pointer',
            fontWeight: mode === 'live' ? 600 : 400,
          }}
        >
          🔴 Live
        </button>
        <button
          onClick={() => { setMode('offline'); saveMode('offline'); }}
          style={{
            flex: 1,
            padding: '12px',
            borderRadius: '8px',
            border: mode === 'offline' ? '2px solid var(--color-accent)' : '1px solid var(--color-border)',
            background: mode === 'offline' ? 'rgba(199,87,123,0.1)' : 'var(--color-surface)',
            color: mode === 'offline' ? 'var(--color-fg)' : 'var(--color-fg-muted)',
            cursor: 'pointer',
            fontWeight: mode === 'offline' ? 600 : 400,
          }}
        >
          💤 Offline
        </button>
      </div>

      {/* Main Content */}
      {mode === 'live' && (
        <LiveDashboard 
          messages={messages}
          settings={settings}
          onCopy={handleCopy}
        />
      )}
      {mode === 'before_stream' && (
        <BeforeStreamPanel 
          messages={messages}
          settings={settings}
          onCopy={handleCopy}
          onStartStream={() => {
            setMode('live');
            saveMode('live');
          }}
        />
      )}
      {mode === 'offline' && (
        <OfflinePanel 
          messages={messages}
          settings={settings}
          onCopy={handleCopy}
        />
      )}

      {/* Modals */}
      {showSettings && (
        <SettingsPanel
          settings={settings}
          onSave={(newSettings: Settings) => {
            setSettings(newSettings);
            saveSettings(newSettings);
            setShowSettings(false);
          }}
          onClose={() => setShowSettings(false)}
        />
      )}
      {showFavorites && (
        <FavoritesPanel
          messages={messages}
          platform={settings.currentPlatform}
          onCopy={handleCopy}
          onClose={() => setShowFavorites(false)}
        />
      )}
      {showTemplates && (
        <TemplatesPanel
          messages={messages}
          onUpdate={(newMessages: Message[]) => {
            setMessages(newMessages);
            saveMessages(newMessages);
          }}
          onClose={() => setShowTemplates(false)}
        />
      )}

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
