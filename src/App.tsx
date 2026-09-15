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

type MainTab = 'dashboard' | 'content' | 'fans' | 'finance' | 'analytics' | 'tools';
type ContentTab = 'today' | 'break' | 'calendar';
type FinanceTab = 'revenue' | 'monthly' | 'planning';
type AnalyticsTab = 'analytics' | 'history';
type ToolsTab = 'quickreplies' | 'data';

export default function App() {
  const [activeTab, setActiveTab] = useState<MainTab>('dashboard');
  const [contentSubTab, setContentSubTab] = useState<ContentTab>('today');
  const [financeSubTab, setFinanceSubTab] = useState<FinanceTab>('revenue');
  const [analyticsSubTab, setAnalyticsSubTab] = useState<AnalyticsTab>('analytics');
  const [toolsSubTab, setToolsSubTab] = useState<ToolsTab>('quickreplies');
  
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
        const num = parseInt(e.key);
        if (num >= 1 && num <= 6) {
          e.preventDefault();
          const tabs: MainTab[] = ['dashboard', 'content', 'fans', 'finance', 'analytics', 'tools'];
          setActiveTab(tabs[num - 1]);
        }
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const mainTabs: { id: MainTab; label: string; icon: string; shortcut: string }[] = [
    { id: 'dashboard', label: 'Главная', icon: '🏠', shortcut: '1' },
    { id: 'content', label: 'Контент', icon: '✨', shortcut: '2' },
    { id: 'fans', label: 'Фанаты', icon: '💜', shortcut: '3' },
    { id: 'finance', label: 'Финансы', icon: '💰', shortcut: '4' },
    { id: 'analytics', label: 'Аналитика', icon: '📊', shortcut: '5' },
    { id: 'tools', label: 'Инструменты', icon: '⚙️', shortcut: '6' },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardPanel />;
      
      case 'content':
        return (
          <div>
            {/* Sub-tabs for Content */}
            <div style={{ 
              display: 'flex', 
              gap: '8px', 
              marginBottom: '24px',
              borderBottom: '1px solid var(--color-border)',
              paddingBottom: '12px'
            }}>
              <button
                onClick={() => setContentSubTab('today')}
                style={{
                  background: contentSubTab === 'today' ? 'var(--color-accent)' : 'transparent',
                  color: contentSubTab === 'today' ? '#fff' : 'var(--color-fg-muted)',
                  border: 'none',
                  padding: '8px 16px',
                  borderRadius: '8px',
                  fontSize: '14px',
                  cursor: 'pointer',
                  fontWeight: contentSubTab === 'today' ? 600 : 400,
                }}
              >
                ✨ Сегодня
              </button>
              <button
                onClick={() => setContentSubTab('break')}
                style={{
                  background: contentSubTab === 'break' ? 'var(--color-accent)' : 'transparent',
                  color: contentSubTab === 'break' ? '#fff' : 'var(--color-fg-muted)',
                  border: 'none',
                  padding: '8px 16px',
                  borderRadius: '8px',
                  fontSize: '14px',
                  cursor: 'pointer',
                  fontWeight: contentSubTab === 'break' ? 600 : 400,
                }}
              >
                ☕ Перерыв
              </button>
              <button
                onClick={() => setContentSubTab('calendar')}
                style={{
                  background: contentSubTab === 'calendar' ? 'var(--color-accent)' : 'transparent',
                  color: contentSubTab === 'calendar' ? '#fff' : 'var(--color-fg-muted)',
                  border: 'none',
                  padding: '8px 16px',
                  borderRadius: '8px',
                  fontSize: '14px',
                  cursor: 'pointer',
                  fontWeight: contentSubTab === 'calendar' ? 600 : 400,
                }}
              >
                📅 Календарь
              </button>
            </div>
            
            {contentSubTab === 'today' && <TodayPanel />}
            {contentSubTab === 'break' && <BreakPanel />}
            {contentSubTab === 'calendar' && <CalendarPanel />}
          </div>
        );
      
      case 'fans':
        return <FansPanel />;
      
      case 'finance':
        return (
          <div>
            {/* Sub-tabs for Finance */}
            <div style={{ 
              display: 'flex', 
              gap: '8px', 
              marginBottom: '24px',
              borderBottom: '1px solid var(--color-border)',
              paddingBottom: '12px'
            }}>
              <button
                onClick={() => setFinanceSubTab('revenue')}
                style={{
                  background: financeSubTab === 'revenue' ? 'var(--color-accent)' : 'transparent',
                  color: financeSubTab === 'revenue' ? '#fff' : 'var(--color-fg-muted)',
                  border: 'none',
                  padding: '8px 16px',
                  borderRadius: '8px',
                  fontSize: '14px',
                  cursor: 'pointer',
                  fontWeight: financeSubTab === 'revenue' ? 600 : 400,
                }}
              >
                💰 Доходы
              </button>
              <button
                onClick={() => setFinanceSubTab('monthly')}
                style={{
                  background: financeSubTab === 'monthly' ? 'var(--color-accent)' : 'transparent',
                  color: financeSubTab === 'monthly' ? '#fff' : 'var(--color-fg-muted)',
                  border: 'none',
                  padding: '8px 16px',
                  borderRadius: '8px',
                  fontSize: '14px',
                  cursor: 'pointer',
                  fontWeight: financeSubTab === 'monthly' ? 600 : 400,
                }}
              >
                📈 Месячные
              </button>
              <button
                onClick={() => setFinanceSubTab('planning')}
                style={{
                  background: financeSubTab === 'planning' ? 'var(--color-accent)' : 'transparent',
                  color: financeSubTab === 'planning' ? '#fff' : 'var(--color-fg-muted)',
                  border: 'none',
                  padding: '8px 16px',
                  borderRadius: '8px',
                  fontSize: '14px',
                  cursor: 'pointer',
                  fontWeight: financeSubTab === 'planning' ? 600 : 400,
                }}
              >
                🎯 Планирование
              </button>
            </div>
            
            {financeSubTab === 'revenue' && <RevenuePanel />}
            {financeSubTab === 'monthly' && <MonthlyStatsPanel />}
            {financeSubTab === 'planning' && <PlanningPanel />}
          </div>
        );
      
      case 'analytics':
        return (
          <div>
            {/* Sub-tabs for Analytics */}
            <div style={{ 
              display: 'flex', 
              gap: '8px', 
              marginBottom: '24px',
              borderBottom: '1px solid var(--color-border)',
              paddingBottom: '12px'
            }}>
              <button
                onClick={() => setAnalyticsSubTab('analytics')}
                style={{
                  background: analyticsSubTab === 'analytics' ? 'var(--color-accent)' : 'transparent',
                  color: analyticsSubTab === 'analytics' ? '#fff' : 'var(--color-fg-muted)',
                  border: 'none',
                  padding: '8px 16px',
                  borderRadius: '8px',
                  fontSize: '14px',
                  cursor: 'pointer',
                  fontWeight: analyticsSubTab === 'analytics' ? 600 : 400,
                }}
              >
                📊 Аналитика
              </button>
              <button
                onClick={() => setAnalyticsSubTab('history')}
                style={{
                  background: analyticsSubTab === 'history' ? 'var(--color-accent)' : 'transparent',
                  color: analyticsSubTab === 'history' ? '#fff' : 'var(--color-fg-muted)',
                  border: 'none',
                  padding: '8px 16px',
                  borderRadius: '8px',
                  fontSize: '14px',
                  cursor: 'pointer',
                  fontWeight: analyticsSubTab === 'history' ? 600 : 400,
                }}
              >
                📜 История
              </button>
            </div>
            
            {analyticsSubTab === 'analytics' && <AnalyticsPanel />}
            {analyticsSubTab === 'history' && <HistoryPanel />}
          </div>
        );
      
      case 'tools':
        return (
          <div>
            {/* Sub-tabs for Tools */}
            <div style={{ 
              display: 'flex', 
              gap: '8px', 
              marginBottom: '24px',
              borderBottom: '1px solid var(--color-border)',
              paddingBottom: '12px'
            }}>
              <button
                onClick={() => setToolsSubTab('quickreplies')}
                style={{
                  background: toolsSubTab === 'quickreplies' ? 'var(--color-accent)' : 'transparent',
                  color: toolsSubTab === 'quickreplies' ? '#fff' : 'var(--color-fg-muted)',
                  border: 'none',
                  padding: '8px 16px',
                  borderRadius: '8px',
                  fontSize: '14px',
                  cursor: 'pointer',
                  fontWeight: toolsSubTab === 'quickreplies' ? 600 : 400,
                }}
              >
                💬 Ответы
              </button>
              <button
                onClick={() => setToolsSubTab('data')}
                style={{
                  background: toolsSubTab === 'data' ? 'var(--color-accent)' : 'transparent',
                  color: toolsSubTab === 'data' ? '#fff' : 'var(--color-fg-muted)',
                  border: 'none',
                  padding: '8px 16px',
                  borderRadius: '8px',
                  fontSize: '14px',
                  cursor: 'pointer',
                  fontWeight: toolsSubTab === 'data' ? 600 : 400,
                }}
              >
                💾 Данные
              </button>
            </div>
            
            {toolsSubTab === 'quickreplies' && <QuickRepliesPanel />}
            {toolsSubTab === 'data' && <DataPanel />}
          </div>
        );
      
      default:
        return <DashboardPanel />;
    }
  };

  return (
    <div style={{ maxWidth: '860px', margin: '0 auto', padding: '32px 20px 80px' }}>
      {/* Header */}
      <header className="fade-in" style={{ marginBottom: '32px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h1 className="font-display gradient-text" style={{ fontWeight: 600, fontSize: '32px', margin: '0 0 6px', letterSpacing: '-0.02em' }}>
            Ассистент
          </h1>
          <p style={{ color: 'var(--color-fg-muted)', margin: 0, fontSize: '14px', letterSpacing: '0.01em' }}>
            Управление контентом и фанатами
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

      {/* Main Navigation */}
      <nav style={{ 
        display: 'flex', 
        gap: '4px', 
        borderBottom: '2px solid var(--color-border)', 
        marginBottom: '32px',
        overflowX: 'auto',
        paddingBottom: '0',
      }}>
        {mainTabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            title={`Ctrl+${tab.shortcut}`}
            style={{
              background: 'none',
              border: 'none',
              borderBottom: activeTab === tab.id ? '3px solid var(--color-accent)' : '3px solid transparent',
              color: activeTab === tab.id ? 'var(--color-fg)' : 'var(--color-fg-muted)',
              fontSize: '14px',
              padding: '14px 8px',
              marginRight: '20px',
              cursor: 'pointer',
              position: 'relative',
              fontFamily: 'Inter, sans-serif',
              whiteSpace: 'nowrap',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontWeight: activeTab === tab.id ? 600 : 400,
              transition: 'all 0.2s ease',
            }}
          >
            <span style={{ fontSize: '18px' }}>{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </nav>

      {/* Content */}
      <main key={activeTab} className="fade-in">
        {renderContent()}
      </main>
    </div>
  );
}
