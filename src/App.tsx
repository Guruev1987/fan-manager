import { useState, useEffect } from 'react';
import DashboardPanel from './components/DashboardPanel';
import TodayPanel from './components/TodayPanel';
import FansPanel from './components/FansPanel';
import BreakPanel from './components/BreakPanel';
import CalendarPanel from './components/CalendarPanel';
import HistoryPanel from './components/HistoryPanel';
import AnalyticsPanel from './components/AnalyticsPanel';
import QuickRepliesPanel from './components/QuickRepliesPanel';

type Tab = 'dashboard' | 'today' | 'fans' | 'break' | 'calendar' | 'history' | 'analytics' | 'quickreplies';

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    return (localStorage.getItem('theme') as 'dark' | 'light') || 'dark';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Hotkeys
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.ctrlKey || e.metaKey) {
        switch (e.key) {
          case '1':
            e.preventDefault();
            setActiveTab('dashboard');
            break;
          case '2':
            e.preventDefault();
            setActiveTab('today');
            break;
          case '3':
            e.preventDefault();
            setActiveTab('fans');
            break;
          case '4':
            e.preventDefault();
            setActiveTab('break');
            break;
          case '5':
            e.preventDefault();
            setActiveTab('calendar');
            break;
          case '6':
            e.preventDefault();
            setActiveTab('history');
            break;
          case '7':
            e.preventDefault();
            setActiveTab('analytics');
            break;
          case '8':
            e.preventDefault();
            setActiveTab('quickreplies');
            break;
        }
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const tabs: { id: Tab; label: string; shortcut?: string }[] = [
    { id: 'dashboard', label: 'Главная', shortcut: '1' },
    { id: 'today', label: 'Сегодня', shortcut: '2' },
    { id: 'fans', label: 'Фанаты', shortcut: '3' },
    { id: 'break', label: 'Перерыв', shortcut: '4' },
    { id: 'calendar', label: 'Календарь', shortcut: '5' },
    { id: 'history', label: 'История', shortcut: '6' },
    { id: 'analytics', label: 'Аналитика', shortcut: '7' },
    { id: 'quickreplies', label: 'Ответы', shortcut: '8' },
  ];

  return (
    <div style={{ maxWidth: '820px', margin: '0 auto', padding: '32px 20px 80px' }}>
      {/* Header */}
      <header style={{ marginBottom: '28px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h1 className="font-display" style={{ fontWeight: 600, fontSize: '28px', margin: '0 0 4px', letterSpacing: '-0.01em' }}>
            Ассистент
          </h1>
          <p style={{ color: 'var(--color-fg-muted)', margin: 0, fontSize: '14px' }}>
            Черновики постов и подсказки по фанатам
          </p>
        </div>
        <button
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          style={{
            background: 'var(--color-surface2)',
            border: '1px solid var(--color-border)',
            color: 'var(--color-fg)',
            padding: '8px 12px',
            borderRadius: '8px',
            fontSize: '16px',
            cursor: 'pointer',
          }}
          title="Переключить тему"
        >
          {theme === 'dark' ? '☀️' : '🌙'}
        </button>
      </header>

      {/* Tabs */}
      <nav style={{ 
        display: 'flex', 
        gap: '4px', 
        borderBottom: '1px solid var(--color-border)', 
        marginBottom: '28px',
        overflowX: 'auto',
        paddingBottom: '2px',
      }}>
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            title={tab.shortcut ? `Ctrl+${tab.shortcut}` : undefined}
            style={{
              background: 'none',
              border: 'none',
              borderBottom: activeTab === tab.id ? '2px solid var(--color-accent)' : '2px solid transparent',
              color: activeTab === tab.id ? 'var(--color-fg)' : 'var(--color-fg-muted)',
              fontSize: '14px',
              padding: '10px 4px',
              marginRight: '16px',
              cursor: 'pointer',
              position: 'relative',
              top: '1px',
              fontFamily: 'Inter, sans-serif',
              whiteSpace: 'nowrap',
            }}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      {/* Panels */}
      {activeTab === 'dashboard' && <DashboardPanel />}
      {activeTab === 'today' && <TodayPanel />}
      {activeTab === 'fans' && <FansPanel />}
      {activeTab === 'break' && <BreakPanel />}
      {activeTab === 'calendar' && <CalendarPanel />}
      {activeTab === 'history' && <HistoryPanel />}
      {activeTab === 'analytics' && <AnalyticsPanel />}
      {activeTab === 'quickreplies' && <QuickRepliesPanel />}
    </div>
  );
}
