import { useState, useEffect } from 'react';
import DashboardPanel from './components/DashboardPanel';
import TodayPanel from './components/TodayPanel';
import FansPanel from './components/FansPanel';
import BreakPanel from './components/BreakPanel';
import CalendarPanel from './components/CalendarPanel';
import HistoryPanel from './components/HistoryPanel';
import AnalyticsPanel from './components/AnalyticsPanel';
import QuickRepliesPanel from './components/QuickRepliesPanel';
import DataPanel from './components/DataPanel';
import RevenuePanel from './components/RevenuePanel';
import MonthlyStatsPanel from './components/MonthlyStatsPanel';
import PlanningPanel from './components/PlanningPanel';

type Tab = 'dashboard' | 'today' | 'fans' | 'break' | 'calendar' | 'history' | 'analytics' | 'quickreplies' | 'data' | 'revenue' | 'monthly' | 'planning';

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    return (localStorage.getItem('theme') as 'dark' | 'light') || 'dark';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.ctrlKey || e.metaKey) {
        const num = parseInt(e.key);
        if (num >= 1 && num <= 9) {
          e.preventDefault();
          const tabs: Tab[] = ['dashboard', 'today', 'fans', 'break', 'calendar', 'history', 'analytics', 'quickreplies', 'data'];
          setActiveTab(tabs[num - 1]);
        } else if (e.key === '0') {
          e.preventDefault();
          setActiveTab('revenue');
        }
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const tabs: { id: Tab; label: string; shortcut: string }[] = [
    { id: 'dashboard', label: 'Главная', shortcut: '1' },
    { id: 'today', label: 'Сегодня', shortcut: '2' },
    { id: 'fans', label: 'Фанаты', shortcut: '3' },
    { id: 'break', label: 'Перерыв', shortcut: '4' },
    { id: 'calendar', label: 'Календарь', shortcut: '5' },
    { id: 'history', label: 'История', shortcut: '6' },
    { id: 'analytics', label: 'Аналитика', shortcut: '7' },
    { id: 'quickreplies', label: 'Ответы', shortcut: '8' },
    { id: 'data', label: 'Данные', shortcut: '9' },
    { id: 'revenue', label: 'Доходы', shortcut: '0' },
    { id: 'monthly', label: 'Месячные', shortcut: '-' },
    { id: 'planning', label: 'Планирование', shortcut: '-' },
  ];

  return (
    <div style={{ maxWidth: '860px', margin: '0 auto', padding: '32px 20px 80px' }}>
      {/* Header */}
      <header className="fade-in" style={{ marginBottom: '32px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h1 className="font-display gradient-text" style={{ fontWeight: 600, fontSize: '32px', margin: '0 0 6px', letterSpacing: '-0.02em' }}>
            Ассистент
          </h1>
          <p style={{ color: 'var(--color-fg-muted)', margin: 0, fontSize: '14px', letterSpacing: '0.01em' }}>
            Черновики постов и подсказки по фанатам
          </p>
        </div>
        <button
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          className="icon-hover"
          style={{
            background: 'var(--color-surface2)',
            border: '1px solid var(--color-border)',
            color: 'var(--color-fg)',
            padding: '10px 14px',
            borderRadius: '10px',
            fontSize: '18px',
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
        gap: '2px', 
        borderBottom: '1px solid var(--color-border)', 
        marginBottom: '32px',
        overflowX: 'auto',
        paddingBottom: '0',
      }}>
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            title={`Ctrl+${tab.shortcut}`}
            style={{
              background: 'none',
              border: 'none',
              borderBottom: activeTab === tab.id ? '2px solid var(--color-accent)' : '2px solid transparent',
              color: activeTab === tab.id ? 'var(--color-fg)' : 'var(--color-fg-muted)',
              fontSize: '13px',
              padding: '12px 6px',
              marginRight: '18px',
              cursor: 'pointer',
              position: 'relative',
              fontFamily: 'Inter, sans-serif',
              whiteSpace: 'nowrap',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              fontWeight: activeTab === tab.id ? 500 : 400,
            }}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      {/* Panels */}
      <main key={activeTab} className="fade-in">
        {activeTab === 'dashboard' && <DashboardPanel />}
        {activeTab === 'today' && <TodayPanel />}
        {activeTab === 'fans' && <FansPanel />}
        {activeTab === 'break' && <BreakPanel />}
        {activeTab === 'calendar' && <CalendarPanel />}
        {activeTab === 'history' && <HistoryPanel />}
        {activeTab === 'analytics' && <AnalyticsPanel />}
        {activeTab === 'quickreplies' && <QuickRepliesPanel />}
        {activeTab === 'data' && <DataPanel />}
        {activeTab === 'revenue' && <RevenuePanel />}
        {activeTab === 'monthly' && <MonthlyStatsPanel />}
        {activeTab === 'planning' && <PlanningPanel />}
      </main>
    </div>
  );
}
