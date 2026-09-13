import { useState } from 'react';
import TodayPanel from './components/TodayPanel';
import FansPanel from './components/FansPanel';
import BreakPanel from './components/BreakPanel';
import CalendarPanel from './components/CalendarPanel';
import HistoryPanel from './components/HistoryPanel';

type Tab = 'today' | 'fans' | 'break' | 'calendar' | 'history';

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('today');

  const tabs: { id: Tab; label: string }[] = [
    { id: 'today', label: 'Сегодня' },
    { id: 'fans', label: 'Топ-фанаты' },
    { id: 'break', label: 'Перерыв' },
    { id: 'calendar', label: 'Календарь' },
    { id: 'history', label: 'История' },
  ];

  return (
    <div style={{ maxWidth: '820px', margin: '0 auto', padding: '32px 20px 80px' }}>
      {/* Header */}
      <header style={{ marginBottom: '28px' }}>
        <h1 className="font-display" style={{ fontWeight: 600, fontSize: '28px', margin: '0 0 4px', letterSpacing: '-0.01em' }}>
          Ассистент
        </h1>
        <p style={{ color: 'var(--color-fg-muted)', margin: 0, fontSize: '14px' }}>
          Черновики постов и подсказки по фанатам — ты решаешь, что отправить
        </p>
      </header>

      {/* Tabs */}
      <nav style={{ display: 'flex', gap: '4px', borderBottom: '1px solid var(--color-border)', marginBottom: '28px' }}>
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            style={{
              background: 'none',
              border: 'none',
              borderBottom: activeTab === tab.id ? '2px solid var(--color-accent)' : '2px solid transparent',
              color: activeTab === tab.id ? 'var(--color-fg)' : 'var(--color-fg-muted)',
              fontSize: '15px',
              padding: '10px 4px',
              marginRight: '20px',
              cursor: 'pointer',
              position: 'relative',
              top: '1px',
              fontFamily: 'Inter, sans-serif',
            }}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      {/* Panels */}
      {activeTab === 'today' && <TodayPanel />}
      {activeTab === 'fans' && <FansPanel />}
      {activeTab === 'break' && <BreakPanel />}
      {activeTab === 'calendar' && <CalendarPanel />}
      {activeTab === 'history' && <HistoryPanel />}
    </div>
  );
}
