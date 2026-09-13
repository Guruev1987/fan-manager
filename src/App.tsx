import { useState } from 'react';
import TodayPanel from './components/TodayPanel';
import FansPanel from './components/FansPanel';
import SettingsPanel from './components/SettingsPanel';

type Tab = 'today' | 'fans' | 'settings';

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('today');

  const tabs: { id: Tab; label: string }[] = [
    { id: 'today', label: 'Сегодня' },
    { id: 'fans', label: 'Топ-фанаты' },
    { id: 'settings', label: 'Настройки' },
  ];

  return (
    <div className="max-w-[820px] mx-auto px-5 pt-8 pb-20">
      {/* Header */}
      <header className="mb-7">
        <h1 className="font-[Fraunces] font-semibold text-[28px] mb-1 tracking-tight">
          Ассистент
        </h1>
        <p className="text-text-muted text-sm m-0">
          Черновики постов и подсказки по фанатам — ты решаешь, что отправить
        </p>
      </header>

      {/* Tabs */}
      <nav className="flex gap-1 border-b border-border mb-7">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`bg-transparent border-none text-[15px] py-2.5 px-1 mr-5 cursor-pointer relative top-[1px] transition-colors ${
              activeTab === tab.id
                ? 'text-text border-b-2 border-accent'
                : 'text-text-muted'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      {/* Panels */}
      {activeTab === 'today' && <TodayPanel />}
      {activeTab === 'fans' && <FansPanel />}
      {activeTab === 'settings' && <SettingsPanel />}
    </div>
  );
}
